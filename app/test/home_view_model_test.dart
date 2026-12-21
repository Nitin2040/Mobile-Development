import 'package:flutter_test/flutter_test.dart';
import 'package:mobile_dev_knowledge_hub/data/repositories/knowledge_repository.dart';
import 'package:mobile_dev_knowledge_hub/ui/features/home/view_models/home_view_model.dart';

void main() {
  group('HomeViewModel', () {
    late HomeViewModel viewModel;

    setUp(() {
      viewModel = HomeViewModel(repository: KnowledgeRepository());
    });

    test('filters visible topics when bookmark filter is enabled', () {
      viewModel.setShowBookmarksOnly(true);
      expect(viewModel.visibleTopics, isEmpty);

      viewModel.toggleBookmark('ios-arc-memory-management');
      expect(viewModel.visibleTopics.length, 1);
      expect(viewModel.visibleTopics.first.id, 'ios-arc-memory-management');
    });

    test('notifies listeners when search query or theme changes', () {
      var notifications = 0;
      viewModel.addListener(() => notifications++);

      viewModel.updateSearchQuery('mvvm');
      expect(viewModel.visibleTopics.length, 1);

      viewModel.toggleThemeMode();
      expect(viewModel.isDarkMode, isTrue);
      expect(notifications, 2);
    });
  });
}
