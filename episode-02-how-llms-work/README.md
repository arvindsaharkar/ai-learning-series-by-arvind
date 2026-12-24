# AI Learning Series | By Arvind
## Episode 02 — How Large Language Models (LLMs) Actually Work

This hands-on TypeScript + Node.js demonstration illustrates:
1. Text represented as token labels and vectors.
2. Attention: a query is compared with keys, softmax converts scores into weights, and the weights combine value vectors.

**Important limitation:** This is an educational miniature, not a trained LLM. It uses hand-crafted vectors. It does not contain a real tokenizer, learned embeddings, trained Transformer layers, model weights, or language-generation capability.

### Requirements
- Node.js 22+
- npm 10+

### Run
```bash
npm install
npm run start
```

### Build
```bash
npm run build
```

### Explore
- Change the query vector in `src/index.ts`.
- Observe how the attention weights change.
- Read `exercises.md` for additional challenges.

### Further reading
- Attention Is All You Need: https://arxiv.org/abs/1706.03762
- Hugging Face — How do Transformers work?: https://huggingface.co/learn/llm-course/chapter1/4
- Hugging Face — How Transformers solve tasks: https://huggingface.co/docs/course/chapter1/5
