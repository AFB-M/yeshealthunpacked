// Search-only vocabulary; never added to source text or asserted as document metadata.
const genericWords = new Set(
  "what how does do the a an are is of for to in and or within across at on by with from regarding about which can will as its it their these those Africa CDC YES Health youth young people engagement strategy plan plans propose proposed proposes expected parts interested support supports say says"
    .toLowerCase()
    .split(" "),
);

export function retrievalKeywords(query: string): string {
  const terms = new Set(
    (query.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((word) => !genericWords.has(word)),
  );
  // Page 34 uses "architecture", "coordinate", "mainstream" and "institutionalise".
  if (
    /\b(structures?|architectures?|institutionali[sz]\w*|coordinat\w*|divisions?|programmes?)\b/i.test(
      query,
    )
  ) {
    terms.delete("participation");
    for (const term of ["architecture", "coordinate", "mainstream", "institutionalise"])
      terms.add(term);
  }
  if (/\bpolicy\b.*\bdecision|\bdecision.*\bpolicy\b/i.test(query)) {
    terms.delete("participation");
    terms.delete("participate");
  }
  // Expansion verified against the document's list of abbreviations and page 43.
  if (/\byat4h\b|youth advisory team for health/i.test(query)) terms.add("yat4h");
  return [...terms].join(" ");
}
