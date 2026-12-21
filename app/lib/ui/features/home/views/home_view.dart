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
                      progress: vm.completionProgress,
                    ),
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
                                  : 'No concepts found for "${vm.searchQuery}".',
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
    required this.progress,
  });

  final int completedCount;
  final int totalCount;
  final int bookmarkCount;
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
            '$completedCount of $totalCount read • $bookmarkCount saved',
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
