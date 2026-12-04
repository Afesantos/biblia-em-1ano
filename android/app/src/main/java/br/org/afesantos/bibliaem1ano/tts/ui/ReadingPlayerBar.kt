package br.org.afesantos.bibliaem1ano.tts.ui

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Pause
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.SkipNext
import androidx.compose.material.icons.filled.SkipPrevious
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

private val NavyDark = Color(0xFF0B192E)
private val NavyBlue = Color(0xFF1E3A8A)
private val GoldAccent = Color(0xFFF59E0B)

/**
 * Barra inferior em Jetpack Compose com controles completos de reprodução TTS versículo por versículo.
 * Sincronizada com o [ReadingPlayerViewModel] e com visual fiel ao app Bíblia em 1 Ano.
 */
@Composable
fun ReadingPlayerBar(
    viewModel: ReadingPlayerViewModel,
    modifier: Modifier = Modifier
) {
    val state by viewModel.uiState.collectAsState()

    val currentVerse = state.verses.getOrNull(state.currentVerseIndex)
    val totalVerses = state.verses.size
    val currentVerseNum = if (totalVerses > 0) state.currentVerseIndex + 1 else 0

    Column(
        modifier = modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(topStart = 18.dp, topEnd = 18.dp))
            .background(
                Brush.verticalGradient(
                    colors = listOf(NavyBlue, NavyDark)
                )
            )
            .padding(horizontal = 16.dp, vertical = 10.dp)
            .navigationBarsPadding(),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        // Prévia do texto do versículo atual
        if (currentVerse != null) {
            val previewText = currentVerse.rawText.take(65).let {
                if (currentVerse.rawText.length > 65) "$it..." else it
            }
            Text(
                text = "Versículo $currentVerseNum: \"$previewText\"",
                color = Color.White.copy(alpha = 0.85f),
                fontSize = 12.sp,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
                textAlign = TextAlign.Center,
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(bottom = 6.dp)
            )
        }

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            // Chip de velocidade de fala
            val speeds = listOf(0.75f, 1.0f, 1.25f, 1.5f, 2.0f)
            Surface(
                shape = RoundedCornerShape(16.dp),
                color = Color.White.copy(alpha = 0.15f),
                modifier = Modifier
                    .clip(RoundedCornerShape(16.dp))
                    .clickable {
                        val nextIdx = (speeds.indexOf(state.speechRate) + 1) % speeds.size
                        viewModel.setSpeed(speeds[nextIdx])
                    }
            ) {
                Text(
                    text = "${state.speechRate}×",
                    color = GoldAccent,
                    fontSize = 13.sp,
                    fontWeight = FontWeight.Bold,
                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp)
                )
            }

            // Grupo central: Anterior, Play/Pause/Loading, Próximo
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                // Versículo anterior
                IconButton(
                    onClick = { viewModel.prevVerse() },
                    enabled = state.currentVerseIndex > 0
                ) {
                    Icon(
                        imageVector = Icons.Default.SkipPrevious,
                        contentDescription = "Versículo Anterior",
                        tint = if (state.currentVerseIndex > 0) Color.White else Color.White.copy(alpha = 0.35f),
                        modifier = Modifier.size(28.dp)
                    )
                }

                // Botão central Play / Pause / Loading
                Box(
                    modifier = Modifier
                        .size(54.dp)
                        .clip(CircleShape)
                        .background(GoldAccent)
                        .clickable(enabled = !state.isLoading) {
                            if (state.isPlaying) {
                                viewModel.pause()
                            } else {
                                viewModel.play()
                            }
                        },
                    contentAlignment = Alignment.Center
                ) {
                    if (state.isLoading) {
                        CircularProgressIndicator(
                            color = NavyDark,
                            strokeWidth = 3.dp,
                            modifier = Modifier.size(26.dp)
                        )
                    } else {
                        Icon(
                            imageVector = if (state.isPlaying) Icons.Default.Pause else Icons.Default.PlayArrow,
                            contentDescription = if (state.isPlaying) "Pausar Leitura" else "Iniciar Leitura",
                            tint = NavyDark,
                            modifier = Modifier.size(32.dp)
                        )
                    }
                }

                // Próximo versículo
                IconButton(
                    onClick = { viewModel.nextVerse() },
                    enabled = state.currentVerseIndex < totalVerses - 1
                ) {
                    Icon(
                        imageVector = Icons.Default.SkipNext,
                        contentDescription = "Próximo Versículo",
                        tint = if (state.currentVerseIndex < totalVerses - 1) Color.White else Color.White.copy(alpha = 0.35f),
                        modifier = Modifier.size(28.dp)
                    )
                }
            }

            // Contador de versículo: "3 / 31"
            Surface(
                shape = RoundedCornerShape(16.dp),
                color = Color.White.copy(alpha = 0.15f)
            ) {
                Text(
                    text = "$currentVerseNum / $totalVerses",
                    color = Color.White,
                    fontSize = 12.sp,
                    fontWeight = FontWeight.SemiBold,
                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp)
                )
            }
        }

        // Mensagem de erro caso ocorra
        AnimatedVisibility(
            visible = state.error != null,
            enter = fadeIn(),
            exit = fadeOut()
        ) {
            state.error?.let { err ->
                Text(
                    text = err,
                    color = MaterialTheme.colorScheme.error,
                    fontSize = 11.sp,
                    textAlign = TextAlign.Center,
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(top = 4.dp)
                )
            }
        }
    }
}
