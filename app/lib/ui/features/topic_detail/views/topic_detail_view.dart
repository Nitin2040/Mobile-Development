import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import '../../../../domain/models/knowledge_topic.dart';
import '../../home/view_models/home_view_model.dart';

/// Structured concept reader mirroring `Resources/TOPIC_TEMPLATE.md`.
class TopicDetailView extends StatelessWidget {
  const TopicDetailView({
    super.key,
    required this.topic,
    required this.viewModel,
  });

  final KnowledgeTopic topic;
  final HomeViewModel viewModel;

  @override
  Widget build(BuildContext context) {
    return ListenableBuilder(
      listenable: viewModel,
      builder: (context, _) {
        final theme = Theme.of(context);
        final scheme = theme.colorScheme;
        final category = viewModel.categoryById(topic.categoryId);
        final isBookmarked = viewModel.isBookmarked(topic.id);
        final isCompleted = viewModel.isCompleted(topic.id);

        return Scaffold(
          appBar: AppBar(
            title: Text(category?.title ?? 'Concept'),
            actions: [
              IconButton(
                onPressed: () => viewModel.toggleBookmark(topic.id),
                tooltip: isBookmarked ? 'Remove bookmark' : 'Bookmark topic',
                icon: Icon(
                  isBookmarked ? Icons.bookmark : Icons.bookmark_border,
                ),
              ),
            ],
          ),
          body: SafeArea(
            child: ListView(
              padding: const EdgeInsets.fromLTRB(16, 8, 16, 32),
              children: [
                Text(
                  topic.title,
                  style: theme.textTheme.headlineSmall?.copyWith(
                    fontWeight: FontWeight.w700,
                  ),
                ),
                const SizedBox(height: 8),
                Wrap(
                  spacing: 8,
                  runSpacing: 6,
                  children: [
                    _MetaChip(label: topic.level.label),
                    _MetaChip(label: '${topic.readTimeMinutes} min read'),
                    if (category != null)
                      _MetaChip(
                        label: '${category.folderName}/${topic.fileName}',
                      ),
                  ],
                ),
                const SizedBox(height: 20),
                _SectionCard(
                  title: "What You'll Learn",
                  icon: Icons.track_changes_outlined,
                  child: _BulletList(items: topic.whatYouWillLearn),
                ),
                _SectionCard(
                  title: 'The Big Idea (Intuition First)',
                  icon: Icons.lightbulb_outline,
                  child: Text(
                    topic.bigIdea,
                    style: theme.textTheme.bodyMedium?.copyWith(height: 1.5),
                  ),
                ),
                _SectionCard(
                  title: 'How It Works',
                  icon: Icons.layers_outlined,
                  child: _BulletList(items: topic.howItWorks, numbered: true),
                ),
                _SectionCard(
                  title: 'Small Conceptual Example (${topic.exampleLanguage})',
                  icon: Icons.code,
                  trailing: IconButton(
                    tooltip: 'Copy code example',
                    constraints: const BoxConstraints(
                      minWidth: 48,
                      minHeight: 48,
                    ),
                    icon: const Icon(Icons.copy_outlined, size: 18),
                    onPressed: () async {
                      await Clipboard.setData(
                        ClipboardData(text: topic.exampleCode),
                      );
                      if (!context.mounted) {
                        return;
                      }
                      ScaffoldMessenger.of(context).showSnackBar(
                        const SnackBar(
                          content: Text('Code example copied to clipboard.'),
                          duration: Duration(seconds: 2),
                        ),
                      );
                    },
                  ),
                  child: Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(14),
                    decoration: BoxDecoration(
                      color: scheme.surfaceContainerHighest,
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: SingleChildScrollView(
                      scrollDirection: Axis.horizontal,
                      child: SelectableText(
                        topic.exampleCode,
                        style: theme.textTheme.bodySmall?.copyWith(
                          fontFamily: 'monospace',
                          height: 1.5,
                        ),
                      ),
                    ),
                  ),
                ),
                _SectionCard(
                  title: 'Common Mistakes & Misconceptions',
                  icon: Icons.warning_amber_outlined,
                  child: _BulletList(items: topic.commonMistakes),
                ),
                _SectionCard(
                  title: 'Quick Summary',
                  icon: Icons.summarize_outlined,
                  child: _BulletList(items: topic.quickSummary),
                ),
                const SizedBox(height: 8),
                FilledButton.icon(
                  onPressed: () => viewModel.toggleCompleted(topic.id),
                  icon: Icon(
                    isCompleted
                        ? Icons.check_circle
                        : Icons.check_circle_outline,
                  ),
                  label: Text(
                    isCompleted ? 'Marked as Read' : 'Mark as Read',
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

class _MetaChip extends StatelessWidget {
  const _MetaChip({required this.label});

  final String label;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(
        color: scheme.surfaceContainerHighest,
        borderRadius: BorderRadius.circular(20),
      ),
      child: Text(
        label,
        style: Theme.of(context).textTheme.labelSmall?.copyWith(
              color: scheme.onSurfaceVariant,
            ),
      ),
    );
  }
}

class _SectionCard extends StatelessWidget {
  const _SectionCard({
    required this.title,
    required this.icon,
    required this.child,
    this.trailing,
  });

  final String title;
  final IconData icon;
  final Widget child;
  final Widget? trailing;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Card(
      elevation: 0,
      margin: const EdgeInsets.only(bottom: 12),
      color: theme.colorScheme.surfaceContainerLow,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: BorderSide(color: theme.colorScheme.outlineVariant),
      ),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Icon(icon, size: 18, color: theme.colorScheme.primary),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    title,
                    style: theme.textTheme.titleSmall?.copyWith(
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                ),
                if (trailing != null) trailing!,
              ],
            ),
            const SizedBox(height: 10),
            child,
          ],
        ),
      ),
    );
  }
}

class _BulletList extends StatelessWidget {
  const _BulletList({required this.items, this.numbered = false});

  final List<String> items;
  final bool numbered;

  @override
  Widget build(BuildContext context) {
    final style = Theme.of(context).textTheme.bodyMedium?.copyWith(height: 1.45);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: List.generate(items.length, (index) {
        final marker = numbered ? '${index + 1}.' : '•';
        return Padding(
          padding: const EdgeInsets.only(bottom: 6),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SizedBox(
                width: 22,
                child: Text(marker, style: style),
              ),
              Expanded(child: Text(items[index], style: style)),
            ],
          ),
        );
      }),
    );
  }
}
