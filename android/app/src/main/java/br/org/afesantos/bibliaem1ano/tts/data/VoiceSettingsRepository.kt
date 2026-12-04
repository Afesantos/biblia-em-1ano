package br.org.afesantos.bibliaem1ano.tts.data

import android.content.Context
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.floatPreferencesKey
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

private val Context.dataStore by preferencesDataStore(name = "voice_settings")

class VoiceSettingsRepository(private val context: Context) {

    companion object {
        private val KEY_IS_CUSTOM_VOICE_ENABLED = booleanPreferencesKey("isCustomVoiceEnabled")
        private val KEY_VOICE_SAMPLE_PATH = stringPreferencesKey("voiceSamplePath")
        private val KEY_SPEECH_RATE = floatPreferencesKey("speechRate")
        private val KEY_IS_MODEL_DOWNLOADED = booleanPreferencesKey("isModelDownloaded")
    }

    val voiceSettingsFlow: Flow<VoiceSettings> = context.dataStore.data.map { prefs ->
        VoiceSettings(
            isCustomVoiceEnabled = prefs[KEY_IS_CUSTOM_VOICE_ENABLED] ?: false,
            voiceSamplePath = prefs[KEY_VOICE_SAMPLE_PATH],
            speechRate = prefs[KEY_SPEECH_RATE] ?: 1.0f,
            isModelDownloaded = prefs[KEY_IS_MODEL_DOWNLOADED] ?: false
        )
    }

    suspend fun setCustomVoiceEnabled(enabled: Boolean) {
        context.dataStore.edit { prefs ->
            prefs[KEY_IS_CUSTOM_VOICE_ENABLED] = enabled
        }
    }

    suspend fun setVoiceSamplePath(path: String?) {
        context.dataStore.edit { prefs ->
            if (path != null) {
                prefs[KEY_VOICE_SAMPLE_PATH] = path
            } else {
                prefs.remove(KEY_VOICE_SAMPLE_PATH)
            }
        }
    }

    suspend fun setSpeechRate(rate: Float) {
        context.dataStore.edit { prefs ->
            prefs[KEY_SPEECH_RATE] = rate
        }
    }

    suspend fun setModelDownloaded(downloaded: Boolean) {
        context.dataStore.edit { prefs ->
            prefs[KEY_IS_MODEL_DOWNLOADED] = downloaded
        }
    }

    suspend fun updateAll(settings: VoiceSettings) {
        context.dataStore.edit { prefs ->
            prefs[KEY_IS_CUSTOM_VOICE_ENABLED] = settings.isCustomVoiceEnabled
            if (settings.voiceSamplePath != null) {
                prefs[KEY_VOICE_SAMPLE_PATH] = settings.voiceSamplePath
            } else {
                prefs.remove(KEY_VOICE_SAMPLE_PATH)
            }
            prefs[KEY_SPEECH_RATE] = settings.speechRate
            prefs[KEY_IS_MODEL_DOWNLOADED] = settings.isModelDownloaded
        }
    }
}
