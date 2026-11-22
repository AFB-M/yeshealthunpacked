export const EMBEDDING_MODEL = "google/gemini-embedding-2";
export const EMBEDDING_DIMENSIONS = 3072;

export function validEmbedding(value: unknown): value is number[] {
  return (
    Array.isArray(value) &&
    value.length === EMBEDDING_DIMENSIONS &&
    value.every((n: unknown) => typeof n === "number" && Number.isFinite(n)) &&
    value.some((n: number) => n !== 0)
  );
}

export function orderedEmbeddings(value: unknown, count: number): number[][] {
  if (!value || typeof value !== "object" || !("data" in value) || !Array.isArray(value.data)) {
    throw new Error("Invalid embedding response");
  }
  const ordered: (number[] | undefined)[] = Array.from({ length: count });
  for (const item of value.data as unknown[]) {
    if (
      !item ||
      typeof item !== "object" ||
      !("index" in item) ||
      !("embedding" in item) ||
      typeof item.index !== "number" ||
      !Number.isInteger(item.index) ||
      item.index < 0 ||
      item.index >= count ||
      ordered[item.index] ||
      !validEmbedding(item.embedding)
    ) {
      throw new Error("Invalid embedding index or 3,072-dimensional vector");
    }
    ordered[item.index] = item.embedding;
  }
  return Array.from({ length: count }, (_, index) => {
    const vector = ordered[index];
    if (!vector) throw new Error("Missing embedding result");
    return vector;
  });
}
