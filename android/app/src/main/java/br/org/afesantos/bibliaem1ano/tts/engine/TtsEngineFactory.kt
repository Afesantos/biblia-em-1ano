package br.org.afesantos.bibliaem1ano.tts.engine

import android.app.ActivityManager
import android.content.Context
import android.util.Log
import br.org.afesantos.bibliaem1ano.tts.data.AudioCacheManager
import br.org.afesantos.bibliaem1ano.tts.data.VoiceSettings
import java.io.File

/**
 * Fábrica singleton responsável por criar a instância correta de [BibleTtsEngine]
 * com base nas condições de hardware, configurações do usuário e disponibilidade dos modelos.
 *
 * Lógica de decisão:
 * 1. Se RAM disponível < 512 MB  -> [SystemDefaultTtsEngine] (fallback seguro)
 * 2. Se voz personalizada habilitada + amostra de voz presente + arquivos de modelo existem
 *    -> tenta [ClonedVoiceTtsEngine]; em caso de [UnsatisfiedLinkError] ou qualquer exceção,
 *       registra aviso e retorna [SystemDefaultTtsEngine]
 * 3. Caso contrário              -> [SystemDefaultTtsEngine]
 */
object TtsEngineFactory {

    private const val TAG = "TtsEngineFactory"

    /** Mínimo de RAM disponível (em bytes) para tentar carregar o motor de voz clonada. */
    private const val MIN_AVAILABLE_RAM_BYTES = 512L * 1024L * 1024L // 512 MB

    /** Subdiretório dentro de [Context.getFilesDir] onde os modelos .onnx são armazenados. */
    private const val MODELS_SUBDIR = "models"

    /**
     * Cria e retorna a engine TTS mais adequada para o dispositivo e configurações atuais.
     *
     * @param context      Contexto da aplicação.
     * @param settings     Configurações de voz do usuário (ver [VoiceSettings]).
     * @param cacheManager Gerenciador de cache de áudio compartilhado.
     * @return Instância pronta de [BibleTtsEngine].
     */
    fun create(
        context: Context,
        settings: VoiceSettings,
        cacheManager: AudioCacheManager
    ): BibleTtsEngine {

        // ----------------------------------------------------------------
        // 1. Verificar RAM disponível
        // ----------------------------------------------------------------
        val activityManager = context.getSystemService(Context.ACTIVITY_SERVICE) as ActivityManager
        val memInfo = ActivityManager.MemoryInfo()
        activityManager.getMemoryInfo(memInfo)
        val availMem = memInfo.availMem

        Log.d(TAG, "RAM disponível: ${availMem / (1024 * 1024)} MB")

        if (availMem < MIN_AVAILABLE_RAM_BYTES) {
            Log.w(
                TAG,
                "RAM insuficiente (${availMem / (1024 * 1024)} MB < 512 MB). " +
                "Usando SystemDefaultTtsEngine."
            )
            return buildSystemDefault(context, cacheManager)
        }

        // ----------------------------------------------------------------
        // 2. Verificar se voz personalizada está habilitada e configurada
        // ----------------------------------------------------------------
        val customVoiceEnabled  = settings.isCustomVoiceEnabled
        val voiceSamplePath     = settings.voiceSamplePath
        val modelDir            = File(context.filesDir, MODELS_SUBDIR)
        val requiredFiles       = getRequiredModelFiles()
        val allModelsPresent    = requiredFiles.all { File(modelDir, it).exists() }

        Log.d(
            TAG,
            "customVoiceEnabled=$customVoiceEnabled | " +
            "voiceSamplePath=$voiceSamplePath | " +
            "modelDir=${modelDir.absolutePath} | " +
            "allModelsPresent=$allModelsPresent"
        )

        if (customVoiceEnabled && !voiceSamplePath.isNullOrBlank() && allModelsPresent) {
            // ----------------------------------------------------------------
            // 3. Tentar criar ClonedVoiceTtsEngine
            // ----------------------------------------------------------------
            return try {
                val engine = ClonedVoiceTtsEngine(
                    context        = context,
                    cacheManager   = cacheManager,
                    voiceSamplePath = voiceSamplePath,
                    modelDir       = modelDir
                )
                Log.i(TAG, "ClonedVoiceTtsEngine criado com sucesso.")
                engine
            } catch (e: UnsatisfiedLinkError) {
                Log.w(
                    TAG,
                    "UnsatisfiedLinkError ao criar ClonedVoiceTtsEngine: ${e.message}. " +
                    "Revertendo para SystemDefaultTtsEngine."
                )
                buildSystemDefault(context, cacheManager)
            } catch (e: Exception) {
                Log.w(
                    TAG,
                    "Exceção ao criar ClonedVoiceTtsEngine: ${e.message}. " +
                    "Revertendo para SystemDefaultTtsEngine.",
                    e
                )
                buildSystemDefault(context, cacheManager)
            }
        }

        // ----------------------------------------------------------------
        // 4. Fallback padrão
        // ----------------------------------------------------------------
        Log.i(TAG, "Condições para voz clonada não atendidas. Usando SystemDefaultTtsEngine.")
        return buildSystemDefault(context, cacheManager)
    }

    /**
     * Retorna a lista de arquivos de modelo obrigatórios que devem existir em
     * `[Context.filesDir]/models/` para que [ClonedVoiceTtsEngine] seja inicializado.
     *
     * TODO: Substituir pelos nomes reais dos arquivos .onnx do modelo escolhido
     *       (ex: vits-vctk, Matcha-TTS, VITS pt_BR, YourTTS, etc.).
     *
     * Exemplos típicos para sherpa-onnx:
     *   - "model.onnx"            -> modelo principal de síntese (encoder + decoder)
     *   - "tokens.txt"            -> vocabulário de tokens
     *   - "lexicon.txt"           -> léxico fonético (opcional, dependendo do modelo)
     *   - "speaker_embedding.bin" -> embedding do locutor (para modelos multi-speaker)
     */
    fun getRequiredModelFiles(): List<String> = listOf(
        "model.onnx",   // TODO: nome real do arquivo do modelo principal
        "tokens.txt"    // TODO: nome real do arquivo de tokens
        // TODO: adicionar outros arquivos necessários conforme o modelo escolhido
    )

    // ----------------------------------------------------------------
    // Helpers privados
    // ----------------------------------------------------------------

    private fun buildSystemDefault(
        context: Context,
        cacheManager: AudioCacheManager
    ): SystemDefaultTtsEngine {
        return SystemDefaultTtsEngine(context, cacheManager)
    }
}
