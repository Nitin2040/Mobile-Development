import 'package:flutter/foundation.dart';

import '../../../../data/repositories/knowledge_repository.dart';
import '../../../../domain/models/knowledge_topic.dart';
import '../../../../domain/models/topic_category.dart';

/// Presentation state and commands for the Knowledge Hub screens.
class HomeViewModel extends ChangeNotifier {
  HomeViewModel({required KnowledgeRepository repository})
      : _repository = repository;

  final KnowledgeRepository _repository;

  String _searchQuery = '';
  bool _showBookmarksOnly = false;
  bool _isDarkMode = false;

  String get searchQuery => _searchQuery;
  bool get showBookmarksOnly => _showBookmarksOnly;
  bool get isDarkMode => _isDarkMode;

  List<TopicCategory> get categories => _repository.getCategories();

  List<KnowledgeTopic> get visibleTopics {
    final baseList = _repository.searchTopics(_searchQuery);
    if (!_showBookmarksOnly) {
      return baseList;
    }
    return baseList
        .where((topic) => _repository.isBookmarked(topic.id))
        .toList(growable: false);
  }

  int get totalTopicCount => _repository.getAllTopics().length;
  int get completedCount => _repository.completedCount;
  int get bookmarkCount => _repository.bookmarkCount;
  double get completionProgress => _repository.completionProgress;

  int topicCountForCategory(String categoryId) {
    return _repository.getTopicsByCategory(categoryId).length;
  }

  List<KnowledgeTopic> topicsForCategory(String categoryId) {
    return _repository.getTopicsByCategory(categoryId);
  }

  TopicCategory? categoryById(String categoryId) {
    return _repository.findCategoryById(categoryId);
  }

  bool isBookmarked(String topicId) => _repository.isBookmarked(topicId);

  bool isCompleted(String topicId) => _repository.isCompleted(topicId);

  void updateSearchQuery(String value) {
    if (_searchQuery == value) {
      return;
    }
    _searchQuery = value;
    notifyListeners();
  }

  void setShowBookmarksOnly(bool value) {
    if (_showBookmarksOnly == value) {
      return;
    }
    _showBookmarksOnly = value;
    notifyListeners();
  }

  void toggleBookmark(String topicId) {
    _repository.toggleBookmark(topicId);
    notifyListeners();
  }

  void toggleCompleted(String topicId) {
    _repository.toggleCompleted(topicId);
    notifyListeners();
  }

  void toggleThemeMode() {
    _isDarkMode = !_isDarkMode;
    notifyListeners();
  }
}
