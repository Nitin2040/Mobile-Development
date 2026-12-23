# Main Thread & ANR

> **Category:** `Android`
> **Level:** Beginner
> **Estimated Read Time:** 4 min

---

## 🎯 What You'll Learn

- What the Android Main (UI) thread is responsible for.
- Why blocking it triggers an Application Not Responding (ANR) dialog.
- How to keep heavy work off the UI thread.

---

## 💡 The Big Idea (Intuition First)

Think of the Main Thread like a single cashier at a busy store. If one customer takes five minutes counting coins, every other shopper freezes in line behind them.

---

## 🧠 How It Works

- Android draws UI frames and dispatches touch events on a single Main Thread.
- If input events go unhandled for about 5 seconds, the OS displays an ANR dialog.
- Move network calls, disk reads, and heavy parsing to background threads or coroutines.

---

## 🔍 Small Conceptual Example

```kotlin
lifecycleScope.launch(Dispatchers.IO) {
    val profile = repository.loadProfile()
    withContext(Dispatchers.Main) {
        renderProfile(profile)
    }
}
```

---

## ⚠️ Common Mistakes & Misconceptions

- Calling Thread.sleep() or synchronous HTTP requests directly on click handlers.
- Updating UI views directly from a background thread without switching back to Main.

---

## 📌 Quick Summary

- Keep Main Thread work fast enough to fit within 16.6 ms per frame (60 FPS).
- Offload I/O and CPU-heavy work to background dispatchers.

---

*Published automatically by the 30-Day Mobile Dev Hub Curriculum • Smartly Creators Program*
