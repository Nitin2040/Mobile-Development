const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const DRY_RUN = process.argv.includes("--dry-run");
const VALIDATE_ALL = process.argv.includes("--validate-all");

const QUEUE_FILES = [
  path.join(__dirname, "daily-queue-1.json"),
  path.join(__dirname, "daily-queue-2.json"),
];

const JS_MARKER = "/* DAILY_TOPICS_INSERT_HERE */";
const DART_MARKER = "// DAILY_TOPICS_INSERT_HERE";

function loadQueue() {
  const items = [];
  for (const file of QUEUE_FILES) {
    const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
    items.push(...parsed);
  }
  return items.sort((a, b) => a.day - b.day);
}

function getTodayIST() {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(new Date());
}

function toDartSingleQuoted(value) {
  return (
    "'" +
    String(value)
      .replace(/\\/g, "\\\\")
      .replace(/'/g, "\\'")
      .replace(/\$/g, "\\$")
      .replace(/\r/g, "")
      .replace(/\n/g, "\\n") +
    "'"
  );
}

function toDartStringList(items, indent) {
  const pad = " ".repeat(indent);
  return items.map((item) => `${pad}${toDartSingleQuoted(item)},`).join("\n");
}

function buildMarkdownFile(topic) {
  const learn = topic.whatYouWillLearn.map((s) => `- ${s}`).join("\n");
  const steps = topic.howItWorks.map((s) => `- ${s}`).join("\n");
  const mistakes = topic.commonMistakes.map((s) => `- ${s}`).join("\n");
  const summary = topic.quickSummary.map((s) => `- ${s}`).join("\n");

  return `# ${topic.title}

> **Category:** \`${topic.folderName}\`
> **Level:** ${topic.level}
> **Estimated Read Time:** ${topic.readTimeMinutes} min

---

## 🎯 What You'll Learn

${learn}

---

## 💡 The Big Idea (Intuition First)

${topic.bigIdea}

---

## 🧠 How It Works

${steps}

---

## 🔍 Small Conceptual Example

\`\`\`${topic.exampleLanguage}
${topic.exampleCode}
\`\`\`

---

## ⚠️ Common Mistakes & Misconceptions

${mistakes}

---

## 📌 Quick Summary

${summary}

---

*Published automatically by the 30-Day Mobile Dev Hub Curriculum • Smartly Creators Program*
`;
}

function buildJsTopicEntry(topic) {
  const payload = {
    id: topic.id,
    categoryId: topic.categoryId,
    title: topic.title,
    fileName: topic.fileName,
    summary: topic.summary,
    level: topic.level,
    readTimeMinutes: topic.readTimeMinutes,
    whatYouWillLearn: topic.whatYouWillLearn,
    bigIdea: topic.bigIdea,
    howItWorks: topic.howItWorks,
    exampleLanguage: topic.exampleLanguage,
    exampleCode: topic.exampleCode,
    commonMistakes: topic.commonMistakes,
    quickSummary: topic.quickSummary,
    quizQuestions: topic.quizQuestions,
  };
  const indented = JSON.stringify(payload, null, 2)
    .split("\n")
    .map((line) => `  ${line}`)
    .join("\n");
  return `${indented},\n  ${JS_MARKER}`;
}

function buildDartTopicEntry(topic) {
  const levelEnum =
    topic.level === "Intermediate"
      ? "TopicLevel.intermediate"
      : "TopicLevel.beginner";

  const quizEntries = topic.quizQuestions
    .map(
      (q) => `          TopicQuizQuestion(
            prompt: ${toDartSingleQuoted(q.prompt)},
            options: [
${toDartStringList(q.options, 14)}
            ],
            correctIndex: ${q.correctIndex},
            explanation: ${toDartSingleQuoted(q.explanation)},
          ),`
    )
    .join("\n");

  return `      KnowledgeTopic(
        id: ${toDartSingleQuoted(topic.id)},
        categoryId: ${toDartSingleQuoted(topic.categoryId)},
        title: ${toDartSingleQuoted(topic.title)},
        fileName: ${toDartSingleQuoted(topic.fileName)},
        summary: ${toDartSingleQuoted(topic.summary)},
        level: ${levelEnum},
        readTimeMinutes: ${topic.readTimeMinutes},
        whatYouWillLearn: [
${toDartStringList(topic.whatYouWillLearn, 10)}
        ],
        bigIdea: ${toDartSingleQuoted(topic.bigIdea)},
        howItWorks: [
${toDartStringList(topic.howItWorks, 10)}
        ],
        exampleLanguage: ${toDartSingleQuoted(topic.exampleLanguage)},
        exampleCode: ${toDartSingleQuoted(topic.exampleCode)},
        commonMistakes: [
${toDartStringList(topic.commonMistakes, 10)}
        ],
        quickSummary: [
${toDartStringList(topic.quickSummary, 10)}
        ],
        quizQuestions: [
${quizEntries}
        ],
      ),
      ${DART_MARKER}`;
}

function updateCategoryReadme(topic) {
  const readmePath = path.join(ROOT, topic.folderName, "README.md");
  let content = fs.readFileSync(readmePath, "utf8");
  if (content.includes(topic.fileName)) return false;

  const isResources = topic.folderName === "Resources";
  const newRow = isResources
    ? `| [\`${topic.fileName}\`](./${topic.fileName}) | ${topic.summary} |`
    : `| ${topic.title} | ${topic.level} | [\`${topic.fileName}\`](./${topic.fileName}) |`;

  const marker = "\n---\n\n## 💡";
  const idx = content.indexOf(marker);
  if (idx === -1) {
    content = content.trimEnd() + `\n${newRow}\n`;
  } else {
    content =
      content.slice(0, idx).trimEnd() + "\n" + newRow + "\n" + content.slice(idx);
  }
  fs.writeFileSync(readmePath, content, "utf8");
  return true;
}

function updateRoadmap(topic) {
  const roadmapPath = path.join(ROOT, "ROADMAP.md");
  let content = fs.readFileSync(roadmapPath, "utf8");
  const rel = `${topic.folderName}/${topic.fileName}`;
  const unchecked = `- [ ] \`${rel}\``;
  if (content.includes(unchecked)) {
    content = content.replace(unchecked, `- [x] \`${rel}\``);
  } else if (!content.includes(rel)) {
    content =
      content.trimEnd() + `\n- [x] Day ${topic.day}: \`${rel}\` — ${topic.title}\n`;
  }
  fs.writeFileSync(roadmapPath, content, "utf8");
}

function updateChangelog(topic, dateStr) {
  const changelogPath = path.join(ROOT, "CHANGELOG.md");
  let content = fs.readFileSync(changelogPath, "utf8");
  const entry = `## ${dateStr} (Day ${topic.day}/30)

### Daily Curriculum Update
- Added [\`${topic.folderName}/${topic.fileName}\`](./${topic.folderName}/${topic.fileName}) — **${topic.title}** (${topic.level}, ${topic.readTimeMinutes} min read).
- Updated \`${topic.folderName}/README.md\` index table.
- Synced topic + 2 self-check quiz questions to both \`app/\` and \`preview/\`.

`;
  const anchor = "are recorded here.\n\n";
  const idx = content.indexOf(anchor);
  if (idx !== -1) {
    content =
      content.slice(0, idx + anchor.length) +
      entry +
      content.slice(idx + anchor.length);
  } else {
    content = content.trimEnd() + "\n\n" + entry;
  }
  fs.writeFileSync(changelogPath, content, "utf8");
}

function validateAll(queue) {
  const seenIds = new Set();
  const seenPaths = new Set();
  for (const topic of queue) {
    if (seenIds.has(topic.id)) {
      throw new Error(`Duplicate topic id: ${topic.id}`);
    }
    seenIds.add(topic.id);
    const rel = `${topic.folderName}/${topic.fileName}`;
    if (seenPaths.has(rel)) {
      throw new Error(`Duplicate topic path: ${rel}`);
    }
    seenPaths.add(rel);
    if (!topic.quizQuestions || topic.quizQuestions.length < 2) {
      throw new Error(`Topic ${topic.id} must have at least 2 quiz questions`);
    }
    const dart = buildDartTopicEntry(topic);
    let braces = 0;
    let parens = 0;
    let inStr = false;
    for (let i = 0; i < dart.length; i++) {
      const ch = dart[i];
      const prev = dart[i - 1];
      if (ch === "'" && prev !== "\\") {
        inStr = !inStr;
        continue;
      }
      if (inStr) continue;
      if (ch === "{") braces++;
      if (ch === "}") braces--;
      if (ch === "(") parens++;
      if (ch === ")") parens--;
    }
    if (braces !== 0 || parens !== 0) {
      throw new Error(
        `Unbalanced Dart generated for ${topic.id}: braces=${braces}, parens=${parens}`
      );
    }
  }
  const previewPath = path.join(ROOT, "preview", "app.js");
  const seedPath = path.join(
    ROOT,
    "app",
    "lib",
    "data",
    "services",
    "knowledge_seed_service.dart"
  );
  if (!fs.readFileSync(previewPath, "utf8").includes(JS_MARKER)) {
    throw new Error(`Missing JS marker in preview/app.js: ${JS_MARKER}`);
  }
  if (!fs.readFileSync(seedPath, "utf8").includes(DART_MARKER)) {
    throw new Error(`Missing Dart marker in knowledge_seed_service.dart: ${DART_MARKER}`);
  }
  console.log(`VALIDATED ${queue.length} queued daily topics successfully.`);
}

function main() {
  const queue = loadQueue();
  if (VALIDATE_ALL) {
    validateAll(queue);
    return;
  }

  const next = queue.find((topic) => {
    const filePath = path.join(ROOT, topic.folderName, topic.fileName);
    return !fs.existsSync(filePath);
  });

  if (!next) {
    console.log("All 30 daily curriculum topics have already been published.");
    return;
  }

  if (DRY_RUN) {
    console.log(
      `DRY_RUN next topic: Day ${next.day}/30 -> ${next.folderName}/${next.fileName} (${next.title})`
    );
    return;
  }

  const mdPath = path.join(ROOT, next.folderName, next.fileName);
  fs.writeFileSync(mdPath, buildMarkdownFile(next), "utf8");

  updateCategoryReadme(next);

  const previewPath = path.join(ROOT, "preview", "app.js");
  const previewContent = fs.readFileSync(previewPath, "utf8");
  if (!previewContent.includes(JS_MARKER)) {
    throw new Error(`Missing marker ${JS_MARKER} in preview/app.js`);
  }
  fs.writeFileSync(
    previewPath,
    previewContent.replace(JS_MARKER, buildJsTopicEntry(next)),
    "utf8"
  );

  const seedPath = path.join(
    ROOT,
    "app",
    "lib",
    "data",
    "services",
    "knowledge_seed_service.dart"
  );
  const seedContent = fs.readFileSync(seedPath, "utf8");
  if (!seedContent.includes(DART_MARKER)) {
    throw new Error(`Missing marker ${DART_MARKER} in knowledge_seed_service.dart`);
  }
  fs.writeFileSync(
    seedPath,
    seedContent.replace(DART_MARKER, buildDartTopicEntry(next)),
    "utf8"
  );

  updateRoadmap(next);
  updateChangelog(next, getTodayIST());

  console.log(`PUBLISHED_DAY=${next.day}`);
  console.log(`PUBLISHED_TITLE=${next.title}`);
  console.log(`PUBLISHED_FILE=${next.folderName}/${next.fileName}`);

  if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(
      process.env.GITHUB_OUTPUT,
      `published=true\nday=${next.day}\ntitle=${next.title}\nfile=${next.folderName}/${next.fileName}\n`,
      "utf8"
    );
  }
}

main();
