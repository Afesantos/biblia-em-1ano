package br.org.afesantos.bibliaem1ano.tts.engine

import android.content.Context
import android.net.Uri
import android.util.Log
import br.org.afesantos.bibliaem1ano.tts.data.AudioCacheManager
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import java.io.File
import java.io.FileOutputStream
import java.io.RandomAccessFile
import java.nio.ByteBuffer
import java.nio.ByteOrder

/**
 * Motor TTS baseado em clonagem de voz via sherpa-onnx (JNI).
 * Utiliza um modelo ONNX e uma amostra de voz para sintetizar áudio com voz personalizada.
 *
 * @param context          Contexto da aplicação.
 * @param cacheManager     Gerenciador de cache de áudio.
 * @param voiceSamplePath  Caminho para o arquivo de amostra de voz do usuário (.wav).
 * @param modelDir         Diretório contendo os arquivos .onnx e tokens.txt do modelo.
 */
class ClonedVoiceTtsEngine(
    private val context: Context,
    private val cacheManager: AudioCacheManager,
    private val voiceSamplePath: String,
    private val modelDir: File
) : BibleTtsEngine {

    private val tag = "ClonedVoiceTtsEngine"

    companion object {
        private const val NATIVE_LIB_NAME = "sherpa-onnx"
        private const val SAMPLE_RATE = 16000

        /**
         * Inicializa o motor nativo sherpa-onnx.
         *
         * @param modelPath       Caminho completo para o arquivo .onnx do modelo TTS.
         * @param tokensPath      Caminho completo para o arquivo tokens.txt.
         * @param voiceSamplePath Caminho completo para o arquivo de amostra de voz (.wav).
         * @param sampleRate      Taxa de amostragem em Hz (geralmente 16000 ou 22050).
         * @return Handle nativo (ponteiro opaco). Retorna 0 ou -1 em caso de falha.
         */
        @JvmStatic
        external fun nativeInit(
            modelPath: String,
            tokensPath: String,
            voiceSamplePath: String,
            sampleRate: Int
        ): Long

        /**
         * Sintetiza texto usando o handle nativo previamente criado.
         *
         * @param handle     Handle nativo retornado por [nativeInit].
         * @param text       Texto a ser sintetizado.
         * @param speechRate Taxa de fala (0.5 a 2.0).
         * @return Array de amostras PCM float32, ou null em caso de falha.
         */
        @JvmStatic
        external fun nativeSynthesize(handle: Long, text: String, speechRate: Float): FloatArray?

        /**
         * Libera o motor nativo e todos os recursos associados.
         *
         * @param handle Handle nativo retornado por [nativeInit].
         */
        @JvmStatic
        external fun nativeRelease(handle: Long)
    }

    override var speechRate: Float = 1.0f
        set(value) { field = value.coerceIn(0.5f, 2.0f) }

    // Handle para o contexto nativo sherpa-onnx. -1L indica que JNI não está disponível.
    private var nativeHandle: Long = -1L

    // Flag indicando se a biblioteca nativa foi carregada com sucesso.
    private var nativeLibAvailable: Boolean = false

    init {
        // Tentar carregar a biblioteca nativa sherpa-onnx
        try {
            System.loadLibrary(NATIVE_LIB_NAME)
            nativeLibAvailable = true
            Log.i(tag, "Biblioteca nativa '$NATIVE_LIB_NAME' carregada com sucesso.")
            initNativeEngine()
        } catch (e: UnsatisfiedLinkError) {
            Log.e(tag, "Falha ao carregar '$NATIVE_LIB_NAME': ${e.message}. Voz clonada indisponível.")
            nativeHandle = -1L
            nativeLibAvailable = false
        } catch (e: SecurityException) {
            Log.e(tag, "Permissão negada ao carregar '$NATIVE_LIB_NAME': ${e.message}")
            nativeHandle = -1L
            nativeLibAvailable = false
        }
    }

    /**
     * Inicializa o handle nativo com os caminhos dos modelos.
     * Requer que [nativeLibAvailable] seja true.
     */
    private fun initNativeEngine() {
        // TODO: Ajustar os nomes dos arquivos .onnx conforme o modelo escolhido.
        // Exemplos comuns para sherpa-onnx VITS / Matcha-TTS com pt_BR:
        //   model.onnx       -> modelo principal de síntese
        //   tokens.txt       -> vocabulário de tokens do modelo
        val modelPath  = File(modelDir, "model.onnx").absolutePath   // TODO: nome real do modelo
        val tokensPath = File(modelDir, "tokens.txt").absolutePath   // TODO: nome real do tokens

        val modelFile  = File(modelPath)
        val tokensFile = File(tokensPath)

        if (!modelFile.exists()) {
            Log.e(tag, "Arquivo de modelo não encontrado: $modelPath")
            nativeHandle = -1L
            return
        }
        if (!tokensFile.exists()) {
            Log.e(tag, "Arquivo de tokens não encontrado: $tokensPath")
            nativeHandle = -1L
            return
        }
        if (!File(voiceSamplePath).exists()) {
            Log.e(tag, "Amostra de voz não encontrada: $voiceSamplePath")
            nativeHandle = -1L
            return
        }

        nativeHandle = nativeInit(modelPath, tokensPath, voiceSamplePath, SAMPLE_RATE)

        if (nativeHandle <= 0L) {
            Log.e(tag, "nativeInit retornou handle inválido ($nativeHandle). Voz clonada indisponível.")
            nativeHandle = -1L
        } else {
            Log.i(tag, "Motor nativo inicializado. Handle=$nativeHandle")
        }
    }

    /**
     * Sintetiza [text] para o verso [verseKey] usando a voz clonada.
     * Verifica o cache primeiro. Se não encontrado, invoca o JNI em [Dispatchers.IO],
     * converte o FloatArray para WAV PCM 16-bit mono 16 kHz e salva no cache.
     *
     * Se a biblioteca nativa não estiver disponível, retorna [Result.failure].
     *
     * @return [Result.success] com a URI do áudio gerado, ou [Result.failure] em caso de erro.
     */
    override suspend fun synthesize(text: String, verseKey: String): Result<Uri> {
        // 1. Verificar se JNI está disponível
        if (!nativeLibAvailable || nativeHandle == -1L) {
            return Result.failure(
                UnsatisfiedLinkError("Biblioteca nativa sherpa-onnx não disponível ou não inicializada.")
            )
        }

        // 2. Verificar cache
        val cached = cacheManager.get(verseKey)
        if (cached != null) {
            Log.d(tag, "Cache hit para: $verseKey")
            return Result.success(Uri.fromFile(cached))
        }

        // 3. Sintetizar via JNI em Dispatchers.IO
        return withContext(Dispatchers.IO) {
            try {
                val samples: FloatArray? = nativeSynthesize(nativeHandle, text, speechRate)

                if (samples == null || samples.isEmpty()) {
                    return@withContext Result.failure<Uri>(
                        RuntimeException("nativeSynthesize retornou null ou array vazio para verseKey=$verseKey")
                    )
                }

                // 4. Converter FloatArray -> WAV e salvar no cache
                val outputFile = cacheManager.getOrCreateFile(verseKey)
                writeWavFile(samples, outputFile, SAMPLE_RATE)
                cacheManager.put(verseKey, outputFile)

                Log.d(tag, "Síntese concluída para '$verseKey'. Arquivo: ${outputFile.absolutePath}")
                Result.success(Uri.fromFile(outputFile))

            } catch (e: Exception) {
                Log.e(tag, "Erro durante nativeSynthesize para verseKey=$verseKey: ${e.message}", e)
                Result.failure(e)
            }
        }
    }

    /**
     * Escreve amostras PCM float32 num arquivo WAV com cabeçalho RIFF padrão.
     * Formato de saída: PCM 16-bit, mono, [sampleRate] Hz.
     *
     * @param floatArray Array de amostras no intervalo [-1.0, 1.0].
     * @param file       Arquivo de destino (criado ou sobrescrito).
     * @param sampleRate Taxa de amostragem em Hz (padrão: 16000).
     */
    private fun writeWavFile(floatArray: FloatArray, file: File, sampleRate: Int = 16000) {
        val numChannels  = 1
        val bitsPerSample = 16
        val byteRate      = sampleRate * numChannels * bitsPerSample / 8
        val blockAlign    = numChannels * bitsPerSample / 8
        val dataSize      = floatArray.size * blockAlign
        val chunkSize     = 36 + dataSize  // tamanho total do RIFF chunk - 8 bytes

        FileOutputStream(file).use { fos ->
            // --- Cabeçalho RIFF WAV ---
            val header = ByteBuffer.allocate(44).order(ByteOrder.LITTLE_ENDIAN)

            // ChunkID: "RIFF"
            header.put('R'.code.toByte())
            header.put('I'.code.toByte())
            header.put('F'.code.toByte())
            header.put('F'.code.toByte())
            // ChunkSize
            header.putInt(chunkSize)
            // Format: "WAVE"
            header.put('W'.code.toByte())
            header.put('A'.code.toByte())
            header.put('V'.code.toByte())
            header.put('E'.code.toByte())
            // Subchunk1ID: "fmt "
            header.put('f'.code.toByte())
            header.put('m'.code.toByte())
            header.put('t'.code.toByte())
            header.put(' '.code.toByte())
            // Subchunk1Size: 16 para PCM
            header.putInt(16)
            // AudioFormat: PCM = 1
            header.putShort(1)
            // NumChannels
            header.putShort(numChannels.toShort())
            // SampleRate
            header.putInt(sampleRate)
            // ByteRate
            header.putInt(byteRate)
            // BlockAlign
            header.putShort(blockAlign.toShort())
            // BitsPerSample
            header.putShort(bitsPerSample.toShort())
            // Subchunk2ID: "data"
            header.put('d'.code.toByte())
            header.put('a'.code.toByte())
            header.put('t'.code.toByte())
            header.put('a'.code.toByte())
            // Subchunk2Size
            header.putInt(dataSize)

            fos.write(header.array())

            // --- Dados PCM 16-bit ---
            val pcmBuffer = ByteBuffer.allocate(floatArray.size * 2).order(ByteOrder.LITTLE_ENDIAN)
            for (sample in floatArray) {
                // Clamp e converter float [-1,1] -> Int16
                val pcm16 = (sample.coerceIn(-1.0f, 1.0f) * Short.MAX_VALUE).toInt().toShort()
                pcmBuffer.putShort(pcm16)
            }
            fos.write(pcmBuffer.array())
        }

        Log.d(tag, "WAV escrito: ${file.absolutePath} (${floatArray.size} amostras, ${sampleRate} Hz)")
    }

    /** Libera o motor nativo sherpa-onnx. */
    override fun release() {
        if (nativeLibAvailable && nativeHandle != -1L) {
            nativeRelease(nativeHandle)
            Log.d(tag, "Motor nativo sherpa-onnx liberado. Handle=$nativeHandle")
            nativeHandle = -1L
        }
    }
}
