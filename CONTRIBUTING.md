# Contributing to the Mobile Development Knowledge Hub

Thank you for contributing to the **Smartly Creators Program** Mobile Development Knowledge Hub!

This repository combines **concept-first Markdown explanations** with a single companion **Flutter learning hub app** in [`app/`](./app/).

> “Strong apps start with strong fundamentals.”

---

## 🚫 What NOT to Submit

- Unrelated mobile app projects, extra sample repos, or build artifacts (`node_modules`, `build/`, APKs, IPAs)
- Copy-pasted tutorials or unverified AI-generated dumps
- Multiple unrelated concepts crammed into a single `.md` file
- Promotional links or paid-only resources

---

## ✅ What Makes a Great Contribution

- **One topic per file** — focus deeply on a single concept (e.g., *Activity Lifecycle* rather than *All of Android*).
- **Intuition first** — start with a plain-English mental model or analogy before diving into technical details.
- **Beginner-friendly & accurate** — define jargon when you first introduce it and double-check technical facts.
- **Small focused app improvements** — improvements inside [`app/`](./app/) should preserve the layered MVVM + Repository architecture and keep the app focused on learning.
- **Consistent structure** — follow [`Resources/TOPIC_TEMPLATE.md`](./Resources/TOPIC_TEMPLATE.md) for Markdown topics.

---

## 🗂 Choosing the Right Folder

| Folder | Put Your Topic Here If It Covers… |
| --- | --- |
| `Android/` | Activities, Fragments, Intents, Gradle basics, Jetpack Compose, Kotlin coroutines, Android permissions |
| `iOS/` | App/ViewController lifecycle, SwiftUI vs. UIKit, ARC memory management, Delegates, iOS permissions |
| `Cross-Platform/` | Flutter widget tree, React Native bridge/JSI, hot reload, platform channels, native vs. cross-platform |
| `UI-UX/` | Safe areas, touch targets, navigation patterns, responsive layouts, accessibility, dark mode |
| `App-Architecture/` | MVC/MVP/MVVM, Clean Architecture, state management, REST/GraphQL APIs, caching, offline-first data |
| `Deployment/` | App signing, App Store / Play Store review, CI/CD concepts, app size, profiling, crash monitoring |
| `Resources/` | Cross-category cheat sheets, glossaries, learning roadmaps, and contribution templates |

Not sure where a topic fits? Open an issue or mention your reasoning in the Pull Request description.

---

## 📝 File Naming Conventions

Use **lowercase kebab-case** with a `.md` extension:

- ✅ `activity-lifecycle.md`
- ✅ `flutter-widget-tree.md`
- ✅ `offline-first-architecture.md`
- ❌ `Activity Lifecycle.md`
- ❌ `my_topic_FINAL.md`

---

## 🚀 Step-by-Step Contribution Workflow

### 1. Fork & Clone

Click **Fork** on GitHub, then clone your fork locally:

```bash
git clone https://github.com/<your-username>/Mobile-Development.git
cd Mobile-Development
```

### 2. Create a Branch

Create a descriptive branch for your topic:

```bash
git checkout -b add-activity-lifecycle
```

### 3. Add Your Markdown File

1. Copy `Resources/TOPIC_TEMPLATE.md` into the appropriate category folder.
2. Rename it using lowercase kebab-case (e.g., `Android/activity-lifecycle.md`).
3. Fill in every section thoughtfully.
4. *(Optional)* Add a link to your new file in that folder's `README.md` index.

### 4. Review Your Writing

Check for:

- Clear headings and short, readable paragraphs
- Working Markdown formatting and code block language tags
- Accurate technical claims and terminology
- Proper credit/links if referencing external docs

### 5. Commit & Push

```bash
git add .
git commit -m "docs(android): add activity lifecycle guide"
git push origin add-activity-lifecycle
```

### 6. Open a Pull Request

Open a PR from your branch to `main` and fill out the [Pull Request template](./.github/PULL_REQUEST_TEMPLATE.md).

---

## ✅ Pull Request Review Checklist

Maintainers will review submissions for:

- [ ] Content-only (no full app projects or binary files)
- [ ] Correct category folder and kebab-case filename
- [ ] One focused topic per file
- [ ] Clear intuition, accurate explanations, and well-formatted Markdown
- [ ] No duplicate of an existing topic

---

Thank you for helping the community learn together! 🤝
