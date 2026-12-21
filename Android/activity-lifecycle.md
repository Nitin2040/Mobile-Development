# Activity Lifecycle

> **Category:** `Android`
> **Level:** Beginner
> **Estimated Read Time:** 4 min

---

## 🎯 What You'll Learn

- Why Android manages screen lifecycles automatically
- The difference between Created, Started, and Resumed states
- Where to allocate and release resources safely

---

## 💡 The Big Idea (Intuition First)

Think of an **Activity** like a stage play. Android is the stage manager: it opens the curtain when a user arrives, pauses the scene when a phone call interrupts, and packs up the set when memory is needed elsewhere.

Because phones have limited memory and users switch apps constantly, your screen does not own the device — Android decides when it lives, pauses, or gets reclaimed.

---

## 🧠 How It Works

```text
onCreate() → onStart() → onResume()  [Running]
                              ↓
                          onPause()  [Partially obscured]
                              ↓
                          onStop()   [Hidden in background]
                              ↓
                         onDestroy() [Cleaned up]
```

- **`onCreate()`** — Initialize the UI layout and bind state once.
- **`onStart()`** — The screen becomes visible to the user.
- **`onResume()`** — The screen is in the foreground and accepts touch input.
- **`onPause()`** — Another window partially covers it; pause transient animations or video playback.
- **`onStop()`** — The screen is completely hidden; stop heavy updates or location listeners.
- **`onDestroy()`** — Final cleanup before the Activity instance is reclaimed.

---

## 🔍 Small Conceptual Example

```kotlin
override fun onPause() {
    super.onPause()
    // Pause lightweight foreground work when the user leaves the screen.
    videoPlayer.pause()
}
```

---

## ⚠️ Common Mistakes & Misconceptions

- **Mistake:** Running network calls directly inside `onCreate()` without lifecycle awareness.
  **Better Approach:** Delegate async data loading to a lifecycle-aware holder such as a `ViewModel` so results survive screen rotations.
- **Mistake:** Holding static references to an Activity.
  **Better Approach:** Never stash a `Context` or Activity in a singleton; it prevents garbage collection and causes memory leaks.

---

## 📌 Quick Summary

- Match setup and teardown callbacks symmetrically (`onStart`/`onStop`, `onResume`/`onPause`).
- Never assume an app stays alive while backgrounded.
- Save critical UI state before leaving the foreground.

---

## 🔗 Further Reading

- [Android Developers: The Activity Lifecycle](https://developer.android.com/guide/components/activities/activity-lifecycle)
- [Mobile Dev Glossary](../Resources/mobile-dev-glossary.md)

---

*Smartly Creators Program • Mobile Development Knowledge Hub*
