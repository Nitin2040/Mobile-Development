import 'package:flutter/material.dart';

/// Maps stable domain category IDs to compile-time constant Material icons.
IconData iconForCategory(String categoryId) {
  return switch (categoryId) {
    'android' => Icons.android,
    'ios' => Icons.phone_iphone,
    'cross-platform' => Icons.devices,
    'ui-ux' => Icons.palette_outlined,
    'app-architecture' => Icons.account_tree_outlined,
    'deployment' => Icons.rocket_launch_outlined,
    'resources' => Icons.menu_book_outlined,
    _ => Icons.article_outlined,
  };
}
