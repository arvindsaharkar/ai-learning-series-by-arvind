type Vector = number[];

interface DocumentRecord {
  id: string;
  text: string;
  // Hand-authored teaching vector; a real system gets this from an embedding model.
  vector: Vector;
}

interface SearchResult {
  id: string;
  text: string;
  score: number;
}

function tokenize(text: string): string[] {
  // Simple demonstration only; production LLM tokenizers are model-specific.
  return text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
}

function cosineSimilarity(a: Vector, b: Vector): number {
  if (a.length !== b.length || a.length === 0) {
    throw new Error("Vectors must have the same non-zero dimension.");
  }
  const dot = a.reduce((sum, value, i) => sum + value * b[i], 0);
  const normA = Math.sqrt(a.reduce((sum, value) => sum + value * value, 0));
  const normB = Math.sqrt(b.reduce((sum, value) => sum + value * value, 0));
  if (normA === 0 || normB === 0) {
    throw new Error("Cosine similarity is undefined for a zero vector.");
  }
  return dot / (normA * normB);
}

class InMemoryVectorIndex {
  private readonly records: DocumentRecord[] = [];

  add(record: DocumentRecord): void {
    if (this.records.length && record.vector.length !== this.records[0].vector.length) {
      throw new Error("All indexed vectors must have the same dimension.");
    }
    this.records.push(record);
  }

  search(queryVector: Vector, topK: number): SearchResult[] {
    return this.records
      .map((record) => ({
        id: record.id,
        text: record.text,
        score: cosineSimilarity(queryVector, record.vector)
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, topK);
  }
}

const queryText = "I want to know my home loan repayment";
const queryTokens = tokenize(queryText);

// Toy vectors are manually selected to make ranking mechanics visible.
// Replace these with vectors returned by a real embedding model in production.
const index = new InMemoryVectorIndex();

index.add({ id: "POL-001", text: "Home loan repayment options and EMI schedules", vector: [0.95, 0.10, 0.05, 0.05] });
index.add({ id: "POL-002", text: "How to reset online banking password", vector: [0.05, 0.95, 0.05, 0.05] });
index.add({ id: "POL-003", text: "Credit card payment dispute and reversal process", vector: [0.10, 0.10, 0.90, 0.05] });
index.add({ id: "POL-004", text: "Savings account interest and balance information", vector: [0.45, 0.10, 0.10, 0.80] });

const illustrativeQueryVector: Vector = [0.90, 0.12, 0.08, 0.10];
const results = index.search(illustrativeQueryVector, 3);

console.log("AI Learning Series | By Arvind");
console.log("Episode 03 — Tokens, Embeddings and Vector Databases");
console.log("---------------------------------------------------");
console.log(`Input text: ${queryText}`);
console.log(`Illustrative tokens: ${queryTokens.join(" | ")}`);
console.log("\nTop vector-search results (cosine similarity):");
results.forEach((result, i) => {
  console.log(`${i + 1}. ${result.id} | score=${result.score.toFixed(4)} | ${result.text}`);
});
console.log("\nNote: hand-authored vectors are used; these are not real semantic embeddings.");
