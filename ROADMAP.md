# 🗺️ Product & Knowledge Hub Roadmap

This roadmap tracks high-leverage improvements across the **Markdown knowledge base**, the **companion Flutter app (`app/`)**, and the **live web preview (`preview/`)**.

The daily **12:00 PM IST** automation picks the next unchecked item (or adds a fresh, high-value one), keeps `app/` and `preview/` aligned, commits cleanly, and pushes to `origin main` once a GitHub remote is connected.

---

## Phase 1 — Core Knowledge & App Polish (Completed)

- [x] Repository structure across all 7 categories + `CONTRIBUTING.md` + `Resources/TOPIC_TEMPLATE.md`
- [x] Flutter Material 3 scaffold (`app/`) with MVVM + Repository architecture & unit tests
- [x] Live zero-dependency web preview (`preview/`) mirroring `app/`
- [x] Copy-to-clipboard button on code examples (`TopicDetailView` & web preview)
- [x] GitHub Actions CI (`flutter analyze`, `flutter test`, `node --check`), MIT `LICENSE`, and issue templates

---

## Phase 2 — High-Leverage Learning Features (Next Up)

- [ ] Add **Beginner / Intermediate level filter chips** to `HomeView` (and sync to `preview/`)
- [ ] Add **Previous / Next Topic navigation** at the bottom of `TopicDetailView` (and sync to `preview/`)
- [ ] Add **Daily Featured Concept** card on `HomeView` rotated by day-of-year (and sync to `preview/`)
- [ ] Add **Quick Knowledge Quiz** (2–3 self-check questions per topic) inside `TopicDetailView` (and sync to `preview/`)
- [ ] Add **Widget tests** in `app/test/home_view_widget_test.dart` covering search, bookmark toggle, and category navigation
- [ ] Add **Shareable topic summary** button (copy formatted Markdown summary) in `TopicDetailView` (and sync to `preview/`)

---

## Phase 3 — Growing the Markdown Knowledge Base

Write concise, intuition-first `.md` guides following `Resources/TOPIC_TEMPLATE.md`, update the matching category `README.md`, and mirror each article into `app/lib/data/services/knowledge_seed_service.dart` and `preview/app.js`:

- [ ] `Android/activity-lifecycle.md`
- [ ] `iOS/arc-memory-management.md`
- [ ] `Cross-Platform/flutter-widget-tree.md`
- [ ] `UI-UX/touch-targets-and-thumb-zone.md`
- [ ] `App-Architecture/mvc-mvp-mvvm-compared.md`
- [ ] `Deployment/apk-vs-aab-vs-ipa.md`
- [ ] `Resources/mobile-dev-glossary.md`
- [ ] `Android/main-thread-and-anr.md`
- [ ] `iOS/uikit-vs-swiftui.md`
- [ ] `Cross-Platform/react-native-bridge-vs-jsi.md`
- [ ] `App-Architecture/offline-first-architecture.md`
- [ ] `Deployment/app-store-review-basics.md`

---

## Phase 4 — Contributor & GitHub Leverage

- [ ] Add `Resources/learning-roadmap.md` with a 4-week beginner study path
- [ ] Add `Resources/android-vs-ios-terminology.md` side-by-side cheat sheet
- [ ] Add persistent local storage guidance (`shared_preferences` optional doc note) in `app/README.md`
- [ ] Add accessibility audit checklist in `UI-UX/mobile-accessibility-basics.md`
