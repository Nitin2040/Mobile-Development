import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:mobile_dev_knowledge_hub/app.dart';
import 'package:mobile_dev_knowledge_hub/data/repositories/knowledge_repository.dart';
import 'package:mobile_dev_knowledge_hub/ui/core/widgets/category_card.dart';
import 'package:mobile_dev_knowledge_hub/ui/features/home/view_models/home_view_model.dart';

void main() {
  testWidgets('supports searching, clearing, and category navigation', (
    tester,
  ) async {
    tester.view.physicalSize = const Size(1200, 2400);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    final viewModel = HomeViewModel(repository: KnowledgeRepository());
    await tester.pumpWidget(KnowledgeHubApp(viewModel: viewModel));

    expect(find.text('Mobile Dev Hub'), findsOneWidget);
    expect(find.text('Browse Categories'), findsOneWidget);

    await tester.enterText(find.byType(TextField), 'mvvm');
    await tester.pumpAndSettle();

    expect(find.text('MVVM Explained'), findsWidgets);

    await tester.tap(find.byTooltip('Clear search'));
    await tester.pumpAndSettle();

    final androidCard = find.widgetWithText(CategoryCard, 'Android');
    await tester.ensureVisible(androidCard);
    await tester.tap(androidCard);
    await tester.pumpAndSettle();

    expect(find.text('Folder: Android/'), findsOneWidget);
  });
}
