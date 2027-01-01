import '../../domain/models/knowledge_topic.dart';
import '../../domain/models/topic_category.dart';

/// Provides bundled starter categories and concept articles aligned with the
/// seven root folders of the Mobile Development Knowledge Hub repository.
class KnowledgeSeedService {
  const KnowledgeSeedService();

  /// Returns all knowledge hub categories in repository display order.
  List<TopicCategory> fetchCategories() {
    return const [
      TopicCategory(
        id: 'android',
        title: 'Android',
        folderName: 'Android',
        description: 'OS fundamentals, lifecycles, components, and Compose.',
        accentColorValue: 0xFF2E7D32,
      ),
      TopicCategory(
        id: 'ios',
        title: 'iOS',
        folderName: 'iOS',
        description: 'App states, SwiftUI vs. UIKit, ARC memory management.',
        accentColorValue: 0xFF3949AB,
      ),
      TopicCategory(
        id: 'cross-platform',
        title: 'Cross-Platform',
        folderName: 'Cross-Platform',
        description: 'Flutter widget trees, React Native JSI, and shared code.',
        accentColorValue: 0xFF00838F,
      ),
      TopicCategory(
        id: 'ui-ux',
        title: 'UI & UX',
        folderName: 'UI-UX',
        description: 'Touch targets, safe areas, navigation, and accessibility.',
        accentColorValue: 0xFFC2185B,
      ),
      TopicCategory(
        id: 'app-architecture',
        title: 'Architecture & Data',
        folderName: 'App-Architecture',
        description: 'MVVM, Clean Architecture, state, APIs, and caching.',
        accentColorValue: 0xFFEF6C00,
      ),
      TopicCategory(
        id: 'deployment',
        title: 'Deployment',
        folderName: 'Deployment',
        description: 'Code signing, APK/AAB/IPA, store review, and profiling.',
        accentColorValue: 0xFF5E35B1,
      ),
      TopicCategory(
        id: 'resources',
        title: 'Resources',
        folderName: 'Resources',
        description: 'Templates, glossaries, cheat sheets, and study guides.',
        accentColorValue: 0xFF455A64,
      ),
    ];
  }

  /// Returns starter concept topics covering every hub category.
  List<KnowledgeTopic> fetchTopics() {
    return const [
      KnowledgeTopic(
        id: 'android-activity-lifecycle',
        categoryId: 'android',
        title: 'Activity Lifecycle',
        fileName: 'activity-lifecycle.md',
        summary: 'How Android creates, pauses, stops, and destroys screens.',
        level: TopicLevel.beginner,
        readTimeMinutes: 4,
        whatYouWillLearn: [
          'Why Android manages screen lifecycles automatically.',
          'The difference between Created, Started, and Resumed states.',
          'Where to allocate and release resources safely.',
        ],
        bigIdea:
            'Think of an Activity like a stage play. Android is the stage manager: it opens the curtain when a user arrives, pauses the scene when a phone call interrupts, and packs up the set when memory is needed elsewhere.',
        howItWorks: [
          'onCreate(): Initialize UI layout and bind state once.',
          'onStart(): The screen becomes visible to the user.',
          'onResume(): The screen is in the foreground and accepts input.',
          'onPause(): Another window partially covers it; pause transient animations.',
          'onStop(): The screen is completely hidden; stop heavy updates.',
          'onDestroy(): Final cleanup before the Activity instance is reclaimed.',
        ],
        exampleLanguage: 'kotlin',
        exampleCode: '''override fun onPause() {
    super.onPause()
    // Pause lightweight foreground work when user leaves the screen.
    videoPlayer.pause()
}''',
        commonMistakes: [
          'Running network calls directly inside onCreate() without lifecycle awareness.',
          'Holding static references to an Activity, causing memory leaks.',
        ],
        quickSummary: [
          'Match setup and teardown callbacks symmetrically.',
          'Never assume an app stays alive while backgrounded.',
          'Save critical UI state before leaving the foreground.',
        ],
        quizQuestions: [
          TopicQuizQuestion(
            prompt:
                'Which callback runs when an Activity becomes partially obscured by another window?',
            options: ['onCreate()', 'onPause()', 'onDestroy()'],
            correctIndex: 1,
            explanation:
                'onPause() fires as soon as the Activity loses focus so you can pause lightweight foreground work like video playback.',
          ),
          TopicQuizQuestion(
            prompt: 'Why should you avoid storing an Activity in a static field?',
            options: [
              'It makes compilation slower',
              'It can leak memory by preventing garbage collection',
              'Activities cannot be referenced from Kotlin',
            ],
            correctIndex: 1,
            explanation:
                'A static reference keeps the destroyed Activity alive in memory long after the user leaves the screen.',
          ),
        ],
      ),
      KnowledgeTopic(
        id: 'ios-arc-memory-management',
        categoryId: 'ios',
        title: 'ARC Memory Management',
        fileName: 'arc-memory-management.md',
        summary: 'Automatic Reference Counting, strong vs. weak references.',
        level: TopicLevel.beginner,
        readTimeMinutes: 5,
        whatYouWillLearn: [
          'How Swift tracks object lifetimes using reference counts.',
          'What creates a retain cycle between two objects.',
          'When to use weak or unowned references.',
        ],
        bigIdea:
            'Imagine a library book with a checkout counter. As long as at least one person strongly holds the book, it stays off the shelf. When everyone returns it (count hits zero), memory is freed immediately.',
        howItWorks: [
          'Every strong reference to a class instance increments its count by 1.',
          'When a strong reference leaves scope or becomes nil, the count drops by 1.',
          'When the count reaches 0, Swift calls deinit and frees the memory.',
          'A weak reference observes an object without increasing its retain count.',
        ],
        exampleLanguage: 'swift',
        exampleCode: '''class ProfileLoader {
    var onComplete: (() -> Void)?

    func load() {
        // Capture self weakly so the closure does not trap ProfileLoader.
        onComplete = { [weak self] in
            self?.refreshUI()
        }
    }
}''',
        commonMistakes: [
          'Forgetting [weak self] in long-lived escaping closures.',
          'Using strong delegate properties instead of weak var delegate.',
        ],
        quickSummary: [
          'ARC runs at compile time, not as a stop-the-world garbage collector.',
          'Break parent-child cycles with weak references.',
        ],
        quizQuestions: [
          TopicQuizQuestion(
            prompt:
                'What happens when an object\'s strong reference count drops to 0 under ARC?',
            options: [
              'It waits for a periodic stop-the-world scan',
              'Swift calls deinit and frees its memory immediately',
              'It converts into a weak reference',
            ],
            correctIndex: 1,
            explanation:
                'ARC tracks reference counts at compile time and deallocates the instance immediately once count reaches zero.',
          ),
          TopicQuizQuestion(
            prompt: 'How do you usually break a retain cycle inside an escaping closure?',
            options: ['Capture [weak self]', 'Use global variables', 'Call super.init()'],
            correctIndex: 0,
            explanation:
                'A weak capture lets the closure reference self without incrementing its retain count.',
          ),
        ],
      ),
      KnowledgeTopic(
        id: 'flutter-widget-tree',
        categoryId: 'cross-platform',
        title: 'Flutter Widget Tree',
        fileName: 'flutter-widget-tree.md',
        summary: 'Understanding Widget, Element, and RenderObject trees.',
        level: TopicLevel.beginner,
        readTimeMinutes: 4,
        whatYouWillLearn: [
          'Why Flutter widgets are lightweight, immutable blueprints.',
          'How the Element tree reconciles UI updates efficiently.',
          'What the RenderObject tree actually measures and paints.',
        ],
        bigIdea:
            'Widgets are architectural blueprints, Elements are the site supervisors keeping track of what is already built, and RenderObjects are the actual walls painted on screen.',
        howItWorks: [
          'Your build() method returns a tree of immutable Widget descriptions.',
          'Flutter compares new widgets against existing Elements using runtimeType and Key.',
          'Unchanged RenderObjects stay in place while only modified properties repaint.',
        ],
        exampleLanguage: 'dart',
        exampleCode: '''class GreetingCard extends StatelessWidget {
  const GreetingCard({super.key, required this.name});

  final String name;

  @override
  Widget build(BuildContext context) {
    return Card(child: Text('Hello, \$name'));
  }
}''',
        commonMistakes: [
          'Putting heavy computation or API requests inside build().',
          'Rebuilding the entire screen when only one small label changed.',
        ],
        quickSummary: [
          'Keep build() fast, pure, and side-effect free.',
          'Use const constructors so Flutter can skip unnecessary work.',
        ],
        quizQuestions: [
          TopicQuizQuestion(
            prompt: 'Which Flutter tree actually handles layout measurement and painting?',
            options: ['Widget tree', 'Element tree', 'RenderObject tree'],
            correctIndex: 2,
            explanation:
                'Widgets are immutable blueprints and Elements manage lifecycle/diffing; RenderObjects measure and paint pixels.',
          ),
          TopicQuizQuestion(
            prompt: 'Why are const constructors recommended in Flutter?',
            options: [
              'They allow Flutter to skip rebuilding unchanged subtrees',
              'They enable network calls inside build()',
              'They replace StatefulWidget completely',
            ],
            correctIndex: 0,
            explanation:
                'Compile-time constant widgets are canonicalized, letting Flutter short-circuit unnecessary work during rebuilds.',
          ),
        ],
      ),
      KnowledgeTopic(
        id: 'ui-touch-targets',
        categoryId: 'ui-ux',
        title: 'Touch Targets & Thumb Zone',
        fileName: 'touch-targets-and-thumb-zone.md',
        summary: 'Designing comfortable, accurate one-handed interactions.',
        level: TopicLevel.beginner,
        readTimeMinutes: 3,
        whatYouWillLearn: [
          'Minimum recommended tap target sizes on Android and iOS.',
          'Why primary actions belong inside the natural thumb arc.',
          'How spacing prevents accidental mis-taps.',
        ],
        bigIdea:
            'A fingertip is far wider than a mouse cursor. Designing mobile tap targets like desktop links forces users to squint and tap twice.',
        howItWorks: [
          'Android Material guidelines recommend at least 48x48 dp tap areas.',
          'Apple Human Interface Guidelines recommend at least 44x44 pt.',
          'Place frequent navigation and primary actions near the bottom edge.',
        ],
        exampleLanguage: 'dart',
        exampleCode: '''// Ensure small icons remain easy to tap with generous constraints.
IconButton(
  onPressed: onBookmark,
  constraints: const BoxConstraints(minWidth: 48, minHeight: 48),
  icon: const Icon(Icons.bookmark_border),
)''',
        commonMistakes: [
          'Making destructive buttons sit directly beside frequent actions.',
          'Sizing tap areas strictly around tiny 16px icons with no padding.',
        ],
        quickSummary: [
          'Target 44–48 logical units minimum for every interactive control.',
          'Optimize primary flows for comfortable one-handed reach.',
        ],
        quizQuestions: [
          TopicQuizQuestion(
            prompt: 'What is the recommended minimum touch target size on Android Material Design?',
            options: ['24 × 24 dp', '32 × 32 dp', '48 × 48 dp'],
            correctIndex: 2,
            explanation:
                'Material guidelines recommend at least 48 × 48 dp (and Apple HIG recommends 44 × 44 pt) for reliable fingertip taps.',
          ),
          TopicQuizQuestion(
            prompt: 'Where should frequent primary mobile actions generally live?',
            options: [
              'In the bottom natural thumb arc',
              'In the very top-left corner',
              'Hidden inside nested menus',
            ],
            correctIndex: 0,
            explanation:
                'Placing key navigation and primary actions near the bottom improves comfortable one-handed reach.',
          ),
        ],
      ),
      KnowledgeTopic(
        id: 'arch-mvvm-explained',
        categoryId: 'app-architecture',
        title: 'MVVM Explained',
        fileName: 'mvc-mvp-mvvm-compared.md',
        summary: 'Separating UI rendering, presentation state, and data.',
        level: TopicLevel.intermediate,
        readTimeMinutes: 5,
        whatYouWillLearn: [
          'The responsibilities of Model, View, and ViewModel.',
          'Why unidirectional data flow makes bugs easier to trace.',
          'How MVVM improves testability without spinning up UI widgets.',
        ],
        bigIdea:
            'A restaurant kitchen runs smoothly when waiters (Views) do not cook food, chefs (Models/Repositories) do not seat guests, and the order ticket coordinator (ViewModel) keeps everyone synchronized.',
        howItWorks: [
          'Views render immutable UI state and forward user actions to ViewModels.',
          'ViewModels hold UI state, invoke Repositories, and notify listeners.',
          'Repositories hide where data comes from (memory cache, DB, or network).',
        ],
        exampleLanguage: 'dart',
        exampleCode: '''class CounterViewModel extends ChangeNotifier {
  int _count = 0;
  int get count => _count;

  void increment() {
    _count++;
    notifyListeners();
  }
}''',
        commonMistakes: [
          'Letting Views call HTTP clients or databases directly.',
          'Storing BuildContext or widget references inside ViewModels.',
        ],
        quickSummary: [
          'Keep Views lean and reactive.',
          'Test ViewModels independently as plain Dart classes.',
        ],
        quizQuestions: [
          TopicQuizQuestion(
            prompt: 'In MVVM, which layer hides whether data comes from memory, DB, or network?',
            options: ['View', 'Repository', 'Widget Theme'],
            correctIndex: 1,
            explanation:
                'Repositories abstract data sources so ViewModels and Views stay clean and easy to test.',
          ),
          TopicQuizQuestion(
            prompt: 'Which object should NOT be stored inside a ViewModel?',
            options: ['Presentation state', 'BuildContext or widget references', 'Repository references'],
            correctIndex: 1,
            explanation:
                'Keeping BuildContext out of ViewModels prevents leaks and allows fast pure-Dart unit tests.',
          ),
        ],
      ),
      KnowledgeTopic(
        id: 'deploy-apk-aab-ipa',
        categoryId: 'deployment',
        title: 'APK vs. AAB vs. IPA',
        fileName: 'apk-vs-aab-vs-ipa.md',
        summary: 'Mobile packaging formats and how stores deliver lean installs.',
        level: TopicLevel.beginner,
        readTimeMinutes: 3,
        whatYouWillLearn: [
          'The purpose of APK and AAB on Android.',
          'How IPA bundles iOS apps for TestFlight and the App Store.',
          'Why app stores split deliveries per device architecture.',
        ],
        bigIdea:
            'An APK is a ready-to-wear suitcase containing every outfit size. An AAB is a tailor blueprint that lets Google Play ship only the clothes that fit the user’s phone.',
        howItWorks: [
          'APK (Android Package Kit): Direct installable binary for testing and sideloading.',
          'AAB (Android App Bundle): Upload format Google Play optimizes per device ABI and screen density.',
          'IPA (iOS App Store Package): Signed archive distributed via App Store Connect or TestFlight.',
        ],
        exampleLanguage: 'bash',
        exampleCode: '''# Generate optimized store bundles with Flutter
flutter build appbundle --release
flutter build ipa --release''',
        commonMistakes: [
          'Uploading debug builds instead of signed release artifacts.',
          'Ignoring unused assets that bloat download size across every format.',
        ],
        quickSummary: [
          'Use APKs for quick local installs; upload AABs to Google Play.',
          'Always code-sign release binaries before distribution.',
        ],
        quizQuestions: [
          TopicQuizQuestion(
            prompt: 'Which format should you upload to Google Play for optimized per-device delivery?',
            options: ['APK', 'AAB', 'IPA'],
            correctIndex: 1,
            explanation:
                'Android App Bundles (AAB) let Google Play generate tailored, smaller APKs for each device configuration.',
          ),
          TopicQuizQuestion(
            prompt: 'Which archive format distributes signed iOS builds via TestFlight?',
            options: ['IPA', 'AAB', 'DMG'],
            correctIndex: 0,
            explanation:
                'An IPA is the signed iOS App Store Package uploaded to App Store Connect and TestFlight.',
          ),
        ],
      ),
      KnowledgeTopic(
        id: 'res-mobile-glossary',
        categoryId: 'resources',
        title: 'Mobile Dev Glossary',
        fileName: 'mobile-dev-glossary.md',
        summary: 'Plain-English definitions of core mobile terms.',
        level: TopicLevel.beginner,
        readTimeMinutes: 3,
        whatYouWillLearn: [
          'Core terminology shared across Android, iOS, and Flutter.',
          'How density-independent units relate to physical pixels.',
        ],
        bigIdea:
            'Learning a new platform gets twice as fast once you realize most jargon describes the same core ideas with different names.',
        howItWorks: [
          'dp / pt: Logical units that stay physically consistent across screen densities.',
          'Main / UI Thread: The single thread responsible for drawing frames and handling taps.',
          'Jank: Dropped frames when rendering misses the 16.6ms (60 FPS) or 8.3ms (120 FPS) budget.',
          'Cold Start: Launching an app from scratch when its process is not in memory.',
        ],
        exampleLanguage: 'text',
        exampleCode: '''60 FPS budget  = 1000 ms / 60  ≈ 16.6 ms per frame
120 FPS budget = 1000 ms / 120 ≈  8.3 ms per frame''',
        commonMistakes: [
          'Confusing physical pixels (px) with logical points/dp when sizing layouts.',
        ],
        quickSummary: [
          'Focus on concepts first—platform vocabulary maps cleanly once fundamentals click.',
        ],
        quizQuestions: [
          TopicQuizQuestion(
            prompt: 'Roughly how much time is available per frame to maintain a smooth 60 FPS?',
            options: ['8.3 ms', '16.6 ms', '50 ms'],
            correctIndex: 1,
            explanation:
                '1000 ms divided by 60 frames is ~16.6 ms per frame (and ~8.3 ms per frame at 120 FPS).',
          ),
          TopicQuizQuestion(
            prompt: 'Why should layouts use dp/pt instead of raw physical pixels (px)?',
            options: [
              'Logical units stay physically consistent across screen densities',
              'Physical pixels are unsupported on iOS',
              'dp/pt disables scrolling',
            ],
            correctIndex: 0,
            explanation:
                'Density-independent units scale cleanly so buttons feel the same real-world size on every screen.',
          ),
        ],
      ),
            KnowledgeTopic(
        id: 'android-main-thread-and-anr',
        categoryId: 'android',
        title: 'Main Thread & ANR',
        fileName: 'main-thread-and-anr.md',
        summary: 'Why blocking the UI thread freezes Android apps and triggers ANR dialogs.',
        level: TopicLevel.beginner,
        readTimeMinutes: 4,
        whatYouWillLearn: [
          'What the Android Main (UI) thread is responsible for.',
          'Why blocking it triggers an Application Not Responding (ANR) dialog.',
          'How to keep heavy work off the UI thread.',
        ],
        bigIdea: 'Think of the Main Thread like a single cashier at a busy store. If one customer takes five minutes counting coins, every other shopper freezes in line behind them.',
        howItWorks: [
          'Android draws UI frames and dispatches touch events on a single Main Thread.',
          'If input events go unhandled for about 5 seconds, the OS displays an ANR dialog.',
          'Move network calls, disk reads, and heavy parsing to background threads or coroutines.',
        ],
        exampleLanguage: 'kotlin',
        exampleCode: 'lifecycleScope.launch(Dispatchers.IO) {\n    val profile = repository.loadProfile()\n    withContext(Dispatchers.Main) {\n        renderProfile(profile)\n    }\n}',
        commonMistakes: [
          'Calling Thread.sleep() or synchronous HTTP requests directly on click handlers.',
          'Updating UI views directly from a background thread without switching back to Main.',
        ],
        quickSummary: [
          'Keep Main Thread work fast enough to fit within 16.6 ms per frame (60 FPS).',
          'Offload I/O and CPU-heavy work to background dispatchers.',
        ],
        quizQuestions: [
          TopicQuizQuestion(
            prompt: 'Roughly how long must the Main Thread stay blocked before Android may trigger an ANR?',
            options: [
              'About 16 ms',
              'About 5 seconds',
              'About 60 seconds',
            ],
            correctIndex: 1,
            explanation: 'If input events cannot be processed for roughly 5 seconds, Android shows the ANR dialog.',
          ),
          TopicQuizQuestion(
            prompt: 'Which work belongs on a background dispatcher rather than the Main Thread?',
            options: [
              'Setting a TextView label',
              'Database queries and network calls',
              'Handling a button ripple',
            ],
            correctIndex: 1,
            explanation: 'I/O and heavy computation should run off the Main Thread so rendering stays smooth.',
          ),
        ],
      ),
            KnowledgeTopic(
        id: 'ios-uikit-vs-swiftui',
        categoryId: 'ios',
        title: 'UIKit vs. SwiftUI',
        fileName: 'uikit-vs-swiftui.md',
        summary: 'Imperative view mutations compared to declarative state-driven iOS UI.',
        level: TopicLevel.beginner,
        readTimeMinutes: 4,
        whatYouWillLearn: [
          'The difference between imperative UIKit and declarative SwiftUI.',
          'Why SwiftUI reduces UI synchronization bugs.',
          'When teams still mix both frameworks.',
        ],
        bigIdea: 'UIKit is giving step-by-step driving directions (\'turn left, update label, hide spinner\'). SwiftUI is entering a destination (\'show the user profile when loaded\') and letting the framework handle the route.',
        howItWorks: [
          'UIKit mutates live view objects manually inside callbacks and delegate methods.',
          'SwiftUI describes what the UI should look like for a given state struct.',
          'Whenever @State changes, SwiftUI diffs and refreshes only the affected views.',
        ],
        exampleLanguage: 'swift',
        exampleCode: 'struct CounterView: View {\n    @State private var count = 0\n\n    var body: some View {\n        Button("Tapped \\(count) times") { count += 1 }\n    }\n}',
        commonMistakes: [
          'Treating SwiftUI like a drop-in replacement for every legacy UIKit API without checking OS targets.',
          'Storing mutable view logic inside massive view controllers in UIKit.',
        ],
        quickSummary: [
          'SwiftUI is state-driven and ideal for modern iOS features.',
          'UIKit remains useful for fine-grained control and older codebases.',
        ],
        quizQuestions: [
          TopicQuizQuestion(
            prompt: 'Which paradigm best describes SwiftUI?',
            options: [
              'Declarative (UI is a function of state)',
              'Imperative manual mutation',
              'XML-based layout engine',
            ],
            correctIndex: 0,
            explanation: 'SwiftUI computes the interface from current state rather than requiring manual view mutations.',
          ),
          TopicQuizQuestion(
            prompt: 'What triggers SwiftUI to re-evaluate a view\'s body?',
            options: [
              'A change to an observed state value like @State',
              'Calling viewDidLoad() manually',
              'Every network packet globally',
            ],
            correctIndex: 0,
            explanation: 'Updating @State or other observed state tells SwiftUI to diff and refresh affected views.',
          ),
        ],
      ),
            KnowledgeTopic(
        id: 'rn-bridge-vs-jsi',
        categoryId: 'cross-platform',
        title: 'React Native Bridge vs. JSI',
        fileName: 'react-native-bridge-vs-jsi.md',
        summary: 'How JavaScript talks to native Android and iOS APIs without JSON bottlenecks.',
        level: TopicLevel.intermediate,
        readTimeMinutes: 5,
        whatYouWillLearn: [
          'How the classic asynchronous JSON bridge worked.',
          'How JSI (JavaScript Interface) enables direct synchronous calls.',
          'Why the new architecture improves gestures and scrolling.',
        ],
        bigIdea: 'The old bridge was like passing handwritten JSON notes through a mail slot. JSI gives JavaScript a direct phone line to native C++ objects with zero serialization delay.',
        howItWorks: [
          'Legacy Bridge serialized messages to JSON, queued them asynchronously, and deserialized on the native side.',
          'JSI exposes C++ HostObjects directly to the JavaScript engine (e.g., Hermes).',
          'TurboModules and Fabric build on JSI for faster, synchronous-capable native calls.',
        ],
        exampleLanguage: 'javascript',
        exampleCode: '// Conceptually, JSI lets JS invoke native methods directly without JSON queues\nconst screenWidth = global.nativeLayout.getWidth();\nconsole.log(\'Width:\', screenWidth);',
        commonMistakes: [
          'Assuming cross-platform JS always runs slower because of the legacy bridge.',
          'Sending massive arrays across the old bridge on every scroll frame.',
        ],
        quickSummary: [
          'The legacy bridge relied on asynchronous JSON serialization.',
          'JSI removes serialization overhead by connecting JS directly to C++.',
        ],
        quizQuestions: [
          TopicQuizQuestion(
            prompt: 'What was the main bottleneck of the legacy React Native bridge?',
            options: [
              'Asynchronous JSON serialization and queuing',
              'Lack of Android support',
              'Inability to render text',
            ],
            correctIndex: 0,
            explanation: 'Frequent JSON encoding/decoding across threads caused latency in high-frequency UI updates.',
          ),
          TopicQuizQuestion(
            prompt: 'What does JSI allow JavaScript to do directly?',
            options: [
              'Hold references to C++ HostObjects and call native methods',
              'Replace Swift with Python',
              'Bypass device permissions',
            ],
            correctIndex: 0,
            explanation: 'JSI binds native C++ interfaces directly inside the JS runtime for low-overhead interop.',
          ),
        ],
      ),
            KnowledgeTopic(
        id: 'arch-offline-first',
        categoryId: 'app-architecture',
        title: 'Offline-First Architecture',
        fileName: 'offline-first-architecture.md',
        summary: 'Designing mobile apps that read from local storage first and sync reliably.',
        level: TopicLevel.intermediate,
        readTimeMinutes: 5,
        whatYouWillLearn: [
          'Why mobile networks should be treated as unreliable by default.',
          'The single-source-of-truth local database pattern.',
          'How queued writes sync back when connectivity returns.',
        ],
        bigIdea: 'A field reporter writes notes in a pocket notebook first, then emails the editor when signal returns. Offline-first apps treat local storage as the notebook and the server as the backup desk.',
        howItWorks: [
          'UI always reads from the local cache or database, never waiting blindly on HTTP.',
          'Background sync fetches fresh data, updates local storage, and triggers reactive UI updates.',
          'User edits save locally with a pending flag and flush via a retry queue when online.',
        ],
        exampleLanguage: 'dart',
        exampleCode: 'Future<List<Article>> loadArticles() async {\n  final cached = await localDb.getArticles();\n  unawaited(syncFromServer()); // Refresh cache quietly\n  return cached;\n}',
        commonMistakes: [
          'Showing blank spinners every time the user enters a tunnel or elevator.',
          'Ignoring conflict resolution when the same record changes on two devices.',
        ],
        quickSummary: [
          'Serve reads immediately from local storage (single source of truth).',
          'Queue mutations and retry safely when connectivity resumes.',
        ],
        quizQuestions: [
          TopicQuizQuestion(
            prompt: 'In an offline-first app, where should the UI read data from first?',
            options: [
              'The local database or cache',
              'Only from a live REST call',
              'Clipboard memory',
            ],
            correctIndex: 0,
            explanation: 'Reading locally makes apps feel instant and keeps them usable without a stable network.',
          ),
          TopicQuizQuestion(
            prompt: 'How should user edits be handled while offline?',
            options: [
              'Discard them immediately',
              'Save locally and queue a background sync',
              'Crash the app',
            ],
            correctIndex: 1,
            explanation: 'Persisting edits locally prevents data loss and lets a sync worker upload them later.',
          ),
        ],
      ),
            KnowledgeTopic(
        id: 'deploy-app-store-review',
        categoryId: 'deployment',
        title: 'App Store Review Basics',
        fileName: 'app-store-review-basics.md',
        summary: 'Key checks Google Play and Apple App Store reviewers run before launch.',
        level: TopicLevel.beginner,
        readTimeMinutes: 4,
        whatYouWillLearn: [
          'The most common reasons mobile app submissions get rejected.',
          'Why privacy labels and test credentials matter.',
          'How staged rollouts limit post-launch risk.',
        ],
        bigIdea: 'Submitting an app is like airport security: pack clean documents, label what you carry (privacy data), and make sure reviewers can unlock the suitcase (demo account) without guessing.',
        howItWorks: [
          'Automated checks scan binaries for SDK compliance, malware, and missing permissions text.',
          'Human reviewers test core flows, login screens, metadata accuracy, and crash stability.',
          'Accurate privacy disclosures and clear release notes speed up approvals.',
        ],
        exampleLanguage: 'text',
        exampleCode: 'Pre-submission checklist:\n- No placeholder text or dead buttons\n- Valid demo login if auth is required\n- Accurate privacy policy & permission strings',
        commonMistakes: [
          'Forgetting to provide a working demo account when the app requires sign-in.',
          'Requesting invasive permissions (like background location) without explaining why.',
        ],
        quickSummary: [
          'Treat reviewers like first-time users with zero context.',
          'Use staged rollouts (e.g., 10% -> 50% -> 100%) to catch surprises early.',
        ],
        quizQuestions: [
          TopicQuizQuestion(
            prompt: 'What should you always include if your app requires signing in to explore features?',
            options: [
              'A working demo/test account',
              'Only screenshots',
              'Hardcoded admin passwords in UI',
            ],
            correctIndex: 0,
            explanation: 'Reviewers must be able to test core functionality without registering with real personal accounts.',
          ),
          TopicQuizQuestion(
            prompt: 'Why do teams use staged rollouts after store approval?',
            options: [
              'To detect crashes early before 100% of users update',
              'To bypass app review',
              'To shrink APK size',
            ],
            correctIndex: 0,
            explanation: 'Gradual rollouts limit blast radius if a subtle production issue slips through testing.',
          ),
        ],
      ),
            KnowledgeTopic(
        id: 'ui-mobile-accessibility',
        categoryId: 'ui-ux',
        title: 'Mobile Accessibility Basics',
        fileName: 'mobile-accessibility-basics.md',
        summary: 'Screen readers, contrast ratios, dynamic text scaling, and semantic labels.',
        level: TopicLevel.beginner,
        readTimeMinutes: 4,
        whatYouWillLearn: [
          'How TalkBack and VoiceOver navigate mobile UIs.',
          'Why dynamic font scaling prevents clipped layouts.',
          'How contrast and semantic labels improve usability for everyone.',
        ],
        bigIdea: 'Accessibility is like curb cuts on sidewalks — designed for wheelchairs, yet helpful for parents with strollers, travelers with luggage, and everyone using a phone in bright sunlight.',
        howItWorks: [
          'Screen readers announce each control\'s semantic label, role, and state.',
          'Users can increase system text size globally; avoid fixed-height text containers.',
          'Aim for at least 4.5:1 contrast for normal body text against its background.',
        ],
        exampleLanguage: 'dart',
        exampleCode: 'IconButton(\n  onPressed: onToggleBookmark,\n  tooltip: \'Bookmark topic\', // Read aloud by screen readers\n  icon: const Icon(Icons.bookmark_border),\n)',
        commonMistakes: [
          'Relying solely on red/green color without text or icon indicators.',
          'Giving icon-only buttons no semantic label or tooltip.',
        ],
        quickSummary: [
          'Label every icon-only action clearly for TalkBack and VoiceOver.',
          'Test layouts with large system font sizes and high contrast.',
        ],
        quizQuestions: [
          TopicQuizQuestion(
            prompt: 'What is the minimum recommended contrast ratio for normal body text?',
            options: [
              '1.5:1',
              '4.5:1',
              '12:1',
            ],
            correctIndex: 1,
            explanation: 'WCAG AA recommends at least 4.5:1 contrast for normal-sized text readability.',
          ),
          TopicQuizQuestion(
            prompt: 'Why should icon-only buttons always include a tooltip or semantic label?',
            options: [
              'So screen readers announce what the button does',
              'To make icons render faster',
              'To change button colors',
            ],
            correctIndex: 0,
            explanation: 'Without a label, VoiceOver or TalkBack can only announce an unlabelled button.',
          ),
        ],
      ),
            KnowledgeTopic(
        id: 'res-learning-roadmap',
        categoryId: 'resources',
        title: '4-Week Beginner Study Path',
        fileName: 'learning-roadmap.md',
        summary: 'A structured month-long plan to master mobile fundamentals.',
        level: TopicLevel.beginner,
        readTimeMinutes: 3,
        whatYouWillLearn: [
          'A clear weekly sequence through all seven hub categories.',
          'How to pair reading concepts with self-check quizzes.',
        ],
        bigIdea: 'Trying to learn Android, iOS, architecture, and deployment simultaneously feels overwhelming. A calm weekly sequence turns fundamentals into intuition.',
        howItWorks: [
          'Week 1: Platform lifecycles (Android Activity Lifecycle, Main Thread, iOS ARC, UIKit vs. SwiftUI).',
          'Week 2: Cross-platform models (Flutter Widget Tree, React Native JSI) and UI/UX basics.',
          'Week 3: Architecture & data (MVVM, Offline-First, State Management, APIs).',
          'Week 4: Performance & shipping (APK/AAB/IPA, App Signing, Store Review, Frame Rate).',
        ],
        exampleLanguage: 'text',
        exampleCode: 'Daily habit (10 min):\n1. Read 1 concept guide\n2. Write 1 takeaway note\n3. Complete the 2-question quiz',
        commonMistakes: [
          'Jumping straight into complex frameworks before understanding lifecycles and threads.',
        ],
        quickSummary: [
          'Consistency beats marathon cramming — 10 focused minutes a day works wonders.',
          'Explain concepts in your own words to lock them in.',
        ],
        quizQuestions: [
          TopicQuizQuestion(
            prompt: 'Which topic is best studied first before diving into complex app architecture?',
            options: [
              'Platform lifecycles and the UI thread',
              'Micro-optimizing release flags',
              'Custom shader math',
            ],
            correctIndex: 0,
            explanation: 'Understanding lifecycles and the main thread makes architecture decisions immediately clear.',
          ),
          TopicQuizQuestion(
            prompt: 'What reinforces a concept most effectively after reading it?',
            options: [
              'Testing yourself and writing a short summary in your own words',
              'Closing the tab immediately',
              'Memorizing random API names',
            ],
            correctIndex: 0,
            explanation: 'Active recall (quizzes and notes) cements mental models far better than passive rereading.',
          ),
        ],
      ),
            KnowledgeTopic(
        id: 'res-android-vs-ios-terms',
        categoryId: 'resources',
        title: 'Android vs. iOS Terminology',
        fileName: 'android-vs-ios-terminology.md',
        summary: 'Side-by-side cheat sheet mapping equivalent concepts across platforms.',
        level: TopicLevel.beginner,
        readTimeMinutes: 3,
        whatYouWillLearn: [
          'Equivalent UI, layout, storage, and store concepts between Android and iOS.',
          'How to translate tutorials between both ecosystems effortlessly.',
        ],
        bigIdea: 'Android and iOS speak different dialects for the exact same engineering ideas — once you hold a translation table, learning the second platform is twice as fast.',
        howItWorks: [
          'Density unit: Android dp <-> iOS pt.',
          'Declarative UI: Jetpack Compose <-> SwiftUI.',
          'Store binary: AAB / APK <-> IPA.',
          'Local preferences: DataStore / SharedPreferences <-> UserDefaults.',
          'Screen reader: TalkBack <-> VoiceOver.',
        ],
        exampleLanguage: 'text',
        exampleCode: 'Android            | iOS\n-------------------+-------------------\nJetpack Compose    | SwiftUI\nGoogle Play (AAB)  | App Store (IPA)\nTalkBack           | VoiceOver\ndp (density px)    | pt (points)',
        commonMistakes: [
          'Assuming a concept does not exist on the other platform just because its name differs.',
        ],
        quickSummary: [
          'Learn the underlying pattern once, then map the platform-specific name.',
          'Keep this table handy when reading cross-platform docs.',
        ],
        quizQuestions: [
          TopicQuizQuestion(
            prompt: 'What is the iOS equivalent of Android\'s Jetpack Compose?',
            options: [
              'SwiftUI',
              'TestFlight',
              'CoreData',
            ],
            correctIndex: 0,
            explanation: 'Both Jetpack Compose and SwiftUI are modern declarative UI toolkits.',
          ),
          TopicQuizQuestion(
            prompt: 'What is the iOS equivalent of Android\'s dp (density-independent pixel)?',
            options: [
              'pt (point)',
              'em',
              'fps',
            ],
            correctIndex: 0,
            explanation: 'Both dp on Android and pt on iOS scale consistently across screen densities.',
          ),
        ],
      ),
            KnowledgeTopic(
        id: 'android-fragment-vs-activity',
        categoryId: 'android',
        title: 'Fragment vs. Activity',
        fileName: 'fragment-vs-activity.md',
        summary: 'How Android separates full-screen containers from reusable UI pieces.',
        level: TopicLevel.beginner,
        readTimeMinutes: 4,
        whatYouWillLearn: [
          'The role of an Activity versus a Fragment.',
          'Why single-Activity architecture became popular.',
          'How Fragments complicate lifecycles with a separate view lifecycle.',
        ],
        bigIdea: 'An Activity is a theater stage; Fragments are modular scene backdrops that can slide in, swap out, or appear side-by-side on tablets without rebuilding the entire theater.',
        howItWorks: [
          'An Activity hosts the window and connects to the Android OS.',
          'A Fragment lives inside an Activity and represents a reusable slice of UI.',
          'Modern Compose apps often use one Activity and swap Composable screens directly.',
        ],
        exampleLanguage: 'kotlin',
        exampleCode: '// Modern Android apps often prefer a single Activity host:\nclass MainActivity : ComponentActivity() {\n    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n        setContent { MyApp() }\n    }\n}',
        commonMistakes: [
          'Using the Fragment lifecycle instead of viewLifecycleOwner when observing UI streams.',
        ],
        quickSummary: [
          'Activities represent OS-level entry windows; Fragments encapsulate modular UI.',
          'In Jetpack Compose, Composables replace most Fragment use cases.',
        ],
        quizQuestions: [
          TopicQuizQuestion(
            prompt: 'Can a Fragment exist completely on its own without a host Activity?',
            options: [
              'No, it must live inside an Activity',
              'Yes, like a standalone OS app',
              'Only on Android tablets',
            ],
            correctIndex: 0,
            explanation: 'Fragments are hosted within an Activity\'s window and lifecycle.',
          ),
          TopicQuizQuestion(
            prompt: 'What often replaces multiple Fragments in modern Jetpack Compose apps?',
            options: [
              'A single Activity hosting Composable destinations',
              'Static XML files',
              'Background Services',
            ],
            correctIndex: 0,
            explanation: 'Single-Activity architecture with Navigation Compose simplifies lifecycle handling.',
          ),
        ],
      ),
            KnowledgeTopic(
        id: 'ios-app-lifecycle',
        categoryId: 'ios',
        title: 'iOS App Lifecycle',
        fileName: 'ios-app-lifecycle.md',
        summary: 'Understanding Active, Inactive, Background, and Suspended app states.',
        level: TopicLevel.beginner,
        readTimeMinutes: 4,
        whatYouWillLearn: [
          'The five core execution states of an iOS app.',
          'What happens when a user swipes home or receives a call.',
          'How SwiftUI observes lifecycle changes with scenePhase.',
        ],
        bigIdea: 'An iOS app is like a lamp with a dimmer switch: full brightness when active, dimmed briefly during interruptions, tucked in a drawer when backgrounded, and unplugged in Suspended mode.',
        howItWorks: [
          'Not Running -> Inactive (transition/interruption) -> Active (foreground input).',
          'Background: App runs brief finite tasks after leaving the screen.',
          'Suspended: Kept frozen in RAM with zero CPU; OS can purge it anytime for memory.',
        ],
        exampleLanguage: 'swift',
        exampleCode: '@Environment(\\.scenePhase) private var scenePhase\n\n// React cleanly when scenePhase transitions to .background or .active',
        commonMistakes: [
          'Expecting timers or long loops to keep running indefinitely after entering Background.',
        ],
        quickSummary: [
          'Save user edits when transitioning out of Active state.',
          'Suspended apps can be terminated silently whenever iOS needs memory.',
        ],
        quizQuestions: [
          TopicQuizQuestion(
            prompt: 'In which iOS state does the app stay in memory while executing zero code?',
            options: [
              'Suspended',
              'Active',
              'Not Running',
            ],
            correctIndex: 0,
            explanation: 'iOS freezes backgrounded apps in the Suspended state to save battery until resumed or purged.',
          ),
          TopicQuizQuestion(
            prompt: 'Which SwiftUI environment value tracks foreground/background transitions?',
            options: [
              'scenePhase',
              'appBrightness',
              'memoryCount',
            ],
            correctIndex: 0,
            explanation: '@Environment(\\.scenePhase) reports .active, .inactive, and .background changes.',
          ),
        ],
      ),
      // DAILY_TOPICS_INSERT_HERE
    ];
  }
}
