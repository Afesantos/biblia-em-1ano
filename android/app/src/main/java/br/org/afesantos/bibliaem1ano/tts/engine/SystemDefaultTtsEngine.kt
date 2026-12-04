package br.org.afesantos.bibliaem1ano.tts.engine

import android.content.Context
import android.net.Uri
import android.os.Bundle
import android.speech.tts.TextToSpeech
import android.speech.tts.UtteranceProgressListener
import android.util.Log
import br.org.afesantos.bibliaem1ano.tts.data.AudioCacheManager
import kotlinx.coroutines.suspendCancellableCoroutine
import java.io.File
import java.util.Locale
import kotlin.coroutines.resume

/**
 * Motor TTS de fallback usando a engine padrão do sistema Android (android.speech.tts.TextToSpeech).
 * Sintetiza texto para arquivos WAV usando [TextToSpeech.synthesizeToFile] e gerencia cache via
 * [AudioCacheManager].
 *
 * @param context Contexto da aplicação.
 * @param cacheManager Gerenciador de cache de áudio.
 */
class SystemDefaultTtsEngine(
    private val context: Context,
    private val cacheManager: AudioCacheManager
) : BibleTtsEngine {

    private val tag = "SystemDefaultTtsEngine"

    override var speechRate: Float = 1.0f
        set(value) {
            field = value.coerceIn(0.5f, 2.0f)
            tts?.setSpeechRate(field)
        }

    private var tts: TextToSpeech? = null
    private var ttsReady = false

    // Inicializa a engine TTS de forma suspensa, aguardando o callback onInit.
    private suspend fun ensureTtsReady(): Boolean {
        if (ttsReady && tts != null) return true

        return suspendCancellableCoroutine { cont ->
            var engine: TextToSpeech? = null
            engine = TextToSpeech(context) { status ->
                if (status == TextToSpeech.SUCCESS) {
                    val result = engine?.setLanguage(Locale("pt", "BR"))
                    if (result == TextToSpeech.LANG_MISSING_DATA ||
                        result == TextToSpeech.LANG_NOT_SUPPORTED
                    ) {
                        Log.w(tag, "pt_BR não suportado, usando locale padrão.")
                        engine?.setLanguage(Locale.getDefault())
                    }
                    engine?.setSpeechRate(speechRate)
                    tts = engine
                    ttsReady = true
                    cont.resume(true)
                } else {
                    Log.e(tag, "Falha ao inicializar TextToSpeech. Status: $status")
                    ttsReady = false
                    cont.resume(false)
                }
            }

            cont.invokeOnCancellation {
                engine?.shutdown()
            }
        }
    }

    /**
     * Sintetiza [text] para o verso [verseKey].
     * Verifica o cache primeiro. Se não encontrado, usa [TextToSpeech.synthesizeToFile]
     * e salva o resultado no cache.
     *
     * @return [Result.success] com a URI do áudio, ou [Result.failure] em caso de erro.
     */
    override suspend fun synthesize(text: String, verseKey: String): Result<Uri> {
        // 1. Verificar cache
        val cached = cacheManager.get(verseKey)
        if (cached != null) {
            Log.d(tag, "Cache hit para: $verseKey")
            return Result.success(Uri.fromFile(cached))
        }

        // 2. Inicializar TTS se necessário
        val ready = ensureTtsReady()
        if (!ready || tts == null) {
            return Result.failure(IllegalStateException("TextToSpeech não pôde ser inicializado."))
        }

        // 3. Preparar arquivo de saída via cache manager
        val outputFile: File = cacheManager.getOrCreateFile(verseKey)

        // 4. Sintetizar para arquivo via suspendCancellableCoroutine
        return suspendCancellableCoroutine { cont ->
            val utteranceId = verseKey

            tts!!.setOnUtteranceProgressListener(object : UtteranceProgressListener() {
                override fun onStart(utteranceId: String?) {
                    Log.d(tag, "Síntese iniciada: $utteranceId")
                }

                override fun onDone(utteranceId: String?) {
                    if (!cont.isCompleted) {
                        val uri = Uri.fromFile(outputFile)
                        cacheManager.put(verseKey, outputFile)
                        cont.resume(Result.success(uri))
                    }
                }

                @Deprecated("Deprecated in Java")
                override fun onError(utteranceId: String?) {
                    if (!cont.isCompleted) {
                        cont.resume(
                            Result.failure(
                                RuntimeException("TTS_ERROR para utteranceId=$utteranceId")
                            )
                        )
                    }
                }

                override fun onError(utteranceId: String?, errorCode: Int) {
                    if (!cont.isCompleted) {
                        cont.resume(
                            Result.failure(
                                RuntimeException(
                                    "TTS_ERROR para utteranceId=$utteranceId, código=$errorCode"
                                )
                            )
                        )
                    }
                }
            })

            val params = Bundle().apply {
                putString(TextToSpeech.Engine.KEY_PARAM_UTTERANCE_ID, utteranceId)
            }

            val result = tts!!.synthesizeToFile(text, params, outputFile, utteranceId)

            if (result == TextToSpeech.ERROR) {
                if (!cont.isCompleted) {
                    cont.resume(
                        Result.failure(RuntimeException("synthesizeToFile retornou ERROR imediatamente."))
                    )
                }
            }

            cont.invokeOnCancellation {
                tts?.stop()
            }
        }
    }

    /** Libera recursos da engine TTS do sistema. */
    override fun release() {
        tts?.stop()
        tts?.shutdown()
        tts = null
        ttsReady = false
        Log.d(tag, "TextToSpeech liberado.")
    }
}
