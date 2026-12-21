/// Difficulty level for a knowledge hub concept article.
enum TopicLevel {
  beginner('Beginner'),
  intermediate('Intermediate');

  const TopicLevel(this.label);

  /// Display-ready difficulty badge text.
  final String label;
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
}
