package br.org.afesantos.bibliaem1ano.tts.model

import android.content.Context
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.flow
import kotlinx.coroutines.flow.flowOn
import java.io.File
import java.io.FileOutputStream
import java.net.HttpURLConnection
import java.net.URL

// ---------------------------------------------------------------------------
// Download state
// ---------------------------------------------------------------------------

sealed class DownloadState {
    data class Progress(val percent: Int) : DownloadState()
    object Success : DownloadState()
    data class Error(val msg: String) : DownloadState()
}

// ---------------------------------------------------------------------------
// Manager
// ---------------------------------------------------------------------------

/**
 * Downloads ONNX model files from a configurable URL and stores them in
 * [Context.filesDir]/models/.
 *
 * Uses [HttpURLConnection] to avoid adding an OkHttp dependency.
 */
class ModelDownloadManager(private val context: Context) {

    companion object {
        const val MODEL_DIR = "models"

        /**
         * Placeholder URL – replace with the real Hugging Face (or CDN) URL
         * of your Sherpa-ONNX compatible model before shipping.
         */
        // TODO: replace with the actual model URL
        const val SHERPA_ONNX_MODEL_URL =
            "https://huggingface.co/your-model/resolve/main/model.onnx"

        private const val CONNECT_TIMEOUT_MS = 15_000
        private const val READ_TIMEOUT_MS    = 30_000
        private const val BUFFER_SIZE        = 8 * 1024 // 8 KB
    }

    // ── Helpers ──────────────────────────────────────────────────────────────

    private val modelDir: File
        get() = File(context.filesDir, MODEL_DIR).also { it.mkdirs() }

    /**
     * Returns true if [fileName] already exists in the models directory.
     */
    fun isModelAvailable(fileName: String): Boolean =
        File(modelDir, fileName).exists()

    // ── Main API ─────────────────────────────────────────────────────────────

    /**
     * Downloads the file at [modelUrl] and saves it as [fileName] inside the
     * models directory.
     *
     * - Emits [DownloadState.Progress] with 0-100 percent values.
     * - Emits [DownloadState.Success] when finished.
     * - Emits [DownloadState.Error] on any failure.
     * - **Skips** the download if the file already exists (use
     *   [isModelAvailable] to check beforehand if you need finer control).
     *
     * Runs entirely on [Dispatchers.IO].
     */
    fun downloadModel(modelUrl: String, fileName: String): Flow<DownloadState> = flow {
        val destFile = File(modelDir, fileName)

        // Skip if already downloaded
        if (destFile.exists()) {
            emit(DownloadState.Progress(100))
            emit(DownloadState.Success)
            return@flow
        }

        val tempFile = File(modelDir, "$fileName.tmp")

        try {
            val connection = (URL(modelUrl).openConnection() as HttpURLConnection).apply {
                connectTimeout = CONNECT_TIMEOUT_MS
                readTimeout    = READ_TIMEOUT_MS
                requestMethod  = "GET"
                connect()
            }

            val responseCode = connection.responseCode
            if (responseCode !in 200..299) {
                emit(DownloadState.Error("HTTP $responseCode from $modelUrl"))
                return@flow
            }

            val contentLength = connection.contentLengthLong // -1 if unknown

            connection.inputStream.use { input ->
                FileOutputStream(tempFile).use { output ->
                    val buffer = ByteArray(BUFFER_SIZE)
                    var bytesRead: Int
                    var totalRead = 0L
                    var lastPercent = -1

                    while (input.read(buffer).also { bytesRead = it } != -1) {
                        output.write(buffer, 0, bytesRead)
                        totalRead += bytesRead

                        if (contentLength > 0) {
                            val percent = ((totalRead * 100) / contentLength).toInt()
                            if (percent != lastPercent) {
                                emit(DownloadState.Progress(percent))
                                lastPercent = percent
                            }
                        }
                    }
                }
            }

            // Atomic rename: only expose the file when fully written
            tempFile.renameTo(destFile)
            emit(DownloadState.Success)

        } catch (e: Exception) {
            tempFile.delete() // clean up partial download
            emit(DownloadState.Error(e.message ?: "Unknown error during download"))
        }
    }.flowOn(Dispatchers.IO)
}
