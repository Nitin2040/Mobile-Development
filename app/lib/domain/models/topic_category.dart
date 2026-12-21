/// Represents one of the top-level folders in the Mobile Development Knowledge Hub.
class TopicCategory {
  const TopicCategory({
    required this.id,
    required this.title,
    required this.folderName,
    required this.description,
    required this.accentColorValue,
  });

  /// Stable identifier used to link topics to this category.
  final String id;

  /// Human-readable category title shown in cards and app bars.
  final String title;

  /// Matching folder name at the repository root (e.g. `Android`).
  final String folderName;

  /// Short summary of what concepts belong in this category.
  final String description;

  /// ARGB color value used to tint category accents.
  final int accentColorValue;
}
