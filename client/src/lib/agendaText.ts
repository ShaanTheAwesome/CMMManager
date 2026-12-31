/** What starts every bullet line in the description-and-agenda box. */
export const BULLET = '• '

/**
 * Splits the single "description and agenda" box into its two parts:
 * lines starting with a bullet (• - *) are agenda items; any other lines are
 * the description.
 */
export function parseMeetingText(text: string): { description: string; agenda: string[] } {
  const description: string[] = []
  const agenda: string[] = []

  for (const raw of text.split('\n')) {
    const line = raw.trim()
    if (!line) continue
    const bullet = line.match(/^[•\-*]\s*(.*)$/)
    if (bullet) {
      if (bullet[1]) agenda.push(bullet[1])
    } else {
      description.push(line)
    }
  }

  return { description: description.join('\n'), agenda }
}
