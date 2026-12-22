import '../../domain/models/knowledge_topic.dart';
import '../../domain/models/topic_category.dart';
import '../services/knowledge_seed_service.dart';

/// Single source of truth for knowledge hub categories, topic articles,
/// bookmarks, reading progress, study notes, and quiz results.
class KnowledgeRepository {
  KnowledgeRepository({KnowledgeSeedService? seedService})
      : _seedService = seedService ?? const KnowledgeSeedService();

  final KnowledgeSeedService _seedService;
  final Set<String> _bookmarkedIds = <String>{};
  final Set<String> _completedIds = <String>{};
  final Map<String, String> _notesByTopic = <String, String>{};
  final Map<String, QuizScore> _quizScoresByTopic = <String, QuizScore>{};

  late final List<TopicCategory> _categories =
      List.unmodifiable(_seedService.fetchCategories());
  late final List<KnowledgeTopic> _topics =
      List.unmodifiable(_seedService.fetchTopics());

  /// Returns all available hub categories.
  List<TopicCategory> getCategories() => _categories;

  /// Finds a category by its [id], or returns `null` if missing.
  TopicCategory? findCategoryById(String id) {
    for (final category in _categories) {
      if (category.id == id) {
        return category;
      }
    }
    return null;
  }

  /// Returns all topics across every category.
  List<KnowledgeTopic> getAllTopics() => _topics;

  /// Finds a topic by its [id], or returns `null` if missing.
  KnowledgeTopic? findTopicById(String id) {
    for (final topic in _topics) {
      if (topic.id == id) {
        return topic;
      }
    }
    return null;
  }

  /// Returns topics belonging to a single [categoryId].
  List<KnowledgeTopic> getTopicsByCategory(String categoryId) {
    return _topics
        .where((topic) => topic.categoryId == categoryId)
        .toList(growable: false);
  }

  /// Returns a deterministic daily featured concept rotated by day-of-year.
  KnowledgeTopic? getDailyFeaturedTopic([DateTime? now]) {
    if (_topics.isEmpty) {
      return null;
    }
    final date = now ?? DateTime.now();
    final startOfYear = DateTime(date.year, 1, 1);
    final dayOfYear = date.difference(startOfYear).inDays;
    final index = dayOfYear.abs() % _topics.length;
    return _topics[index];
  }

  /// Returns the topic immediately before [topicId], or `null` at the start.
  KnowledgeTopic? getPreviousTopic(String topicId) {
    final index = _topics.indexWhere((topic) => topic.id == topicId);
    if (index <= 0) {
      return null;
    }
    return _topics[index - 1];
  }

  /// Returns the topic immediately after [topicId], or `null` at the end.
  KnowledgeTopic? getNextTopic(String topicId) {
    final index = _topics.indexWhere((topic) => topic.id == topicId);
    if (index == -1 || index >= _topics.length - 1) {
      return null;
    }
    return _topics[index + 1];
  }

  /// Searches topics by query and optional difficulty [level].
  List<KnowledgeTopic> searchTopics(
    String query, {
    TopicLevel? level,
  }) {
    final normalized = query.trim().toLowerCase();

    return _topics.where((topic) {
      if (level != null && topic.level != level) {
        return false;
      }
      if (normalized.isEmpty) {
        return true;
      }
      final category = findCategoryById(topic.categoryId);
      final categoryTitle = category?.title.toLowerCase() ?? '';
      return topic.title.toLowerCase().contains(normalized) ||
          topic.summary.toLowerCase().contains(normalized) ||
          categoryTitle.contains(normalized) ||
          topic.level.label.toLowerCase().contains(normalized);
    }).toList(growable: false);
  }

  /// Returns whether [topicId] is currently bookmarked.
  bool isBookmarked(String topicId) => _bookmarkedIds.contains(topicId);

  /// Toggles bookmark state for [topicId] and returns the updated value.
  bool toggleBookmark(String topicId) {
    if (_bookmarkedIds.remove(topicId)) {
      return false;
    }
    _bookmarkedIds.add(topicId);
    return true;
  }

  /// Returns all currently bookmarked topics.
  List<KnowledgeTopic> getBookmarkedTopics() {
    return _topics
        .where((topic) => _bookmarkedIds.contains(topic.id))
        .toList(growable: false);
  }

  /// Returns whether [topicId] has been marked as read.
  bool isCompleted(String topicId) => _completedIds.contains(topicId);

  /// Toggles completion state for [topicId] and returns the updated value.
  bool toggleCompleted(String topicId) {
    if (_completedIds.remove(topicId)) {
      return false;
    }
    _completedIds.add(topicId);
    return true;
  }

  /// Returns the saved personal note for [topicId], or an empty string.
  String noteForTopic(String topicId) => _notesByTopic[topicId] ?? '';

  /// Saves or clears a personal study note for [topicId].
  void saveNote(String topicId, String note) {
    final trimmed = note.trim();
    if (trimmed.isEmpty) {
      _notesByTopic.remove(topicId);
    } else {
      _notesByTopic[topicId] = trimmed;
    }
  }

  /// Returns the saved quiz score for [topicId], or `null` if not attempted.
  QuizScore? quizScoreForTopic(String topicId) => _quizScoresByTopic[topicId];

  /// Records the latest quiz result for [topicId].
  void saveQuizScore(String topicId, int correct, int total) {
    if (total <= 0) {
      return;
    }
    _quizScoresByTopic[topicId] = QuizScore(correct: correct, total: total);
  }

  /// Formats a concise shareable Markdown summary for [topic].
  String buildMarkdownSummary(KnowledgeTopic topic) {
    final category = findCategoryById(topic.categoryId);
    final folder = category?.folderName ?? 'General';
    final buffer = StringBuffer()
      ..writeln('# ${topic.title}')
      ..writeln()
      ..writeln('> Category: `$folder` • Level: ${topic.level.label} • ${topic.readTimeMinutes} min read')
      ..writeln()
      ..writeln('**Big Idea:** ${topic.bigIdea}')
      ..writeln()
      ..writeln('## Quick Summary');
    for (final point in topic.quickSummary) {
      buffer.writeln('- $point');
    }
    buffer
      ..writeln()
      ..writeln('File: `$folder/${topic.fileName}`');
    return buffer.toString().trimRight();
  }

  /// Total number of topics marked as read.
  int get completedCount => _completedIds.length;

  /// Total number of bookmarked topics.
  int get bookmarkCount => _bookmarkedIds.length;

  /// Total number of topics with personal study notes.
  int get notesCount => _notesByTopic.length;

  /// Total number of quizzes completed.
  int get quizzesTakenCount => _quizScoresByTopic.length;

  /// Fraction of topics completed in the range `0.0..1.0`.
  double get completionProgress {
    if (_topics.isEmpty) {
      return 0;
    }
    return _completedIds.length / _topics.length;
  }
}
