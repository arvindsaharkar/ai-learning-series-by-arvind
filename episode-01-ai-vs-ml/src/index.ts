import {
  NaiveBayesTextClassifier,
  type TrainingExample
} from "./naive-bayes.js";

const trainingData: TrainingExample[] = [
  { text: "I cannot log in to my account", label: "authentication" },
  { text: "My password reset link is not working", label: "authentication" },
  { text: "I am locked out after several login attempts", label: "authentication" },
  { text: "The application rejects my username and password", label: "authentication" },

  { text: "The payment failed but money was deducted", label: "payments" },
  { text: "My card transaction is still pending", label: "payments" },
  { text: "I was charged twice for one purchase", label: "payments" },
  { text: "The bank transfer has not reached the beneficiary", label: "payments" },

  { text: "The dashboard takes too long to load", label: "performance" },
  { text: "The application is very slow today", label: "performance" },
  { text: "Pages freeze when I open the reports screen", label: "performance" },
  { text: "The service response time is extremely high", label: "performance" }
];

const classifier = new NaiveBayesTextClassifier();
classifier.fit(trainingData);

const incomingTicket =
  "My card payment failed but the amount was deducted";

const predictions = classifier.predictWithScores(incomingTicket);

console.log("AI Learning Series | By Arvind");
console.log("Episode 01 — Supervised ML with Naive Bayes");
console.log("--------------------------------------------");
console.log(`Incoming ticket: "${incomingTicket}"`);
console.log(`Predicted category: ${classifier.predict(incomingTicket)}`);
console.log("\nClass scores (higher is better; these are log scores):");

for (const prediction of predictions) {
  console.log(`- ${prediction.label}: ${prediction.logScore.toFixed(4)}`);
}
