# ARC Memory Management

> **Category:** `iOS`
> **Level:** Beginner
> **Estimated Read Time:** 5 min

---

## 🎯 What You'll Learn

- How Swift tracks object lifetimes using reference counts
- What creates a retain cycle between two objects
- When to use `weak` or `unowned` references

---

## 💡 The Big Idea (Intuition First)

Imagine a library book with a checkout counter. As long as at least one person strongly holds the book, it stays off the shelf. When everyone returns it (count hits zero), the memory is freed immediately.

Unlike tracing garbage collectors that pause your app periodically to scan memory, **Automatic Reference Counting (ARC)** inserts retain and release calls at compile time.

---

## 🧠 How It Works

```text
Strong ref added  → retain count +1
Strong ref cleared → retain count -1
Retain count == 0 → deinit() → memory freed
```

- Every **strong** reference to a class instance increments its count by 1.
- When a strong reference leaves scope or becomes `nil`, the count drops by 1.
- When the count reaches `0`, Swift calls `deinit` and frees the memory right away.
- A **`weak`** reference observes an object without increasing its retain count, automatically becoming `nil` when the object is freed.

---

## 🔍 Small Conceptual Example

```swift
class ProfileLoader {
    var onComplete: (() -> Void)?

    func load() {
        // Capture self weakly so the closure does not trap ProfileLoader.
        onComplete = { [weak self] in
            self?.refreshUI()
        }
    }
}
```

---

## ⚠️ Common Mistakes & Misconceptions

- **Mistake:** Forgetting `[weak self]` in long-lived escaping closures.
  **Better Approach:** Whenever `self` owns a closure that also references `self`, break the cycle with `[weak self]`.
- **Mistake:** Declaring delegate properties as strong references.
  **Better Approach:** Mark delegate references as `weak var delegate` so parent and child controllers do not keep each other alive forever.

---

## 📌 Quick Summary

- ARC runs at compile time, not as a stop-the-world garbage collector.
- Retain cycles happen when two class instances hold strong references to each other.
- Break parent-child and closure cycles with `weak` references.

---

## 🔗 Further Reading

- [The Swift Programming Language: Automatic Reference Counting](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/automaticreferencecounting/)
- [Mobile Dev Glossary](../Resources/mobile-dev-glossary.md)

---

*Smartly Creators Program • Mobile Development Knowledge Hub*
