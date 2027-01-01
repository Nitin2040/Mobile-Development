# iOS App Lifecycle

> **Category:** `iOS`
> **Level:** Beginner
> **Estimated Read Time:** 4 min

---

## 🎯 What You'll Learn

- The five core execution states of an iOS app.
- What happens when a user swipes home or receives a call.
- How SwiftUI observes lifecycle changes with scenePhase.

---

## 💡 The Big Idea (Intuition First)

An iOS app is like a lamp with a dimmer switch: full brightness when active, dimmed briefly during interruptions, tucked in a drawer when backgrounded, and unplugged in Suspended mode.

---

## 🧠 How It Works

- Not Running -> Inactive (transition/interruption) -> Active (foreground input).
- Background: App runs brief finite tasks after leaving the screen.
- Suspended: Kept frozen in RAM with zero CPU; OS can purge it anytime for memory.

---

## 🔍 Small Conceptual Example

```swift
@Environment(\.scenePhase) private var scenePhase

// React cleanly when scenePhase transitions to .background or .active
```

---

## ⚠️ Common Mistakes & Misconceptions

- Expecting timers or long loops to keep running indefinitely after entering Background.

---

## 📌 Quick Summary

- Save user edits when transitioning out of Active state.
- Suspended apps can be terminated silently whenever iOS needs memory.

---

*Published automatically by the 30-Day Mobile Dev Hub Curriculum • Smartly Creators Program*
