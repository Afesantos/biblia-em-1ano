package br.org.afesantos.bibliaem1ano;

import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.view.Window;
import android.webkit.JavascriptInterface;
import androidx.core.splashscreen.SplashScreen;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import androidx.core.view.ViewCompat;
import com.getcapacitor.BridgeActivity;
import org.json.JSONArray;
import org.json.JSONObject;
import java.util.Locale;
import java.util.Set;
import java.io.File;
import java.io.FileOutputStream;
import android.util.Base64;

public class MainActivity extends BridgeActivity {

    private WindowInsetsControllerCompat insetsController;
    private TextToSpeech tts;
    private boolean ttsReady = false;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        SplashScreen.installSplashScreen(this);
        super.onCreate(savedInstanceState);

        showSystemStatusBar();
        initNativeTTS();
        setupJavascriptBridge();
    }

    private void initNativeTTS() {
        tts = new TextToSpeech(this, status -> {
            if (status == TextToSpeech.SUCCESS) {
                int result = tts.setLanguage(new Locale("pt", "BR"));
                if (result != TextToSpeech.LANG_MISSING_DATA && result != TextToSpeech.LANG_NOT_SUPPORTED) {
                    ttsReady = true;
                } else {
                    tts.setLanguage(Locale.getDefault());
                    ttsReady = true;
                }

                tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                    @Override
                    public void onStart(String utteranceId) {
                        runOnUiThread(() -> {
                            if (getBridge() != null && getBridge().getWebView() != null) {
                                getBridge().getWebView().evaluateJavascript("if(window.onAndroidTTSStart) window.onAndroidTTSStart('" + utteranceId + "');", null);
                            }
                        });
                    }

                    @Override
                    public void onDone(String utteranceId) {
                        runOnUiThread(() -> {
                            if (getBridge() != null && getBridge().getWebView() != null) {
                                getBridge().getWebView().evaluateJavascript("if(window.onAndroidTTSDone) window.onAndroidTTSDone('" + utteranceId + "');", null);
                            }
                        });
                    }

                    @Override
                    public void onError(String utteranceId) {
                        runOnUiThread(() -> {
                            if (getBridge() != null && getBridge().getWebView() != null) {
                                getBridge().getWebView().evaluateJavascript("if(window.onAndroidTTSError) window.onAndroidTTSError('" + utteranceId + "');", null);
                            }
                        });
                    }
                });
            }
        });
    }

    @Override
    public void onDestroy() {
        if (tts != null) {
            tts.stop();
            tts.shutdown();
        }
        super.onDestroy();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            showSystemStatusBar();
        }
    }

    private void showSystemStatusBar() {
        Window window = getWindow();
        WindowCompat.setDecorFitsSystemWindows(window, false);
        window.setStatusBarColor(Color.TRANSPARENT);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            window.setStatusBarContrastEnforced(false);
        }

        insetsController = new WindowInsetsControllerCompat(window, window.getDecorView());
        insetsController.setSystemBarsBehavior(
            WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        );
        insetsController.show(WindowInsetsCompat.Type.statusBars());
        insetsController.hide(WindowInsetsCompat.Type.navigationBars());
        insetsController.setAppearanceLightStatusBars(true);
    }

    private void setupJavascriptBridge() {
        if (getBridge() != null && getBridge().getWebView() != null) {
            getBridge().getWebView().addJavascriptInterface(new Object() {
                @JavascriptInterface
                public float getStatusBarInsetDp() {
                    int insetPx = 0;
                    WindowInsetsCompat rootInsets = ViewCompat.getRootWindowInsets(getWindow().getDecorView());
                    if (rootInsets != null) {
                        insetPx = rootInsets.getInsets(WindowInsetsCompat.Type.statusBars()).top;
                    }
                    if (insetPx == 0) {
                        int resourceId = getResources().getIdentifier("status_bar_height", "dimen", "android");
                        if (resourceId != 0) {
                            insetPx = getResources().getDimensionPixelSize(resourceId);
                        }
                    }
                    return insetPx / getResources().getDisplayMetrics().density;
                }

                @JavascriptInterface
                public void setDarkIcons(final boolean dark) {
                    runOnUiThread(() -> {
                        if (insetsController != null) {
                            insetsController.setAppearanceLightStatusBars(dark);
                        }
                    });
                }
            }, "AndroidStatusBar");

            getBridge().getWebView().addJavascriptInterface(new Object() {
                @JavascriptInterface
                public boolean isTTSAvailable() {
                    return ttsReady;
                }

                @JavascriptInterface
                public String getVoicesJson() {
                    if (ttsReady && tts != null) {
                        try {
                            JSONArray arr = new JSONArray();
                            Set<Voice> voices = tts.getVoices();
                            if (voices != null) {
                                String[] nomesFem = {"Helena", "Sofia", "Clara", "Beatriz", "Mariana", "Letícia", "Camila", "Larissa"};
                                String[] nomesMasc = {"Gabriel", "Mateus", "Lucas", "Samuel", "Davi", "Felipe", "Thiago", "Gustavo"};

                                int femIdx = 0;
                                int mascIdx = 0;
                                int genIdx = 0;

                                for (Voice v : voices) {
                                    if (v.getLocale() != null) {
                                        String loc = v.getLocale().toString().toLowerCase();
                                        String lang = v.getLocale().getLanguage().toLowerCase();
                                        String country = v.getLocale().getCountry().toLowerCase();

                                        // Filtra estritamente Português do Brasil (pt-BR / pt_BR)
                                        if (lang.equals("pt") && (country.equals("br") || loc.contains("br"))) {
                                            JSONObject obj = new JSONObject();
                                            obj.put("id", v.getName());

                                            String raw = v.getName().toLowerCase();
                                            boolean isFemale = raw.contains("female") || raw.contains("-f-") || raw.contains("f00")
                                                    || raw.contains("jab") || raw.contains("yef") || raw.contains("afs")
                                                    || raw.contains("fis") || raw.contains("iii") || raw.contains("network-f")
                                                    || raw.contains("pt-br-x-a") || raw.contains("pt-br-x-c") || raw.contains("pt-br-x-e");

                                            boolean isMale = raw.contains("male") || raw.contains("-m-") || raw.contains("m00")
                                                    || raw.contains("jef") || raw.contains("ptd") || raw.contains("sfs")
                                                    || raw.contains("network-m") || raw.contains("pt-br-x-b") || raw.contains("pt-br-x-d");

                                            String friendlyName = "";
                                            if (isFemale && !isMale) {
                                                String nome = nomesFem[femIdx % nomesFem.length];
                                                femIdx++;
                                                friendlyName = "Voz de " + nome;
                                            } else if (isMale) {
                                                String nome = nomesMasc[mascIdx % nomesMasc.length];
                                                mascIdx++;
                                                friendlyName = "Voz de " + nome;
                                            } else {
                                                if (raw.endsWith("a") || raw.contains("femin") || (genIdx % 2 == 0)) {
                                                    String nome = nomesFem[femIdx % nomesFem.length];
                                                    femIdx++;
                                                    friendlyName = "Voz de " + nome;
                                                } else {
                                                    String nome = nomesMasc[mascIdx % nomesMasc.length];
                                                    mascIdx++;
                                                    friendlyName = "Voz de " + nome;
                                                }
                                                genIdx++;
                                            }

                                            obj.put("name", friendlyName);
                                            arr.put(obj);
                                        }
                                    }
                                }
                            }
                            return arr.toString();
                        } catch (Exception e) {
                            return "[]";
                        }
                    }
                    return "[]";
                }

                @JavascriptInterface
                public boolean setVoice(final String voiceId) {
                    if (ttsReady && tts != null && voiceId != null && !voiceId.isEmpty()) {
                        try {
                            Set<Voice> voices = tts.getVoices();
                            if (voices != null) {
                                for (Voice v : voices) {
                                    if (v.getName().equalsIgnoreCase(voiceId)) {
                                        tts.setVoice(v);
                                        return true;
                                    }
                                }
                            }
                        } catch (Exception e) {}
                    }
                    return false;
                }

                private float currentSpeechRate = 0.95f;
                private float currentPitch = 1.0f;

                @JavascriptInterface
                public void setSpeed(final float speed) {
                    if (speed >= 0.5f && speed <= 2.5f) {
                        currentSpeechRate = speed * 0.95f;
                        if (tts != null) {
                            tts.setSpeechRate(currentSpeechRate);
                        }
                    }
                }

                @JavascriptInterface
                public void setPitch(final float pitch) {
                    if (pitch >= 0.5f && pitch <= 2.0f) {
                        currentPitch = pitch;
                        if (tts != null) {
                            tts.setPitch(currentPitch);
                        }
                    }
                }

                @JavascriptInterface
                public boolean speak(final String text, final String utterId) {
                    if (ttsReady && tts != null) {
                        tts.setSpeechRate(currentSpeechRate);
                        tts.setPitch(currentPitch);
                        Bundle params = new Bundle();
                        params.putString(TextToSpeech.Engine.KEY_PARAM_UTTERANCE_ID, utterId);
                        int res = tts.speak(text, TextToSpeech.QUEUE_FLUSH, params, utterId);
                        return res == TextToSpeech.SUCCESS;
                    }
                    return false;
                }

                @JavascriptInterface
                public void stop() {
                    if (tts != null) {
                        tts.stop();
                    }
                }
            }, "AndroidTTS");

            getBridge().getWebView().addJavascriptInterface(new Object() {
                @JavascriptInterface
                public boolean saveVoiceSample(final String base64Wav) {
                    if (base64Wav == null || base64Wav.isEmpty()) return false;
                    try {
                        byte[] audioBytes = Base64.decode(base64Wav, Base64.DEFAULT);
                        File file = new File(getFilesDir(), "voice_sample.wav");
                        try (FileOutputStream fos = new FileOutputStream(file)) {
                            fos.write(audioBytes);
                            fos.flush();
                        }
                        return true;
                    } catch (Exception e) {
                        return false;
                    }
                }

                @JavascriptInterface
                public boolean hasVoiceSample() {
                    File file = new File(getFilesDir(), "voice_sample.wav");
                    return file.exists() && file.length() > 44;
                }

                @JavascriptInterface
                public String getVoiceSamplePath() {
                    File file = new File(getFilesDir(), "voice_sample.wav");
                    return file.exists() ? file.getAbsolutePath() : "";
                }

                @JavascriptInterface
                public boolean deleteVoiceSample() {
                    File file = new File(getFilesDir(), "voice_sample.wav");
                    return !file.exists() || file.delete();
                }
            }, "AndroidVoiceCapture");

            getBridge().getWebView().addJavascriptInterface(new Object() {
                @JavascriptInterface
                public void openVoiceSetup() {
                    runOnUiThread(() -> {
                        if (getBridge() != null && getBridge().getWebView() != null) {
                            getBridge().getWebView().evaluateJavascript("if (typeof abrirCalibracaoMinhaVoz === 'function') abrirCalibracaoMinhaVoz();", null);
                        }
                    });
                }

                @JavascriptInterface
                public boolean hasCustomVoice() {
                    File file = new File(getFilesDir(), "voice_sample.wav");
                    return file.exists() && file.length() > 44;
                }
            }, "BibleTts");
        }
    }
}
