package br.org.afesantos.bibliaem1ano.tts.data

import android.content.Context
import java.io.File

/**
 * LRU disk cache for synthesized Bible audio.
 *
 * Max size : 150 MB
 * Cache dir: <cacheDir>/bible_audio/
 * Key format: "livro_capitulo_versiculo"  (e.g. "genesis_1_1")
 */
class AudioCacheManager(context: Context) {

    companion object {
        private const val CACHE_DIR_NAME = "bible_audio"
        private const val MAX_CACHE_SIZE_BYTES = 150L * 1024 * 1024 // 150 MB
    }

    private val cacheDir: File = File(context.cacheDir, CACHE_DIR_NAME).also { it.mkdirs() }

    // -------------------------------------------------------------------------
    // Public API
    // -------------------------------------------------------------------------

    /**
     * Returns the cached [File] for [key], or null if not present.
     *
     * Also updates the file's lastModified timestamp to implement LRU ordering.
     */
    fun getAudioFile(key: String): File? {
        val file = fileForKey(key)
        return if (file.exists()) {
            file.setLastModified(System.currentTimeMillis()) // mark as recently used
            file
        } else {
            null
        }
    }

    /** Alias de conveniência para getAudioFile */
    fun get(key: String): File? = getAudioFile(key)

    /** Retorna a referência de arquivo para [key], criando diretórios se necessário */
    fun getOrCreateFile(key: String): File = fileForKey(key)

    /** Registra um arquivo no cache e executa eviction se exceder limite */
    fun put(key: String, file: File) {
        file.setLastModified(System.currentTimeMillis())
        evictIfNeeded()
    }

    /**
     * Writes [data] (raw WAV bytes) to the cache under [key] and returns the
     * resulting [File].  Triggers eviction after the write so the cache stays
     * within its size budget.
     */
    fun putAudioFile(key: String, data: ByteArray): File {
        val file = fileForKey(key)
        file.writeBytes(data)
        file.setLastModified(System.currentTimeMillis())
        evictIfNeeded()
        return file
    }

    /**
     * Deletes the oldest files (by lastModified) until the total size of the
     * cache directory is below [MAX_CACHE_SIZE_BYTES].
     */
    fun evictIfNeeded() {
        val files = cacheDir.listFiles()?.toMutableList() ?: return
        var totalSize = files.sumOf { it.length() }

        if (totalSize <= MAX_CACHE_SIZE_BYTES) return

        // Sort ascending by lastModified → oldest first
        files.sortBy { it.lastModified() }

        for (file in files) {
            if (totalSize <= MAX_CACHE_SIZE_BYTES) break
            val size = file.length()
            if (file.delete()) {
                totalSize -= size
            }
        }
    }

    /**
     * Removes every cached audio file.
     */
    fun clearAll() {
        cacheDir.listFiles()?.forEach { it.delete() }
    }

    // -------------------------------------------------------------------------
    // Helpers
    // -------------------------------------------------------------------------

    private fun fileForKey(key: String): File {
        // Sanitise key to avoid path-traversal issues
        val safeName = key.replace(Regex("[^a-zA-Z0-9_\\-]"), "_")
        return File(cacheDir, "$safeName.wav")
    }
}
