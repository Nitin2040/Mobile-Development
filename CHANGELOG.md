# Changelog

All notable daily updates to the **Mobile Development Knowledge Hub** are recorded here.

## 2027-01-01 (Day 10/30)

### Daily Curriculum Update
- Added [`iOS/ios-app-lifecycle.md`](./iOS/ios-app-lifecycle.md) — **iOS App Lifecycle** (Beginner, 4 min read).
- Updated `iOS/README.md` index table.
- Synced topic + 2 self-check quiz questions to both `app/` and `preview/`.

## 2026-12-31 (Day 9/30)

### Daily Curriculum Update
- Added [`Android/fragment-vs-activity.md`](./Android/fragment-vs-activity.md) — **Fragment vs. Activity** (Beginner, 4 min read).
- Updated `Android/README.md` index table.
- Synced topic + 2 self-check quiz questions to both `app/` and `preview/`.

## 2026-12-30 (Day 8/30)

### Daily Curriculum Update
- Added [`Resources/android-vs-ios-terminology.md`](./Resources/android-vs-ios-terminology.md) — **Android vs. iOS Terminology** (Beginner, 3 min read).
- Updated `Resources/README.md` index table.
- Synced topic + 2 self-check quiz questions to both `app/` and `preview/`.

## 2026-12-29 (Day 7/30)

### Daily Curriculum Update
- Added [`Resources/learning-roadmap.md`](./Resources/learning-roadmap.md) — **4-Week Beginner Study Path** (Beginner, 3 min read).
- Updated `Resources/README.md` index table.
- Synced topic + 2 self-check quiz questions to both `app/` and `preview/`.

## 2026-12-28 (Day 6/30)

### Daily Curriculum Update
- Added [`UI-UX/mobile-accessibility-basics.md`](./UI-UX/mobile-accessibility-basics.md) — **Mobile Accessibility Basics** (Beginner, 4 min read).
- Updated `UI-UX/README.md` index table.
- Synced topic + 2 self-check quiz questions to both `app/` and `preview/`.

## 2026-12-27 (Day 5/30)

### Daily Curriculum Update
- Added [`Deployment/app-store-review-basics.md`](./Deployment/app-store-review-basics.md) — **App Store Review Basics** (Beginner, 4 min read).
- Updated `Deployment/README.md` index table.
- Synced topic + 2 self-check quiz questions to both `app/` and `preview/`.

## 2026-12-26 (Day 4/30)

### Daily Curriculum Update
- Added [`App-Architecture/offline-first-architecture.md`](./App-Architecture/offline-first-architecture.md) — **Offline-First Architecture** (Intermediate, 5 min read).
- Updated `App-Architecture/README.md` index table.
- Synced topic + 2 self-check quiz questions to both `app/` and `preview/`.

## 2026-12-25 (Day 3/30)

### Daily Curriculum Update
- Added [`Cross-Platform/react-native-bridge-vs-jsi.md`](./Cross-Platform/react-native-bridge-vs-jsi.md) — **React Native Bridge vs. JSI** (Intermediate, 5 min read).
- Updated `Cross-Platform/README.md` index table.
- Synced topic + 2 self-check quiz questions to both `app/` and `preview/`.

## 2026-12-24 (Day 2/30)

### Daily Curriculum Update
- Added [`iOS/uikit-vs-swiftui.md`](./iOS/uikit-vs-swiftui.md) — **UIKit vs. SwiftUI** (Beginner, 4 min read).
- Updated `iOS/README.md` index table.
- Synced topic + 2 self-check quiz questions to both `app/` and `preview/`.

## 2026-12-23 (Day 1/30)

### Daily Curriculum Update
- Added [`Android/main-thread-and-anr.md`](./Android/main-thread-and-anr.md) — **Main Thread & ANR** (Beginner, 4 min read).
- Updated `Android/README.md` index table.
- Synced topic + 2 self-check quiz questions to both `app/` and `preview/`.

## 2026-12-21

### Knowledge Base
- Added all 7 foundational concept guides matching `Resources/TOPIC_TEMPLATE.md`:
  - `Android/activity-lifecycle.md`
  - `iOS/arc-memory-management.md`
  - `Cross-Platform/flutter-widget-tree.md`
  - `UI-UX/touch-targets-and-thumb-zone.md`
  - `App-Architecture/mvc-mvp-mvvm-compared.md`
  - `Deployment/apk-vs-aab-vs-ipa.md`
  - `Resources/mobile-dev-glossary.md`
- Updated all 7 category `README.md` index tables with direct links.

### Flutter Companion App (`app/`)
- Added `TopicQuizQuestion` and `QuizScore` models and 14 self-check quiz questions across all topics.
- Added daily featured concept rotation, level filtering (`All` / `Beginner` / `Intermediate`), previous/next topic navigation, personal study notes, quiz score tracking, and Markdown summary sharing.
- Added unit tests and `app/test/home_view_widget_test.dart`.

### Interactive Web Preview (`preview/`)
- Added 4-tab bottom navigation (`Explore`, `Quiz`, `Contribute`, `Progress`).
- Added **Daily Featured Concept** card, level filter chips, sort selector, and reading streak tracking persisted in `localStorage`.
- Added interactive **Quick Knowledge Check** inside each topic and a cross-topic **Practice Quiz** tab with category filtering.
- Added **Markdown Topic Builder** (live preview + Copy `.md` + Download `.md`) matching `Resources/TOPIC_TEMPLATE.md`.
- Added **Progress Dashboard** with per-category breakdown, study report export, and reset controls.

### Automation & CI
- Added `.github/workflows/daily-check.yml` to run automated repository and preview health checks every day at 06:30 UTC (12:00 PM IST).
