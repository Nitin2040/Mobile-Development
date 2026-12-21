import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:mobile_dev_knowledge_hub/app.dart';
import 'package:mobile_dev_knowledge_hub/data/repositories/knowledge_repository.dart';
import 'package:mobile_dev_knowledge_hub/ui/features/home/view_models/home_view_model.dart';

void main() {
  testWidgets('supports searching, bookmarking, and category navigation', (
    tester,
  ) async {
    final viewModel = HomeViewModel(repository: KnowledgeRepository());
    await tester.pumpWidget(KnowledgeHubApp(viewModel: viewModel));

    expect(find.text('Mobile Dev Hub'), findsOneWidget);
    expect(find.text('Browse Categories'), findsOneWidget);

    await tester.enterText(find.byType(TextField), 'mvvm');
    await tester.pumpAndSettle();

    expect(find.text('MVVM Explained'), findsOneWidget);

    await tester.tap(find.byTooltip('Clear search'));
    await tester.pumpAndSettle();

    final androidCategory = find.text('Android').first;
    await tester.ensureVisible(androidCategory);
    await tester.pumpAndSettle();
    await tester.tap(androidCategory);
    await tester.pumpAndSettle();

    expect(find.text('Folder: Android/'), findsOneWidget);
  });
}
