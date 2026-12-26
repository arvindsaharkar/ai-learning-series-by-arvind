# AI Learning Series | By Arvind
## Episode 04 — Prompt Engineering

Runnable TypeScript + Node.js example of a reusable banking-support prompt builder.

### Demonstrates
- Clear system policy separated from the user task.
- Explicit context, constraints and output contract.
- Delimiting untrusted customer input from trusted instructions.
- Few-shot examples.
- Runtime validation of structured JSON output.
- Lightweight prompt regression checks.

This project does **not** call an LLM API. It builds and inspects the messages an application would send, then validates representative model-output fixtures. No API key is required.

### Requirements
- Node.js 22+
- npm 10+

### Run
```bash
npm install
npm run start
npm run build
```

### Exercise
See [exercises.md](./exercises.md).

### Production architecture notes
Treat prompts as versioned application artefacts: keep them in source control, review changes, pin model versions where supported, and run representative evaluations before rollout. Never rely on prompt wording alone for authorization, transaction execution, privacy or regulatory controls; enforce those in application and service layers.

### References
- OpenAI API — Prompt engineering: https://developers.openai.com/api/docs/guides/prompt-engineering
- OpenAI API — Prompting: https://developers.openai.com/api/docs/guides/prompting
- OpenAI Help Center — Best practices: https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api
