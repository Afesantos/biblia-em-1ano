package br.org.afesantos.bibliaem1ano.tts.ui

import android.Manifest
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Mic
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material.icons.filled.Stop
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import com.google.accompanist.permissions.ExperimentalPermissionsApi
import com.google.accompanist.permissions.isGranted
import com.google.accompanist.permissions.rememberPermissionState
import com.google.accompanist.permissions.shouldShowRationale
import kotlinx.coroutines.delay

// ── App colour tokens ──────────────────────────────────────────────────────────
private val NavyPrimary  = Color(0xFF0D2C54)
private val GoldAccent   = Color(0xFFF59E0B)
private val ErrorRed     = Color(0xFFDC2626)
private val SuccessGreen = Color(0xFF16A34A)

// ── Entry point ───────────────────────────────────────────────────────────────
@Composable
fun VoiceSetupDialog(
    viewModel: VoiceSetupViewModel,
    onDismiss: () -> Unit
) {
    Dialog(
        onDismissRequest = {
            viewModel.reset()
            onDismiss()
        },
        properties = DialogProperties(usePlatformDefaultWidth = false)
    ) {
        VoiceSetupScreen(viewModel = viewModel, onDismiss = onDismiss)
    }
}

@OptIn(ExperimentalPermissionsApi::class, ExperimentalMaterial3Api::class)
@Composable
fun VoiceSetupScreen(
    viewModel: VoiceSetupViewModel,
    onDismiss: () -> Unit
) {
    val context = LocalContext.current
    val uiState by viewModel.uiState.collectAsState()

    // ── Permission ────────────────────────────────────────────────────────────
    val micPermission = rememberPermissionState(Manifest.permission.RECORD_AUDIO)

    // Auto-dismiss on Saved after 2s
    LaunchedEffect(uiState) {
        if (uiState is VoiceSetupState.Saved) {
            delay(2000)
            onDismiss()
        }
    }

    Scaffold(
        topBar = {
            TopAppBar(
                title = {
                    Text(
                        text = "Minha Voz",
                        color = Color.White,
                        fontWeight = FontWeight.SemiBold
                    )
                },
                navigationIcon = {
                    IconButton(onClick = {
                        viewModel.reset()
                        onDismiss()
                    }) {
                        Icon(
                            imageVector = Icons.Default.Close,
                            contentDescription = "Fechar",
                            tint = Color.White
                        )
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(containerColor = NavyPrimary)
            )
        },
        containerColor = Color(0xFFF8FAFC)
    ) { innerPadding ->
        Column(
            modifier = Modifier
                .padding(innerPadding)
                .padding(horizontal = 16.dp, vertical = 12.dp)
                .verticalScroll(rememberScrollState()),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {

            // ── Calibration card ─────────────────────────────────────────────
            CalibrationCard(text = viewModel.calibrationText)

            // ── Waveform / status indicator ──────────────────────────────────
            WaveformIndicator(isRecording = uiState is VoiceSetupState.Recording)

            // ── Duration counter ─────────────────────────────────────────────
            if (uiState is VoiceSetupState.Recording) {
                val secs = (uiState as VoiceSetupState.Recording).durationSeconds
                Text(
                    text = "${secs}s / mín. 10s",
                    modifier = Modifier.fillMaxWidth(),
                    textAlign = TextAlign.Center,
                    fontSize = 18.sp,
                    fontWeight = FontWeight.Medium,
                    color = NavyPrimary
                )
            }

            // ── State messages ───────────────────────────────────────────────
            when (val state = uiState) {
                is VoiceSetupState.ValidationError -> ErrorCard(state.message)
                is VoiceSetupState.ReadyToSave     -> SuccessCard("Amostra válida! Clique em Salvar.")
                is VoiceSetupState.Saved           -> SuccessCard("✓ Voz salva com sucesso!")
                is VoiceSetupState.Validating      -> {
                    Row(
                        horizontalArrangement = Arrangement.Center,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        CircularProgressIndicator(color = NavyPrimary)
                        Spacer(Modifier.size(8.dp))
                        Text("Validando amostra…", color = NavyPrimary)
                    }
                }
                is VoiceSetupState.Saving -> {
                    Row(
                        horizontalArrangement = Arrangement.Center,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        CircularProgressIndicator(color = NavyPrimary)
                        Spacer(Modifier.size(8.dp))
                        Text("Salvando…", color = NavyPrimary)
                    }
                }
                else -> Unit
            }

            // ── Permission rationale ─────────────────────────────────────────
            if (!micPermission.status.isGranted && micPermission.status.shouldShowRationale) {
                Card(
                    colors = CardDefaults.cardColors(containerColor = Color(0xFFFEF3C7))
                ) {
                    Text(
                        text = "O microfone é necessário para gravar sua voz.",
                        modifier = Modifier.padding(12.dp),
                        color = Color(0xFF92400E)
                    )
                }
            }

            // ── Button row ───────────────────────────────────────────────────
            ButtonRow(
                uiState = uiState,
                onRecord = {
                    if (micPermission.status.isGranted) {
                        viewModel.startRecording(context)
                    } else {
                        micPermission.launchPermissionRequest()
                    }
                },
                onStop    = { viewModel.stopRecording() },
                onListen  = { viewModel.playbackSample() },
                onReset   = { viewModel.reset() },
                onSave    = {
                    viewModel.saveVoice(context, br.org.afesantos.bibliaem1ano.tts.data.VoiceSettingsRepository(context))
                }
            )
        }
    }
}

// ── Sub-composables ───────────────────────────────────────────────────────────

@Composable
private fun CalibrationCard(text: String) {
    Card(
        shape = RoundedCornerShape(12.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
        modifier = Modifier.fillMaxWidth()
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Text(
                text = "Leia o texto abaixo em voz alta:",
                fontWeight = FontWeight.SemiBold,
                fontSize = 13.sp,
                color = Color(0xFF6B7280),
                modifier = Modifier.padding(bottom = 8.dp)
            )
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(140.dp)
                    .verticalScroll(rememberScrollState())
            ) {
                Text(
                    text = text,
                    fontSize = 15.sp,
                    lineHeight = 24.sp,
                    fontStyle = FontStyle.Italic,
                    color = Color(0xFF1F2937)
                )
            }
        }
    }
}

@Composable
private fun WaveformIndicator(isRecording: Boolean) {
    val infiniteTransition = rememberInfiniteTransition(label = "pulse")
    val scale by infiniteTransition.animateFloat(
        initialValue = 0.6f,
        targetValue  = 1.0f,
        animationSpec = infiniteRepeatable(
            animation  = tween(700, easing = FastOutSlowInEasing),
            repeatMode = RepeatMode.Reverse
        ),
        label = "pulseScale"
    )

    Box(
        contentAlignment = Alignment.Center,
        modifier = Modifier
            .fillMaxWidth()
            .height(120.dp)
    ) {
        Canvas(modifier = Modifier.size(100.dp)) {
            val radius = size.minDimension / 2f
            val cx = center.x
            val cy = center.y

            // Outer pulse ring (only when recording)
            if (isRecording) {
                drawCircle(
                    color  = ErrorRed.copy(alpha = 0.25f * scale),
                    radius = radius * (0.8f + 0.4f * scale),
                    center = Offset(cx, cy)
                )
            }
            // Main circle
            drawCircle(
                brush = Brush.radialGradient(
                    colors = if (isRecording)
                        listOf(ErrorRed, Color(0xFF7F1D1D))
                    else
                        listOf(NavyPrimary, Color(0xFF0F172A)),
                    center = Offset(cx, cy),
                    radius = radius
                ),
                radius = radius,
                center = Offset(cx, cy)
            )
        }

        Icon(
            imageVector = if (isRecording) Icons.Default.Stop else Icons.Default.Mic,
            contentDescription = null,
            tint = Color.White,
            modifier = Modifier.size(36.dp)
        )
    }
}

@Composable
private fun ButtonRow(
    uiState: VoiceSetupState,
    onRecord: () -> Unit,
    onStop:   () -> Unit,
    onListen: () -> Unit,
    onReset:  () -> Unit,
    onSave:   () -> Unit
) {
    val isRecording    = uiState is VoiceSetupState.Recording
    val isPlayingBack  = uiState is VoiceSetupState.PlayingBack
    val isReadyToSave  = uiState is VoiceSetupState.ReadyToSave
    val isBusy         = uiState is VoiceSetupState.Validating ||
                         uiState is VoiceSetupState.Saving     ||
                         uiState is VoiceSetupState.Saved

    Row(
        horizontalArrangement = Arrangement.spacedBy(8.dp, Alignment.CenterHorizontally),
        modifier = Modifier.fillMaxWidth()
    ) {
        // Gravar
        ActionButton(
            label   = "Gravar",
            icon    = Icons.Default.Mic,
            color   = SuccessGreen,
            enabled = !isRecording && !isPlayingBack && !isBusy,
            onClick  = onRecord
        )
        // Parar
        ActionButton(
            label   = "Parar",
            icon    = Icons.Default.Stop,
            color   = ErrorRed,
            enabled = isRecording,
            onClick  = onStop
        )
        // Ouvir
        ActionButton(
            label   = "Ouvir",
            icon    = Icons.Default.PlayArrow,
            color   = GoldAccent,
            enabled = isReadyToSave && !isPlayingBack,
            onClick  = onListen
        )
        // Regravar
        ActionButton(
            label   = "Regravar",
            icon    = Icons.Default.Refresh,
            color   = Color(0xFF6B7280),
            enabled = !isRecording && !isBusy,
            onClick  = onReset
        )
        // Salvar
        ActionButton(
            label   = "Salvar",
            icon    = Icons.Default.Check,
            color   = NavyPrimary,
            enabled = isReadyToSave,
            onClick  = onSave
        )
    }
}

@Composable
private fun ActionButton(
    label: String,
    icon: androidx.compose.ui.graphics.vector.ImageVector,
    color: Color,
    enabled: Boolean,
    onClick: () -> Unit
) {
    Button(
        onClick  = onClick,
        enabled  = enabled,
        colors   = ButtonDefaults.buttonColors(containerColor = color),
        shape    = RoundedCornerShape(10.dp),
        modifier = Modifier.height(56.dp)
    ) {
        Column(horizontalAlignment = Alignment.CenterHorizontally) {
            Icon(icon, contentDescription = label, modifier = Modifier.size(20.dp))
            Text(label, fontSize = 10.sp)
        }
    }
}

@Composable
private fun ErrorCard(message: String) {
    Card(
        shape  = RoundedCornerShape(10.dp),
        colors = CardDefaults.cardColors(containerColor = Color(0xFFFEE2E2)),
        modifier = Modifier.fillMaxWidth()
    ) {
        Text(
            text     = "⚠ $message",
            color    = ErrorRed,
            modifier = Modifier.padding(12.dp),
            fontSize  = 14.sp
        )
    }
}

@Composable
private fun SuccessCard(message: String) {
    Card(
        shape  = RoundedCornerShape(10.dp),
        colors = CardDefaults.cardColors(containerColor = Color(0xFFDCFCE7)),
        modifier = Modifier.fillMaxWidth()
    ) {
        Text(
            text     = "✓ $message",
            color    = SuccessGreen,
            modifier = Modifier.padding(12.dp),
            fontSize  = 14.sp,
            fontWeight = FontWeight.Medium
        )
    }
}
