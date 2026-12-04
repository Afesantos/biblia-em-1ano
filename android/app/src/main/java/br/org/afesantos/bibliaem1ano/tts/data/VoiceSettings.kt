package br.org.afesantos.bibliaem1ano.tts.data

data class VoiceSettings(
    val isCustomVoiceEnabled: Boolean = false,
    val voiceSamplePath: String? = null,
    val speechRate: Float = 1.0f,
    val isModelDownloaded: Boolean = false
)
