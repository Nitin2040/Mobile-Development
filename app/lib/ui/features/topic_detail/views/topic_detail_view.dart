import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import '../../../../domain/models/knowledge_topic.dart';
import '../../home/view_models/home_view_model.dart';

/// Structured concept reader mirroring `Resources/TOPIC_TEMPLATE.md` with
/// quick knowledge checks, personal study notes, Markdown sharing, and
/// previous/next navigation.
class TopicDetailView extends StatefulWidget {
  const TopicDetailView({
    super.key,
    required this.topic,
    required this.viewModel,
  });

  final KnowledgeTopic topic;
  final HomeViewModel viewModel;

  @override
  State<TopicDetailView> createState() => _TopicDetailViewState();
}

class _TopicDetailViewState extends State<TopicDetailView> {
  late final TextEditingController _noteController;
  final Map<int, int> _selectedAnswers = <int, int>{};

  @override
  void initState() {
    super.initState();
    _noteController = TextEditingController(
      text: widget.viewModel.noteForTopic(widget.topic.id),
    );
  }

  @override
  void dispose() {
    _noteController.dispose();
    super.dispose();
  }

  void _selectQuizOption(int questionIndex, int optionIndex) {
    setState(() {
      _selectedAnswers[questionIndex] = optionIndex;
    });

    final questions = widget.topic.quizQuestions;
    if (_selectedAnswers.length == questions.length && questions.isNotEmpty) {
      var correct = 0;
      for (var i = 0; i < questions.length; i++) {
        if (_selectedAnswers[i] == questions[i].correctIndex) {
          correct++;
        }
      }
      widget.viewModel.saveQuizScore(widget.topic.id, correct, questions.length);
    }
  }

  void _openSiblingTopic(KnowledgeTopic target) {
    Navigator.of(context).pushReplacement(
      MaterialPageRoute<void>(
        builder: (_) => TopicDetailView(
          topic: target,
          viewModel: widget.viewModel,
        ),
      ),
    );
  }

  Future<void> _copyText(String value, String message) async {
    await Clipboard.setData(ClipboardData(text: value));
    if (!mounted) {
      return;
    }
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(message),
        duration: const Duration(seconds: 2),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final topic = widget.topic;
    final viewModel = widget.viewModel;

    return ListenableBuilder(
      listenable: viewModel,
      builder: (context, _) {
        final theme = Theme.of(context);
        final scheme = theme.colorScheme;
        final category = viewModel.categoryById(topic.categoryId);
        final isBookmarked = viewModel.isBookmarked(topic.id);
        final isCompleted = viewModel.isCompleted(topic.id);
        final previous = viewModel.previousTopic(topic.id);
        final next = viewModel.nextTopic(topic.id);
        final savedScore = viewModel.quizScoreForTopic(topic.id);

        return Scaffold(
          appBar: AppBar(
            title: Text(category?.title ?? 'Concept'),
            actions: [
              IconButton(
                onPressed: () => _copyText(
                  viewModel.shareSummaryForTopic(topic),
                  'Markdown summary copied to clipboard.',
                ),
                tooltip: 'Copy Markdown summary',
                icon: const Icon(Icons.share_outlined),
              ),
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
                    if (savedScore != null)
                      _MetaChip(
                        label:
                            'Quiz: ${savedScore.correct}/${savedScore.total}',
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
                    onPressed: () => _copyText(
                      topic.exampleCode,
                      'Code example copied to clipboard.',
                    ),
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
                if (topic.quizQuestions.isNotEmpty)
                  _SectionCard(
                    title: 'Quick Knowledge Check',
                    icon: Icons.quiz_outlined,
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: List.generate(
                        topic.quizQuestions.length,
                        (qIndex) {
                          final question = topic.quizQuestions[qIndex];
                          final picked = _selectedAnswers[qIndex];
                          final answered = picked != null;
                          final isCorrect = picked == question.correctIndex;

                          return Padding(
                            padding: const EdgeInsets.only(bottom: 14),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  '${qIndex + 1}. ${question.prompt}',
                                  style: theme.textTheme.bodyMedium?.copyWith(
                                    fontWeight: FontWeight.w600,
                                  ),
                                ),
                                const SizedBox(height: 8),
                                ...List.generate(question.options.length, (i) {
                                  final selected = picked == i;
                                  final rightOption = i == question.correctIndex;
                                  Color? bgColor;
                                  if (answered && rightOption) {
                                    bgColor = scheme.primaryContainer;
                                  } else if (answered && selected && !rightOption) {
                                    bgColor = scheme.errorContainer;
                                  }

                                  return Padding(
                                    padding: const EdgeInsets.only(bottom: 6),
                                    child: OutlinedButton(
                                      style: OutlinedButton.styleFrom(
                                        alignment: Alignment.centerLeft,
                                        backgroundColor: bgColor,
                                        minimumSize: const Size.fromHeight(44),
                                      ),
                                      onPressed: () =>
                                          _selectQuizOption(qIndex, i),
                                      child: Text(question.options[i]),
                                    ),
                                  );
                                }),
                                if (answered)
                                  Text(
                                    '${isCorrect ? 'Correct!' : 'Not quite.'} ${question.explanation}',
                                    style: theme.textTheme.bodySmall?.copyWith(
                                      color: isCorrect
                                          ? scheme.primary
                                          : scheme.error,
                                      height: 1.4,
                                    ),
                                  ),
                              ],
                            ),
                          );
                        },
                      ),
                    ),
                  ),
                _SectionCard(
                  title: 'Personal Study Notes',
                  icon: Icons.edit_note_outlined,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      TextField(
                        controller: _noteController,
                        minLines: 2,
                        maxLines: 5,
                        decoration: const InputDecoration(
                          hintText:
                              'Write your own takeaway or analogy to remember this...',
                        ),
                      ),
                      const SizedBox(height: 8),
                      Align(
                        alignment: Alignment.centerRight,
                        child: TextButton.icon(
                          onPressed: () {
                            viewModel.saveNote(topic.id, _noteController.text);
                            ScaffoldMessenger.of(context).showSnackBar(
                              const SnackBar(
                                content: Text('Study note saved.'),
                                duration: Duration(seconds: 2),
                              ),
                            );
                          },
                          icon: const Icon(Icons.save_outlined, size: 18),
                          label: const Text('Save Note'),
                        ),
                      ),
                    ],
                  ),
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
                if (previous != null || next != null) ...[
                  const SizedBox(height: 16),
                  Row(
                    children: [
                      Expanded(
                        child: OutlinedButton.icon(
                          onPressed: previous == null
                              ? null
                              : () => _openSiblingTopic(previous),
                          icon: const Icon(Icons.chevron_left),
                          label: Text(
                            previous?.title ?? 'Start',
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                          ),
                        ),
                      ),
                      const SizedBox(width: 10),
                      Expanded(
                        child: OutlinedButton.icon(
                          onPressed: next == null
                              ? null
                              : () => _openSiblingTopic(next),
                          icon: const Icon(Icons.chevron_right),
                          label: Text(
                            next?.title ?? 'End',
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                          ),
                        ),
                      ),
                    ],
                  ),
                ],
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
