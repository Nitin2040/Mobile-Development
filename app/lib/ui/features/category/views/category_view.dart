import 'package:flutter/material.dart';

import '../../../../domain/models/topic_category.dart';
import '../../../core/widgets/topic_tile.dart';
import '../../home/view_models/home_view_model.dart';
import '../../topic_detail/views/topic_detail_view.dart';

/// Displays all concepts belonging to a single repository category folder.
class CategoryView extends StatelessWidget {
  const CategoryView({
    super.key,
    required this.category,
    required this.viewModel,
  });

  final TopicCategory category;
  final HomeViewModel viewModel;

  @override
  Widget build(BuildContext context) {
    return ListenableBuilder(
      listenable: viewModel,
      builder: (context, _) {
        final theme = Theme.of(context);
        final topics = viewModel.topicsForCategory(category.id);

        return Scaffold(
          appBar: AppBar(
            title: Text(category.title),
          ),
          body: SafeArea(
            child: ListView(
              padding: const EdgeInsets.fromLTRB(16, 8, 16, 24),
              children: [
                Text(
                  category.description,
                  style: theme.textTheme.bodyLarge?.copyWith(
                    color: theme.colorScheme.onSurfaceVariant,
                  ),
                ),
                const SizedBox(height: 6),
                Text(
                  'Folder: ${category.folderName}/',
                  style: theme.textTheme.labelMedium?.copyWith(
                    color: Color(category.accentColorValue),
                    fontWeight: FontWeight.w600,
                  ),
                ),
                const SizedBox(height: 16),
                if (topics.isEmpty)
                  Padding(
                    padding: const EdgeInsets.symmetric(vertical: 40),
                    child: Text(
                      'No topics available in this category yet.',
                      textAlign: TextAlign.center,
                      style: theme.textTheme.bodyMedium?.copyWith(
                        color: theme.colorScheme.onSurfaceVariant,
                      ),
                    ),
                  )
                else
                  ...topics.map(
                    (topic) => TopicTile(
                      topic: topic,
                      category: category,
                      isBookmarked: viewModel.isBookmarked(topic.id),
                      isCompleted: viewModel.isCompleted(topic.id),
                      onTap: () {
                        Navigator.of(context).push(
                          MaterialPageRoute<void>(
                            builder: (_) => TopicDetailView(
                              topic: topic,
                              viewModel: viewModel,
                            ),
                          ),
                        );
                      },
                      onToggleBookmark: () => viewModel.toggleBookmark(topic.id),
                    ),
                  ),
              ],
            ),
          ),
        );
      },
    );
  }
}
