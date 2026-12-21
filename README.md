# 📱 Mobile Development Knowledge Hub

**Smartly Creators Program**

This repository is a Mobile Development knowledge hub for the Smartly Creators Program — combining structured Markdown explanations with a lightweight companion **Flutter** learning app inside [`app/`](./app/).

> “Strong apps start with strong fundamentals.”

---

## 🎯 Purpose

- Explain how mobile apps work from the ground up
- Help learners understand mobile development concepts
- Encourage learning by teaching
- Build a shared mobile dev knowledge base

---

## 📚 What to Contribute

- One specific mobile development topic
- Written in Markdown (`.md`)
- Concept-first, beginner-friendly, technically accurate

### Topics include:

- Android & iOS fundamentals
- Flutter / React Native concepts
- UI & UX principles
- App architecture
- APIs & data handling
- App performance & deployment basics

---

## 🗂 Structure

```text
Mobile-Development/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   ├── workflows/ci.yml
│   └── PULL_REQUEST_TEMPLATE.md
├── Android/
├── iOS/
├── Cross-Platform/
├── UI-UX/
├── App-Architecture/
├── Deployment/
├── Resources/
│   └── TOPIC_TEMPLATE.md
├── app/                     # Companion Flutter knowledge hub app
│   ├── lib/
│   ├── test/
│   ├── pubspec.yaml
│   └── README.md
├── preview/                 # Zero-dependency live web preview mirroring app/
├── CONTRIBUTING.md
├── CHANGELOG.md
├── LICENSE
├── ROADMAP.md
└── README.md
```

| Folder | Focus Area |
| --- | --- |
| [`Android/`](./Android/) | Android OS fundamentals, lifecycles, components, Kotlin/Java concepts |
| [`iOS/`](./iOS/) | iOS fundamentals, app lifecycle, Swift/SwiftUI/UIKit concepts |
| [`Cross-Platform/`](./Cross-Platform/) | Flutter, React Native, rendering models, bridges, shared logic |
| [`UI-UX/`](./UI-UX/) | Mobile design principles, navigation, accessibility, responsive layouts |
| [`App-Architecture/`](./App-Architecture/) | MVVM, MVC, Clean Architecture, state management, APIs & data handling |
| [`Deployment/`](./Deployment/) | Build pipelines, app signing, store guidelines, performance & monitoring |
| [`Resources/`](./Resources/) | Topic template, glossaries, cheat sheets, and curated learning guides |
| [`app/`](./app/) | Companion Flutter Material 3 learning hub app (browse, search, bookmark, track reading progress) |
| [`preview/`](./preview/) | Zero-dependency interactive web preview (`node preview/serve.js`) mirroring `app/` |

See [`ROADMAP.md`](./ROADMAP.md) for upcoming features and topic guides. Licensed under the [MIT License](./LICENSE).

---

## ✍️ Guidelines

- ✔ **Knowledge-first contributions** — Markdown concept articles belong in the 7 category folders; small UI or learning-feature improvements belong in [`app/`](./app/)
- ✔ **Clear explanations with intuition** (explain *why*, not just *what*)
- ✔ **One topic per file** (keep each `.md` focused and easy to read)
- ✔ **No unrelated sample projects or build artifacts** (`build/`, APKs, IPAs)

Start with the [Topic Template](./Resources/TOPIC_TEMPLATE.md) and read the full [Contributing Guide](./CONTRIBUTING.md) before opening a pull request.

---

## 🚀 How to Contribute

**Fork → Add your `.md` → Open PR**

1. Fork this repository.
2. Pick a category folder (or check existing files to avoid duplicates).
3. Copy [`Resources/TOPIC_TEMPLATE.md`](./Resources/TOPIC_TEMPLATE.md) into the target folder and rename it (e.g., `Android/activity-lifecycle.md`).
4. Write a clear, beginner-friendly explanation of your topic.
5. Open a Pull Request and complete the PR checklist.

See [`CONTRIBUTING.md`](./CONTRIBUTING.md) for detailed instructions and formatting conventions.

---

⭐ Star the repo • ✍️ Share knowledge • 🤝 Learn together
