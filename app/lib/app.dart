import 'package:flutter/material.dart';

import 'ui/core/app_theme.dart';
import 'ui/features/home/view_models/home_view_model.dart';
import 'ui/features/home/views/home_view.dart';

/// Root widget configuring Material 3 themes and the Home hub view.
class KnowledgeHubApp extends StatelessWidget {
  const KnowledgeHubApp({super.key, required this.viewModel});

  final HomeViewModel viewModel;

  @override
  Widget build(BuildContext context) {
    return ListenableBuilder(
      listenable: viewModel,
      builder: (context, _) {
        return MaterialApp(
          title: 'Mobile Dev Knowledge Hub',
          debugShowCheckedModeBanner: false,
          theme: AppTheme.light(),
          darkTheme: AppTheme.dark(),
          themeMode: viewModel.isDarkMode ? ThemeMode.dark : ThemeMode.light,
          home: HomeView(viewModel: viewModel),
        );
      },
    );
  }
}
