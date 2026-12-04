package br.org.afesantos.bibliaem1ano.tts.player

import android.content.Context
import android.net.Uri
import androidx.media3.common.MediaItem
import androidx.media3.common.Player
import androidx.media3.exoplayer.ExoPlayer
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

/** Represents the playback state of [BibleAudioPlayer]. */
sealed class PlayerState {
    object Idle : PlayerState()
    data class Playing(val verseIndex: Int, val totalVerses: Int) : PlayerState()
    data class Paused(val verseIndex: Int, val totalVerses: Int) : PlayerState()
    object Completed : PlayerState()
    data class Error(val message: String) : PlayerState()
}

/**
 * Wraps a Media3 [ExoPlayer] instance to provide verse-aware audio playback
 * for the Bible TTS feature.
 *
 * @param context Android [Context] used to build the underlying [ExoPlayer].
 */
class BibleAudioPlayer(context: Context) {

    // ── ExoPlayer ────────────────────────────────────────────────────────────

    private val exoPlayer: ExoPlayer = ExoPlayer.Builder(context).build()

    // ── State ─────────────────────────────────────────────────────────────────

    private val _playerState = MutableStateFlow<PlayerState>(PlayerState.Idle)

    /** Publicly exposed read-only flow of the current [PlayerState]. */
    val playerState: StateFlow<PlayerState> = _playerState.asStateFlow()

    /** Tracks the index of the verse currently being played / paused. */
    val currentVerseIndex = MutableStateFlow(0)

    /** Total number of verses loaded in the current playlist. */
    private var totalVerses: Int = 0

    // ── Playback speed ────────────────────────────────────────────────────────

    /**
     * Playback speed multiplier (e.g. 1.0 = normal, 1.5 = 50 % faster).
     * Setting this property applies the change to the underlying player immediately.
     */
    var playbackSpeed: Float = 1.0f
        set(value) {
            field = value
            exoPlayer.setPlaybackSpeed(value)
        }

    // ── Listener ──────────────────────────────────────────────────────────────

    init {
        exoPlayer.addListener(object : Player.Listener {

            override fun onPlaybackStateChanged(playbackState: Int) {
                when (playbackState) {
                    Player.STATE_ENDED -> {
                        _playerState.value = PlayerState.Completed
                    }
                    Player.STATE_IDLE -> {
                        // Only emit Idle when we haven't already emitted a richer state.
                        if (_playerState.value !is PlayerState.Error) {
                            _playerState.value = PlayerState.Idle
                        }
                    }
                    Player.STATE_BUFFERING,
                    Player.STATE_READY -> {
                        updatePlayingOrPausedState()
                    }
                }
            }

            override fun onIsPlayingChanged(isPlaying: Boolean) {
                updatePlayingOrPausedState()
            }

            override fun onMediaItemTransition(mediaItem: MediaItem?, reason: Int) {
                val newIndex = exoPlayer.currentMediaItemIndex
                currentVerseIndex.value = newIndex
                updatePlayingOrPausedState()
            }

            override fun onPlayerError(error: androidx.media3.common.PlaybackException) {
                _playerState.value = PlayerState.Error(
                    error.message ?: "Unknown playback error"
                )
            }
        })
    }

    // ── Public API ────────────────────────────────────────────────────────────

    /**
     * Clears the existing playlist, sets a single [MediaItem] from [uri],
     * updates [totalVerses] / [currentVerseIndex], and starts playback.
     *
     * @param uri          Content or file URI of the audio to play.
     * @param verseIndex   Zero-based index of this verse in the chapter.
     * @param totalVerses  Total number of verses in the chapter.
     */
    fun playUri(uri: Uri, verseIndex: Int, totalVerses: Int) {
        this.totalVerses = totalVerses
        currentVerseIndex.value = verseIndex

        val mediaItem = MediaItem.fromUri(uri)
        exoPlayer.setMediaItem(mediaItem)
        exoPlayer.prepare()
        exoPlayer.playWhenReady = true
    }

    /**
     * Appends [uri] as an additional [MediaItem] at the end of the current playlist.
     * Call [playUri] first to initialise the player before enqueuing extras.
     *
     * @param uri Content or file URI of the audio to append.
     */
    fun enqueueUri(uri: Uri) {
        exoPlayer.addMediaItem(MediaItem.fromUri(uri))
    }

    /** Pauses playback and emits a [PlayerState.Paused] state. */
    fun pause() {
        exoPlayer.pause()
        _playerState.value = PlayerState.Paused(
            verseIndex = currentVerseIndex.value,
            totalVerses = totalVerses
        )
    }

    /** Resumes playback from the current position and emits a [PlayerState.Playing] state. */
    fun resume() {
        exoPlayer.play()
        _playerState.value = PlayerState.Playing(
            verseIndex = currentVerseIndex.value,
            totalVerses = totalVerses
        )
    }

    /** Stops playback, resets the player, and emits [PlayerState.Idle]. */
    fun stop() {
        exoPlayer.stop()
        _playerState.value = PlayerState.Idle
    }

    /**
     * Seeks to the previous media item in the playlist (i.e. the previous verse).
     * Has no effect when the first item is already selected.
     */
    fun seekToPreviousVerse() {
        exoPlayer.seekToPreviousMediaItem()
    }

    /**
     * Seeks to the next media item in the playlist (i.e. the next verse).
     * Has no effect when the last item is already selected.
     */
    fun seekToNextVerse() {
        exoPlayer.seekToNextMediaItem()
    }

    /**
     * Releases all resources held by the underlying [ExoPlayer].
     * The instance must not be used after calling this method.
     */
    fun release() {
        exoPlayer.release()
    }

    // ── Helpers ───────────────────────────────────────────────────────────────

    private fun updatePlayingOrPausedState() {
        val verseIndex = currentVerseIndex.value
        _playerState.value = if (exoPlayer.isPlaying) {
            PlayerState.Playing(verseIndex, totalVerses)
        } else {
            // Avoid overwriting Completed / Error states from onPlaybackStateChanged
            val current = _playerState.value
            if (current is PlayerState.Completed || current is PlayerState.Error) current
            else PlayerState.Paused(verseIndex, totalVerses)
        }
    }
}
