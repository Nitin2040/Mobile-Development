# Mobile Dev Glossary

> **Category:** `Resources`
> **Level:** Beginner
> **Estimated Read Time:** 3 min

---

## 🎯 What You'll Learn

- Core terminology shared across Android, iOS, and Flutter
- How density-independent units relate to physical pixels

---

## 💡 The Big Idea (Intuition First)

Learning a new mobile platform gets twice as fast once you realize most jargon describes the same core ideas with slightly different names.

---

## 🧠 How It Works

| Term | Plain-English Meaning |
| --- | --- |
| **dp / pt** | Logical units (`dp` on Android, `pt` on iOS) that stay visually consistent across high- and low-density screens. |
| **Main / UI Thread** | The single thread responsible for drawing frames and processing user taps. Blocking it causes freezes. |
| **Jank** | Visible stutter caused when rendering misses the frame budget (`16.6 ms` at 60 FPS or `8.3 ms` at 120 FPS). |
| **Cold Start** | Launching an app from scratch when its process is not currently in memory. |
| **Safe Area** | The screen region guaranteed not to be covered by notches, status bars, or home indicators. |
| **Lifecycle** | The sequence of states an app or screen moves through as users open, background, or close it. |

---

## 🔍 Small Conceptual Example

```text
60 FPS budget  = 1000 ms / 60  ≈ 16.6 ms per frame
120 FPS budget = 1000 ms / 120 ≈  8.3 ms per frame
```

---

## ⚠️ Common Mistakes & Misconceptions

- **Mistake:** Confusing physical pixels (`px`) with logical units (`dp` / `pt`).
  **Better Approach:** Size UI elements in logical units so buttons look the same physical size on every screen density.

---

## 📌 Quick Summary

- Master concepts first — platform vocabulary maps cleanly once fundamentals click.
- Think in logical units (`dp` / `pt`) and frame budgets (`16.6 ms` at 60 FPS).

---

## 🔗 Further Reading

- [Activity Lifecycle](../Android/activity-lifecycle.md)
- [ARC Memory Management](../iOS/arc-memory-management.md)
- [Flutter Widget Tree](../Cross-Platform/flutter-widget-tree.md)

---

*Smartly Creators Program • Mobile Development Knowledge Hub*
