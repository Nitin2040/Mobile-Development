# Mobile Accessibility Basics

> **Category:** `UI-UX`
> **Level:** Beginner
> **Estimated Read Time:** 4 min

---

## 🎯 What You'll Learn

- How TalkBack and VoiceOver navigate mobile UIs.
- Why dynamic font scaling prevents clipped layouts.
- How contrast and semantic labels improve usability for everyone.

---

## 💡 The Big Idea (Intuition First)

Accessibility is like curb cuts on sidewalks — designed for wheelchairs, yet helpful for parents with strollers, travelers with luggage, and everyone using a phone in bright sunlight.

---

## 🧠 How It Works

- Screen readers announce each control's semantic label, role, and state.
- Users can increase system text size globally; avoid fixed-height text containers.
- Aim for at least 4.5:1 contrast for normal body text against its background.

---

## 🔍 Small Conceptual Example

```dart
IconButton(
  onPressed: onToggleBookmark,
  tooltip: 'Bookmark topic', // Read aloud by screen readers
  icon: const Icon(Icons.bookmark_border),
)
```

---

## ⚠️ Common Mistakes & Misconceptions

- Relying solely on red/green color without text or icon indicators.
- Giving icon-only buttons no semantic label or tooltip.

---

## 📌 Quick Summary

- Label every icon-only action clearly for TalkBack and VoiceOver.
- Test layouts with large system font sizes and high contrast.

---

*Published automatically by the 30-Day Mobile Dev Hub Curriculum • Smartly Creators Program*
