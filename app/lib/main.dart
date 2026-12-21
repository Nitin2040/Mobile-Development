import 'package:flutter/material.dart';

import 'app.dart';
import 'data/repositories/knowledge_repository.dart';
import 'ui/features/home/view_models/home_view_model.dart';

void main() {
  final repository = KnowledgeRepository();
  final viewModel = HomeViewModel(repository: repository);
  runApp(KnowledgeHubApp(viewModel: viewModel));
}
