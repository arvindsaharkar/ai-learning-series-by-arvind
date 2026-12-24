type Vector = number[];

interface TokenVector {
  token: string;
  vector: Vector;
}

function dot(a: Vector, b: Vector): number {
  if (a.length !== b.length) {
    throw new Error("Vectors must have the same dimensions.");
  }
  return a.reduce((sum, value, index) => sum + value * b[index], 0);
}

function softmax(scores: number[]): number[] {
  const maxScore = Math.max(...scores);
  const exponentials = scores.map((score) => Math.exp(score - maxScore));
  const total = exponentials.reduce((sum, value) => sum + value, 0);
  return exponentials.map((value) => value / total);
}

function weightedSum(weights: number[], vectors: Vector[]): Vector {
  if (weights.length !== vectors.length || vectors.length === 0) {
    throw new Error("Weights and vectors must have matching non-empty lengths.");
  }

  const dimensions = vectors[0].length;
  return Array.from({ length: dimensions }, (_, dimension) =>
    vectors.reduce((sum, vector, index) => sum + weights[index] * vector[dimension], 0)
  );
}

// Illustrative tokens and hand-crafted vectors; these are NOT produced by a real tokenizer/model.
const tokens: TokenVector[] = [
  { token: "The", vector: [0.2, 0.1, 0.0] },
  { token: "bank", vector: [0.9, 0.2, 0.1] },
  { token: "approved", vector: [0.3, 0.8, 0.2] },
  { token: "the", vector: [0.1, 0.1, 0.0] },
  { token: "loan", vector: [0.8, 0.7, 0.3] }
];

// In a real Transformer, Q, K and V are learned projections.
// This simplified example uses a manually selected query and token vectors.
const query: Vector = [0.8, 0.6, 0.2];
const keys = tokens.map(({ vector }) => vector);
const values = tokens.map(({ vector }) => vector);

const scale = Math.sqrt(query.length);
const scores = keys.map((key) => dot(query, key) / scale);
const weights = softmax(scores);
const contextVector = weightedSum(weights, values);

console.log("AI Learning Series | By Arvind");
console.log("Episode 02 — How LLMs Actually Work");
console.log("--------------------------------------");
console.log(`Illustrative input tokens: ${tokens.map(({ token }) => token).join(" | ")}`);
console.log("\nAttention scores and normalized weights:");

tokens.forEach(({ token }, index) => {
  console.log(`- ${token.padEnd(8)} score=${scores[index].toFixed(4)}  weight=${weights[index].toFixed(4)}`);
});

console.log("\nContext vector:");
console.log(contextVector.map((value) => value.toFixed(4)).join(", "));
console.log("\nThis demonstrates one simplified attention calculation—not a working LLM.");
