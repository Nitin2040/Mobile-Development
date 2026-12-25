# React Native Bridge vs. JSI

> **Category:** `Cross-Platform`
> **Level:** Intermediate
> **Estimated Read Time:** 5 min

---

## 🎯 What You'll Learn

- How the classic asynchronous JSON bridge worked.
- How JSI (JavaScript Interface) enables direct synchronous calls.
- Why the new architecture improves gestures and scrolling.

---

## 💡 The Big Idea (Intuition First)

The old bridge was like passing handwritten JSON notes through a mail slot. JSI gives JavaScript a direct phone line to native C++ objects with zero serialization delay.

---

## 🧠 How It Works

- Legacy Bridge serialized messages to JSON, queued them asynchronously, and deserialized on the native side.
- JSI exposes C++ HostObjects directly to the JavaScript engine (e.g., Hermes).
- TurboModules and Fabric build on JSI for faster, synchronous-capable native calls.

---

## 🔍 Small Conceptual Example

```javascript
// Conceptually, JSI lets JS invoke native methods directly without JSON queues
const screenWidth = global.nativeLayout.getWidth();
console.log('Width:', screenWidth);
```

---

## ⚠️ Common Mistakes & Misconceptions

- Assuming cross-platform JS always runs slower because of the legacy bridge.
- Sending massive arrays across the old bridge on every scroll frame.

---

## 📌 Quick Summary

- The legacy bridge relied on asynchronous JSON serialization.
- JSI removes serialization overhead by connecting JS directly to C++.

---

*Published automatically by the 30-Day Mobile Dev Hub Curriculum • Smartly Creators Program*
