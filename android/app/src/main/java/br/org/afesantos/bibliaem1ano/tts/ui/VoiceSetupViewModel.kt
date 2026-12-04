package br.org.afesantos.bibliaem1ano.tts.ui

import android.content.Context
import android.media.AudioFormat
import android.media.AudioRecord
import android.media.MediaPlayer
import android.media.MediaRecorder
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import br.org.afesantos.bibliaem1ano.tts.data.VoiceSettingsRepository
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.io.File
import java.io.FileOutputStream
import java.io.RandomAccessFile
import java.nio.ByteBuffer
import java.nio.ByteOrder
import kotlin.math.sqrt

sealed class VoiceSetupState {
    object Idle : VoiceSetupState()
    object RequestingPermission : VoiceSetupState()
    data class Recording(val durationSeconds: Int) : VoiceSetupState()
    object Validating : VoiceSetupState()
    data class ValidationError(val message: String) : VoiceSetupState()
    data class ReadyToSave(val samplePath: String) : VoiceSetupState()
    object Saving : VoiceSetupState()
    object Saved : VoiceSetupState()
    object PlayingBack : VoiceSetupState()
}

class VoiceSetupViewModel : ViewModel() {

    private val _uiState = MutableStateFlow<VoiceSetupState>(VoiceSetupState.Idle)
    val uiState: StateFlow<VoiceSetupState> = _uiState.asStateFlow()

    val calibrationText: String =
        "\"O Senhor é o meu pastor; nada me faltará. " +
        "Ele me faz repousar em pastos verdejantes; " +
        "leva-me para junto das águas de descanso. " +
        "Refrigera a minha alma; " +
        "guia-me pelas veredas da justiça por amor do seu nome. " +
        "Ainda que eu andasse pelo vale da sombra da morte, " +
        "não temeria mal algum, porque tu estás comigo; " +
        "o teu cajado e o teu bordão me consolam.\" " +
        "(Salmo 23:1-3)"

    private var audioRecord: AudioRecord? = null
    private var recordingJob: Job? = null
    private var tempWavFile: File? = null
    private var mediaPlayer: MediaPlayer? = null

    private val sampleRate = 16000
    private val channelConfig = AudioFormat.CHANNEL_IN_MONO
    private val audioFormat = AudioFormat.ENCODING_PCM_16BIT
    private val minBufferSize: Int
        get() = AudioRecord.getMinBufferSize(sampleRate, channelConfig, audioFormat)
            .coerceAtLeast(4096)

    // RMS threshold for validation
    private val minRmsThreshold = 500.0
    private val maxRmsThreshold = 30000.0

    // Minimum recording duration in seconds
    private val minDurationSeconds = 10

    fun startRecording(context: Context) {
        if (_uiState.value is VoiceSetupState.Recording) return

        val bufferSize = minBufferSize
        val recorder = AudioRecord(
            MediaRecorder.AudioSource.MIC,
            sampleRate,
            channelConfig,
            audioFormat,
            bufferSize
        )

        if (recorder.state != AudioRecord.STATE_INITIALIZED) {
            recorder.release()
            _uiState.value = VoiceSetupState.ValidationError("Falha ao inicializar o microfone.")
            return
        }

        tempWavFile = File(context.cacheDir, "voice_sample_temp.wav")
        audioRecord = recorder

        recordingJob = viewModelScope.launch(Dispatchers.IO) {
            try {
                val outputStream = FileOutputStream(tempWavFile!!)
                // Reserve space for WAV header (44 bytes)
                outputStream.write(ByteArray(44))

                recorder.startRecording()

                val buffer = ByteArray(bufferSize)
                var totalBytesWritten = 0L
                var elapsedSeconds = 0

                // Timer coroutine
                val timerJob = launch {
                    while (isActive) {
                        delay(1000)
                        elapsedSeconds++
                        _uiState.value = VoiceSetupState.Recording(elapsedSeconds)
                    }
                }

                _uiState.value = VoiceSetupState.Recording(0)

                while (isActive) {
                    val bytesRead = recorder.read(buffer, 0, buffer.size)
                    if (bytesRead > 0) {
                        outputStream.write(buffer, 0, bytesRead)
                        totalBytesWritten += bytesRead
                    }
                }

                timerJob.cancel()
                recorder.stop()
                outputStream.flush()
                outputStream.close()

                // Write WAV header now that we know total bytes
                writeWavHeader(tempWavFile!!, totalBytesWritten)

            } catch (e: Exception) {
                _uiState.value = VoiceSetupState.ValidationError("Erro durante a gravação: ${e.message}")
            } finally {
                recorder.release()
                audioRecord = null
            }
        }
    }

    fun stopRecording() {
        recordingJob?.cancel()
        recordingJob = null

        audioRecord?.let { recorder ->
            try {
                if (recorder.recordingState == AudioRecord.RECORDSTATE_RECORDING) {
                    recorder.stop()
                }
            } catch (e: Exception) {
                // Ignore stop errors
            }
        }
        audioRecord = null

        _uiState.value = VoiceSetupState.Validating

        viewModelScope.launch(Dispatchers.IO) {
            val file = tempWavFile
            if (file != null && file.exists()) {
                validateSample(file)
            } else {
                _uiState.value = VoiceSetupState.ValidationError("Arquivo de gravação não encontrado.")
            }
        }
    }

    private fun validateSample(file: File) {
        try {
            // Check duration based on file size
            // WAV: 44 bytes header, PCM 16-bit mono at 16000 Hz => 32000 bytes/sec
            val pcmBytes = file.length() - 44
            val durationSeconds = pcmBytes.toDouble() / (sampleRate * 2) // 2 bytes per sample

            if (durationSeconds < minDurationSeconds) {
                _uiState.value = VoiceSetupState.ValidationError(
                    "Gravação muito curta (${durationSeconds.toInt()}s). Grave pelo menos ${minDurationSeconds}s."
                )
                return
            }

            // Calculate RMS from PCM data
            val rms = calculateRms(file)

            when {
                rms < minRmsThreshold -> {
                    _uiState.value = VoiceSetupState.ValidationError(
                        "Volume muito baixo (RMS: ${rms.toInt()}). Fale mais perto do microfone."
                    )
                }
                rms > maxRmsThreshold -> {
                    _uiState.value = VoiceSetupState.ValidationError(
                        "Volume saturado (RMS: ${rms.toInt()}). Fale mais longe do microfone."
                    )
                }
                else -> {
                    _uiState.value = VoiceSetupState.ReadyToSave(file.absolutePath)
                }
            }
        } catch (e: Exception) {
            _uiState.value = VoiceSetupState.ValidationError("Erro ao validar amostra: ${e.message}")
        }
    }

    private fun calculateRms(file: File): Double {
        val raf = RandomAccessFile(file, "r")
        // Skip WAV header
        raf.seek(44)

        var sumSquares = 0.0
        var count = 0L
        val buffer = ByteArray(4096)

        while (true) {
            val bytesRead = raf.read(buffer)
            if (bytesRead <= 0) break
            var i = 0
            while (i + 1 < bytesRead) {
                val sample = ByteBuffer.wrap(buffer, i, 2)
                    .order(ByteOrder.LITTLE_ENDIAN)
                    .short
                    .toDouble()
                sumSquares += sample * sample
                count++
                i += 2
            }
        }
        raf.close()

        return if (count == 0L) 0.0 else sqrt(sumSquares / count)
    }

    fun playbackSample() {
        val path = (uiState.value as? VoiceSetupState.ReadyToSave)?.samplePath
            ?: tempWavFile?.absolutePath
            ?: return

        viewModelScope.launch(Dispatchers.Main) {
            try {
                _uiState.value = VoiceSetupState.PlayingBack
                mediaPlayer?.release()
                mediaPlayer = MediaPlayer().apply {
                    setDataSource(path)
                    prepare()
                    setOnCompletionListener {
                        val savedPath = tempWavFile?.absolutePath ?: path
                        _uiState.value = VoiceSetupState.ReadyToSave(savedPath)
                    }
                    start()
                }
            } catch (e: Exception) {
                _uiState.value = VoiceSetupState.ValidationError("Erro ao reproduzir: ${e.message}")
            }
        }
    }

    fun saveVoice(context: Context, repo: VoiceSettingsRepository) {
        val tempFile = tempWavFile ?: return
        if (!tempFile.exists()) return

        viewModelScope.launch(Dispatchers.IO) {
            _uiState.value = VoiceSetupState.Saving
            try {
                val destFile = File(context.filesDir, "voice_sample.wav")
                tempFile.copyTo(destFile, overwrite = true)
                repo.setVoiceSamplePath(destFile.absolutePath)
                withContext(Dispatchers.Main) {
                    _uiState.value = VoiceSetupState.Saved
                }
            } catch (e: Exception) {
                withContext(Dispatchers.Main) {
                    _uiState.value = VoiceSetupState.ValidationError("Erro ao salvar: ${e.message}")
                }
            }
        }
    }

    fun reset() {
        recordingJob?.cancel()
        recordingJob = null
        audioRecord?.release()
        audioRecord = null
        mediaPlayer?.release()
        mediaPlayer = null
        tempWavFile?.delete()
        tempWavFile = null
        _uiState.value = VoiceSetupState.Idle
    }

    /**
     * Rewrites the WAV header on the temp file once recording is complete.
     * @param file  The raw file (first 44 bytes were reserved as zeros).
     * @param pcmDataBytes Total PCM bytes written after the header.
     */
    private fun writeWavHeader(file: File, pcmDataBytes: Long) {
        val totalDataLen = pcmDataBytes + 36
        val byteRate = (sampleRate * 1 * 16 / 8).toLong() // sampleRate * channels * bitsPerSample / 8

        val header = ByteArray(44)
        val buf = ByteBuffer.wrap(header).order(ByteOrder.LITTLE_ENDIAN)

        // RIFF chunk
        buf.put("RIFF".toByteArray(Charsets.US_ASCII))
        buf.putInt(totalDataLen.toInt())
        buf.put("WAVE".toByteArray(Charsets.US_ASCII))
        // fmt sub-chunk
        buf.put("fmt ".toByteArray(Charsets.US_ASCII))
        buf.putInt(16)           // sub-chunk size for PCM
        buf.putShort(1)          // audio format: PCM
        buf.putShort(1)          // num channels: mono
        buf.putInt(sampleRate)
        buf.putInt(byteRate.toInt())
        buf.putShort(2)          // block align: channels * bitsPerSample / 8
        buf.putShort(16)         // bits per sample
        // data sub-chunk
        buf.put("data".toByteArray(Charsets.US_ASCII))
        buf.putInt(pcmDataBytes.toInt())

        val raf = RandomAccessFile(file, "rw")
        raf.seek(0)
        raf.write(header)
        raf.close()
    }

    override fun onCleared() {
        super.onCleared()
        recordingJob?.cancel()
        audioRecord?.release()
        mediaPlayer?.release()
    }
}
