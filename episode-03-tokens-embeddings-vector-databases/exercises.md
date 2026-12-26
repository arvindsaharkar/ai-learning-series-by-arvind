# Episode 03 — Hands-on exercises

1. Change `queryText` to `How can I check my home loan balance?` and observe the ranking.
2. Add a document with a vector of the same dimension.
3. Explain why documents and queries must use the same embedding model/version.
4. Explain why cosine similarity is a ranking signal, not proof that a retrieved document is correct.

## Architect challenge
Design a banking-policy ingestion and retrieval flow. Include chunking, metadata (document ID, version, product, effective date, access scope), embedding generation, vector storage, access-control filtering, evaluation, freshness and deletion handling.
