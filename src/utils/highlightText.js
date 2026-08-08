// Splits a paragraph into plain/highlighted segments based on saved highlights
// whose text appears within it, so the reading surface can shade highlighted
// text persistently instead of just recording it in the background.
export function splitTextWithHighlights(paragraph, highlights) {
  let segments = [{ text: paragraph, highlight: null }]

  for (const highlight of highlights) {
    const next = []
    for (const segment of segments) {
      if (segment.highlight) {
        next.push(segment)
        continue
      }
      const index = segment.text.indexOf(highlight.text)
      if (index === -1) {
        next.push(segment)
        continue
      }
      if (index > 0) next.push({ text: segment.text.slice(0, index), highlight: null })
      next.push({ text: highlight.text, highlight })
      const rest = segment.text.slice(index + highlight.text.length)
      if (rest) next.push({ text: rest, highlight: null })
    }
    segments = next
  }

  return segments
}
