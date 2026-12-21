import 'package:flutter_test/flutter_test.dart';
import 'package:mobile_dev_knowledge_hub/data/repositories/knowledge_repository.dart';

void main() {
  group('KnowledgeRepository', () {
    late KnowledgeRepository repository;

    setUp(() {
      repository = KnowledgeRepository();
    });

    test('exposes all seven knowledge hub categories', () {
      final categories = repository.getCategories();
      expect(categories.length, 7);
      expect(
        categories.map((c) => c.folderName),
        containsAll([
          'Android',
          'iOS',
          'Cross-Platform',
          'UI-UX',
          'App-Architecture',
          'Deployment',
          'Resources',
        ]),
      );
    });

    test('filters topics by search query across title and category', () {
      final results = repository.searchTopics('lifecycle');
      expect(results, isNotEmpty);
      expect(results.first.id, 'android-activity-lifecycle');

      final categoryMatches = repository.searchTopics('deployment');
      expect(categoryMatches, isNotEmpty);
    });

    test('toggles bookmarks and reading progress accurately', () {
      const topicId = 'flutter-widget-tree';

      expect(repository.isBookmarked(topicId), isFalse);
      expect(repository.toggleBookmark(topicId), isTrue);
      expect(repository.bookmarkCount, 1);
      expect(repository.toggleBookmark(topicId), isFalse);
      expect(repository.bookmarkCount, 0);

      expect(repository.isCompleted(topicId), isFalse);
      expect(repository.toggleCompleted(topicId), isTrue);
      expect(repository.completedCount, 1);
      expect(repository.completionProgress, greaterThan(0));
    });
  });
}
