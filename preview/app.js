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
    quizQuestions: [
      {
        prompt:
          "Which callback runs when an Activity becomes partially obscured by another window?",
        options: ["onCreate()", "onPause()", "onDestroy()"],
        correctIndex: 1,
        explanation:
          "onPause() fires as soon as the Activity loses focus so you can pause lightweight foreground work like video playback.",
      },
      {
        prompt:
          "Why should you avoid storing an Activity in a static field?",
        options: [
          "It makes compilation slower",
          "It can leak memory by preventing garbage collection",
          "Activities cannot be referenced from Kotlin",
        ],
        correctIndex: 1,
        explanation:
          "A static reference keeps the destroyed Activity alive in memory long after the user leaves the screen.",
      },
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
    quizQuestions: [
      {
        prompt:
          "What happens when an object's strong reference count drops to 0 under ARC?",
        options: [
          "It waits for a periodic stop-the-world scan",
          "Swift calls deinit and frees its memory immediately",
          "It converts into a weak reference",
        ],
        correctIndex: 1,
        explanation:
          "ARC tracks reference counts at compile time and deallocates the instance immediately once count reaches zero.",
      },
      {
        prompt:
          "How do you usually break a retain cycle inside an escaping closure?",
        options: [
          "Capture [weak self]",
          "Use global variables",
          "Call super.init()",
        ],
        correctIndex: 0,
        explanation:
          "A weak capture lets the closure reference self without incrementing its retain count.",
      },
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
    quizQuestions: [
      {
        prompt:
          "Which Flutter tree actually handles layout measurement and painting?",
        options: ["Widget tree", "Element tree", "RenderObject tree"],
        correctIndex: 2,
        explanation:
          "Widgets are immutable blueprints and Elements manage lifecycle/diffing; RenderObjects measure and paint pixels.",
      },
      {
        prompt: "Why are const constructors recommended in Flutter?",
        options: [
          "They allow Flutter to skip rebuilding unchanged subtrees",
          "They enable network calls inside build()",
          "They replace StatefulWidget completely",
        ],
        correctIndex: 0,
        explanation:
          "Compile-time constant widgets are canonicalized, letting Flutter short-circuit unnecessary work during rebuilds.",
      },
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
    quizQuestions: [
      {
        prompt:
          "What is the recommended minimum touch target size on Android Material Design?",
        options: ["24 × 24 dp", "32 × 32 dp", "48 × 48 dp"],
        correctIndex: 2,
        explanation:
          "Material guidelines recommend at least 48 × 48 dp (and Apple HIG recommends 44 × 44 pt) for reliable fingertip taps.",
      },
      {
        prompt:
          "Where should frequent primary mobile actions generally live?",
        options: [
          "In the bottom natural thumb arc",
          "In the very top-left corner",
          "Hidden inside nested menus",
        ],
        correctIndex: 0,
        explanation:
          "Placing key navigation and primary actions near the bottom improves comfortable one-handed reach.",
      },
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
    quizQuestions: [
      {
        prompt:
          "In MVVM, which layer hides whether data comes from memory, DB, or network?",
        options: ["View", "Repository", "Widget Theme"],
        correctIndex: 1,
        explanation:
          "Repositories abstract data sources so ViewModels and Views stay clean and easy to test.",
      },
      {
        prompt: "Which object should NOT be stored inside a ViewModel?",
        options: [
          "Presentation state",
          "BuildContext or widget references",
          "Repository references",
        ],
        correctIndex: 1,
        explanation:
          "Keeping BuildContext out of ViewModels prevents leaks and allows fast pure-Dart unit tests.",
      },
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
    quizQuestions: [
      {
        prompt:
          "Which format should you upload to Google Play for optimized per-device delivery?",
        options: ["APK", "AAB", "IPA"],
        correctIndex: 1,
        explanation:
          "Android App Bundles (AAB) let Google Play generate tailored, smaller APKs for each device configuration.",
      },
      {
        prompt:
          "Which archive format distributes signed iOS builds via TestFlight?",
        options: ["IPA", "AAB", "DMG"],
        correctIndex: 0,
        explanation:
          "An IPA is the signed iOS App Store Package uploaded to App Store Connect and TestFlight.",
      },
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
    quizQuestions: [
      {
        prompt:
          "Roughly how much time is available per frame to maintain a smooth 60 FPS?",
        options: ["8.3 ms", "16.6 ms", "50 ms"],
        correctIndex: 1,
        explanation:
          "1000 ms divided by 60 frames is ~16.6 ms per frame (and ~8.3 ms per frame at 120 FPS).",
      },
      {
        prompt:
          "Why should layouts use dp/pt instead of raw physical pixels (px)?",
        options: [
          "Logical units stay physically consistent across screen densities",
          "Physical pixels are unsupported on iOS",
          "dp/pt disables scrolling",
        ],
        correctIndex: 0,
        explanation:
          "Density-independent units scale cleanly so buttons feel the same real-world size on every screen.",
      },
    ],
  },
    {
    "id": "android-main-thread-and-anr",
    "categoryId": "android",
    "title": "Main Thread & ANR",
    "fileName": "main-thread-and-anr.md",
    "summary": "Why blocking the UI thread freezes Android apps and triggers ANR dialogs.",
    "level": "Beginner",
    "readTimeMinutes": 4,
    "whatYouWillLearn": [
      "What the Android Main (UI) thread is responsible for.",
      "Why blocking it triggers an Application Not Responding (ANR) dialog.",
      "How to keep heavy work off the UI thread."
    ],
    "bigIdea": "Think of the Main Thread like a single cashier at a busy store. If one customer takes five minutes counting coins, every other shopper freezes in line behind them.",
    "howItWorks": [
      "Android draws UI frames and dispatches touch events on a single Main Thread.",
      "If input events go unhandled for about 5 seconds, the OS displays an ANR dialog.",
      "Move network calls, disk reads, and heavy parsing to background threads or coroutines."
    ],
    "exampleLanguage": "kotlin",
    "exampleCode": "lifecycleScope.launch(Dispatchers.IO) {\n    val profile = repository.loadProfile()\n    withContext(Dispatchers.Main) {\n        renderProfile(profile)\n    }\n}",
    "commonMistakes": [
      "Calling Thread.sleep() or synchronous HTTP requests directly on click handlers.",
      "Updating UI views directly from a background thread without switching back to Main."
    ],
    "quickSummary": [
      "Keep Main Thread work fast enough to fit within 16.6 ms per frame (60 FPS).",
      "Offload I/O and CPU-heavy work to background dispatchers."
    ],
    "quizQuestions": [
      {
        "prompt": "Roughly how long must the Main Thread stay blocked before Android may trigger an ANR?",
        "options": [
          "About 16 ms",
          "About 5 seconds",
          "About 60 seconds"
        ],
        "correctIndex": 1,
        "explanation": "If input events cannot be processed for roughly 5 seconds, Android shows the ANR dialog."
      },
      {
        "prompt": "Which work belongs on a background dispatcher rather than the Main Thread?",
        "options": [
          "Setting a TextView label",
          "Database queries and network calls",
          "Handling a button ripple"
        ],
        "correctIndex": 1,
        "explanation": "I/O and heavy computation should run off the Main Thread so rendering stays smooth."
      }
    ]
  },
    {
    "id": "ios-uikit-vs-swiftui",
    "categoryId": "ios",
    "title": "UIKit vs. SwiftUI",
    "fileName": "uikit-vs-swiftui.md",
    "summary": "Imperative view mutations compared to declarative state-driven iOS UI.",
    "level": "Beginner",
    "readTimeMinutes": 4,
    "whatYouWillLearn": [
      "The difference between imperative UIKit and declarative SwiftUI.",
      "Why SwiftUI reduces UI synchronization bugs.",
      "When teams still mix both frameworks."
    ],
    "bigIdea": "UIKit is giving step-by-step driving directions ('turn left, update label, hide spinner'). SwiftUI is entering a destination ('show the user profile when loaded') and letting the framework handle the route.",
    "howItWorks": [
      "UIKit mutates live view objects manually inside callbacks and delegate methods.",
      "SwiftUI describes what the UI should look like for a given state struct.",
      "Whenever @State changes, SwiftUI diffs and refreshes only the affected views."
    ],
    "exampleLanguage": "swift",
    "exampleCode": "struct CounterView: View {\n    @State private var count = 0\n\n    var body: some View {\n        Button(\"Tapped \\(count) times\") { count += 1 }\n    }\n}",
    "commonMistakes": [
      "Treating SwiftUI like a drop-in replacement for every legacy UIKit API without checking OS targets.",
      "Storing mutable view logic inside massive view controllers in UIKit."
    ],
    "quickSummary": [
      "SwiftUI is state-driven and ideal for modern iOS features.",
      "UIKit remains useful for fine-grained control and older codebases."
    ],
    "quizQuestions": [
      {
        "prompt": "Which paradigm best describes SwiftUI?",
        "options": [
          "Declarative (UI is a function of state)",
          "Imperative manual mutation",
          "XML-based layout engine"
        ],
        "correctIndex": 0,
        "explanation": "SwiftUI computes the interface from current state rather than requiring manual view mutations."
      },
      {
        "prompt": "What triggers SwiftUI to re-evaluate a view's body?",
        "options": [
          "A change to an observed state value like @State",
          "Calling viewDidLoad() manually",
          "Every network packet globally"
        ],
        "correctIndex": 0,
        "explanation": "Updating @State or other observed state tells SwiftUI to diff and refresh affected views."
      }
    ]
  },
    {
    "id": "rn-bridge-vs-jsi",
    "categoryId": "cross-platform",
    "title": "React Native Bridge vs. JSI",
    "fileName": "react-native-bridge-vs-jsi.md",
    "summary": "How JavaScript talks to native Android and iOS APIs without JSON bottlenecks.",
    "level": "Intermediate",
    "readTimeMinutes": 5,
    "whatYouWillLearn": [
      "How the classic asynchronous JSON bridge worked.",
      "How JSI (JavaScript Interface) enables direct synchronous calls.",
      "Why the new architecture improves gestures and scrolling."
    ],
    "bigIdea": "The old bridge was like passing handwritten JSON notes through a mail slot. JSI gives JavaScript a direct phone line to native C++ objects with zero serialization delay.",
    "howItWorks": [
      "Legacy Bridge serialized messages to JSON, queued them asynchronously, and deserialized on the native side.",
      "JSI exposes C++ HostObjects directly to the JavaScript engine (e.g., Hermes).",
      "TurboModules and Fabric build on JSI for faster, synchronous-capable native calls."
    ],
    "exampleLanguage": "javascript",
    "exampleCode": "// Conceptually, JSI lets JS invoke native methods directly without JSON queues\nconst screenWidth = global.nativeLayout.getWidth();\nconsole.log('Width:', screenWidth);",
    "commonMistakes": [
      "Assuming cross-platform JS always runs slower because of the legacy bridge.",
      "Sending massive arrays across the old bridge on every scroll frame."
    ],
    "quickSummary": [
      "The legacy bridge relied on asynchronous JSON serialization.",
      "JSI removes serialization overhead by connecting JS directly to C++."
    ],
    "quizQuestions": [
      {
        "prompt": "What was the main bottleneck of the legacy React Native bridge?",
        "options": [
          "Asynchronous JSON serialization and queuing",
          "Lack of Android support",
          "Inability to render text"
        ],
        "correctIndex": 0,
        "explanation": "Frequent JSON encoding/decoding across threads caused latency in high-frequency UI updates."
      },
      {
        "prompt": "What does JSI allow JavaScript to do directly?",
        "options": [
          "Hold references to C++ HostObjects and call native methods",
          "Replace Swift with Python",
          "Bypass device permissions"
        ],
        "correctIndex": 0,
        "explanation": "JSI binds native C++ interfaces directly inside the JS runtime for low-overhead interop."
      }
    ]
  },
    {
    "id": "arch-offline-first",
    "categoryId": "app-architecture",
    "title": "Offline-First Architecture",
    "fileName": "offline-first-architecture.md",
    "summary": "Designing mobile apps that read from local storage first and sync reliably.",
    "level": "Intermediate",
    "readTimeMinutes": 5,
    "whatYouWillLearn": [
      "Why mobile networks should be treated as unreliable by default.",
      "The single-source-of-truth local database pattern.",
      "How queued writes sync back when connectivity returns."
    ],
    "bigIdea": "A field reporter writes notes in a pocket notebook first, then emails the editor when signal returns. Offline-first apps treat local storage as the notebook and the server as the backup desk.",
    "howItWorks": [
      "UI always reads from the local cache or database, never waiting blindly on HTTP.",
      "Background sync fetches fresh data, updates local storage, and triggers reactive UI updates.",
      "User edits save locally with a pending flag and flush via a retry queue when online."
    ],
    "exampleLanguage": "dart",
    "exampleCode": "Future<List<Article>> loadArticles() async {\n  final cached = await localDb.getArticles();\n  unawaited(syncFromServer()); // Refresh cache quietly\n  return cached;\n}",
    "commonMistakes": [
      "Showing blank spinners every time the user enters a tunnel or elevator.",
      "Ignoring conflict resolution when the same record changes on two devices."
    ],
    "quickSummary": [
      "Serve reads immediately from local storage (single source of truth).",
      "Queue mutations and retry safely when connectivity resumes."
    ],
    "quizQuestions": [
      {
        "prompt": "In an offline-first app, where should the UI read data from first?",
        "options": [
          "The local database or cache",
          "Only from a live REST call",
          "Clipboard memory"
        ],
        "correctIndex": 0,
        "explanation": "Reading locally makes apps feel instant and keeps them usable without a stable network."
      },
      {
        "prompt": "How should user edits be handled while offline?",
        "options": [
          "Discard them immediately",
          "Save locally and queue a background sync",
          "Crash the app"
        ],
        "correctIndex": 1,
        "explanation": "Persisting edits locally prevents data loss and lets a sync worker upload them later."
      }
    ]
  },
    {
    "id": "deploy-app-store-review",
    "categoryId": "deployment",
    "title": "App Store Review Basics",
    "fileName": "app-store-review-basics.md",
    "summary": "Key checks Google Play and Apple App Store reviewers run before launch.",
    "level": "Beginner",
    "readTimeMinutes": 4,
    "whatYouWillLearn": [
      "The most common reasons mobile app submissions get rejected.",
      "Why privacy labels and test credentials matter.",
      "How staged rollouts limit post-launch risk."
    ],
    "bigIdea": "Submitting an app is like airport security: pack clean documents, label what you carry (privacy data), and make sure reviewers can unlock the suitcase (demo account) without guessing.",
    "howItWorks": [
      "Automated checks scan binaries for SDK compliance, malware, and missing permissions text.",
      "Human reviewers test core flows, login screens, metadata accuracy, and crash stability.",
      "Accurate privacy disclosures and clear release notes speed up approvals."
    ],
    "exampleLanguage": "text",
    "exampleCode": "Pre-submission checklist:\n- No placeholder text or dead buttons\n- Valid demo login if auth is required\n- Accurate privacy policy & permission strings",
    "commonMistakes": [
      "Forgetting to provide a working demo account when the app requires sign-in.",
      "Requesting invasive permissions (like background location) without explaining why."
    ],
    "quickSummary": [
      "Treat reviewers like first-time users with zero context.",
      "Use staged rollouts (e.g., 10% -> 50% -> 100%) to catch surprises early."
    ],
    "quizQuestions": [
      {
        "prompt": "What should you always include if your app requires signing in to explore features?",
        "options": [
          "A working demo/test account",
          "Only screenshots",
          "Hardcoded admin passwords in UI"
        ],
        "correctIndex": 0,
        "explanation": "Reviewers must be able to test core functionality without registering with real personal accounts."
      },
      {
        "prompt": "Why do teams use staged rollouts after store approval?",
        "options": [
          "To detect crashes early before 100% of users update",
          "To bypass app review",
          "To shrink APK size"
        ],
        "correctIndex": 0,
        "explanation": "Gradual rollouts limit blast radius if a subtle production issue slips through testing."
      }
    ]
  },
    {
    "id": "ui-mobile-accessibility",
    "categoryId": "ui-ux",
    "title": "Mobile Accessibility Basics",
    "fileName": "mobile-accessibility-basics.md",
    "summary": "Screen readers, contrast ratios, dynamic text scaling, and semantic labels.",
    "level": "Beginner",
    "readTimeMinutes": 4,
    "whatYouWillLearn": [
      "How TalkBack and VoiceOver navigate mobile UIs.",
      "Why dynamic font scaling prevents clipped layouts.",
      "How contrast and semantic labels improve usability for everyone."
    ],
    "bigIdea": "Accessibility is like curb cuts on sidewalks — designed for wheelchairs, yet helpful for parents with strollers, travelers with luggage, and everyone using a phone in bright sunlight.",
    "howItWorks": [
      "Screen readers announce each control's semantic label, role, and state.",
      "Users can increase system text size globally; avoid fixed-height text containers.",
      "Aim for at least 4.5:1 contrast for normal body text against its background."
    ],
    "exampleLanguage": "dart",
    "exampleCode": "IconButton(\n  onPressed: onToggleBookmark,\n  tooltip: 'Bookmark topic', // Read aloud by screen readers\n  icon: const Icon(Icons.bookmark_border),\n)",
    "commonMistakes": [
      "Relying solely on red/green color without text or icon indicators.",
      "Giving icon-only buttons no semantic label or tooltip."
    ],
    "quickSummary": [
      "Label every icon-only action clearly for TalkBack and VoiceOver.",
      "Test layouts with large system font sizes and high contrast."
    ],
    "quizQuestions": [
      {
        "prompt": "What is the minimum recommended contrast ratio for normal body text?",
        "options": [
          "1.5:1",
          "4.5:1",
          "12:1"
        ],
        "correctIndex": 1,
        "explanation": "WCAG AA recommends at least 4.5:1 contrast for normal-sized text readability."
      },
      {
        "prompt": "Why should icon-only buttons always include a tooltip or semantic label?",
        "options": [
          "So screen readers announce what the button does",
          "To make icons render faster",
          "To change button colors"
        ],
        "correctIndex": 0,
        "explanation": "Without a label, VoiceOver or TalkBack can only announce an unlabelled button."
      }
    ]
  },
    {
    "id": "res-learning-roadmap",
    "categoryId": "resources",
    "title": "4-Week Beginner Study Path",
    "fileName": "learning-roadmap.md",
    "summary": "A structured month-long plan to master mobile fundamentals.",
    "level": "Beginner",
    "readTimeMinutes": 3,
    "whatYouWillLearn": [
      "A clear weekly sequence through all seven hub categories.",
      "How to pair reading concepts with self-check quizzes."
    ],
    "bigIdea": "Trying to learn Android, iOS, architecture, and deployment simultaneously feels overwhelming. A calm weekly sequence turns fundamentals into intuition.",
    "howItWorks": [
      "Week 1: Platform lifecycles (Android Activity Lifecycle, Main Thread, iOS ARC, UIKit vs. SwiftUI).",
      "Week 2: Cross-platform models (Flutter Widget Tree, React Native JSI) and UI/UX basics.",
      "Week 3: Architecture & data (MVVM, Offline-First, State Management, APIs).",
      "Week 4: Performance & shipping (APK/AAB/IPA, App Signing, Store Review, Frame Rate)."
    ],
    "exampleLanguage": "text",
    "exampleCode": "Daily habit (10 min):\n1. Read 1 concept guide\n2. Write 1 takeaway note\n3. Complete the 2-question quiz",
    "commonMistakes": [
      "Jumping straight into complex frameworks before understanding lifecycles and threads."
    ],
    "quickSummary": [
      "Consistency beats marathon cramming — 10 focused minutes a day works wonders.",
      "Explain concepts in your own words to lock them in."
    ],
    "quizQuestions": [
      {
        "prompt": "Which topic is best studied first before diving into complex app architecture?",
        "options": [
          "Platform lifecycles and the UI thread",
          "Micro-optimizing release flags",
          "Custom shader math"
        ],
        "correctIndex": 0,
        "explanation": "Understanding lifecycles and the main thread makes architecture decisions immediately clear."
      },
      {
        "prompt": "What reinforces a concept most effectively after reading it?",
        "options": [
          "Testing yourself and writing a short summary in your own words",
          "Closing the tab immediately",
          "Memorizing random API names"
        ],
        "correctIndex": 0,
        "explanation": "Active recall (quizzes and notes) cements mental models far better than passive rereading."
      }
    ]
  },
    {
    "id": "res-android-vs-ios-terms",
    "categoryId": "resources",
    "title": "Android vs. iOS Terminology",
    "fileName": "android-vs-ios-terminology.md",
    "summary": "Side-by-side cheat sheet mapping equivalent concepts across platforms.",
    "level": "Beginner",
    "readTimeMinutes": 3,
    "whatYouWillLearn": [
      "Equivalent UI, layout, storage, and store concepts between Android and iOS.",
      "How to translate tutorials between both ecosystems effortlessly."
    ],
    "bigIdea": "Android and iOS speak different dialects for the exact same engineering ideas — once you hold a translation table, learning the second platform is twice as fast.",
    "howItWorks": [
      "Density unit: Android dp <-> iOS pt.",
      "Declarative UI: Jetpack Compose <-> SwiftUI.",
      "Store binary: AAB / APK <-> IPA.",
      "Local preferences: DataStore / SharedPreferences <-> UserDefaults.",
      "Screen reader: TalkBack <-> VoiceOver."
    ],
    "exampleLanguage": "text",
    "exampleCode": "Android            | iOS\n-------------------+-------------------\nJetpack Compose    | SwiftUI\nGoogle Play (AAB)  | App Store (IPA)\nTalkBack           | VoiceOver\ndp (density px)    | pt (points)",
    "commonMistakes": [
      "Assuming a concept does not exist on the other platform just because its name differs."
    ],
    "quickSummary": [
      "Learn the underlying pattern once, then map the platform-specific name.",
      "Keep this table handy when reading cross-platform docs."
    ],
    "quizQuestions": [
      {
        "prompt": "What is the iOS equivalent of Android's Jetpack Compose?",
        "options": [
          "SwiftUI",
          "TestFlight",
          "CoreData"
        ],
        "correctIndex": 0,
        "explanation": "Both Jetpack Compose and SwiftUI are modern declarative UI toolkits."
      },
      {
        "prompt": "What is the iOS equivalent of Android's dp (density-independent pixel)?",
        "options": [
          "pt (point)",
          "em",
          "fps"
        ],
        "correctIndex": 0,
        "explanation": "Both dp on Android and pt on iOS scale consistently across screen densities."
      }
    ]
  },
    {
    "id": "android-fragment-vs-activity",
    "categoryId": "android",
    "title": "Fragment vs. Activity",
    "fileName": "fragment-vs-activity.md",
    "summary": "How Android separates full-screen containers from reusable UI pieces.",
    "level": "Beginner",
    "readTimeMinutes": 4,
    "whatYouWillLearn": [
      "The role of an Activity versus a Fragment.",
      "Why single-Activity architecture became popular.",
      "How Fragments complicate lifecycles with a separate view lifecycle."
    ],
    "bigIdea": "An Activity is a theater stage; Fragments are modular scene backdrops that can slide in, swap out, or appear side-by-side on tablets without rebuilding the entire theater.",
    "howItWorks": [
      "An Activity hosts the window and connects to the Android OS.",
      "A Fragment lives inside an Activity and represents a reusable slice of UI.",
      "Modern Compose apps often use one Activity and swap Composable screens directly."
    ],
    "exampleLanguage": "kotlin",
    "exampleCode": "// Modern Android apps often prefer a single Activity host:\nclass MainActivity : ComponentActivity() {\n    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n        setContent { MyApp() }\n    }\n}",
    "commonMistakes": [
      "Using the Fragment lifecycle instead of viewLifecycleOwner when observing UI streams."
    ],
    "quickSummary": [
      "Activities represent OS-level entry windows; Fragments encapsulate modular UI.",
      "In Jetpack Compose, Composables replace most Fragment use cases."
    ],
    "quizQuestions": [
      {
        "prompt": "Can a Fragment exist completely on its own without a host Activity?",
        "options": [
          "No, it must live inside an Activity",
          "Yes, like a standalone OS app",
          "Only on Android tablets"
        ],
        "correctIndex": 0,
        "explanation": "Fragments are hosted within an Activity's window and lifecycle."
      },
      {
        "prompt": "What often replaces multiple Fragments in modern Jetpack Compose apps?",
        "options": [
          "A single Activity hosting Composable destinations",
          "Static XML files",
          "Background Services"
        ],
        "correctIndex": 0,
        "explanation": "Single-Activity architecture with Navigation Compose simplifies lifecycle handling."
      }
    ]
  },
    {
    "id": "ios-app-lifecycle",
    "categoryId": "ios",
    "title": "iOS App Lifecycle",
    "fileName": "ios-app-lifecycle.md",
    "summary": "Understanding Active, Inactive, Background, and Suspended app states.",
    "level": "Beginner",
    "readTimeMinutes": 4,
    "whatYouWillLearn": [
      "The five core execution states of an iOS app.",
      "What happens when a user swipes home or receives a call.",
      "How SwiftUI observes lifecycle changes with scenePhase."
    ],
    "bigIdea": "An iOS app is like a lamp with a dimmer switch: full brightness when active, dimmed briefly during interruptions, tucked in a drawer when backgrounded, and unplugged in Suspended mode.",
    "howItWorks": [
      "Not Running -> Inactive (transition/interruption) -> Active (foreground input).",
      "Background: App runs brief finite tasks after leaving the screen.",
      "Suspended: Kept frozen in RAM with zero CPU; OS can purge it anytime for memory."
    ],
    "exampleLanguage": "swift",
    "exampleCode": "@Environment(\\.scenePhase) private var scenePhase\n\n// React cleanly when scenePhase transitions to .background or .active",
    "commonMistakes": [
      "Expecting timers or long loops to keep running indefinitely after entering Background."
    ],
    "quickSummary": [
      "Save user edits when transitioning out of Active state.",
      "Suspended apps can be terminated silently whenever iOS needs memory."
    ],
    "quizQuestions": [
      {
        "prompt": "In which iOS state does the app stay in memory while executing zero code?",
        "options": [
          "Suspended",
          "Active",
          "Not Running"
        ],
        "correctIndex": 0,
        "explanation": "iOS freezes backgrounded apps in the Suspended state to save battery until resumed or purged."
      },
      {
        "prompt": "Which SwiftUI environment value tracks foreground/background transitions?",
        "options": [
          "scenePhase",
          "appBrightness",
          "memoryCount"
        ],
        "correctIndex": 0,
        "explanation": "@Environment(\\.scenePhase) reports .active, .inactive, and .background changes."
      }
    ]
  },
  /* DAILY_TOPICS_INSERT_HERE */
];

const STORAGE_KEY = "mobile_dev_hub_preview_state_v2";

function getTodayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
    now.getDate()
  ).padStart(2, "0")}`;
}

function getDailyFeaturedTopic() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const diffDays = Math.floor((now - start) / 86400000);
  return TOPICS[Math.abs(diffDays) % TOPICS.length];
}

function loadState() {
  try {
    const raw =
      localStorage.getItem(STORAGE_KEY) ||
      localStorage.getItem("mobile_dev_hub_preview_state_v1");
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        bookmarks: new Set(parsed.bookmarks || []),
        completed: new Set(parsed.completed || []),
        notes: parsed.notes || {},
        quizScores: parsed.quizScores || {},
        streak: parsed.streak || { count: 0, lastDate: null },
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
    notes: {},
    quizScores: {},
    streak: { count: 0, lastDate: null },
    theme: "light",
    phoneFrame: true,
  };
}

const persisted = loadState();
const state = {
  tab: "explore",
  route: { name: "tab", tab: "explore" },
  searchQuery: "",
  levelFilter: "All",
  sortBy: "default",
  showBookmarksOnly: false,
  bookmarks: persisted.bookmarks,
  completed: persisted.completed,
  notes: persisted.notes,
  quizScores: persisted.quizScores,
  streak: persisted.streak,
  theme: persisted.theme,
  phoneFrame: persisted.phoneFrame,
  topicQuizSelections: {},
  practiceQuiz: {
    categoryId: "all",
    items: [],
    answers: {},
  },
  builder: {
    title: "Main Thread & ANR",
    categoryId: "android",
    level: "Beginner",
    readTime: "4",
    bigIdea:
      "Think of the Main Thread like a single cashier at a busy store. If one customer takes five minutes to count coins, everyone else waits in a frozen line.",
    steps:
      "Android renders frames and dispatches touch events on the Main Thread.\nBlocking it for ~5 seconds triggers an Application Not Responding (ANR) dialog.\nMove heavy disk, JSON, or network work onto background coroutines or isolates.",
    codeLanguage: "kotlin",
    code: "lifecycleScope.launch(Dispatchers.IO) {\n    val profile = repository.loadProfile()\n    withContext(Dispatchers.Main) { render(profile) }\n}",
    summary:
      "Keep UI thread work lightweight.\nOffload I/O and heavy CPU work to background threads.",
  },
};

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        bookmarks: [...state.bookmarks],
        completed: [...state.completed],
        notes: state.notes,
        quizScores: state.quizScores,
        streak: state.streak,
        theme: state.theme,
        phoneFrame: state.phoneFrame,
      })
    );
  } catch {
    // Ignore storage errors.
  }
}

function recordStudyActivity() {
  const today = getTodayKey();
  if (state.streak.lastDate === today) return;
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = `${yesterdayDate.getFullYear()}-${String(
    yesterdayDate.getMonth() + 1
  ).padStart(2, "0")}-${String(yesterdayDate.getDate()).padStart(2, "0")}`;

  if (state.streak.lastDate === yesterday) {
    state.streak.count += 1;
  } else {
    state.streak.count = 1;
  }
  state.streak.lastDate = today;
}

const mainEl = document.getElementById("main-content");
const backBtn = document.getElementById("back-btn");
const shareBtn = document.getElementById("share-btn");
const titleEl = document.getElementById("app-title");
const subtitleEl = document.getElementById("app-subtitle");
const themeToggle = document.getElementById("theme-toggle");
const layoutToggle = document.getElementById("layout-toggle");
const bottomNav = document.getElementById("bottom-nav");
const toastEl = document.getElementById("toast");

let toastTimer;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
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

function buildMarkdownSummary(topic) {
  const cat = findCategory(topic.categoryId);
  const folder = cat ? cat.folderName : "General";
  const bullets = topic.quickSummary.map((line) => `- ${line}`).join("\n");
  return `# ${topic.title}\n\n> Category: \`${folder}\` • Level: ${topic.level} • ${topic.readTimeMinutes} min read\n\n**Big Idea:** ${topic.bigIdea}\n\n## Quick Summary\n${bullets}\n\nFile: \`${folder}/${topic.fileName}\``;
}

function buildFullMarkdownTemplate() {
  const b = state.builder;
  const cat = findCategory(b.categoryId);
  const folder = cat ? cat.folderName : "Android";
  const slug = (b.title || "topic-name")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const stepLines = b.steps
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => `- ${s}`)
    .join("\n");
  const summaryLines = b.summary
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => `- ${s}`)
    .join("\n");

  const markdown = `# ${b.title || "Untitled Concept"}

> **Category:** \`${folder}\`
> **Level:** ${b.level}
> **Estimated Read Time:** ${b.readTime || "4"} min

---

## 💡 The Big Idea (Intuition First)

${b.bigIdea || "Add a simple everyday analogy explaining why this concept exists."}

---

## 🧠 How It Works

${stepLines || "- Explain step 1\n- Explain step 2"}

---

## 🔍 Small Conceptual Example

\`\`\`${b.codeLanguage || "text"}
${b.code || "// Add a short illustrative snippet"}
\`\`\`

---

## 📌 Quick Summary

${summaryLines || "- Key takeaway"}

---

*Smartly Creators Program • Mobile Development Knowledge Hub*`;

  return { fileName: `${slug || "topic"}.md`, folder, markdown };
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

  bottomNav.hidden = state.route.name === "topic";
  for (const btn of bottomNav.querySelectorAll("[data-tab]")) {
    if (btn.dataset.tab === state.tab) {
      btn.setAttribute("aria-current", "page");
    } else {
      btn.removeAttribute("aria-current");
    }
  }
}

function getVisibleTopics() {
  const q = state.searchQuery.trim().toLowerCase();
  const filtered = TOPICS.filter((topic) => {
    if (state.showBookmarksOnly && !state.bookmarks.has(topic.id)) {
      return false;
    }
    if (state.levelFilter !== "All" && topic.level !== state.levelFilter) {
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

  if (state.sortBy === "time") {
    return [...filtered].sort((a, b) => a.readTimeMinutes - b.readTimeMinutes);
  }
  if (state.sortBy === "alpha") {
    return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
  }
  return filtered;
}

function renderTopicCard(topic, showCategory = true) {
  const cat = findCategory(topic.categoryId);
  const bookmarked = state.bookmarks.has(topic.id);
  const completed = state.completed.has(topic.id);
  const score = state.quizScores[topic.id];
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
          ${completed ? `<span class="read-badge">✓ Read</span>` : ""}
          ${score ? `<span class="quiz-badge">Quiz ${score.correct}/${score.total}</span>` : ""}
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

function renderExplore() {
  backBtn.hidden = true;
  shareBtn.hidden = true;
  titleEl.textContent = "Mobile Dev Hub";
  subtitleEl.hidden = false;

  const pct = TOPICS.length ? (state.completed.size / TOPICS.length) * 100 : 0;
  const featured = getDailyFeaturedTopic();
  const featuredCat = findCategory(featured.categoryId);
  const visible = getVisibleTopics();
  const quizzesDone = Object.keys(state.quizScores).length;

  mainEl.innerHTML = `
    <section class="hero-card">
      <div class="hero-top">
        <p class="hero-quote">“Strong apps start with strong fundamentals.”</p>
        <span class="streak-pill">🔥 ${state.streak.count} day${state.streak.count === 1 ? "" : "s"}</span>
      </div>
      <div class="progress-track" aria-label="Reading progress">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>
      <p class="hero-stats">${state.completed.size}/${TOPICS.length} read • ${state.bookmarks.size} saved • ${quizzesDone} quizzes done</p>
    </section>

    <button class="featured-card" type="button" data-open-topic="${featured.id}">
      <div>
        <p class="featured-label">Daily Featured • ${escapeHtml(featuredCat ? featuredCat.title : "Hub")}</p>
        <h3>${escapeHtml(featured.title)}</h3>
        <p>${escapeHtml(featured.summary)}</p>
      </div>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style="color:var(--primary);flex-shrink:0">
        <path fill="currentColor" d="m12 4-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8-8-8Z"/>
      </svg>
    </button>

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

    <div class="filter-bar">
      <div class="chip-group" role="group" aria-label="Filter by level">
        ${["All", "Beginner", "Intermediate"]
          .map(
            (lvl) =>
              `<button class="filter-chip" type="button" data-level="${lvl}" aria-pressed="${state.levelFilter === lvl}">${lvl === "All" ? "All Levels" : lvl}</button>`
          )
          .join("")}
      </div>
      <select id="sort-select" class="sort-select" aria-label="Sort topics">
        <option value="default" ${state.sortBy === "default" ? "selected" : ""}>Default order</option>
        <option value="time" ${state.sortBy === "time" ? "selected" : ""}>Quickest read</option>
        <option value="alpha" ${state.sortBy === "alpha" ? "selected" : ""}>A → Z</option>
      </select>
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
                ? "No bookmarked topics match your filters."
                : "No concepts match your current search or level filter."
            }</div>`
      }
    </section>

    <p class="preview-badge">Synced companion experience for <code>app/</code> • 7 Markdown guides ready</p>
  `;

  const searchInput = document.getElementById("search-input");
  searchInput.addEventListener("input", (event) => {
    const pos = event.target.selectionStart;
    state.searchQuery = event.target.value;
    renderExplore();
    const nextInput = document.getElementById("search-input");
    nextInput.focus();
    nextInput.setSelectionRange(pos, pos);
  });

  const clearBtn = document.getElementById("clear-search");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      state.searchQuery = "";
      renderExplore();
    });
  }

  document.getElementById("sort-select").addEventListener("change", (event) => {
    state.sortBy = event.target.value;
    renderExplore();
  });
}

function buildPracticeQuizItems(categoryId) {
  const pool = [];
  for (const topic of TOPICS) {
    if (categoryId !== "all" && topic.categoryId !== categoryId) continue;
    for (const q of topic.quizQuestions) {
      pool.push({ topicId: topic.id, topicTitle: topic.title, ...q });
    }
  }
  return pool;
}

function ensurePracticeQuizItems() {
  if (!state.practiceQuiz.items.length) {
    state.practiceQuiz.items = buildPracticeQuizItems(
      state.practiceQuiz.categoryId
    );
  }
}

function renderQuizTab() {
  backBtn.hidden = true;
  shareBtn.hidden = true;
  titleEl.textContent = "Practice Quiz";
  subtitleEl.hidden = true;

  ensurePracticeQuizItems();
  const { items, answers, categoryId } = state.practiceQuiz;
  const answeredCount = Object.keys(answers).length;
  const correctCount = items.reduce(
    (sum, item, idx) => sum + (answers[idx] === item.correctIndex ? 1 : 0),
    0
  );
  const pct = items.length ? (answeredCount / items.length) * 100 : 0;

  mainEl.innerHTML = `
    <section class="hero-card">
      <div class="hero-top">
        <p class="hero-quote">Cross-Topic Self Check</p>
        <span class="streak-pill">${correctCount}/${items.length} correct</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>
      <p class="hero-stats">${answeredCount} of ${items.length} answered</p>
    </section>

    <div class="filter-bar">
      <select id="quiz-cat-select" class="sort-select" aria-label="Filter quiz category" style="flex:1">
        <option value="all" ${categoryId === "all" ? "selected" : ""}>All Categories (${buildPracticeQuizItems("all").length} questions)</option>
        ${CATEGORIES.map(
          (cat) =>
            `<option value="${cat.id}" ${categoryId === cat.id ? "selected" : ""}>${escapeHtml(cat.title)}</option>`
        ).join("")}
      </select>
      <button id="quiz-reset-btn" class="secondary-btn" type="button">Reset Quiz</button>
    </div>

    <div class="topic-list">
      ${items
        .map((q, qIdx) => {
          const picked = answers[qIdx];
          const answered = picked !== undefined;
          const ok = picked === q.correctIndex;
          return `
            <section class="section-card">
              <p class="featured-label" style="margin-bottom:6px">${escapeHtml(q.topicTitle)}</p>
              <p class="quiz-prompt">${qIdx + 1}. ${escapeHtml(q.prompt)}</p>
              <div class="quiz-block">
                ${q.options
                  .map((opt, optIdx) => {
                    const cls =
                      answered && optIdx === q.correctIndex
                        ? "correct"
                        : answered && optIdx === picked
                          ? "wrong"
                          : "";
                    return `<button class="quiz-option ${cls}" type="button" data-practice-answer="${qIdx}:${optIdx}">${escapeHtml(opt)}</button>`;
                  })
                  .join("")}
                ${
                  answered
                    ? `<p class="quiz-feedback ${ok ? "ok" : "bad"}">${ok ? "Correct!" : "Not quite."} ${escapeHtml(q.explanation)}</p>`
                    : ""
                }
              </div>
            </section>
          `;
        })
        .join("")}
    </div>
  `;

  document
    .getElementById("quiz-cat-select")
    .addEventListener("change", (event) => {
      state.practiceQuiz.categoryId = event.target.value;
      state.practiceQuiz.items = buildPracticeQuizItems(event.target.value);
      state.practiceQuiz.answers = {};
      renderQuizTab();
    });

  document.getElementById("quiz-reset-btn").addEventListener("click", () => {
    state.practiceQuiz.answers = {};
    renderQuizTab();
    showToast("Quiz answers cleared.");
  });
}

function renderContributeTab() {
  backBtn.hidden = true;
  shareBtn.hidden = true;
  titleEl.textContent = "Contribute";
  subtitleEl.hidden = true;

  const generated = buildFullMarkdownTemplate();

  mainEl.innerHTML = `
    <section class="section-card">
      <h2 class="section-card-title">✍️ Markdown Topic Builder</h2>
      <p style="color:var(--text-muted);margin-top:6px">
        Draft a concept article following <code>Resources/TOPIC_TEMPLATE.md</code>, then copy or download it straight into the matching repository folder.
      </p>
    </section>

    <section class="section-card">
      <div class="field-group">
        <label for="b-title">Topic Title</label>
        <input id="b-title" class="input" type="text" value="${escapeHtml(state.builder.title)}" />
      </div>
      <div class="field-row">
        <div class="field-group">
          <label for="b-cat">Category Folder</label>
          <select id="b-cat" class="select">
            ${CATEGORIES.map(
              (c) =>
                `<option value="${c.id}" ${state.builder.categoryId === c.id ? "selected" : ""}>${escapeHtml(c.folderName)}/</option>`
            ).join("")}
          </select>
        </div>
        <div class="field-group">
          <label for="b-level">Level</label>
          <select id="b-level" class="select">
            <option value="Beginner" ${state.builder.level === "Beginner" ? "selected" : ""}>Beginner</option>
            <option value="Intermediate" ${state.builder.level === "Intermediate" ? "selected" : ""}>Intermediate</option>
          </select>
        </div>
      </div>
      <div class="field-row">
        <div class="field-group">
          <label for="b-time">Read Time (min)</label>
          <input id="b-time" class="input" type="number" min="1" max="30" value="${escapeHtml(state.builder.readTime)}" />
        </div>
        <div class="field-group">
          <label for="b-lang">Code Language</label>
          <input id="b-lang" class="input" type="text" value="${escapeHtml(state.builder.codeLanguage)}" />
        </div>
      </div>
      <div class="field-group">
        <label for="b-idea">The Big Idea (Analogy / Intuition)</label>
        <textarea id="b-idea" class="textarea">${escapeHtml(state.builder.bigIdea)}</textarea>
      </div>
      <div class="field-group">
        <label for="b-steps">How It Works (one bullet per line)</label>
        <textarea id="b-steps" class="textarea">${escapeHtml(state.builder.steps)}</textarea>
      </div>
      <div class="field-group">
        <label for="b-code">Small Conceptual Code Snippet</label>
        <textarea id="b-code" class="textarea">${escapeHtml(state.builder.code)}</textarea>
      </div>
      <div class="field-group" style="margin-bottom:0">
        <label for="b-summary">Quick Summary (one bullet per line)</label>
        <textarea id="b-summary" class="textarea">${escapeHtml(state.builder.summary)}</textarea>
      </div>
    </section>

    <section class="section-card">
      <div class="section-card-head">
        <h3 class="section-card-title">Live Output: <code>${escapeHtml(generated.folder)}/${escapeHtml(generated.fileName)}</code></h3>
      </div>
      <pre id="builder-output" class="code-block"><code>${escapeHtml(generated.markdown)}</code></pre>
      <div class="btn-row" style="margin-top:12px">
        <button id="copy-md-btn" class="primary-btn" type="button">Copy Markdown</button>
        <button id="download-md-btn" class="secondary-btn" type="button">Download .md</button>
      </div>
    </section>
  `;

  const syncBuilder = () => {
    state.builder.title = document.getElementById("b-title").value;
    state.builder.categoryId = document.getElementById("b-cat").value;
    state.builder.level = document.getElementById("b-level").value;
    state.builder.readTime = document.getElementById("b-time").value;
    state.builder.codeLanguage = document.getElementById("b-lang").value;
    state.builder.bigIdea = document.getElementById("b-idea").value;
    state.builder.steps = document.getElementById("b-steps").value;
    state.builder.code = document.getElementById("b-code").value;
    state.builder.summary = document.getElementById("b-summary").value;
    const next = buildFullMarkdownTemplate();
    document.getElementById("builder-output").textContent = next.markdown;
    const heading = mainEl.querySelector("section:last-of-type .section-card-title code");
    if (heading) heading.textContent = `${next.folder}/${next.fileName}`;
  };

  for (const id of [
    "b-title",
    "b-cat",
    "b-level",
    "b-time",
    "b-lang",
    "b-idea",
    "b-steps",
    "b-code",
    "b-summary",
  ]) {
    document.getElementById(id).addEventListener("input", syncBuilder);
  }

  document.getElementById("copy-md-btn").addEventListener("click", async () => {
    const { markdown, fileName } = buildFullMarkdownTemplate();
    try {
      await navigator.clipboard.writeText(markdown);
      showToast(`Copied ${fileName} to clipboard.`);
    } catch {
      showToast("Clipboard unavailable in this context.");
    }
  });

  document.getElementById("download-md-btn").addEventListener("click", () => {
    const { markdown, fileName } = buildFullMarkdownTemplate();
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${fileName}.`);
  });
}

function renderProgressTab() {
  backBtn.hidden = true;
  shareBtn.hidden = true;
  titleEl.textContent = "Your Progress";
  subtitleEl.hidden = true;

  const totalNotes = Object.values(state.notes).filter((n) => n && n.trim()).length;
  const totalQuizzes = Object.keys(state.quizScores).length;
  const pct = TOPICS.length ? Math.round((state.completed.size / TOPICS.length) * 100) : 0;

  mainEl.innerHTML = `
    <div class="stats-grid">
      <div class="stat-tile">
        <div class="stat-value">${pct}%</div>
        <div class="stat-label">${state.completed.size} of ${TOPICS.length} concepts read</div>
      </div>
      <div class="stat-tile">
        <div class="stat-value">🔥 ${state.streak.count}</div>
        <div class="stat-label">Active learning streak</div>
      </div>
      <div class="stat-tile">
        <div class="stat-value">${totalQuizzes}/${TOPICS.length}</div>
        <div class="stat-label">Topic quizzes completed</div>
      </div>
      <div class="stat-tile">
        <div class="stat-value">${totalNotes}</div>
        <div class="stat-label">Personal notes saved</div>
      </div>
    </div>

    <section class="section-card">
      <h2 class="section-card-title" style="margin-bottom:12px">Progress by Category</h2>
      ${CATEGORIES.map((cat) => {
        const list = TOPICS.filter((t) => t.categoryId === cat.id);
        const done = list.filter((t) => state.completed.has(t.id)).length;
        const barPct = list.length ? (done / list.length) * 100 : 0;
        return `
          <div class="cat-progress-row">
            <div class="cat-progress-head">
              <span>${escapeHtml(cat.title)}</span>
              <span>${done}/${list.length}</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${barPct}%;background:${cat.accent}"></div>
            </div>
          </div>
        `;
      }).join("")}
    </section>

    <section class="section-card">
      <h2 class="section-card-title" style="margin-bottom:10px">Actions</h2>
      <div class="btn-row">
        <button id="export-progress-btn" class="primary-btn" type="button">Copy Study Report</button>
        <button id="reset-progress-btn" class="secondary-btn danger-btn" type="button">Reset Data</button>
      </div>
    </section>
  `;

  document
    .getElementById("export-progress-btn")
    .addEventListener("click", async () => {
      const report = [
        "# Mobile Dev Hub — Learning Report",
        "",
        `- Read: ${state.completed.size}/${TOPICS.length} (${pct}%)`,
        `- Bookmarks: ${state.bookmarks.size}`,
        `- Quizzes completed: ${totalQuizzes}/${TOPICS.length}`,
        `- Notes saved: ${totalNotes}`,
        `- Streak: ${state.streak.count} day(s)`,
      ].join("\n");
      try {
        await navigator.clipboard.writeText(report);
        showToast("Study report copied to clipboard.");
      } catch {
        showToast("Clipboard unavailable in this context.");
      }
    });

  document
    .getElementById("reset-progress-btn")
    .addEventListener("click", () => {
      state.bookmarks.clear();
      state.completed.clear();
      state.notes = {};
      state.quizScores = {};
      state.streak = { count: 0, lastDate: null };
      state.topicQuizSelections = {};
      state.practiceQuiz.answers = {};
      saveState();
      renderProgressTab();
      showToast("Local learning progress reset.");
    });
}

function renderCategory(categoryId) {
  const cat = findCategory(categoryId);
  if (!cat) {
    state.route = { name: "tab", tab: "explore" };
    render();
    return;
  }
  backBtn.hidden = false;
  shareBtn.hidden = true;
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
  const index = TOPICS.findIndex((t) => t.id === topicId);
  if (index === -1) {
    state.route = { name: "tab", tab: "explore" };
    render();
    return;
  }
  const topic = TOPICS[index];
  const prevTopic = index > 0 ? TOPICS[index - 1] : null;
  const nextTopic = index < TOPICS.length - 1 ? TOPICS[index + 1] : null;
  const cat = findCategory(topic.categoryId);
  const completed = state.completed.has(topic.id);
  const bookmarked = state.bookmarks.has(topic.id);
  const savedNote = state.notes[topic.id] || "";
  const selections = state.topicQuizSelections[topic.id] || {};
  const savedScore = state.quizScores[topic.id];

  backBtn.hidden = false;
  shareBtn.hidden = false;
  shareBtn.onclick = async () => {
    try {
      await navigator.clipboard.writeText(buildMarkdownSummary(topic));
      showToast("Markdown summary copied to clipboard.");
    } catch {
      showToast("Clipboard unavailable in this context.");
    }
  };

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
      ${
        savedScore
          ? `<span class="chip">Quiz: ${savedScore.correct}/${savedScore.total}</span>`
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

    ${
      topic.quizQuestions.length
        ? `
      <section class="section-card">
        <h3 class="section-card-title">✅ Quick Knowledge Check</h3>
        <div class="quiz-block">
          ${topic.quizQuestions
            .map((q, qIdx) => {
              const picked = selections[qIdx];
              const answered = picked !== undefined;
              const ok = picked === q.correctIndex;
              return `
                <div class="quiz-question">
                  <p class="quiz-prompt">${qIdx + 1}. ${escapeHtml(q.prompt)}</p>
                  ${q.options
                    .map((opt, optIdx) => {
                      const cls =
                        answered && optIdx === q.correctIndex
                          ? "correct"
                          : answered && optIdx === picked
                            ? "wrong"
                            : "";
                      return `<button class="quiz-option ${cls}" type="button" data-topic-answer="${topic.id}:${qIdx}:${optIdx}">${escapeHtml(opt)}</button>`;
                    })
                    .join("")}
                  ${
                    answered
                      ? `<p class="quiz-feedback ${ok ? "ok" : "bad"}">${ok ? "Correct!" : "Not quite."} ${escapeHtml(q.explanation)}</p>`
                      : ""
                  }
                </div>
              `;
            })
            .join("")}
        </div>
      </section>
    `
        : ""
    }

    <section class="section-card">
      <h3 class="section-card-title" style="margin-bottom:8px">📝 Personal Study Notes</h3>
      <textarea id="note-input" class="textarea" placeholder="Write your own takeaway or analogy...">${escapeHtml(savedNote)}</textarea>
      <div style="display:flex;justify-content:flex-end;margin-top:8px">
        <button id="save-note-btn" class="secondary-btn" type="button">Save Note</button>
      </div>
    </section>

    <button id="complete-btn" class="primary-btn" type="button">
      ${completed ? "✓ Marked as Read" : "Mark as Read"}
    </button>

    <div class="btn-row">
      <button class="secondary-btn" type="button" ${prevTopic ? `data-open-topic="${prevTopic.id}"` : "disabled"}>
        ← ${prevTopic ? escapeHtml(prevTopic.title) : "Start"}
      </button>
      <button class="secondary-btn" type="button" ${nextTopic ? `data-open-topic="${nextTopic.id}"` : "disabled"}>
        ${nextTopic ? escapeHtml(nextTopic.title) : "End"} →
      </button>
    </div>
  `;

  document
    .getElementById("copy-code-btn")
    .addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(topic.exampleCode);
        showToast("Code example copied to clipboard.");
      } catch {
        showToast("Copy unavailable in this browser context.");
      }
    });

  document.getElementById("save-note-btn").addEventListener("click", () => {
    const val = document.getElementById("note-input").value.trim();
    if (val) {
      state.notes[topic.id] = val;
    } else {
      delete state.notes[topic.id];
    }
    saveState();
    showToast(val ? "Study note saved." : "Study note cleared.");
  });

  document.getElementById("complete-btn").addEventListener("click", () => {
    if (state.completed.has(topic.id)) {
      state.completed.delete(topic.id);
    } else {
      state.completed.add(topic.id);
      recordStudyActivity();
      showToast("Topic marked as read!");
    }
    saveState();
    renderTopicDetail(topic.id);
  });
}

function render() {
  applyShellPreferences();
  if (state.route.name === "category") {
    renderCategory(state.route.id);
  } else if (state.route.name === "topic") {
    renderTopicDetail(state.route.id);
  } else if (state.tab === "quiz") {
    renderQuizTab();
  } else if (state.tab === "contribute") {
    renderContributeTab();
  } else if (state.tab === "progress") {
    renderProgressTab();
  } else {
    renderExplore();
  }
}

mainEl.addEventListener("click", (event) => {
  const catBtn = event.target.closest("[data-open-category]");
  if (catBtn) {
    state.route = { name: "category", id: catBtn.dataset.openCategory };
    render();
    mainEl.scrollTop = 0;
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const topicBtn = event.target.closest("[data-open-topic]");
  if (topicBtn) {
    const prev =
      state.route.name === "topic" && state.route.prev
        ? state.route.prev
        : state.route;
    state.route = {
      name: "topic",
      id: topicBtn.dataset.openTopic,
      prev,
    };
    render();
    mainEl.scrollTop = 0;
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
    return;
  }

  const levelBtn = event.target.closest("[data-level]");
  if (levelBtn) {
    state.levelFilter = levelBtn.dataset.level;
    render();
    return;
  }

  const topicAnsBtn = event.target.closest("[data-topic-answer]");
  if (topicAnsBtn) {
    const [topicId, qIdxStr, optIdxStr] =
      topicAnsBtn.dataset.topicAnswer.split(":");
    const qIdx = Number(qIdxStr);
    const optIdx = Number(optIdxStr);
    if (!state.topicQuizSelections[topicId]) {
      state.topicQuizSelections[topicId] = {};
    }
    state.topicQuizSelections[topicId][qIdx] = optIdx;
    const topic = findTopic(topicId);
    if (
      topic &&
      Object.keys(state.topicQuizSelections[topicId]).length ===
        topic.quizQuestions.length
    ) {
      let correct = 0;
      topic.quizQuestions.forEach((q, idx) => {
        if (state.topicQuizSelections[topicId][idx] === q.correctIndex) {
          correct += 1;
        }
      });
      state.quizScores[topicId] = {
        correct,
        total: topic.quizQuestions.length,
      };
      recordStudyActivity();
      saveState();
    }
    renderTopicDetail(topicId);
    return;
  }

  const practiceAnsBtn = event.target.closest("[data-practice-answer]");
  if (practiceAnsBtn) {
    const [qIdxStr, optIdxStr] =
      practiceAnsBtn.dataset.practiceAnswer.split(":");
    state.practiceQuiz.answers[Number(qIdxStr)] = Number(optIdxStr);
    recordStudyActivity();
    saveState();
    renderQuizTab();
  }
});

bottomNav.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-tab]");
  if (!btn) return;
  state.tab = btn.dataset.tab;
  state.route = { name: "tab", tab: state.tab };
  render();
  mainEl.scrollTop = 0;
  window.scrollTo({ top: 0, behavior: "smooth" });
});

backBtn.addEventListener("click", () => {
  if (state.route.name === "topic" && state.route.prev) {
    state.route = state.route.prev;
  } else {
    state.route = { name: "tab", tab: state.tab };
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
