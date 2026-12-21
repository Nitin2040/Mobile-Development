import '../../domain/models/knowledge_topic.dart';
import '../../domain/models/topic_category.dart';
import '../services/knowledge_seed_service.dart';

/// Single source of truth for knowledge hub categories, topic articles,
/// bookmarks, and reading progress.
class KnowledgeRepository {
  KnowledgeRepository({KnowledgeSeedService? seedService})
      : _seedService = seedService ?? const KnowledgeSeedService();

  final KnowledgeSeedService _seedService;
  final Set<String> _bookmarkedIds = <String>{};
  final Set<String> _completedIds = <String>{};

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

  /// Returns topics belonging to a single [categoryId].
  List<KnowledgeTopic> getTopicsByCategory(String categoryId) {
    return _topics
        .where((topic) => topic.categoryId == categoryId)
        .toList(growable: false);
  }

  /// Searches topics by title, summary, or matching category name.
  List<KnowledgeTopic> searchTopics(String query) {
    final normalized = query.trim().toLowerCase();
    if (normalized.isEmpty) {
      return _topics;
    }

    return _topics.where((topic) {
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

  /// Total number of topics marked as read.
  int get completedCount => _completedIds.length;

  /// Total number of bookmarked topics.
  int get bookmarkCount => _bookmarkedIds.length;

  /// Fraction of topics completed in the range `0.0..1.0`.
  double get completionProgress {
    if (_topics.isEmpty) {
      return 0;
    }
    return _completedIds.length / _topics.length;
  }
}
