package br.org.afesantos.bibliaem1ano.tts.player

/** Representa um versículo individual para síntese. */
data class BibleVerse(
    val index: Int,
    val verseKey: String,  // ex: "genesis_1_1"
    val rawText: String,
    val displayText: String
)

/** Utilitário para dividir o texto de um capítulo em lista de versículos. */
object VerseQueue {
    /**
     * Divide [chapterText] em versículos usando numeração inline.
     * Espera formato como: "1 No princípio... 2 A terra estava..."
     * [bookKey] e [chapter] são usados para gerar o verseKey.
     */
    fun split(chapterText: String, bookKey: String, chapter: Int): List<BibleVerse> {
        // Regex para detectar números de versículo no início ou após ponto/nova linha
        val versePattern = Regex("""(?m)(?:^|\n)\s*(\d+)\s+""")
        val matches = versePattern.findAll(chapterText).toList()
        if (matches.isEmpty()) {
            return listOf(BibleVerse(0, "${bookKey}_${chapter}_1", chapterText.trim(), chapterText.trim()))
        }
        val verses = mutableListOf<BibleVerse>()
        for (i in matches.indices) {
            val num = matches[i].groupValues[1].toIntOrNull() ?: (i + 1)
            val start = matches[i].range.last + 1
            val end = if (i + 1 < matches.size) matches[i + 1].range.first else chapterText.length
            val text = chapterText.substring(start, end).trim()
            if (text.isNotBlank()) {
                verses.add(BibleVerse(
                    index = i,
                    verseKey = "${bookKey}_${chapter}_${num}",
                    rawText = text,
                    displayText = "$num $text"
                ))
            }
        }
        return verses
    }
}
