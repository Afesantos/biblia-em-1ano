package br.org.afesantos.bibliaem1ano.tts.ui

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import br.org.afesantos.bibliaem1ano.tts.engine.BibleTtsEngine
import br.org.afesantos.bibliaem1ano.tts.player.BibleVerse
import br.org.afesantos.bibliaem1ano.tts.data.AudioCacheManager
import br.org.afesantos.bibliaem1ano.tts.player.BibleAudioPlayer
import br.org.afesantos.bibliaem1ano.tts.player.PlayerState
import br.org.afesantos.bibliaem1ano.tts.player.VerseQueue
import kotlinx.coroutines.Job
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

data class ReadingState(
    val verses: List<BibleVerse> = emptyList(),
    val currentVerseIndex: Int = 0,
    val isPlaying: Boolean = false,
    val isLoading: Boolean = false,
    val error: String? = null,
    val speechRate: Float = 1.0f
)

class ReadingPlayerViewModel(
    private val engine: BibleTtsEngine,
    private val player: BibleAudioPlayer,
    private val cacheManager: AudioCacheManager
) : ViewModel() {

    private val _uiState = MutableStateFlow(ReadingState())
    val uiState: StateFlow<ReadingState> = _uiState.asStateFlow()

    private var playbackJob: Job? = null
    private var prefetchJob: Job? = null

    // ── Chapter loading ───────────────────────────────────────────────────────

    fun loadChapter(chapterText: String, bookKey: String, chapter: Int) {
        val verses = VerseQueue.split(chapterText, bookKey, chapter)
        player.stop()
        playbackJob?.cancel()
        prefetchJob?.cancel()
        _uiState.update {
            it.copy(
                verses = verses,
                currentVerseIndex = 0,
                isPlaying = false,
                isLoading = false,
                error = null
            )
        }
        // Observe player state changes
        observePlayerState()
    }

    // ── Playback controls ─────────────────────────────────────────────────────

    fun play() {
        if (_uiState.value.isPlaying) return
        playbackJob = viewModelScope.launch {
            playFromIndex(_uiState.value.currentVerseIndex)
        }
    }

    fun pause() {
        player.pause()
        _uiState.update { it.copy(isPlaying = false) }
    }

    fun resume() {
        player.resume()
        _uiState.update { it.copy(isPlaying = true) }
    }

    fun stop() {
        playbackJob?.cancel()
        prefetchJob?.cancel()
        player.stop()
        _uiState.update { it.copy(isPlaying = false, isLoading = false) }
    }

    // ── Seek / navigation ─────────────────────────────────────────────────────

    fun seekToVerse(index: Int) {
        val verses = _uiState.value.verses
        if (index < 0 || index >= verses.size) return
        playbackJob?.cancel()
        prefetchJob?.cancel()
        player.stop()
        _uiState.update { it.copy(currentVerseIndex = index, isPlaying = false) }
        // Auto-play from new position
        playbackJob = viewModelScope.launch {
            playFromIndex(index)
        }
    }

    fun nextVerse() {
        val next = _uiState.value.currentVerseIndex + 1
        if (next < _uiState.value.verses.size) seekToVerse(next)
    }

    fun prevVerse() {
        val prev = _uiState.value.currentVerseIndex - 1
        if (prev >= 0) seekToVerse(prev)
    }

    // ── Speed ─────────────────────────────────────────────────────────────────

    fun setSpeed(rate: Float) {
        _uiState.update { it.copy(speechRate = rate) }
        engine.speechRate = rate
        player.playbackSpeed = rate
    }

    // ── Internal helpers ──────────────────────────────────────────────────────

    /**
     * Core playback loop starting at [startIndex].
     * For each verse it:
     *   1. Synthesises (or retrieves from cache) the audio file.
     *   2. Starts playing it.
     *   3. Launches a background prefetch of the NEXT verse while this one plays.
     *   4. Waits for playback to complete, then advances.
     */
    private suspend fun playFromIndex(startIndex: Int) {
        val verses = _uiState.value.verses
        if (startIndex < 0 || startIndex >= verses.size) return

        var idx = startIndex

        while (idx < verses.size) {
            val verse = verses[idx]

            // --- Synthesise current verse (may hit cache) ---
            _uiState.update { it.copy(isLoading = true, currentVerseIndex = idx) }
            val audioUri = try {
                val cachedFile = cacheManager.get(verse.verseKey)
                if (cachedFile != null && cachedFile.exists()) {
                    android.net.Uri.fromFile(cachedFile)
                } else {
                    val result = engine.synthesize(verse.rawText, verse.verseKey)
                    if (result.isFailure) {
                        throw result.exceptionOrNull() ?: RuntimeException("Erro ao sintetizar")
                    }
                    result.getOrThrow()
                }
            } catch (e: Exception) {
                _uiState.update { it.copy(isLoading = false, error = "Erro ao sintetizar: ${e.message}") }
                return
            }

            _uiState.update { it.copy(isLoading = false, isPlaying = true) }
            if (idx == startIndex) {
                player.playUri(audioUri, idx, verses.size)
            } else {
                player.enqueueUri(audioUri)
            }

            // --- Prefetch next verse in background ---
            prefetchJob?.cancel()
            val nextIdx = idx + 1
            if (nextIdx < verses.size) {
                prefetchJob = viewModelScope.launch {
                    try {
                        val nextVerse = verses[nextIdx]
                        if (cacheManager.get(nextVerse.verseKey) == null) {
                            engine.synthesize(nextVerse.rawText, nextVerse.verseKey)
                        }
                    } catch (_: Exception) {
                        // Prefetch failures are silently ignored
                    }
                }
            }

            // --- Wait for playback to finish ---
            val currentIdx = idx
            try {
                player.playerState.first { state ->
                    when (state) {
                        is PlayerState.Completed -> true
                        is PlayerState.Error -> true
                        is PlayerState.Paused -> true
                        is PlayerState.Idle -> true
                        is PlayerState.Playing -> player.currentVerseIndex.value > currentIdx
                    }
                }
            } catch (_: Exception) {}

            if (!_uiState.value.isPlaying && player.playerState.value is PlayerState.Paused) {
                return
            }

            idx++
        }

        // End of chapter
        _uiState.update { it.copy(isPlaying = false) }
    }

    /**
     * Collect [BibleAudioPlayer.playerState] to keep [uiState] in sync with
     * external player events (e.g. headset disconnection, media session commands).
     */
    private fun observePlayerState() {
        viewModelScope.launch {
            player.playerState.collectLatest { playerState ->
                when (playerState) {
                    is PlayerState.Playing -> {
                        _uiState.update {
                            it.copy(
                                isPlaying = true,
                                currentVerseIndex = playerState.verseIndex
                                    .takeIf { i -> i >= 0 } ?: it.currentVerseIndex
                            )
                        }
                    }
                    is PlayerState.Paused -> {
                        _uiState.update { it.copy(isPlaying = false) }
                    }
                    is PlayerState.Completed -> {
                        _uiState.update { it.copy(isPlaying = false) }
                    }
                    is PlayerState.Idle -> {
                        _uiState.update { it.copy(isPlaying = false) }
                    }
                    is PlayerState.Error -> {
                        _uiState.update { it.copy(isPlaying = false, error = playerState.message) }
                    }
                }
            }
        }
    }

    override fun onCleared() {
        super.onCleared()
        playbackJob?.cancel()
        prefetchJob?.cancel()
        player.release()
    }
}
