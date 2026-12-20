import type Database from "better-sqlite3";
import { compareSync, hashSync } from "bcryptjs";
import type { RoadmapStage } from "./types";

const adminUsername = process.env.ADMIN_USERNAME || "AungPyaeSoneUCS";
const configuredAdminPassword = process.env.ADMIN_PASSWORD;
const adminPassword = configuredAdminPassword || "Admin@12345";
const adminEmail = process.env.ADMIN_EMAIL || "admin@develevate.local";

const notes = [
  {
    slug: "javascript-fundamentals",
    title: "JavaScript Fundamentals",
    category: "Programming",
    summary: "Variables, functions, arrays and the mental model behind modern JavaScript.",
    read_minutes: 8,
    content: `# JavaScript Fundamentals

JavaScript is the language of the web. It gives pages behaviour, state and interactivity.

## Variables and types

Use const by default, let when you must reassign, and avoid var. The primitive types are string, number, boolean, undefined, null, symbol and bigint. Everything else is an object.

## Functions

Functions are first-class values. Prefer small pure functions that take input and return output without side effects. Arrow functions are concise, but named functions give better stack traces.

## Arrays and objects

Arrays are ordered lists. map transforms, filter selects and reduce combines. Objects group related values; use destructuring to read them cleanly.

## Next steps

Once these basics feel natural, move on to asynchronous JavaScript, the DOM and eventually a framework like React.`,
  },
  {
    slug: "react-component-patterns",
    title: "React Component Patterns",
    category: "Frontend",
    summary: "Composition, state placement and reusable component design in React.",
    read_minutes: 10,
    content: `# React Component Patterns

Good React code is mostly about good boundaries: what belongs together, and what should be separate.

## Composition over configuration

Instead of building a component with dozens of boolean props, compose small components. A Card with CardHeader, CardBody and CardFooter is easier to read and extend than a Card with twenty flags.

## Lift state only when needed

Keep state as close to where it is used as possible. Lift it to the nearest common parent only when two siblings need the same value.

## Server and client components

In Next.js, default to server components. Add "use client" only when you need event handlers, browser APIs or React state. This keeps JavaScript bundles small.

## Forms and feedback

Always show loading, success and error states. A form that silently fails is worse than a form that is slow.`,
  },
  {
    slug: "sql-for-developers",
    title: "SQL for Developers",
    category: "Database",
    summary: "The SELECT toolkit, joins, indexing and transactions you actually use day to day.",
    read_minutes: 7,
    content: `# SQL for Developers

SQL is declarative: you describe the result you want, and the database figures out how to get it.

## The core clauses

SELECT picks columns, FROM picks tables, WHERE filters rows, GROUP BY aggregates, HAVING filters groups and ORDER BY sorts the result.

## Joins

INNER JOIN keeps matching rows. LEFT JOIN keeps every row from the left table. Use explicit join conditions and aliases to keep queries readable.

## Indexes

An index speeds up reads but slows down writes. Add indexes for columns used in WHERE, JOIN and ORDER BY, then measure with EXPLAIN QUERY PLAN.

## Transactions

A transaction groups statements into one atomic unit. If any statement fails, roll everything back. This is essential for any multi-step write.`,
  },
  {
    slug: "system-design-basics",
    title: "System Design Basics",
    category: "Engineering",
    summary: "Scaling, caching, load balancing and the questions to ask before designing anything.",
    read_minutes: 12,
    content: `# System Design Basics

System design interviews test how you reason about trade-offs, not whether you memorise diagrams.

## Start with questions

How many users? What is the read-to-write ratio? How fresh must the data be? Clarifying requirements is half the exercise.

## Vertical and horizontal scaling

Vertical scaling means a bigger machine. Horizontal scaling means more machines. The latter is harder but has no practical ceiling.

## Caching

Put frequently read, rarely changed data closer to the user. Cache at the browser, CDN, application and database layers. Always plan for invalidation.

## Databases

Relational databases give consistency and structure. NoSQL databases give flexibility and scale. Choose based on access patterns, not fashion.`,
  },
  {
    slug: "git-workflow",
    title: "A Practical Git Workflow",
    category: "Tooling",
    summary: "Branches, commits and pull requests that keep a team out of merge conflicts.",
    read_minutes: 6,
    content: `# A Practical Git Workflow

Git is a history of snapshots. A clean history makes collaboration easy.

## Branching

Create a short-lived branch for each change. Pull the base branch before you start, and rebase or merge often to avoid a painful final conflict.

## Commits

One commit should represent one idea. Write imperative messages: "Add login form" rather than "added stuff".

## Pull requests

Describe what changed and why. Link the issue. Keep the diff small enough that another human can review it in ten minutes.

## Before pushing

Run the tests and the typechecker locally. CI is a safety net, not a replacement for basic hygiene.`,
  },
  {
    slug: "career-resume-guide",
    title: "Resume & Interview Guide",
    category: "Career",
    summary: "How to present projects, quantify impact and prepare for technical interviews.",
    read_minutes: 9,
    content: `# Resume & Interview Guide

A resume is a marketing document, not a biography. Every line should earn its space.

## Lead with impact

Use action verbs and numbers: "Reduced API latency by 40%" beats "Worked on API performance".

## Projects matter

For each project, state the problem, your contribution, the stack and the outcome. Include links to code or a live demo.

## Interview preparation

Practise explaining your projects out loud. Revise fundamentals for your target role: data structures for software engineering, SQL for data roles, and HTTP for frontend roles.

## Ask questions too

Good interviews are conversations. Ask about the team, the codebase and what success looks like in the first months.`,
  },
];

const roadmaps: Array<{
  slug: string;
  title: string;
  description: string;
  target_role: string;
  level: string;
  stages: RoadmapStage[];
}> = [
  {
    slug: "frontend-developer",
    title: "Frontend Developer",
    description: "From semantic HTML to production React applications.",
    target_role: "Frontend",
    level: "Beginner → Intermediate",
    stages: [
      { title: "Foundations", duration: "2 weeks", topics: ["HTML semantics", "CSS layout", "Flexbox & Grid", "Responsive design"] },
      { title: "JavaScript", duration: "4 weeks", topics: ["Syntax & types", "DOM APIs", "Async/await", "Modules"] },
      { title: "React", duration: "4 weeks", topics: ["Components", "State & effects", "Routing", "Forms"] },
      { title: "Production", duration: "2 weeks", topics: ["Testing", "Accessibility", "Performance", "Deployment"] },
    ],
  },
  {
    slug: "backend-developer",
    title: "Backend Developer",
    description: "APIs, databases, authentication and deployment fundamentals.",
    target_role: "Backend",
    level: "Beginner → Intermediate",
    stages: [
      { title: "Programming base", duration: "3 weeks", topics: ["One language in depth", "Data structures", "Error handling", "Testing"] },
      { title: "Web fundamentals", duration: "3 weeks", topics: ["HTTP", "REST design", "JSON", "Security basics"] },
      { title: "Data & auth", duration: "4 weeks", topics: ["SQL", "Indexing", "Sessions", "Password hashing"] },
      { title: "Operations", duration: "2 weeks", topics: ["Logging", "Environment config", "Containers", "Monitoring"] },
    ],
  },
  {
    slug: "full-stack-developer",
    title: "Full Stack Developer",
    description: "Build and ship complete products with one cohesive stack.",
    target_role: "Full Stack",
    level: "Intermediate",
    stages: [
      { title: "Frontend", duration: "4 weeks", topics: ["Component design", "Client state", "Forms", "Accessibility"] },
      { title: "Backend", duration: "4 weeks", topics: ["API design", "Validation", "Authentication", "File uploads"] },
      { title: "Database", duration: "2 weeks", topics: ["Schema design", "Migrations", "Queries", "Indexes"] },
      { title: "Ship it", duration: "2 weeks", topics: ["CI/CD", "Observability", "Performance", "Documentation"] },
    ],
  },
  {
    slug: "data-and-ai-engineer",
    title: "Data & AI Engineer",
    description: "Python, SQL, data pipelines and applied machine learning.",
    target_role: "Data / AI",
    level: "Intermediate",
    stages: [
      { title: "Python", duration: "3 weeks", topics: ["Syntax", "Pandas", "NumPy", "Notebooks"] },
      { title: "SQL", duration: "2 weeks", topics: ["Joins", "Aggregations", "Window functions", "Query tuning"] },
      { title: "ML foundations", duration: "4 weeks", topics: ["Supervised learning", "Evaluation", "Feature engineering", "Overfitting"] },
      { title: "Deployment", duration: "3 weeks", topics: ["Model serving", "Pipelines", "Monitoring", "Ethics"] },
    ],
  },
];

const quizzes = [
  {
    title: "Web Development Basics",
    description: "A quick check of the concepts behind every web page.",
    category: "Frontend",
    difficulty: "Beginner",
    questions: [
      {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Text Markup Language", "Hyper Tabular Markup Language", "None of these"],
        answer_index: 0,
        explanation: "HTML describes the structure of a web page using markup elements.",
      },
      {
        question: "Which CSS layout system is best for two-dimensional layouts?",
        options: ["Flexbox", "Grid", "Floats", "Tables"],
        answer_index: 1,
        explanation: "CSS Grid is designed for rows and columns; Flexbox is best for one dimension.",
      },
      {
        question: "What does the HTTP status code 404 mean?",
        options: ["Server error", "Not Found", "Unauthorized", "Success"],
        answer_index: 1,
        explanation: "404 means the server could not find the requested resource.",
      },
      {
        question: "Which element is used to link a CSS stylesheet?",
        options: ["<script>", "<style>", "<link>", "<css>"],
        answer_index: 2,
        explanation: "Use <link rel=\"stylesheet\" href=\"...\"> in the document head.",
      },
      {
        question: "What is the purpose of the DOM?",
        options: ["Styling elements", "A programming interface for the document", "Compressing images", "Storing databases"],
        answer_index: 1,
        explanation: "The Document Object Model represents a page as objects scripts can manipulate.",
      },
      {
        question: "Which HTML tag is most appropriate for a page's main navigation?",
        options: ["<div>", "<nav>", "<section>", "<header>"],
        answer_index: 1,
        explanation: "<nav> conveys navigation landmarks to browsers and assistive technology.",
      },
      {
        question: "Which CSS property changes text color?",
        options: ["font-color", "text-color", "color", "background-color"],
        answer_index: 2,
        explanation: "The color property sets the foreground text color.",
      },
      {
        question: "What does responsive design primarily solve?",
        options: ["Database scaling", "Layouts adapting to different screen sizes", "Faster DNS lookup", "Server-side rendering"],
        answer_index: 1,
        explanation: "Responsive design makes interfaces usable across phones, tablets and desktops.",
      },
      {
        question: "Which attribute provides alternative text for an image?",
        options: ["title", "src", "alt", "label"],
        answer_index: 2,
        explanation: "The alt attribute describes the image for screen readers and when the image cannot load.",
      },
      {
        question: "Which HTTP method is typically used to create a new resource?",
        options: ["GET", "POST", "PUT", "DELETE"],
        answer_index: 1,
        explanation: "POST is commonly used to submit data that creates a new resource.",
      },
    ],
  },
  {
    title: "JavaScript Essentials",
    description: "Core JavaScript semantics every developer should know.",
    category: "Programming",
    difficulty: "Beginner",
    questions: [
      {
        question: "Which keyword declares a block-scoped variable that cannot be reassigned?",
        options: ["var", "let", "const", "static"],
        answer_index: 2,
        explanation: "const creates a block-scoped binding that cannot be reassigned.",
      },
      {
        question: "What does Array.prototype.filter return?",
        options: ["The first matching item", "A new array with matching items", "A boolean", "The mutated original array"],
        answer_index: 1,
        explanation: "filter creates a new array containing elements that passed the test.",
      },
      {
        question: "What is a promise in JavaScript?",
        options: ["A synchronous function", "An object representing a future value", "A type of loop", "A CSS feature"],
        answer_index: 1,
        explanation: "A Promise is an object representing the eventual completion of an async operation.",
      },
      {
        question: "Which operator checks both value and type?",
        options: ["==", "===", "=", "!="],
        answer_index: 1,
        explanation: "The strict equality operator === compares value and type.",
      },
      {
        question: "What is the value of typeof null?",
        options: ["null", "undefined", "object", "boolean"],
        answer_index: 2,
        explanation: "This is a long-standing JavaScript quirk: typeof null returns \"object\".",
      },
      {
        question: "Which array method returns a new transformed array?",
        options: ["forEach", "map", "push", "sort"],
        answer_index: 1,
        explanation: "map returns a new array by applying a function to each element.",
      },
      {
        question: "What does event.preventDefault() do in a form submit handler?",
        options: ["Stops JavaScript execution", "Prevents the browser's default form submission", "Deletes form fields", "Validates inputs automatically"],
        answer_index: 1,
        explanation: "It prevents the default browser action, such as a full-page form submission.",
      },
      {
        question: "Which statement about closures is true?",
        options: ["A closure cannot access outer variables", "A closure keeps access to its lexical scope", "Closures only work with classes", "Closures run only once"],
        answer_index: 1,
        explanation: "A closure can still read variables from the scope where it was created.",
      },
      {
        question: "What is JSON.parse used for?",
        options: ["Converting an object to a JSON string", "Converting a JSON string to a JavaScript value", "Validating HTML", "Fetching data from a server"],
        answer_index: 1,
        explanation: "JSON.parse reads JSON text and returns the corresponding JavaScript value.",
      },
      {
        question: "Which value is falsy in JavaScript?",
        options: ["\"0\"", "[]", "{}", "0"],
        answer_index: 3,
        explanation: "The number 0 is falsy; non-empty strings and objects are truthy.",
      },
    ],
  },
  {
    title: "System Design Fundamentals",
    description: "Trade-offs behind scalable systems.",
    category: "Engineering",
    difficulty: "Intermediate",
    questions: [
      {
        question: "What is the main goal of horizontal scaling?",
        options: ["A bigger single server", "More servers sharing load", "Faster CPUs", "Smaller databases"],
        answer_index: 1,
        explanation: "Horizontal scaling adds more machines rather than upgrading one machine.",
      },
      {
        question: "What does a load balancer do?",
        options: ["Stores files", "Distributes requests across servers", "Encrypts passwords", "Writes SQL queries"],
        answer_index: 1,
        explanation: "A load balancer spreads incoming traffic across healthy backend servers.",
      },
      {
        question: "Which caching strategy writes to cache and database together?",
        options: ["Cache-aside", "Write-through", "Lazy loading", "Read-through"],
        answer_index: 1,
        explanation: "Write-through updates the cache and the backing store in the same operation.",
      },
      {
        question: "What does ACID guarantee in a database transaction?",
        options: ["Speed", "Atomicity, consistency, isolation, durability", "Automatic indexing", "Cloud deployment"],
        answer_index: 1,
        explanation: "ACID is the set of properties that guarantee reliable transactions.",
      },
      {
        question: "Why use a message queue?",
        options: ["To style pages", "To decouple producers from consumers", "To replace databases", "To compile code"],
        answer_index: 1,
        explanation: "Queues buffer work so services can process it independently and asynchronously.",
      },
      {
        question: "What is a CDN best used for?",
        options: ["Running SQL queries", "Serving static assets close to users", "Hashing passwords", "Managing git branches"],
        answer_index: 1,
        explanation: "A CDN caches content at edge locations to reduce latency and origin load.",
      },
      {
        question: "What problem does database indexing primarily address?",
        options: ["Slow lookups on queried columns", "Weak passwords", "Large CSS files", "Broken DNS records"],
        answer_index: 0,
        explanation: "Indexes help the database find matching rows without scanning the whole table.",
      },
      {
        question: "Which statement describes eventual consistency?",
        options: ["All reads are always immediately up to date", "Updates propagate over time and reads may be briefly stale", "Data is never replicated", "Transactions are impossible"],
        answer_index: 1,
        explanation: "Eventually consistent systems trade immediate freshness for availability or scale.",
      },
      {
        question: "What is rate limiting used for?",
        options: ["Increasing image resolution", "Controlling how many requests a client can make", "Sorting database rows", "Encrypting network traffic"],
        answer_index: 1,
        explanation: "Rate limiting protects services from abuse and accidental overload.",
      },
      {
        question: "Why add health checks to a service?",
        options: ["To improve font rendering", "To let orchestrators detect unhealthy instances", "To minify JavaScript", "To replace backups"],
        answer_index: 1,
        explanation: "Health checks help load balancers and orchestrators route traffic only to healthy instances.",
      },
    ],
  },
];

const posts = [
  {
    title: "How do you plan a frontend roadmap for 2026?",
    body: "I'm starting fresh with frontend development. What order would you suggest for HTML, CSS, JavaScript and React?",
    tags: ["frontend", "roadmap"],
    username: "demo",
    answers: [
      "Start with semantic HTML and CSS layout, then spend real time on JavaScript fundamentals before React. React makes much more sense once closures, arrays and async code feel natural.",
      "Add a small project after each stage. A portfolio site, a todo app and a dashboard will teach you more than another tutorial.",
    ],
  },
  {
    title: "SQLite vs PostgreSQL for a learning project",
    body: "Is SQLite fine for a small web app with a few hundred users, or should I start with PostgreSQL right away?",
    tags: ["database", "sqlite"],
    username: "AungPyaeSoneUCS",
    answers: [
      "SQLite is excellent for small to medium apps, prototypes and local-first tools. It is a single file, has no server to manage and handles concurrent reads very well.",
      "Move to PostgreSQL when you need multiple app servers writing heavily at the same time, or advanced features like full-text search and role-based access at scale.",
    ],
  },
  {
    title: "What makes a good open-source first contribution?",
    body: "I want to start contributing. What should I look for in a beginner-friendly issue?",
    tags: ["opensource", "career"],
    username: "demo",
    answers: [
      "Look for documentation fixes, small UI polish or test coverage. Read the contributing guide, comment on the issue, and keep the diff focused.",
    ],
  },
  {
    title: "Best way to revise data structures before interviews?",
    body: "I have three weeks. How should I structure my practice so it actually sticks?",
    tags: ["dsa", "interview"],
    username: "demo",
    answers: [
      "Rotate topics: arrays and strings, hash maps, trees, graphs, then dynamic programming. Solve two or three problems per topic and write down the pattern you learned.",
      "Re-solve problems you failed a week later. Spaced repetition matters more than solving hundreds of new questions once.",
    ],
  },
];

export function seedDatabase(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'member',
      bio TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      summary TEXT NOT NULL,
      content TEXT NOT NULL,
      read_minutes INTEGER NOT NULL DEFAULT 5,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS roadmaps (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      target_role TEXT NOT NULL,
      level TEXT NOT NULL,
      stages_json TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS quizzes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      category TEXT NOT NULL,
      difficulty TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      quiz_id INTEGER NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
      question TEXT NOT NULL,
      options_json TEXT NOT NULL,
      answer_index INTEGER NOT NULL,
      explanation TEXT NOT NULL DEFAULT ''
    );
    CREATE TABLE IF NOT EXISTS quiz_attempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      quiz_id INTEGER NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
      score INTEGER NOT NULL,
      total INTEGER NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS community_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      tags_json TEXT NOT NULL DEFAULT '[]',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS community_answers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      post_id INTEGER NOT NULL REFERENCES community_posts(id) ON DELETE CASCADE,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      body TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS feedback (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'open',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_questions_quiz ON questions(quiz_id);
    CREATE INDEX IF NOT EXISTS idx_attempts_user ON quiz_attempts(user_id);
    CREATE INDEX IF NOT EXISTS idx_answers_post ON community_answers(post_id);
  `);

  const seed = db.transaction(() => {
    const userCount = (db.prepare("SELECT COUNT(*) AS count FROM users").get() as { count: number }).count;
    const passwordHash = hashSync(adminPassword, 10);

    if (userCount === 0) {
      const insertUser = db.prepare(
        "INSERT INTO users (username, email, password_hash, role, bio) VALUES (?, ?, ?, ?, ?)",
      );
      insertUser.run(
        adminUsername,
        adminEmail,
        passwordHash,
        "admin",
        "Creator and maintainer of DevElevate.",
      );
      insertUser.run(
        "demo",
        "demo@develevate.local",
        hashSync("Demo@12345", 10),
        "member",
        "Lifelong learner exploring the stack.",
      );
    } else {
      const existingAdmin = db
        .prepare("SELECT password_hash FROM users WHERE username = ?")
        .get(adminUsername) as { password_hash: string } | undefined;

      // Preserve a password changed in Settings. Only an explicit ADMIN_PASSWORD
      // env override updates an existing admin password on startup.
      const passwordNeedsSync =
        Boolean(configuredAdminPassword) &&
        Boolean(existingAdmin) &&
        !compareSync(adminPassword, existingAdmin!.password_hash);
      const storedPasswordHash = passwordNeedsSync
        ? passwordHash
        : (existingAdmin?.password_hash ?? passwordHash);

      db.prepare(
        "INSERT INTO users (username, email, password_hash, role, bio) VALUES (?, ?, ?, 'admin', ?) ON CONFLICT(username) DO UPDATE SET role = 'admin', password_hash = excluded.password_hash",
      ).run(adminUsername, adminEmail, storedPasswordHash, "Creator and maintainer of DevElevate.");
    }

    if ((db.prepare("SELECT COUNT(*) AS count FROM notes").get() as { count: number }).count === 0) {
      const insertNote = db.prepare(
        "INSERT INTO notes (slug, title, category, summary, content, read_minutes) VALUES (?, ?, ?, ?, ?, ?)",
      );
      for (const note of notes) {
        insertNote.run(note.slug, note.title, note.category, note.summary, note.content, note.read_minutes);
      }
    }

    if ((db.prepare("SELECT COUNT(*) AS count FROM roadmaps").get() as { count: number }).count === 0) {
      const insertRoadmap = db.prepare(
        "INSERT INTO roadmaps (slug, title, description, target_role, level, stages_json) VALUES (?, ?, ?, ?, ?, ?)",
      );
      for (const roadmap of roadmaps) {
        insertRoadmap.run(
          roadmap.slug,
          roadmap.title,
          roadmap.description,
          roadmap.target_role,
          roadmap.level,
          JSON.stringify(roadmap.stages),
        );
      }
    }

    {
      const insertQuiz = db.prepare(
        "INSERT INTO quizzes (title, description, category, difficulty) VALUES (?, ?, ?, ?)",
      );
      const updateQuiz = db.prepare(
        "UPDATE quizzes SET description = ?, category = ?, difficulty = ? WHERE id = ?",
      );
      const insertQuestion = db.prepare(
        "INSERT INTO questions (quiz_id, question, options_json, answer_index, explanation) VALUES (?, ?, ?, ?, ?)",
      );
      const getQuiz = db.prepare("SELECT id FROM quizzes WHERE title = ?");
      const getQuestions = db.prepare("SELECT question FROM questions WHERE quiz_id = ?");
      for (const quiz of quizzes) {
        let row = getQuiz.get(quiz.title) as { id: number } | undefined;
        if (!row) {
          const result = insertQuiz.run(quiz.title, quiz.description, quiz.category, quiz.difficulty);
          row = { id: Number(result.lastInsertRowid) };
        } else {
          updateQuiz.run(quiz.description, quiz.category, quiz.difficulty, row.id);
        }
        const existing = new Set(
          (getQuestions.all(row.id) as { question: string }[]).map((q) => q.question),
        );
        for (const question of quiz.questions) {
          if (existing.has(question.question)) continue;
          insertQuestion.run(
            row.id,
            question.question,
            JSON.stringify(question.options),
            question.answer_index,
            question.explanation,
          );
        }
      }
    }

    if ((db.prepare("SELECT COUNT(*) AS count FROM community_posts").get() as { count: number }).count === 0) {
      const getUser = db.prepare("SELECT id FROM users WHERE username = ?");
      const insertPost = db.prepare(
        "INSERT INTO community_posts (user_id, title, body, tags_json) VALUES (?, ?, ?, ?)",
      );
      const insertAnswer = db.prepare(
        "INSERT INTO community_answers (post_id, user_id, body) VALUES (?, ?, ?)",
      );
      for (const post of posts) {
        const user = getUser.get(post.username) as { id: number };
        const result = insertPost.run(user.id, post.title, post.body, JSON.stringify(post.tags));
        post.answers.forEach((answer, answerIndex) => {
          const responderName = answerIndex === 0 ? adminUsername : "demo";
          const responder = getUser.get(responderName) as { id: number };
          insertAnswer.run(result.lastInsertRowid, responder.id, answer);
        });
      }
    }

    const insertSetting = db.prepare(
      "INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)",
    );
    insertSetting.run("site_name", "DevElevate");
    insertSetting.run("site_tagline", "Learn. Build. Get hired.");
    insertSetting.run("allow_registration", "true");
    insertSetting.run("maintenance_mode", "false");
    insertSetting.run("weekly_goal", "10");
    insertSetting.run("contact_email", "hello@develevate.local");
  });

  // An IMMEDIATE transaction takes the write lock before checking counts, so
  // concurrent Next.js build workers cannot seed the same database twice.
  seed.immediate();
}
