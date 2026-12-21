import 'package:flutter_test/flutter_test.dart';
import 'package:mobile_dev_knowledge_hub/data/repositories/knowledge_repository.dart';
import 'package:mobile_dev_knowledge_hub/domain/models/knowledge_topic.dart';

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

    test('filters topics by search query and difficulty level', () {
      final results = repository.searchTopics('lifecycle');
      expect(results, isNotEmpty);
      expect(results.first.id, 'android-activity-lifecycle');

      final intermediate = repository.searchTopics(
        '',
        level: TopicLevel.intermediate,
      );
      expect(intermediate, isNotEmpty);
      expect(
        intermediate.every((topic) => topic.level == TopicLevel.intermediate),
        isTrue,
      );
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

    test('returns daily featured topic and sibling navigation', () {
      final dayOne = repository.getDailyFeaturedTopic(DateTime(2026, 1, 1));
      final dayTwo = repository.getDailyFeaturedTopic(DateTime(2026, 1, 2));
      expect(dayOne, isNotNull);
      expect(dayTwo, isNotNull);
      expect(dayOne!.id, isNot(dayTwo!.id));

      final first = repository.getAllTopics().first;
      expect(repository.getPreviousTopic(first.id), isNull);
      expect(repository.getNextTopic(first.id), isNotNull);
    });

    test('stores study notes, quiz scores, and builds Markdown summaries', () {
      final topic = repository.getAllTopics().first;

      repository.saveNote(topic.id, '  Remember lifecycle pairs.  ');
      expect(repository.noteForTopic(topic.id), 'Remember lifecycle pairs.');
      expect(repository.notesCount, 1);

      repository.saveQuizScore(topic.id, 2, 2);
      final score = repository.quizScoreForTopic(topic.id);
      expect(score, isNotNull);
      expect(score!.isPerfect, isTrue);

      final markdown = repository.buildMarkdownSummary(topic);
      expect(markdown, contains('# ${topic.title}'));
      expect(markdown, contains('## Quick Summary'));
    });
  });
}
