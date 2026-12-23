# Episode 01 — AI vs ML vs Deep Learning vs Generative AI

This episode includes a small, dependency-light **Multinomial Naive Bayes** text classifier implemented in TypeScript.

It classifies support tickets into categories based on labelled training examples. The classifier is a traditional machine-learning example; it is **not** a Large Language Model and does not generate new text.

## Concepts

- **Artificial Intelligence (AI):** The broad field of building systems that perform tasks associated with intelligent behaviour.
- **Machine Learning (ML):** A subset of AI where systems learn patterns from data.
- **Deep Learning:** A family of ML techniques based on multi-layer neural networks.
- **Generative AI:** Models that generate new content, such as text, images, audio or code. LLMs are one important category of generative models.

These terms describe related concepts, but they are not four strictly nested boxes. Generative AI is a capability area that can use deep-learning models.

## Architecture

1. Labelled support-ticket examples are supplied as training data.
2. The trainer tokenizes the text and learns word frequencies per category.
3. The trained Naive Bayes model calculates class probabilities for a new ticket.
4. The highest-scoring category is returned.

## Requirements

- Node.js 22+
- npm 10+

## Run

From the repository root:

```bash
npm install
npm run episode:01
```

Compile the example:

```bash
npm run build:episode:01
```

## Expected output

The sample program prints a predicted category and class scores for a new support ticket. Exact floating-point scores may vary if you change the training data.

## Important distinction

This example demonstrates a classical supervised ML algorithm. It does not call an LLM API, use embeddings, or perform deep learning. Those topics are covered in later episodes.

## Hands-on exercise

1. Add at least five labelled examples for a new category such as `billing`.
2. Train the classifier again and test three unseen sentences.
3. Add a sentence containing words that did not appear in training data.
4. Observe how Laplace smoothing prevents an unseen token from making a class probability zero.
5. Discuss why a production ticket-routing system would need evaluation data, confidence thresholds, monitoring and a human fallback.

## References

- [Google Cloud — What is Artificial Intelligence?](https://cloud.google.com/learn/what-is-artificial-intelligence)
- [AWS — What is Deep Learning?](https://aws.amazon.com/what-is/deep-learning/)
- [scikit-learn — Naive Bayes documentation](https://scikit-learn.org/stable/modules/naive_bayes.html)
