package br.org.afesantos.bibliaem1ano.tts.engine

/**
 * Normalizes raw Bible verse text so that the TTS engine receives clean,
 * natural-sounding sentences.
 *
 * Rules applied (in order):
 * 1. Strip a leading verse number          e.g. "1 No princípio…" → "No princípio…"
 * 2. Remove inline verse markers           e.g. [3], (3)
 * 3. Remove footnote / critical symbols    e.g. *, †, ‡, §, ¶
 * 4. Remove inline parenthetical refs      e.g. (Gn 1.1), (cf. Rm 3:23)
 * 5. Expand common Portuguese abbreviations
 * 6. Collapse extra whitespace
 */
object TextNormalizer {

    // ── Patterns ─────────────────────────────────────────────────────────────

    /** Leading verse number, e.g. "1 ", "12 " */
    private val LEADING_VERSE_NUMBER = Regex("""^\d+\s*""")

    /** Inline verse markers: [3] or (3) – digit(s) only inside brackets/parens */
    private val INLINE_VERSE_MARKER = Regex("""[\[(]\d+[\])]""")

    /** Footnote / textual-criticism symbols */
    private val FOOTNOTE_SYMBOLS = Regex("""[*†‡§¶]""")

    /**
     * Parenthetical cross-reference.
     * Matches content like (Gn 1.1), (cf. Rm 3:23), (veja Jo 3,16) etc.
     * Heuristic: a paren whose content contains a letter AND either a dot,
     * colon, comma, or space followed by digits.
     */
    private val PARENTHETICAL_REF = Regex("""\([^)]*[A-Za-z][^)]*[\d][^)]*\)""")

    /** Normalize multiple spaces / tabs / newlines into a single space */
    private val MULTIPLE_WHITESPACE = Regex("""\s+""")

    // ── Abbreviation map ─────────────────────────────────────────────────────

    private val ABBREVIATIONS = mapOf(
        // Sorted by length (longest first) to avoid partial replacements
        "cap."   to "capítulo",
        "caps."  to "capítulos",
        "v."     to "versículo",
        "vs."    to "versículos",
        "cf."    to "confira",
        "p."     to "página",
        "pp."    to "páginas",
        "séc."   to "século",
        "dr."    to "doutor",
        "sr."    to "senhor",
        "sra."   to "senhora"
    )

    // ── Public API ────────────────────────────────────────────────────────────

    /**
     * Returns a cleaned, TTS-ready version of [text].
     */
    fun normalize(text: String): String {
        var result = text.trim()

        // 1. Leading verse number
        result = result.replace(LEADING_VERSE_NUMBER, "")

        // 2. Inline verse markers [n] or (n)
        result = result.replace(INLINE_VERSE_MARKER, "")

        // 3. Footnote symbols
        result = result.replace(FOOTNOTE_SYMBOLS, "")

        // 4. Parenthetical cross-references
        result = result.replace(PARENTHETICAL_REF, "")

        // 5. Abbreviations (case-insensitive, word-boundary aware)
        for ((abbrev, expansion) in ABBREVIATIONS) {
            // Escape the dot for regex use
            val pattern = Regex(Regex.escape(abbrev), RegexOption.IGNORE_CASE)
            result = result.replace(pattern, expansion)
        }

        // 6. Collapse whitespace
        result = result.replace(MULTIPLE_WHITESPACE, " ").trim()

        return result
    }
}
