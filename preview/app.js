const CATEGORIES = [
  {
    id: "android",
    title: "Android",
    folderName: "Android",
    description: "OS fundamentals, lifecycles, components, and Compose.",
    accent: "#2E7D32",
    icon: `<path fill="currentColor" d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85a.637.637 0 0 0-.83.22l-1.88 3.24a11.43 11.43 0 0 0-8.94 0L5.65 5.67a.643.643 0 0 0-.87-.2c-.28.18-.37.54-.22.83L6.4 9.48A10.78 10.78 0 0 0 1 18h22a10.78 10.78 0 0 0-5.4-8.52ZM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z"/>`,
  },
  {
    id: "ios",
    title: "iOS",
    folderName: "iOS",
    description: "App states, SwiftUI vs. UIKit, ARC memory management.",
    accent: "#3949AB",
    icon: `<path fill="currentColor" d="M15.5 1h-8A2.5 2.5 0 0 0 5 3.5v17A2.5 2.5 0 0 0 7.5 23h8a2.5 2.5 0 0 0 2.5-2.5v-17A2.5 2.5 0 0 0 15.5 1Zm-4 21a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3ZM16 18H7V4h9v14Z"/>`,
  },
  {
    id: "cross-platform",
    title: "Cross-Platform",
    folderName: "Cross-Platform",
    description: "Flutter widget trees, React Native JSI, and shared code.",
    accent: "#00838F",
    icon: `<path fill="currentColor" d="M4 6h18V4H4a2 2 0 0 0-2 2v11H0v3h14v-3H4V6Zm19 2h-6a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1Zm-1 9h-4v-7h4v7Z"/>`,
  },
  {
    id: "ui-ux",
    title: "UI & UX",
    folderName: "UI-UX",
    description: "Touch targets, safe areas, navigation, and accessibility.",
    accent: "#C2185B",
    icon: `<path fill="currentColor" d="M12 3a9 9 0 0 0 0 18c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16a5 5 0 0 0 5-5c0-4.42-4.03-8-9-8Zm-5.5 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm3-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm3 4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z"/>`,
  },
  {
    id: "app-architecture",
    title: "Architecture & Data",
    folderName: "App-Architecture",
    description: "MVVM, Clean Architecture, state, APIs, and caching.",
    accent: "#EF6C00",
    icon: `<path fill="currentColor" d="M22 11V3h-7v3H9V3H2v8h7V8h2v10h4v3h7v-8h-7v3h-2V8h2v3h7Z"/>`,
  },
  {
    id: "deployment",
    title: "Deployment",
    folderName: "Deployment",
    description: "Code signing, APK/AAB/IPA, store review, and profiling.",
    accent: "#5E35B1",
    icon: `<path fill="currentColor" d="M12 2.5s4.5 2.04 4.5 10.5c0 2.49-1.04 5.57-1.6 7H9.1c-.56-1.43-1.6-4.51-1.6-7C7.5 4.54 12 2.5 12 2.5Zm0 6a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM6 16c-.69.59-1.5 1.72-1.5 3.5l2.5-.5.5-2.5L6 16Zm12 0-1.5.5.5 2.5 2.5.5C19.5 17.72 18.69 16.59 18 16Z"/>`,
  },
  {
    id: "resources",
    title: "Resources",
    folderName: "Resources",
    description: "Templates, glossaries, cheat sheets, and study guides.",
    accent: "#455A64",
    icon: `<path fill="currentColor" d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1Zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5Z"/>`,
  },
];

const TOPICS = [
  {
    id: "android-activity-lifecycle",
    categoryId: "android",
    title: "Activity Lifecycle",
    fileName: "activity-lifecycle.md",
    summary: "How Android creates, pauses, stops, and destroys screens.",
    level: "Beginner",
    readTimeMinutes: 4,
    whatYouWillLearn: [
      "Why Android manages screen lifecycles automatically.",
      "The difference between Created, Started, and Resumed states.",
      "Where to allocate and release resources safely.",
    ],
    bigIdea:
      "Think of an Activity like a stage play. Android is the stage manager: it opens the curtain when a user arrives, pauses the scene when a phone call interrupts, and packs up the set when memory is needed elsewhere.",
    howItWorks: [
      "onCreate(): Initialize UI layout and bind state once.",
      "onStart(): The screen becomes visible to the user.",
      "onResume(): The screen is in the foreground and accepts input.",
      "onPause(): Another window partially covers it; pause transient animations.",
      "onStop(): The screen is completely hidden; stop heavy updates.",
      "onDestroy(): Final cleanup before the Activity instance is reclaimed.",
    ],
    exampleLanguage: "kotlin",
    exampleCode: `override fun onPause() {\n    super.onPause()\n    // Pause lightweight foreground work when user leaves the screen.\n    videoPlayer.pause()\n}`,
    commonMistakes: [
      "Running network calls directly inside onCreate() without lifecycle awareness.",
      "Holding static references to an Activity, causing memory leaks.",
    ],
    quickSummary: [
      "Match setup and teardown callbacks symmetrically.",
      "Never assume an app stays alive while backgrounded.",
      "Save critical UI state before leaving the foreground.",
    ],
  },
  {
    id: "ios-arc-memory-management",
    categoryId: "ios",
    title: "ARC Memory Management",
    fileName: "arc-memory-management.md",
    summary: "Automatic Reference Counting, strong vs. weak references.",
    level: "Beginner",
    readTimeMinutes: 5,
    whatYouWillLearn: [
      "How Swift tracks object lifetimes using reference counts.",
      "What creates a retain cycle between two objects.",
      "When to use weak or unowned references.",
    ],
    bigIdea:
      "Imagine a library book with a checkout counter. As long as at least one person strongly holds the book, it stays off the shelf. When everyone returns it (count hits zero), memory is freed immediately.",
    howItWorks: [
      "Every strong reference to a class instance increments its count by 1.",
      "When a strong reference leaves scope or becomes nil, the count drops by 1.",
      "When the count reaches 0, Swift calls deinit and frees the memory.",
      "A weak reference observes an object without increasing its retain count.",
    ],
    exampleLanguage: "swift",
    exampleCode: `class ProfileLoader {\n    var onComplete: (() -> Void)?\n\n    func load() {\n        // Capture self weakly so the closure does not trap ProfileLoader.\n        onComplete = { [weak self] in\n            self?.refreshUI()\n        }\n    }\n}`,
    commonMistakes: [
      "Forgetting [weak self] in long-lived escaping closures.",
      "Using strong delegate properties instead of weak var delegate.",
    ],
    quickSummary: [
      "ARC runs at compile time, not as a stop-the-world garbage collector.",
      "Break parent-child cycles with weak references.",
    ],
  },
  {
    id: "flutter-widget-tree",
    categoryId: "cross-platform",
    title: "Flutter Widget Tree",
    fileName: "flutter-widget-tree.md",
    summary: "Understanding Widget, Element, and RenderObject trees.",
    level: "Beginner",
    readTimeMinutes: 4,
    whatYouWillLearn: [
      "Why Flutter widgets are lightweight, immutable blueprints.",
      "How the Element tree reconciles UI updates efficiently.",
      "What the RenderObject tree actually measures and paints.",
    ],
    bigIdea:
      "Widgets are architectural blueprints, Elements are the site supervisors keeping track of what is already built, and RenderObjects are the actual walls painted on screen.",
    howItWorks: [
      "Your build() method returns a tree of immutable Widget descriptions.",
      "Flutter compares new widgets against existing Elements using runtimeType and Key.",
      "Unchanged RenderObjects stay in place while only modified properties repaint.",
    ],
    exampleLanguage: "dart",
    exampleCode: `class GreetingCard extends StatelessWidget {\n  const GreetingCard({super.key, required this.name});\n\n  final String name;\n\n  @override\n  Widget build(BuildContext context) {\n    return Card(child: Text('Hello, $name'));\n  }\n}`,
    commonMistakes: [
      "Putting heavy computation or API requests inside build().",
      "Rebuilding the entire screen when only one small label changed.",
    ],
    quickSummary: [
      "Keep build() fast, pure, and side-effect free.",
      "Use const constructors so Flutter can skip unnecessary work.",
    ],
  },
  {
    id: "ui-touch-targets",
    categoryId: "ui-ux",
    title: "Touch Targets & Thumb Zone",
    fileName: "touch-targets-and-thumb-zone.md",
    summary: "Designing comfortable, accurate one-handed interactions.",
    level: "Beginner",
    readTimeMinutes: 3,
    whatYouWillLearn: [
      "Minimum recommended tap target sizes on Android and iOS.",
      "Why primary actions belong inside the natural thumb arc.",
      "How spacing prevents accidental mis-taps.",
    ],
    bigIdea:
      "A fingertip is far wider than a mouse cursor. Designing mobile tap targets like desktop links forces users to squint and tap twice.",
    howItWorks: [
      "Android Material guidelines recommend at least 48x48 dp tap areas.",
      "Apple Human Interface Guidelines recommend at least 44x44 pt.",
      "Place frequent navigation and primary actions near the bottom edge.",
    ],
    exampleLanguage: "dart",
    exampleCode: `// Ensure small icons remain easy to tap with generous constraints.\nIconButton(\n  onPressed: onBookmark,\n  constraints: const BoxConstraints(minWidth: 48, minHeight: 48),\n  icon: const Icon(Icons.bookmark_border),\n)`,
    commonMistakes: [
      "Making destructive buttons sit directly beside frequent actions.",
      "Sizing tap areas strictly around tiny 16px icons with no padding.",
    ],
    quickSummary: [
      "Target 44–48 logical units minimum for every interactive control.",
      "Optimize primary flows for comfortable one-handed reach.",
    ],
  },
  {
    id: "arch-mvvm-explained",
    categoryId: "app-architecture",
    title: "MVVM Explained",
    fileName: "mvc-mvp-mvvm-compared.md",
    summary: "Separating UI rendering, presentation state, and data.",
    level: "Intermediate",
    readTimeMinutes: 5,
    whatYouWillLearn: [
      "The responsibilities of Model, View, and ViewModel.",
      "Why unidirectional data flow makes bugs easier to trace.",
      "How MVVM improves testability without spinning up UI widgets.",
    ],
    bigIdea:
      "A restaurant kitchen runs smoothly when waiters (Views) do not cook food, chefs (Models/Repositories) do not seat guests, and the order ticket coordinator (ViewModel) keeps everyone synchronized.",
    howItWorks: [
      "Views render immutable UI state and forward user actions to ViewModels.",
      "ViewModels hold UI state, invoke Repositories, and notify listeners.",
      "Repositories hide where data comes from (memory cache, DB, or network).",
    ],
    exampleLanguage: "dart",
    exampleCode: `class CounterViewModel extends ChangeNotifier {\n  int _count = 0;\n  int get count => _count;\n\n  void increment() {\n    _count++;\n    notifyListeners();\n  }\n}`,
    commonMistakes: [
      "Letting Views call HTTP clients or databases directly.",
      "Storing BuildContext or widget references inside ViewModels.",
    ],
    quickSummary: [
      "Keep Views lean and reactive.",
      "Test ViewModels independently as plain Dart classes.",
    ],
  },
  {
    id: "deploy-apk-aab-ipa",
    categoryId: "deployment",
    title: "APK vs. AAB vs. IPA",
    fileName: "apk-vs-aab-vs-ipa.md",
    summary: "Mobile packaging formats and how stores deliver lean installs.",
    level: "Beginner",
    readTimeMinutes: 3,
    whatYouWillLearn: [
      "The purpose of APK and AAB on Android.",
      "How IPA bundles iOS apps for TestFlight and the App Store.",
      "Why app stores split deliveries per device architecture.",
    ],
    bigIdea:
      "An APK is a ready-to-wear suitcase containing every outfit size. An AAB is a tailor blueprint that lets Google Play ship only the clothes that fit the user’s phone.",
    howItWorks: [
      "APK (Android Package Kit): Direct installable binary for testing and sideloading.",
      "AAB (Android App Bundle): Upload format Google Play optimizes per device ABI and screen density.",
      "IPA (iOS App Store Package): Signed archive distributed via App Store Connect or TestFlight.",
    ],
    exampleLanguage: "bash",
    exampleCode: `# Generate optimized store bundles with Flutter\nflutter build appbundle --release\nflutter build ipa --release`,
    commonMistakes: [
      "Uploading debug builds instead of signed release artifacts.",
      "Ignoring unused assets that bloat download size across every format.",
    ],
    quickSummary: [
      "Use APKs for quick local installs; upload AABs to Google Play.",
      "Always code-sign release binaries before distribution.",
    ],
  },
  {
    id: "res-mobile-glossary",
    categoryId: "resources",
    title: "Mobile Dev Glossary",
    fileName: "mobile-dev-glossary.md",
    summary: "Plain-English definitions of core mobile terms.",
    level: "Beginner",
    readTimeMinutes: 3,
    whatYouWillLearn: [
      "Core terminology shared across Android, iOS, and Flutter.",
      "How density-independent units relate to physical pixels.",
    ],
    bigIdea:
      "Learning a new platform gets twice as fast once you realize most jargon describes the same core ideas with different names.",
    howItWorks: [
      "dp / pt: Logical units that stay physically consistent across screen densities.",
      "Main / UI Thread: The single thread responsible for drawing frames and handling taps.",
      "Jank: Dropped frames when rendering misses the 16.6ms (60 FPS) or 8.3ms (120 FPS) budget.",
      "Cold Start: Launching an app from scratch when its process is not in memory.",
    ],
    exampleLanguage: "text",
    exampleCode: `60 FPS budget  = 1000 ms / 60  ≈ 16.6 ms per frame\n120 FPS budget = 1000 ms / 120 ≈  8.3 ms per frame`,
    commonMistakes: [
      "Confusing physical pixels (px) with logical points/dp when sizing layouts.",
    ],
    quickSummary: [
      "Focus on concepts first—platform vocabulary maps cleanly once fundamentals click.",
    ],
  },
];

const STORAGE_KEY = "mobile_dev_hub_preview_state_v1";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        bookmarks: new Set(parsed.bookmarks || []),
        completed: new Set(parsed.completed || []),
        theme: parsed.theme || "light",
        phoneFrame: parsed.phoneFrame !== false,
      };
    }
  } catch {
    // Ignore storage errors in restricted contexts.
  }
  return {
    bookmarks: new Set(),
    completed: new Set(),
    theme: "light",
    phoneFrame: true,
  };
}

const persisted = loadState();
const state = {
  route: { name: "home" },
  searchQuery: "",
  showBookmarksOnly: false,
  bookmarks: persisted.bookmarks,
  completed: persisted.completed,
  theme: persisted.theme,
  phoneFrame: persisted.phoneFrame,
};

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        bookmarks: [...state.bookmarks],
        completed: [...state.completed],
        theme: state.theme,
        phoneFrame: state.phoneFrame,
      })
    );
  } catch {
    // Ignore storage errors.
  }
}

const mainEl = document.getElementById("main-content");
const backBtn = document.getElementById("back-btn");
const titleEl = document.getElementById("app-title");
const subtitleEl = document.getElementById("app-subtitle");
const themeToggle = document.getElementById("theme-toggle");
const layoutToggle = document.getElementById("layout-toggle");
const toastEl = document.getElementById("toast");

let toastTimer;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2000);
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function findCategory(id) {
  return CATEGORIES.find((c) => c.id === id);
}

function findTopic(id) {
  return TOPICS.find((t) => t.id === id);
}

function bookmarkIcon(active) {
  return active
    ? `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="var(--primary)" d="M17 3H7a2 2 0 0 0-2 2v16l7-3 7 3V5a2 2 0 0 0-2-2Z"/></svg>`
    : `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="var(--text-muted)" d="M17 3H7a2 2 0 0 0-2 2v16l7-3 7 3V5a2 2 0 0 0-2-2Zm0 15-5-2.18L7 18V5h10v13Z"/></svg>`;
}

function applyShellPreferences() {
  document.documentElement.setAttribute("data-theme", state.theme);
  document.body.classList.toggle("phone-frame", state.phoneFrame);
  document.body.classList.toggle("full-width", !state.phoneFrame);
  themeToggle.innerHTML =
    state.theme === "dark"
      ? `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.79 1.42-1.41ZM4 10.5H1v2h3v-2Zm9-9.95h-2V3.5h2V.55Zm7.45 3.91-1.41-1.41-1.79 1.79 1.41 1.41 1.79-1.79Zm-3.21 13.7 1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4ZM20 10.5v2h3v-2h-3Zm-8-5a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm-1 16.95h2V19.5h-2v2.95Zm-7.45-3.91 1.41 1.41 1.79-1.8-1.41-1.41-1.79 1.8Z"/></svg>`
      : `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M9.37 5.51A7.35 7.35 0 0 0 9.1 7.5c0 4.08 3.32 7.4 7.4 7.4.68 0 1.35-.09 1.99-.27A7.014 7.014 0 0 1 12 19a7 7 0 0 1-7-7c0-2.93 1.81-5.45 4.37-6.49Z"/></svg>`;
}

function getVisibleTopics() {
  const q = state.searchQuery.trim().toLowerCase();
  return TOPICS.filter((topic) => {
    if (state.showBookmarksOnly && !state.bookmarks.has(topic.id)) {
      return false;
    }
    if (!q) return true;
    const cat = findCategory(topic.categoryId);
    return (
      topic.title.toLowerCase().includes(q) ||
      topic.summary.toLowerCase().includes(q) ||
      topic.level.toLowerCase().includes(q) ||
      (cat && cat.title.toLowerCase().includes(q))
    );
  });
}

function renderTopicCard(topic, showCategory = true) {
  const cat = findCategory(topic.categoryId);
  const bookmarked = state.bookmarks.has(topic.id);
  const completed = state.completed.has(topic.id);
  return `
    <article class="topic-card">
      <button class="topic-card-main" type="button" data-open-topic="${topic.id}">
        <div class="topic-meta">
          ${
            showCategory && cat
              ? `<span class="topic-cat" style="color:${cat.accent}">${escapeHtml(cat.title)}</span>`
              : ""
          }
          <span>${escapeHtml(topic.level)} • ${topic.readTimeMinutes} min</span>
          ${
            completed
              ? `<span class="read-badge">✓ Read</span>`
              : ""
          }
        </div>
        <h3>${escapeHtml(topic.title)}</h3>
        <p class="topic-summary">${escapeHtml(topic.summary)}</p>
      </button>
      <button
        class="icon-btn"
        type="button"
        data-toggle-bookmark="${topic.id}"
        aria-label="${bookmarked ? "Remove bookmark" : "Bookmark topic"}"
        title="${bookmarked ? "Remove bookmark" : "Bookmark topic"}"
      >
        ${bookmarkIcon(bookmarked)}
      </button>
    </article>
  `;
}

function renderHome() {
  backBtn.hidden = true;
  titleEl.textContent = "Mobile Dev Hub";
  subtitleEl.hidden = false;

  const pct = TOPICS.length ? (state.completed.size / TOPICS.length) * 100 : 0;
  const visible = getVisibleTopics();

  mainEl.innerHTML = `
    <section class="hero-card">
      <p class="hero-quote">“Strong apps start with strong fundamentals.”</p>
      <div class="progress-track" aria-label="Reading progress">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>
      <p class="hero-stats">${state.completed.size} of ${TOPICS.length} read • ${state.bookmarks.size} saved</p>
    </section>

    <div class="search-box">
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5Zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14Z"/>
      </svg>
      <input
        id="search-input"
        type="search"
        value="${escapeHtml(state.searchQuery)}"
        placeholder="Search concepts, categories, or levels..."
        aria-label="Search concepts"
      />
      ${
        state.searchQuery
          ? `<button id="clear-search" class="icon-btn search-clear" type="button" aria-label="Clear search">✕</button>`
          : ""
      }
    </div>

    <section>
      <h2 class="section-title" style="margin-bottom:10px">Browse Categories</h2>
      <div class="category-grid">
        ${CATEGORIES.map((cat) => {
          const count = TOPICS.filter((t) => t.categoryId === cat.id).length;
          return `
            <button class="category-card card-interactive" type="button" data-open-category="${cat.id}">
              <span class="category-icon" style="background:${cat.accent}22;color:${cat.accent}">
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${cat.icon}</svg>
              </span>
              <h3>${escapeHtml(cat.title)}</h3>
              <p>${count === 1 ? "1 topic" : `${count} topics`} • ${escapeHtml(cat.folderName)}/</p>
            </button>
          `;
        }).join("")}
      </div>
    </section>

    <section>
      <div class="section-header" style="margin-bottom:12px">
        <h2 class="section-title">${
          state.showBookmarksOnly ? "Bookmarked Topics" : "Concept Library"
        }</h2>
        <div class="segmented" role="group" aria-label="Filter library">
          <button type="button" data-filter="all" aria-pressed="${!state.showBookmarksOnly}">All</button>
          <button type="button" data-filter="saved" aria-pressed="${state.showBookmarksOnly}">Saved (${state.bookmarks.size})</button>
        </div>
      </div>

      ${
        visible.length
          ? `<div class="topic-list">${visible.map((t) => renderTopicCard(t, true)).join("")}</div>`
          : `<div class="empty-state">${
              state.showBookmarksOnly
                ? "No bookmarked topics match your filter."
                : `No concepts found for “${escapeHtml(state.searchQuery)}”.`
            }</div>`
      }
    </section>

    <p class="preview-badge">Interactive web preview mirroring the Flutter app in <code>app/</code></p>
  `;

  const searchInput = document.getElementById("search-input");
  searchInput.addEventListener("input", (event) => {
    const pos = event.target.selectionStart;
    state.searchQuery = event.target.value;
    renderHome();
    const nextInput = document.getElementById("search-input");
    nextInput.focus();
    nextInput.setSelectionRange(pos, pos);
  });

  const clearBtn = document.getElementById("clear-search");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      state.searchQuery = "";
      renderHome();
    });
  }
}

function renderCategory(categoryId) {
  const cat = findCategory(categoryId);
  if (!cat) {
    state.route = { name: "home" };
    render();
    return;
  }
  backBtn.hidden = false;
  titleEl.textContent = cat.title;
  subtitleEl.hidden = true;

  const topics = TOPICS.filter((t) => t.categoryId === cat.id);
  mainEl.innerHTML = `
    <div>
      <p class="category-desc">${escapeHtml(cat.description)}</p>
      <p class="folder-tag" style="color:${cat.accent}">Folder: ${escapeHtml(cat.folderName)}/</p>
    </div>
    <div class="topic-list">
      ${topics.map((t) => renderTopicCard(t, false)).join("")}
    </div>
  `;
}

function renderTopicDetail(topicId) {
  const topic = findTopic(topicId);
  if (!topic) {
    state.route = { name: "home" };
    render();
    return;
  }
  const cat = findCategory(topic.categoryId);
  const completed = state.completed.has(topic.id);
  const bookmarked = state.bookmarks.has(topic.id);

  backBtn.hidden = false;
  titleEl.textContent = cat ? cat.title : "Concept";
  subtitleEl.hidden = true;

  mainEl.innerHTML = `
    <div class="section-header">
      <h2 class="detail-title">${escapeHtml(topic.title)}</h2>
      <button
        class="icon-btn"
        type="button"
        data-toggle-bookmark="${topic.id}"
        aria-label="${bookmarked ? "Remove bookmark" : "Bookmark topic"}"
        title="${bookmarked ? "Remove bookmark" : "Bookmark topic"}"
      >
        ${bookmarkIcon(bookmarked)}
      </button>
    </div>

    <div class="chip-row">
      <span class="chip">${escapeHtml(topic.level)}</span>
      <span class="chip">${topic.readTimeMinutes} min read</span>
      ${
        cat
          ? `<span class="chip">${escapeHtml(cat.folderName)}/${escapeHtml(topic.fileName)}</span>`
          : ""
      }
    </div>

    <section class="section-card">
      <h3 class="section-card-title">🎯 What You'll Learn</h3>
      <ul class="bullet-list" style="margin-top:10px">
        ${topic.whatYouWillLearn.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
    </section>

    <section class="section-card">
      <h3 class="section-card-title">💡 The Big Idea (Intuition First)</h3>
      <p style="margin-top:10px">${escapeHtml(topic.bigIdea)}</p>
    </section>

    <section class="section-card">
      <h3 class="section-card-title">🧠 How It Works</h3>
      <ol class="bullet-list" style="margin-top:10px">
        ${topic.howItWorks.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ol>
    </section>

    <section class="section-card">
      <div class="section-card-head">
        <h3 class="section-card-title">💻 Small Conceptual Example (${escapeHtml(topic.exampleLanguage)})</h3>
        <button
          id="copy-code-btn"
          class="icon-btn"
          type="button"
          aria-label="Copy code example"
          title="Copy code example"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path fill="currentColor" d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1Zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Zm0 16H8V7h11v14Z"/>
          </svg>
        </button>
      </div>
      <pre class="code-block"><code>${escapeHtml(topic.exampleCode)}</code></pre>
    </section>

    <section class="section-card">
      <h3 class="section-card-title">⚠️ Common Mistakes & Misconceptions</h3>
      <ul class="bullet-list" style="margin-top:10px">
        ${topic.commonMistakes.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
    </section>

    <section class="section-card">
      <h3 class="section-card-title">📌 Quick Summary</h3>
      <ul class="bullet-list" style="margin-top:10px">
        ${topic.quickSummary.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
    </section>

    <button id="complete-btn" class="primary-btn" type="button">
      ${completed ? "✓ Marked as Read" : "Mark as Read"}
    </button>
  `;

  document.getElementById("copy-code-btn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(topic.exampleCode);
      showToast("Code example copied to clipboard.");
    } catch {
      showToast("Copy unavailable in this browser context.");
    }
  });

  document.getElementById("complete-btn").addEventListener("click", () => {
    if (state.completed.has(topic.id)) {
      state.completed.delete(topic.id);
    } else {
      state.completed.add(topic.id);
      showToast("Topic marked as read!");
    }
    saveState();
    renderTopicDetail(topic.id);
  });
}

function render() {
  applyShellPreferences();
  if (state.route.name === "home") {
    renderHome();
  } else if (state.route.name === "category") {
    renderCategory(state.route.id);
  } else if (state.route.name === "topic") {
    renderTopicDetail(state.route.id);
  }
}

mainEl.addEventListener("click", (event) => {
  const catBtn = event.target.closest("[data-open-category]");
  if (catBtn) {
    state.route = { name: "category", id: catBtn.dataset.openCategory };
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const topicBtn = event.target.closest("[data-open-topic]");
  if (topicBtn) {
    state.route = {
      name: "topic",
      id: topicBtn.dataset.openTopic,
      prev: state.route,
    };
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const bookmarkBtn = event.target.closest("[data-toggle-bookmark]");
  if (bookmarkBtn) {
    const id = bookmarkBtn.dataset.toggleBookmark;
    if (state.bookmarks.has(id)) {
      state.bookmarks.delete(id);
      showToast("Removed from saved topics.");
    } else {
      state.bookmarks.add(id);
      showToast("Saved to bookmarks.");
    }
    saveState();
    render();
    return;
  }

  const filterBtn = event.target.closest("[data-filter]");
  if (filterBtn) {
    state.showBookmarksOnly = filterBtn.dataset.filter === "saved";
    render();
  }
});

backBtn.addEventListener("click", () => {
  if (state.route.name === "topic" && state.route.prev) {
    state.route = state.route.prev;
  } else {
    state.route = { name: "home" };
  }
  render();
});

themeToggle.addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  saveState();
  applyShellPreferences();
});

layoutToggle.addEventListener("click", () => {
  state.phoneFrame = !state.phoneFrame;
  saveState();
  applyShellPreferences();
});

render();
