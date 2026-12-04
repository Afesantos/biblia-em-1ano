package br.org.afesantos.bibliaem1ano.tts.engine

import android.net.Uri

/** Interface principal do motor TTS da Bíblia. */
interface BibleTtsEngine {
    /** Sintetiza [text] para o verso identificado por [verseKey] (ex: "genesis_1_1").
     *  Retorna a URI do arquivo de áudio gerado ou em cache. */
    suspend fun synthesize(text: String, verseKey: String): Result<Uri>

    /** Libera recursos do motor (modelos carregados, TTS nativo, etc.). */
    fun release()

    /** Taxa de fala, entre 0.5 e 2.0. */
    var speechRate: Float
}
