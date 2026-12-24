# Episode 02 — Hands-on exercises

1. Change the query vector in `src/index.ts` and observe which token receives the highest attention weight.
2. Change one token's illustrative vector and run the program again.
3. Explain why softmax weights add up to approximately 1.
4. Explain why this code is an attention demonstration, not a working LLM.
5. Research positional encodings and explain why token order matters.
6. Explain the difference between training (updating model parameters) and inference (using learned parameters).

## Architect challenge
For a production LLM-powered banking assistant, identify responsibilities for:
- application/API layer and authentication,
- tokenizer and context-window management,
- model serving/inference,
- prompt construction and output validation,
- observability, latency and cost controls,
- privacy, safety and human escalation.
