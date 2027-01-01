# 🗺️ Product & Knowledge Hub Roadmap

This roadmap tracks high-leverage improvements across the **Markdown knowledge base**, the **companion Flutter app (`app/`)**, and the **live web preview (`preview/`)**.

The daily automation picks the next unchecked item (or adds a fresh, high-value one), keeps `app/` and `preview/` aligned, commits cleanly, and pushes to `origin main` once a GitHub remote is connected.

---

## Phase 1 — Core Knowledge & App Polish (Completed)

- [x] Repository structure across all 7 categories + `CONTRIBUTING.md` + `Resources/TOPIC_TEMPLATE.md`
- [x] Flutter Material 3 scaffold (`app/`) with MVVM + Repository architecture & unit tests
- [x] Live zero-dependency web preview (`preview/`) mirroring `app/`
- [x] Copy-to-clipboard button on code examples (`TopicDetailView` & web preview)
- [x] GitHub Actions CI (`flutter analyze`, `flutter test`, `node --check`), MIT `LICENSE`, and issue templates

---

## Phase 2 — High-Leverage Learning Features (Completed)

- [x] Add **Beginner / Intermediate level filter chips** to `HomeView` (and sync to `preview/`)
- [x] Add **Previous / Next Topic navigation** at the bottom of `TopicDetailView` (and sync to `preview/`)
- [x] Add **Daily Featured Concept** card on `HomeView` rotated by day-of-year (and sync to `preview/`)
- [x] Add **Quick Knowledge Quiz** (2 self-check questions per topic) inside `TopicDetailView` (and sync to `preview/`)
- [x] Add **Widget tests** in `app/test/home_view_widget_test.dart` covering search, bookmark toggle, and category navigation
- [x] Add **Shareable topic summary** button (copy formatted Markdown summary) in `TopicDetailView` (and sync to `preview/`)
- [x] Add **Personal Study Notes**, **Cross-Topic Practice Quiz tab**, **Markdown Topic Builder tab**, **Learning Streak**, and **Progress Dashboard** (`preview/`)

---

## Phase 3 — Growing the Markdown Knowledge Base

Write concise, intuition-first `.md` guides following `Resources/TOPIC_TEMPLATE.md`, update the matching category `README.md`, and mirror each article into `app/lib/data/services/knowledge_seed_service.dart` and `preview/app.js`:

- [x] `Android/activity-lifecycle.md`
- [x] `iOS/arc-memory-management.md`
- [x] `Cross-Platform/flutter-widget-tree.md`
- [x] `UI-UX/touch-targets-and-thumb-zone.md`
- [x] `App-Architecture/mvc-mvp-mvvm-compared.md`
- [x] `Deployment/apk-vs-aab-vs-ipa.md`
- [x] `Resources/mobile-dev-glossary.md`
- [x] `Android/main-thread-and-anr.md`
- [x] `iOS/uikit-vs-swiftui.md`
- [x] `Cross-Platform/react-native-bridge-vs-jsi.md`
- [x] `App-Architecture/offline-first-architecture.md`
- [x] `Deployment/app-store-review-basics.md`

---

## Phase 4 — Contributor & GitHub Leverage

- [ ] Add `Resources/learning-roadmap.md` with a 4-week beginner study path
- [ ] Add `Resources/android-vs-ios-terminology.md` side-by-side cheat sheet
- [ ] Add persistent local storage guidance (`shared_preferences` optional doc note) in `app/README.md`
- [ ] Add accessibility audit checklist in `UI-UX/mobile-accessibility-basics.md`
- [ ] Add Flutter bottom-navigation tabs (`Quiz`, `Contribute`, `Progress`) mirroring `preview/`
- [x] Day 9: `Android/fragment-vs-activity.md` — Fragment vs. Activity
- [x] Day 10: `iOS/ios-app-lifecycle.md` — iOS App Lifecycle
