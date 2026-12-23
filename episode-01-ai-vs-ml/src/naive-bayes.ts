export interface TrainingExample {
  text: string;
  label: string;
}

interface ClassStatistics {
  documentCount: number;
  tokenCount: number;
  tokenFrequencies: Map<string, number>;
}

/**
 * A compact Multinomial Naive Bayes text classifier.
 *
 * This is an educational implementation to demonstrate supervised ML.
 * It is not intended to replace a production ML library or service.
 */
export class NaiveBayesTextClassifier {
  private readonly classes = new Map<string, ClassStatistics>();
  private readonly vocabulary = new Set<string>();
  private totalDocuments = 0;
  private isTrained = false;

  public fit(examples: TrainingExample[]): void {
    if (examples.length === 0) {
      throw new Error("Training data must contain at least one example.");
    }

    this.classes.clear();
    this.vocabulary.clear();
    this.totalDocuments = 0;
    this.isTrained = false;

    for (const example of examples) {
      const label = example.label.trim();

      if (!label) {
        throw new Error("Every training example must have a non-empty label.");
      }

      const tokens = this.tokenize(example.text);
      let statistics = this.classes.get(label);

      if (!statistics) {
        statistics = {
          documentCount: 0,
          tokenCount: 0,
          tokenFrequencies: new Map<string, number>()
        };
        this.classes.set(label, statistics);
      }

      statistics.documentCount += 1;
      this.totalDocuments += 1;

      for (const token of tokens) {
        this.vocabulary.add(token);
        statistics.tokenCount += 1;

        const currentFrequency =
          statistics.tokenFrequencies.get(token) ?? 0;

        statistics.tokenFrequencies.set(token, currentFrequency + 1);
      }
    }

    if (this.vocabulary.size === 0) {
      throw new Error("Training data must contain at least one word.");
    }

    this.isTrained = true;
  }

  public predict(text: string): string {
    const predictions = this.predictWithScores(text);
    const bestPrediction = predictions[0];

    if (!bestPrediction) {
      throw new Error("The classifier has no available predictions.");
    }

    return bestPrediction.label;
  }

  public predictWithScores(
    text: string
  ): Array<{ label: string; logScore: number }> {
    this.assertTrained();

    const tokens = this.tokenize(text);
    const vocabularySize = this.vocabulary.size;

    const predictions = Array.from(this.classes.entries()).map(
      ([label, statistics]) => {
        // Log probabilities avoid numerical underflow when multiplying
        // many small token probabilities.
        let logScore = Math.log(
          statistics.documentCount / this.totalDocuments
        );

        const denominator = statistics.tokenCount + vocabularySize;

        for (const token of tokens) {
          const frequency =
            statistics.tokenFrequencies.get(token) ?? 0;

          // Laplace (add-one) smoothing handles unseen words.
          const tokenProbability = (frequency + 1) / denominator;
          logScore += Math.log(tokenProbability);
        }

        return { label, logScore };
      }
    );

    return predictions.sort((a, b) => b.logScore - a.logScore);
  }

  private tokenize(text: string): string[] {
    return text
      .toLowerCase()
      .match(/[a-z0-9]+/g) ?? [];
  }

  private assertTrained(): void {
    if (!this.isTrained) {
      throw new Error("Call fit() with labelled examples before prediction.");
    }
  }
}
