export type SeroLocale = "en" | "si" | "ta";

/**
 * Splits a string into user-perceived grapheme clusters using Intl.Segmenter.
 * Preserves Sinhala Zero-Width Joiner (\u200D) conjuncts (e.g. ක්‍ර, ශ්‍රී, ්‍ය)
 * and Tamil vowel/pulli clusters (e.g. ஸ்ரீ, க்ஷ, கூ).
 */
export function splitGraphemes(
  value: string,
  locale: SeroLocale = "si",
): string[] {
  if (!value) return [];
  try {
    const segmenter = new Intl.Segmenter(locale, { granularity: "grapheme" });
    const clusters: string[] = [];
    for (const part of segmenter.segment(value)) {
      const last = clusters[clusters.length - 1];
      if (last !== undefined && last.endsWith("\u200D")) {
        clusters[clusters.length - 1] = last + part.segment;
      } else {
        clusters.push(part.segment);
      }
    }
    return clusters;
  } catch {
    return Array.from(value);
  }
}

/**
 * Returns the true user-perceived character count (grapheme clusters),
 * avoiding inflated UTF-16 code unit counts on Sinhala & Tamil text.
 */
export function graphemeLength(
  value: string,
  locale: SeroLocale = "si",
): number {
  return splitGraphemes(value, locale).length;
}

/**
 * Safely truncates Sinhala or Tamil text at a grapheme boundary so vowel signs
 * and conjuncts are never sliced mid-cluster.
 */
export function truncateGraphemes(
  value: string,
  maxClusters: number,
  locale: SeroLocale = "si",
  ellipsis = "…",
): string {
  const clusters = splitGraphemes(value, locale);
  if (clusters.length <= maxClusters) return value;
  return clusters.slice(0, Math.max(0, maxClusters)).join("") + ellipsis;
}
