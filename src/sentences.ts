// Cuts a step into its sentences. A decimal like "1.5" is safe, because no space follows its point.
export function splitSentences(text: string): string[] {
  return text.split(/(?<=[.!?]["”)]?)\s+/)
}
