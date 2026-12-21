/// Difficulty level for a knowledge hub concept article.
enum TopicLevel {
  beginner('Beginner'),
  intermediate('Intermediate');

  const TopicLevel(this.label);

  /// Display-ready difficulty badge text.
  final String label;
}

/// Self-check multiple-choice question attached to a concept topic.
class TopicQuizQuestion {
  const TopicQuizQuestion({
    required this.prompt,
    required this.options,
    required this.correctIndex,
    required this.explanation,
  });

  final String prompt;
  final List<String> options;
  final int correctIndex;
  final String explanation;
}

/// Recorded result for a topic's quick knowledge check.
class QuizScore {
  const QuizScore({required this.correct, required this.total});

  final int correct;
  final int total;

  bool get isPerfect => total > 0 && correct == total;
}

/// Immutable domain model representing a single Markdown concept article.
///
/// Fields intentionally mirror `Resources/TOPIC_TEMPLATE.md` so the app and
/// the Markdown knowledge base share a consistent learning structure.
class KnowledgeTopic {
  const KnowledgeTopic({
    required this.id,
    required this.categoryId,
    required this.title,
    required this.fileName,
    required this.summary,
    required this.level,
    required this.readTimeMinutes,
    required this.whatYouWillLearn,
    required this.bigIdea,
    required this.howItWorks,
    required this.exampleCode,
    required this.exampleLanguage,
    required this.commonMistakes,
    required this.quickSummary,
    this.quizQuestions = const <TopicQuizQuestion>[],
  });

  final String id;
  final String categoryId;
  final String title;
  final String fileName;
  final String summary;
  final TopicLevel level;
  final int readTimeMinutes;
  final List<String> whatYouWillLearn;
  final String bigIdea;
  final List<String> howItWorks;
  final String exampleCode;
  final String exampleLanguage;
  final List<String> commonMistakes;
  final List<String> quickSummary;
  final List<TopicQuizQuestion> quizQuestions;
}
