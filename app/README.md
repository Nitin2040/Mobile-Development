# Mobile Development Knowledge Hub — Flutter App

Companion **Flutter (Material 3)** source scaffold for the Smartly Creators Program Mobile Development Knowledge Hub.

> **Note:** This folder contains the pure Dart/Flutter source scaffold (`lib/`, `test/`, `pubspec.yaml`, `analysis_options.yaml`). Platform runner folders (`android/`, `ios/`, `web/`) are intentionally omitted until you generate them with the Flutter SDK.

---

## Architecture

Follows a clean layered **MVVM + Repository** architecture:

```text
lib/
├── main.dart                     # Dependency wiring & app entry point
├── app.dart                      # MaterialApp & light/dark theme setup
├── domain/models/                # Immutable domain models (TopicCategory, KnowledgeTopic)
├── data/
│   ├── services/                 # Seeded concept catalog aligned with hub categories
│   └── repositories/             # Filtering, search, bookmarks & completion state
└── ui/
    ├── core/                     # Material 3 theme & reusable cards/tiles
    └── features/
        ├── home/                 # ViewModel + Home hub screen
        ├── category/             # Category topic list screen
        └── topic_detail/         # Structured concept reader (mirrors TOPIC_TEMPLATE.md)
```

---

## Features

- Browse all **7 knowledge hub categories** (`Android`, `iOS`, `Cross-Platform`, `UI-UX`, `App-Architecture`, `Deployment`, `Resources`)
- Instant **search** across titles, summaries, and category names
- **Topic reader** structured after `../Resources/TOPIC_TEMPLATE.md` (intuition first, step-by-step mechanics, small snippet, common mistakes, quick summary)
- **Bookmarks** and **Mark as Read** learning progress tracker
- Automatic **Light / Dark** Material 3 theme support with a quick in-app toggle

---

## Getting Started (Requires Flutter SDK)

From inside `app/`:

```bash
# 1. Generate platform runner folders (android/, ios/, web/)
flutter create . --org com.smartlycreators --project-name mobile_dev_knowledge_hub

# 2. Fetch packages
flutter pub get

# 3. Run static analysis & tests
flutter analyze
flutter test

# 4. Run the app
flutter run
```
