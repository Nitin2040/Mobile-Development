# Fragment vs. Activity

> **Category:** `Android`
> **Level:** Beginner
> **Estimated Read Time:** 4 min

---

## 🎯 What You'll Learn

- The role of an Activity versus a Fragment.
- Why single-Activity architecture became popular.
- How Fragments complicate lifecycles with a separate view lifecycle.

---

## 💡 The Big Idea (Intuition First)

An Activity is a theater stage; Fragments are modular scene backdrops that can slide in, swap out, or appear side-by-side on tablets without rebuilding the entire theater.

---

## 🧠 How It Works

- An Activity hosts the window and connects to the Android OS.
- A Fragment lives inside an Activity and represents a reusable slice of UI.
- Modern Compose apps often use one Activity and swap Composable screens directly.

---

## 🔍 Small Conceptual Example

```kotlin
// Modern Android apps often prefer a single Activity host:
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { MyApp() }
    }
}
```

---

## ⚠️ Common Mistakes & Misconceptions

- Using the Fragment lifecycle instead of viewLifecycleOwner when observing UI streams.

---

## 📌 Quick Summary

- Activities represent OS-level entry windows; Fragments encapsulate modular UI.
- In Jetpack Compose, Composables replace most Fragment use cases.

---

*Published automatically by the 30-Day Mobile Dev Hub Curriculum • Smartly Creators Program*
