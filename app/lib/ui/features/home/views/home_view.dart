import 'package:flutter/material.dart';

import '../../../../domain/models/knowledge_topic.dart';
import '../../../../domain/models/topic_category.dart';
import '../../../core/widgets/category_card.dart';
import '../../../core/widgets/topic_tile.dart';
import '../../category/views/category_view.dart';
import '../../topic_detail/views/topic_detail_view.dart';
import '../view_models/home_view_model.dart';

/// Main landing screen for the Mobile Development Knowledge Hub app.
class HomeView extends StatefulWidget {
  const HomeView({super.key, required this.viewModel});

  final HomeViewModel viewModel;

  @override
  State<HomeView> createState() => _HomeViewState();
}

class _HomeViewState extends State<HomeView> {
  final TextEditingController _searchController = TextEditingController();

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  void _openCategory(TopicCategory category) {
    Navigator.of(context).push(
      MaterialPageRoute<void>(
        builder: (_) => CategoryView(
          category: category,
          viewModel: widget.viewModel,
        ),
      ),
    );
  }

  void _openTopic(KnowledgeTopic topic) {
    Navigator.of(context).push(
      MaterialPageRoute<void>(
        builder: (_) => TopicDetailView(
          topic: topic,
          viewModel: widget.viewModel,
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final vm = widget.viewModel;

    return ListenableBuilder(
      listenable: vm,
      builder: (context, _) {
        final theme = Theme.of(context);
        final categories = vm.categories;
        final topics = vm.visibleTopics;
        final featured = vm.dailyFeaturedTopic;

        return Scaffold(
          appBar: AppBar(
            title: const Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('Mobile Dev Hub'),
                Text(
                  'Smartly Creators Program',
                  style: TextStyle(fontSize: 12, fontWeight: FontWeight.w400),
                ),
              ],
            ),
            actions: [
              IconButton(
                onPressed: vm.toggleThemeMode,
                tooltip: vm.isDarkMode
                    ? 'Switch to light theme'
                    : 'Switch to dark theme',
                icon: Icon(
                  vm.isDarkMode
                      ? Icons.light_mode_outlined
                      : Icons.dark_mode_outlined,
                ),
              ),
            ],
          ),
          body: SafeArea(
            child: LayoutBuilder(
              builder: (context, constraints) {
                final crossAxisCount = constraints.maxWidth >= 720 ? 3 : 2;

                return ListView(
                  padding: const EdgeInsets.fromLTRB(16, 8, 16, 24),
                  children: [
                    _HeroProgressCard(
                      completedCount: vm.completedCount,
                      totalCount: vm.totalTopicCount,
                      bookmarkCount: vm.bookmarkCount,
                      quizzesTakenCount: vm.quizzesTakenCount,
                      progress: vm.completionProgress,
                    ),
                    if (featured != null) ...[
                      const SizedBox(height: 14),
                      _DailyFeaturedCard(
                        topic: featured,
                        category: vm.categoryById(featured.categoryId),
                        onTap: () => _openTopic(featured),
                      ),
                    ],
                    const SizedBox(height: 16),
                    TextField(
                      controller: _searchController,
                      onChanged: vm.updateSearchQuery,
                      decoration: InputDecoration(
                        hintText: 'Search concepts, categories, or levels...',
                        prefixIcon: const Icon(Icons.search),
                        suffixIcon: vm.searchQuery.isEmpty
                            ? null
                            : IconButton(
                                tooltip: 'Clear search',
                                onPressed: () {
                                  _searchController.clear();
                                  vm.updateSearchQuery('');
                                },
                                icon: const Icon(Icons.close),
                              ),
                      ),
                    ),
                    const SizedBox(height: 12),
                    Wrap(
                      spacing: 8,
                      runSpacing: 8,
                      children: [
                        FilterChip(
                          label: const Text('All Levels'),
                          selected: vm.selectedLevel == null,
                          onSelected: (_) => vm.setLevelFilter(null),
                        ),
                        ...TopicLevel.values.map(
                          (level) => FilterChip(
                            label: Text(level.label),
                            selected: vm.selectedLevel == level,
                            onSelected: (_) => vm.setLevelFilter(
                              vm.selectedLevel == level ? null : level,
                            ),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 20),
                    Text(
                      'Browse Categories',
                      style: theme.textTheme.titleMedium?.copyWith(
                        fontWeight: FontWeight.w700,
                      ),
                    ),
                    const SizedBox(height: 10),
                    GridView.builder(
                      shrinkWrap: true,
                      physics: const NeverScrollableScrollPhysics(),
                      itemCount: categories.length,
                      gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                        crossAxisCount: crossAxisCount,
                        crossAxisSpacing: 10,
                        mainAxisSpacing: 10,
                        childAspectRatio: 1.25,
                      ),
                      itemBuilder: (context, index) {
                        final category = categories[index];
                        return CategoryCard(
                          category: category,
                          topicCount: vm.topicCountForCategory(category.id),
                          onTap: () => _openCategory(category),
                        );
                      },
                    ),
                    const SizedBox(height: 22),
                    Wrap(
                      alignment: WrapAlignment.spaceBetween,
                      crossAxisAlignment: WrapCrossAlignment.center,
                      spacing: 8,
                      runSpacing: 8,
                      children: [
                        Text(
                          vm.showBookmarksOnly
                              ? 'Bookmarked Topics'
                              : 'Concept Library',
                          style: theme.textTheme.titleMedium?.copyWith(
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                        SegmentedButton<bool>(
                          segments: [
                            const ButtonSegment<bool>(
                              value: false,
                              label: Text('All'),
                            ),
                            ButtonSegment<bool>(
                              value: true,
                              label: Text('Saved (${vm.bookmarkCount})'),
                            ),
                          ],
                          selected: {vm.showBookmarksOnly},
                          onSelectionChanged: (selection) {
                            vm.setShowBookmarksOnly(selection.first);
                          },
                        ),
                      ],
                    ),
                    const SizedBox(height: 12),
                    if (topics.isEmpty)
                      Padding(
                        padding: const EdgeInsets.symmetric(vertical: 32),
                        child: Column(
                          children: [
                            Icon(
                              Icons.menu_book_outlined,
                              size: 40,
                              color: theme.colorScheme.onSurfaceVariant,
                            ),
                            const SizedBox(height: 8),
                            Text(
                              vm.showBookmarksOnly
                                  ? 'No bookmarked topics match your filter.'
                                  : 'No concepts found matching your filters.',
                              textAlign: TextAlign.center,
                              style: theme.textTheme.bodyMedium?.copyWith(
                                color: theme.colorScheme.onSurfaceVariant,
                              ),
                            ),
                          ],
                        ),
                      )
                    else
                      ...topics.map(
                        (topic) => TopicTile(
                          topic: topic,
                          category: vm.categoryById(topic.categoryId),
                          isBookmarked: vm.isBookmarked(topic.id),
                          isCompleted: vm.isCompleted(topic.id),
                          onTap: () => _openTopic(topic),
                          onToggleBookmark: () => vm.toggleBookmark(topic.id),
                        ),
                      ),
                  ],
                );
              },
            ),
          ),
        );
      },
    );
  }
}

class _HeroProgressCard extends StatelessWidget {
  const _HeroProgressCard({
    required this.completedCount,
    required this.totalCount,
    required this.bookmarkCount,
    required this.quizzesTakenCount,
    required this.progress,
  });

  final int completedCount;
  final int totalCount;
  final int bookmarkCount;
  final int quizzesTakenCount;
  final double progress;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final scheme = theme.colorScheme;

    return Container(
      padding: const EdgeInsets.all(18),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(20),
        gradient: LinearGradient(
          colors: [
            scheme.primaryContainer,
            scheme.secondaryContainer,
          ],
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            '“Strong apps start with strong fundamentals.”',
            style: theme.textTheme.titleMedium?.copyWith(
              fontWeight: FontWeight.w700,
              color: scheme.onPrimaryContainer,
            ),
          ),
          const SizedBox(height: 12),
          ClipRRect(
            borderRadius: BorderRadius.circular(8),
            child: LinearProgressIndicator(
              value: progress,
              minHeight: 8,
              backgroundColor: scheme.surface.withAlpha(140),
            ),
          ),
          const SizedBox(height: 8),
          Text(
            '$completedCount of $totalCount read • $bookmarkCount saved • $quizzesTakenCount quizzes done',
            style: theme.textTheme.bodySmall?.copyWith(
              color: scheme.onPrimaryContainer,
              fontWeight: FontWeight.w500,
            ),
          ),
        ],
      ),
    );
  }
}

class _DailyFeaturedCard extends StatelessWidget {
  const _DailyFeaturedCard({
    required this.topic,
    required this.category,
    required this.onTap,
  });

  final KnowledgeTopic topic;
  final TopicCategory? category;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final scheme = theme.colorScheme;

    return Card(
      elevation: 0,
      clipBehavior: Clip.antiAlias,
      color: scheme.surfaceContainerLow,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(18),
        side: BorderSide(color: scheme.outlineVariant),
      ),
      child: InkWell(
        onTap: onTap,
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Row(
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'DAILY FEATURED CONCEPT • ${category?.title ?? 'Hub'}',
                      style: theme.textTheme.labelSmall?.copyWith(
                        color: scheme.primary,
                        fontWeight: FontWeight.w700,
                        letterSpacing: 0.4,
                      ),
                    ),
                    const SizedBox(height: 6),
                    Text(
                      topic.title,
                      style: theme.textTheme.titleMedium?.copyWith(
                        fontWeight: FontWeight.w700,
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      topic.summary,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: theme.textTheme.bodySmall?.copyWith(
                        color: scheme.onSurfaceVariant,
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(width: 12),
              Icon(
                Icons.arrow_forward_rounded,
                color: scheme.primary,
              ),
            ],
          ),
        ),
      ),
    );
  }
}
