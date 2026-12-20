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
    "title": "Web Development Basics",
    "description": "100-question web fundamentals track split into 10 levels, from easy to hardest.",
    "category": "Frontend",
    "difficulty": "10 Levels",
    "questions": [
      {
        "question": "What does HTML stand for?",
        "options": [
          "Hyper Text Markup Language",
          "High Text Markup Language",
          "Hyper Tabular Markup Language",
          "Home Tool Markup Language"
        ],
        "answer_index": 0,
        "explanation": "HTML is the standard markup language for structuring web pages.",
        "level": 1
      },
      {
        "question": "Which tag creates a hyperlink?",
        "options": [
          "<link>",
          "<a>",
          "<href>",
          "<url>"
        ],
        "answer_index": 1,
        "explanation": "The <a> tag defines a hyperlink using href.",
        "level": 1
      },
      {
        "question": "Which CSS property changes text color?",
        "options": [
          "font-color",
          "text-color",
          "color",
          "foreground"
        ],
        "answer_index": 2,
        "explanation": "The color property sets foreground text color.",
        "level": 1
      },
      {
        "question": "Which HTML tag displays an image?",
        "options": [
          "<img>",
          "<image>",
          "<pic>",
          "<src>"
        ],
        "answer_index": 0,
        "explanation": "<img> embeds an image using src and alt.",
        "level": 1
      },
      {
        "question": "Which symbol starts an id selector in CSS?",
        "options": [
          ".",
          "#",
          "*",
          "@"
        ],
        "answer_index": 1,
        "explanation": "# selects an element by id.",
        "level": 1
      },
      {
        "question": "Which HTML tag is used for the largest heading?",
        "options": [
          "<heading>",
          "<h6>",
          "<h1>",
          "<head>"
        ],
        "answer_index": 2,
        "explanation": "<h1> is the top-level heading.",
        "level": 1
      },
      {
        "question": "What does CSS stand for?",
        "options": [
          "Creative Style Sheets",
          "Cascading Style Sheets",
          "Computer Style Sheets",
          "Colorful Style Sheets"
        ],
        "answer_index": 1,
        "explanation": "CSS controls presentation and layout.",
        "level": 1
      },
      {
        "question": "Which tag creates an unordered list?",
        "options": [
          "<ol>",
          "<ul>",
          "<li>",
          "<list>"
        ],
        "answer_index": 1,
        "explanation": "<ul> creates a bulleted list.",
        "level": 1
      },
      {
        "question": "Which attribute provides alternative text for an image?",
        "options": [
          "title",
          "src",
          "alt",
          "name"
        ],
        "answer_index": 2,
        "explanation": "alt supports accessibility and fallback text.",
        "level": 1
      },
      {
        "question": "Which HTML element contains visible page content?",
        "options": [
          "<head>",
          "<meta>",
          "<body>",
          "<html>"
        ],
        "answer_index": 2,
        "explanation": "The <body> element contains rendered content.",
        "level": 1
      },
      {
        "question": "Which HTML tag is semantic for navigation links?",
        "options": [
          "<div>",
          "<nav>",
          "<section>",
          "<span>"
        ],
        "answer_index": 1,
        "explanation": "<nav> represents navigation links.",
        "level": 2
      },
      {
        "question": "Which CSS property controls space inside an element's border?",
        "options": [
          "margin",
          "padding",
          "gap",
          "border-spacing"
        ],
        "answer_index": 1,
        "explanation": "Padding is inner spacing.",
        "level": 2
      },
      {
        "question": "Which CSS property controls space outside an element's border?",
        "options": [
          "padding",
          "margin",
          "outline",
          "spacing"
        ],
        "answer_index": 1,
        "explanation": "Margin is outer spacing.",
        "level": 2
      },
      {
        "question": "What does the browser console primarily help with?",
        "options": [
          "Hosting websites",
          "Debugging JavaScript and inspecting logs",
          "Compiling CSS",
          "Managing DNS"
        ],
        "answer_index": 1,
        "explanation": "It shows errors/logs and runs JS.",
        "level": 2
      },
      {
        "question": "Which unit is relative to the root font size?",
        "options": [
          "px",
          "em",
          "rem",
          "%"
        ],
        "answer_index": 2,
        "explanation": "rem is relative to the root element font size.",
        "level": 2
      },
      {
        "question": "Which HTTP status code means OK?",
        "options": [
          "200",
          "301",
          "404",
          "500"
        ],
        "answer_index": 0,
        "explanation": "200 indicates success.",
        "level": 2
      },
      {
        "question": "Which tag is used for a table row?",
        "options": [
          "<td>",
          "<th>",
          "<tr>",
          "<table-row>"
        ],
        "answer_index": 2,
        "explanation": "<tr> defines a table row.",
        "level": 2
      },
      {
        "question": "Which input type hides typed characters for passwords?",
        "options": [
          "text",
          "hidden",
          "password",
          "secure"
        ],
        "answer_index": 2,
        "explanation": "type=\"password\" masks input.",
        "level": 2
      },
      {
        "question": "Which display value removes an element from layout?",
        "options": [
          "hidden",
          "none",
          "invisible",
          "collapse"
        ],
        "answer_index": 1,
        "explanation": "display: none removes it from layout flow.",
        "level": 2
      },
      {
        "question": "Which protocol secures HTTP traffic?",
        "options": [
          "FTP",
          "SSH",
          "TLS/HTTPS",
          "SMTP"
        ],
        "answer_index": 2,
        "explanation": "HTTPS uses TLS for encryption.",
        "level": 2
      },
      {
        "question": "Which CSS layout is best for one-dimensional alignment?",
        "options": [
          "Grid",
          "Flexbox",
          "Float",
          "Table"
        ],
        "answer_index": 1,
        "explanation": "Flexbox is for one dimension.",
        "level": 3
      },
      {
        "question": "Which CSS layout is best for two-dimensional layouts?",
        "options": [
          "Flexbox",
          "Grid",
          "Inline-block",
          "Positioning"
        ],
        "answer_index": 1,
        "explanation": "Grid handles rows and columns.",
        "level": 3
      },
      {
        "question": "What does the DOM represent?",
        "options": [
          "A database",
          "A programming interface for the document",
          "A CSS file",
          "A network protocol"
        ],
        "answer_index": 1,
        "explanation": "The DOM is a programmable document model.",
        "level": 3
      },
      {
        "question": "Which method selects the first matching element in the DOM?",
        "options": [
          "getElementByIdAll",
          "querySelector",
          "querySelectorAll",
          "select"
        ],
        "answer_index": 1,
        "explanation": "querySelector returns the first match.",
        "level": 3
      },
      {
        "question": "Which HTML attribute connects a label to an input?",
        "options": [
          "name",
          "for",
          "idref",
          "bind"
        ],
        "answer_index": 1,
        "explanation": "label for= matches input id.",
        "level": 3
      },
      {
        "question": "What is the default position value in CSS?",
        "options": [
          "relative",
          "absolute",
          "static",
          "fixed"
        ],
        "answer_index": 2,
        "explanation": "Elements are static by default.",
        "level": 3
      },
      {
        "question": "Which status code means Not Found?",
        "options": [
          "401",
          "403",
          "404",
          "500"
        ],
        "answer_index": 2,
        "explanation": "404 means resource not found.",
        "level": 3
      },
      {
        "question": "Which meta tag helps responsive layouts on mobile?",
        "options": [
          "charset",
          "viewport",
          "description",
          "robots"
        ],
        "answer_index": 1,
        "explanation": "Viewport controls mobile layout scaling.",
        "level": 3
      },
      {
        "question": "Which CSS property makes corners rounded?",
        "options": [
          "corner-radius",
          "border-radius",
          "round-corner",
          "radius"
        ],
        "answer_index": 1,
        "explanation": "border-radius rounds corners.",
        "level": 3
      },
      {
        "question": "Which element is best for a standalone blog post?",
        "options": [
          "<article>",
          "<aside>",
          "<footer>",
          "<span>"
        ],
        "answer_index": 0,
        "explanation": "<article> is self-contained content.",
        "level": 3
      },
      {
        "question": "What does event.preventDefault() do?",
        "options": [
          "Stops all scripts",
          "Prevents the browser's default action",
          "Reloads the page",
          "Deletes the event"
        ],
        "answer_index": 1,
        "explanation": "It cancels the default browser action.",
        "level": 4
      },
      {
        "question": "Which storage persists across browser restarts?",
        "options": [
          "localStorage",
          "sessionStorage",
          "in-memory variable",
          "closure"
        ],
        "answer_index": 0,
        "explanation": "localStorage persists until cleared.",
        "level": 4
      },
      {
        "question": "Which HTTP method is typically idempotent for updates?",
        "options": [
          "POST",
          "PUT",
          "PATCH in all cases",
          "CONNECT"
        ],
        "answer_index": 1,
        "explanation": "PUT is intended to be idempotent.",
        "level": 4
      },
      {
        "question": "What is the purpose of semantic HTML?",
        "options": [
          "Faster images",
          "Meaningful structure for accessibility and SEO",
          "Smaller JavaScript bundles",
          "Automatic translation"
        ],
        "answer_index": 1,
        "explanation": "Semantic tags convey meaning.",
        "level": 4
      },
      {
        "question": "Which CSS feature applies styles based on screen width?",
        "options": [
          "@font-face",
          "@media",
          "@keyframes",
          "@supports"
        ],
        "answer_index": 1,
        "explanation": "Media queries apply conditional styles.",
        "level": 4
      },
      {
        "question": "Which attribute defers offscreen image loading?",
        "options": [
          "async",
          "defer",
          "loading=\"lazy\"",
          "preload"
        ],
        "answer_index": 2,
        "explanation": "loading=\"lazy\" defers loading.",
        "level": 4
      },
      {
        "question": "What does CORS control?",
        "options": [
          "CSS ordering",
          "Cross-origin HTTP requests",
          "Cookie size",
          "Image compression"
        ],
        "answer_index": 1,
        "explanation": "CORS governs cross-origin browser requests.",
        "level": 4
      },
      {
        "question": "Which HTTP header tells the server the body format?",
        "options": [
          "Accept",
          "Content-Type",
          "Authorization",
          "Cache-Control"
        ],
        "answer_index": 1,
        "explanation": "Content-Type describes body media type.",
        "level": 4
      },
      {
        "question": "Which CSS selector has the highest specificity among these?",
        "options": [
          "div",
          ".card",
          "#main",
          "*"
        ],
        "answer_index": 2,
        "explanation": "ID selectors are more specific than class/type selectors.",
        "level": 4
      },
      {
        "question": "What is progressive enhancement?",
        "options": [
          "Build only for latest browsers",
          "Start with core functionality then enhance",
          "Use only JavaScript",
          "Disable CSS"
        ],
        "answer_index": 1,
        "explanation": "Core works first; enhancements layer on.",
        "level": 4
      },
      {
        "question": "Which promise state means completed successfully?",
        "options": [
          "pending",
          "fulfilled",
          "rejected",
          "settled only"
        ],
        "answer_index": 1,
        "explanation": "Fulfilled means resolved with a value.",
        "level": 5
      },
      {
        "question": "What does 'defer' do on a script tag?",
        "options": [
          "Blocks HTML parsing",
          "Downloads in parallel and runs after parsing",
          "Runs before HTML parsing",
          "Disables the script"
        ],
        "answer_index": 1,
        "explanation": "Deferred scripts run after parsing in order.",
        "level": 5
      },
      {
        "question": "Which HTTP code means Unauthorized?",
        "options": [
          "400",
          "401",
          "403",
          "404"
        ],
        "answer_index": 1,
        "explanation": "401 indicates missing/invalid authentication.",
        "level": 5
      },
      {
        "question": "What is the box model order from inside out?",
        "options": [
          "margin, border, padding, content",
          "content, padding, border, margin",
          "content, margin, padding, border",
          "padding, content, border, margin"
        ],
        "answer_index": 1,
        "explanation": "Content, padding, border, margin.",
        "level": 5
      },
      {
        "question": "Which API is used for HTTP requests in modern browsers?",
        "options": [
          "fetch",
          "openURL",
          "http.get",
          "requestDOM"
        ],
        "answer_index": 0,
        "explanation": "fetch returns a Promise.",
        "level": 5
      },
      {
        "question": "What does accessibility (a11y) focus on?",
        "options": [
          "Only keyboard users",
          "Usability for people with diverse abilities",
          "Only screen readers",
          "Only color contrast"
        ],
        "answer_index": 1,
        "explanation": "Accessibility covers many user needs.",
        "level": 5
      },
      {
        "question": "Which CSS property creates a grid container?",
        "options": [
          "display: grid",
          "grid: true",
          "layout: grid",
          "position: grid"
        ],
        "answer_index": 0,
        "explanation": "display: grid creates a grid formatting context.",
        "level": 5
      },
      {
        "question": "What is the purpose of rel=\"noopener\" on external links?",
        "options": [
          "Improves SEO only",
          "Prevents the new page from accessing window.opener",
          "Disables cookies",
          "Forces HTTPS"
        ],
        "answer_index": 1,
        "explanation": "It prevents tab-nabbing.",
        "level": 5
      },
      {
        "question": "Which element is used for self-contained media with a caption?",
        "options": [
          "<media>",
          "<figure>",
          "<picture>",
          "<caption>"
        ],
        "answer_index": 1,
        "explanation": "<figure> can wrap media and figcaption.",
        "level": 5
      },
      {
        "question": "Which response header can instruct browsers to cache a resource?",
        "options": [
          "Cache-Control",
          "Location",
          "Server",
          "Host"
        ],
        "answer_index": 0,
        "explanation": "Cache-Control defines caching policy.",
        "level": 5
      },
      {
        "question": "What is the critical rendering path?",
        "options": [
          "Path to DB",
          "Steps browser takes to turn HTML/CSS/JS into pixels",
          "A React feature",
          "A CDN route"
        ],
        "answer_index": 1,
        "explanation": "It includes parse, style, layout, paint, composite.",
        "level": 6
      },
      {
        "question": "Which technique reduces layout thrashing?",
        "options": [
          "Read/write layout repeatedly in a loop",
          "Batch DOM reads before writes",
          "Use more inline styles",
          "Disable CSS"
        ],
        "answer_index": 1,
        "explanation": "Batching avoids forced synchronous layout.",
        "level": 6
      },
      {
        "question": "What does 'same-origin' mean?",
        "options": [
          "Same CSS file",
          "Same scheme, host and port",
          "Same server rack",
          "Same folder"
        ],
        "answer_index": 1,
        "explanation": "Origin is scheme + host + port.",
        "level": 6
      },
      {
        "question": "Which cookie attribute helps mitigate CSRF on cross-site requests?",
        "options": [
          "HttpOnly",
          "SameSite",
          "Secure only",
          "Domain"
        ],
        "answer_index": 1,
        "explanation": "SameSite controls cross-site cookie sending.",
        "level": 6
      },
      {
        "question": "What is a service worker mainly used for?",
        "options": [
          "Server-side rendering",
          "Background script enabling offline/caching features",
          "Database migrations",
          "CSS preprocessing"
        ],
        "answer_index": 1,
        "explanation": "It can intercept requests and manage caches.",
        "level": 6
      },
      {
        "question": "Which image format is usually best for photos with good compression?",
        "options": [
          "SVG",
          "GIF",
          "WebP/AVIF/JPEG",
          "BMP"
        ],
        "answer_index": 2,
        "explanation": "Modern raster formats compress photos well.",
        "level": 6
      },
      {
        "question": "What does HTTP 304 Not Modified indicate?",
        "options": [
          "Resource deleted",
          "Use cached version",
          "Server crashed",
          "Redirect permanently"
        ],
        "answer_index": 1,
        "explanation": "Client cache is still valid.",
        "level": 6
      },
      {
        "question": "Which ARIA practice is best?",
        "options": [
          "Add ARIA everywhere",
          "Use native HTML semantics first",
          "Replace all labels with aria-label",
          "Hide all icons from DOM"
        ],
        "answer_index": 1,
        "explanation": "Native semantics come first.",
        "level": 6
      },
      {
        "question": "What is debounce used for?",
        "options": [
          "Run once after activity settles",
          "Run faster",
          "Encrypt input",
          "Sort events"
        ],
        "answer_index": 0,
        "explanation": "Debounce waits for a quiet period.",
        "level": 6
      },
      {
        "question": "What is throttle used for?",
        "options": [
          "Limit execution to once per interval",
          "Stop all events",
          "Cache HTTP responses",
          "Compress files"
        ],
        "answer_index": 0,
        "explanation": "Throttle caps execution rate.",
        "level": 6
      },
      {
        "question": "What is the main benefit of code splitting?",
        "options": [
          "More global variables",
          "Smaller initial load by loading code on demand",
          "Better SQL queries",
          "Stronger passwords"
        ],
        "answer_index": 1,
        "explanation": "Load only needed code.",
        "level": 7
      },
      {
        "question": "Which metric measures visual stability?",
        "options": [
          "LCP",
          "CLS",
          "FID only",
          "TTFB only"
        ],
        "answer_index": 1,
        "explanation": "CLS tracks layout shifts.",
        "level": 7
      },
      {
        "question": "Which metric measures largest visible content render time?",
        "options": [
          "CLS",
          "INP",
          "LCP",
          "FCP only"
        ],
        "answer_index": 2,
        "explanation": "LCP approximates perceived load speed.",
        "level": 7
      },
      {
        "question": "What is a CSP (Content Security Policy)?",
        "options": [
          "A CSS naming scheme",
          "A browser policy restricting resource/script sources",
          "A database constraint",
          "A cookie format"
        ],
        "answer_index": 1,
        "explanation": "CSP reduces XSS risk.",
        "level": 7
      },
      {
        "question": "Why is innerHTML risky with untrusted input?",
        "options": [
          "It is slow",
          "It can enable XSS by injecting markup/scripts",
          "It breaks CSS",
          "It disables caching"
        ],
        "answer_index": 1,
        "explanation": "Untrusted HTML can run scripts.",
        "level": 7
      },
      {
        "question": "What does preconnect hint do?",
        "options": [
          "Downloads an image",
          "Sets up early connection to an origin",
          "Caches JSON",
          "Minifies JS"
        ],
        "answer_index": 1,
        "explanation": "It reduces connection setup latency.",
        "level": 7
      },
      {
        "question": "Which approach avoids blocking rendering with non-critical CSS?",
        "options": [
          "Inline all CSS",
          "Load critical CSS first and defer rest",
          "Remove CSS",
          "Use only !important"
        ],
        "answer_index": 1,
        "explanation": "Critical CSS renders above-the-fold content.",
        "level": 7
      },
      {
        "question": "What is hydration in frontend frameworks?",
        "options": [
          "Loading images",
          "Attaching client behavior to server-rendered HTML",
          "Refreshing DB",
          "Clearing cache"
        ],
        "answer_index": 1,
        "explanation": "Hydration makes SSR markup interactive.",
        "level": 7
      },
      {
        "question": "Why use immutable UI state updates?",
        "options": [
          "To confuse React",
          "Predictable change detection and fewer side effects",
          "Use more memory only",
          "Skip rendering"
        ],
        "answer_index": 1,
        "explanation": "Immutability makes state easier to reason about.",
        "level": 7
      },
      {
        "question": "What is the purpose of a source map?",
        "options": [
          "Map URLs to IPs",
          "Map minified code back to original source",
          "Map CSS colors",
          "Map API routes"
        ],
        "answer_index": 1,
        "explanation": "Source maps aid debugging.",
        "level": 7
      },
      {
        "question": "Which rendering strategy generates HTML per request?",
        "options": [
          "SSG",
          "SSR",
          "ISR never revalidates",
          "Static export only"
        ],
        "answer_index": 1,
        "explanation": "SSR renders on each request.",
        "level": 8
      },
      {
        "question": "Which strategy serves prebuilt HTML from build time?",
        "options": [
          "SSR",
          "SSG",
          "CSR only",
          "WebSocket rendering"
        ],
        "answer_index": 1,
        "explanation": "SSG builds pages ahead of time.",
        "level": 8
      },
      {
        "question": "What is a race condition in UI data fetching?",
        "options": [
          "Slow CSS animation",
          "Older response overwriting newer state",
          "DNS failure",
          "Syntax error"
        ],
        "answer_index": 1,
        "explanation": "Out-of-order responses can show stale data.",
        "level": 8
      },
      {
        "question": "How can you prevent stale fetch responses from winning?",
        "options": [
          "Ignore errors",
          "Use abort controllers/request IDs and ignore stale results",
          "Disable caching only",
          "Use more setTimeout"
        ],
        "answer_index": 1,
        "explanation": "Track latest request or abort old ones.",
        "level": 8
      },
      {
        "question": "What does 'tree shaking' remove?",
        "options": [
          "Unused exports/code paths",
          "Unused HTML elements at runtime only",
          "Database rows",
          "CSS colors"
        ],
        "answer_index": 0,
        "explanation": "Bundlers eliminate unused ES module exports.",
        "level": 8
      },
      {
        "question": "Why prefer HTTP-only cookies for sessions?",
        "options": [
          "Easier to read in JS",
          "JS cannot read them, reducing XSS token theft risk",
          "They make cookies larger",
          "They disable HTTPS"
        ],
        "answer_index": 1,
        "explanation": "HttpOnly blocks document.cookie access.",
        "level": 8
      },
      {
        "question": "What is an idempotency key used for?",
        "options": [
          "Styling buttons",
          "Safely retrying non-idempotent requests without duplicate effects",
          "Sorting arrays",
          "Compressing images"
        ],
        "answer_index": 1,
        "explanation": "Server dedupes retries by key.",
        "level": 8
      },
      {
        "question": "Why prefer keyset pagination over large offsets on big tables?",
        "options": [
          "Better typography",
          "Stable performance and predictable resource use",
          "More CSS control",
          "Fewer HTML tags"
        ],
        "answer_index": 1,
        "explanation": "Large offsets get slower.",
        "level": 8
      },
      {
        "question": "What is the main risk of exposing detailed stack traces to end users?",
        "options": [
          "Slower fonts",
          "Information disclosure useful to attackers",
          "Broken CSS",
          "Lower SEO only"
        ],
        "answer_index": 1,
        "explanation": "Stack traces leak internals.",
        "level": 8
      },
      {
        "question": "What does 'optimistic UI' mean?",
        "options": [
          "Always wait for server",
          "Update UI before server confirmation, then reconcile",
          "Skip validation",
          "Disable loading states"
        ],
        "answer_index": 1,
        "explanation": "It improves perceived speed but needs rollback.",
        "level": 8
      },
      {
        "question": "When debugging a memory leak in a SPA, what is a strong signal?",
        "options": [
          "Single large snapshot",
          "Heap growth after repeated mount/unmount cycles",
          "High CPU once",
          "Large image"
        ],
        "answer_index": 1,
        "explanation": "Compare snapshots across repeated actions.",
        "level": 9
      },
      {
        "question": "Why can long tasks harm INP?",
        "options": [
          "They block main thread from responding to input",
          "They reduce image size",
          "They improve caching",
          "They change DNS"
        ],
        "answer_index": 0,
        "explanation": "Long tasks delay input handling.",
        "level": 9
      },
      {
        "question": "Safest default for rendering user-generated Markdown?",
        "options": [
          "Render raw HTML directly",
          "Sanitize/escape and disallow dangerous URLs/scripts",
          "Use eval",
          "Disable all text"
        ],
        "answer_index": 1,
        "explanation": "Untrusted content must be sanitized.",
        "level": 9
      },
      {
        "question": "Which cache strategy fits static assets with hashed filenames?",
        "options": [
          "no-store",
          "long max-age with immutable",
          "no-cache only",
          "private max-age=0"
        ],
        "answer_index": 1,
        "explanation": "Fingerprinting enables aggressive caching.",
        "level": 9
      },
      {
        "question": "What problem does stale-while-revalidate solve?",
        "options": [
          "SQL injection",
          "Serving fast cached data while refreshing in background",
          "Broken images",
          "CORS errors"
        ],
        "answer_index": 1,
        "explanation": "Balances freshness and latency.",
        "level": 9
      },
      {
        "question": "Why avoid array index as key for reorderable React lists?",
        "options": [
          "Breaks CSS",
          "Can cause incorrect state/DOM reuse",
          "Slower to type",
          "React forbids arrays"
        ],
        "answer_index": 1,
        "explanation": "Stable keys preserve identity.",
        "level": 9
      },
      {
        "question": "What is a good mitigation for clickjacking?",
        "options": [
          "Disable JS",
          "X-Frame-Options or CSP frame-ancestors",
          "Larger buttons",
          "Minify HTML"
        ],
        "answer_index": 1,
        "explanation": "Frame restrictions block embedding.",
        "level": 9
      },
      {
        "question": "Best way to handle flaky network requests?",
        "options": [
          "Retry forever immediately",
          "Bounded retries with backoff and idempotency",
          "Ignore failures",
          "Disable timeout"
        ],
        "answer_index": 1,
        "explanation": "Backoff + idempotency is safe.",
        "level": 9
      },
      {
        "question": "What is the purpose of ETags?",
        "options": [
          "Styling forms",
          "Conditional requests for cache validation",
          "Encrypt passwords",
          "Route API calls"
        ],
        "answer_index": 1,
        "explanation": "ETags support efficient revalidation.",
        "level": 9
      },
      {
        "question": "When is server-side validation required?",
        "options": [
          "Only admin forms",
          "Always, even if client validation exists",
          "Never with TypeScript",
          "Only file uploads"
        ],
        "answer_index": 1,
        "explanation": "Client checks are bypassable.",
        "level": 9
      },
      {
        "question": "A page has fast TTFB but poor LCP. First investigation?",
        "options": [
          "DB index tuning",
          "Render-blocking resources and large above-the-fold images/fonts",
          "SMTP config",
          "Cookie size"
        ],
        "answer_index": 1,
        "explanation": "LCP depends on render/load of largest visible element.",
        "level": 10
      },
      {
        "question": "UI flickers after hydration. Likely cause?",
        "options": [
          "Deterministic markup",
          "Server/client markup mismatch or nondeterministic render",
          "Using HTTPS",
          "Too many CSS classes"
        ],
        "answer_index": 1,
        "explanation": "Hydration expects matching markup.",
        "level": 10
      },
      {
        "question": "A fetch updates state after navigation away. Best fix?",
        "options": [
          "Ignore it",
          "Abort/guard stale updates on unmount",
          "Force reload",
          "Use globals"
        ],
        "answer_index": 1,
        "explanation": "Prevent stale async updates.",
        "level": 10
      },
      {
        "question": "Best way to prevent double-submit charges on flaky connection?",
        "options": [
          "Disable CSS",
          "Server idempotency key + client pending state",
          "Client-only disable with no server check",
          "Faster animations"
        ],
        "answer_index": 1,
        "explanation": "Server-side idempotency is required.",
        "level": 10
      },
      {
        "question": "An image CDN URL changes per user but shows same file. Caching impact?",
        "options": [
          "Perfect hit rate",
          "Cache fragmentation and poor hit ratio",
          "No effect",
          "Automatic dedupe"
        ],
        "answer_index": 1,
        "explanation": "Varying URLs prevent reuse.",
        "level": 10
      },
      {
        "question": "Which CSP change most reduces XSS from inline scripts?",
        "options": [
          "Allow unsafe-inline everywhere",
          "Use nonces/hashes and remove unsafe-inline",
          "Disable CSP",
          "Only block images"
        ],
        "answer_index": 1,
        "explanation": "Nonces/hashes allow intended scripts safely.",
        "level": 10
      },
      {
        "question": "A list renders 10,000 rows and typing lags. Best first move?",
        "options": [
          "Add logs",
          "Virtualize/window the list and reduce re-renders",
          "Use larger images",
          "Switch to CSV"
        ],
        "answer_index": 1,
        "explanation": "Render only visible rows.",
        "level": 10
      },
      {
        "question": "A third-party script slows interaction. Safest mitigation sequence?",
        "options": [
          "Inline it in head",
          "Measure impact, load async/defer, isolate or remove",
          "Move to CSS",
          "Add more polyfills"
        ],
        "answer_index": 1,
        "explanation": "Measure then reduce main-thread cost.",
        "level": 10
      },
      {
        "question": "Why can client-side role checks still be a security bug?",
        "options": [
          "TypeScript unsound",
          "Authorization must be enforced on server/API",
          "CSS hides buttons",
          "Browsers cache JS"
        ],
        "answer_index": 1,
        "explanation": "UI checks are not security boundaries.",
        "level": 10
      },
      {
        "question": "Users see old JS referencing new API shapes after deploy. Best prevention?",
        "options": [
          "Never deploy",
          "Versioned/compatible APIs and cache-safe asset deployment",
          "Disable caching forever",
          "Rename files by hand"
        ],
        "answer_index": 1,
        "explanation": "Compatibility and cache strategy prevent version skew.",
        "level": 10
      }
    ]
  },
  {
    "title": "JavaScript Essentials",
    "description": "100-question JavaScript track split into 10 levels, from easy to hardest.",
    "category": "Programming",
    "difficulty": "10 Levels",
    "questions": [
      {
        "question": "Which keyword declares a block-scoped variable that can be reassigned?",
        "options": [
          "var",
          "let",
          "const",
          "static"
        ],
        "answer_index": 1,
        "explanation": "let is block-scoped and mutable.",
        "level": 1
      },
      {
        "question": "Which keyword declares a block-scoped constant binding?",
        "options": [
          "let",
          "var",
          "const",
          "define"
        ],
        "answer_index": 2,
        "explanation": "const prevents reassignment.",
        "level": 1
      },
      {
        "question": "Which type is NOT a JavaScript primitive?",
        "options": [
          "string",
          "number",
          "object",
          "boolean"
        ],
        "answer_index": 2,
        "explanation": "Objects are reference types.",
        "level": 1
      },
      {
        "question": "What does typeof 'hello' return?",
        "options": [
          "text",
          "string",
          "char",
          "word"
        ],
        "answer_index": 1,
        "explanation": "String literals are type string.",
        "level": 1
      },
      {
        "question": "Which operator adds numbers?",
        "options": [
          "+",
          "*",
          "&",
          "%"
        ],
        "answer_index": 0,
        "explanation": "+ performs addition.",
        "level": 1
      },
      {
        "question": "How do you write a single-line comment?",
        "options": [
          "<!-- -->",
          "// comment",
          "# comment",
          "** comment **"
        ],
        "answer_index": 1,
        "explanation": "// starts a single-line comment.",
        "level": 1
      },
      {
        "question": "Which method prints to the browser console?",
        "options": [
          "print()",
          "console.log()",
          "log.console()",
          "echo()"
        ],
        "answer_index": 1,
        "explanation": "console.log writes to console.",
        "level": 1
      },
      {
        "question": "Which value means a variable was declared but not assigned?",
        "options": [
          "null",
          "undefined",
          "NaN",
          "0"
        ],
        "answer_index": 1,
        "explanation": "undefined is default for uninitialized variables.",
        "level": 1
      },
      {
        "question": "Which syntax creates an array?",
        "options": [
          "{}",
          "[]",
          "()",
          "<>"
        ],
        "answer_index": 1,
        "explanation": "Square brackets create arrays.",
        "level": 1
      },
      {
        "question": "Which method converts JSON text to a value?",
        "options": [
          "JSON.parse()",
          "JSON.stringify()",
          "JSON.toObject()",
          "JSON.read()"
        ],
        "answer_index": 0,
        "explanation": "JSON.parse parses JSON text.",
        "level": 1
      },
      {
        "question": "Which method converts a value to JSON text?",
        "options": [
          "JSON.parse()",
          "JSON.stringify()",
          "JSON.encode()",
          "String.json()"
        ],
        "answer_index": 1,
        "explanation": "JSON.stringify serializes values.",
        "level": 2
      },
      {
        "question": "Which array method adds an item to the end?",
        "options": [
          "push",
          "pop",
          "shift",
          "unshift"
        ],
        "answer_index": 0,
        "explanation": "push appends to the end.",
        "level": 2
      },
      {
        "question": "Which array method removes the last item?",
        "options": [
          "push",
          "pop",
          "shift",
          "slice"
        ],
        "answer_index": 1,
        "explanation": "pop removes last element.",
        "level": 2
      },
      {
        "question": "What is the result of '5' + 1 in JavaScript?",
        "options": [
          "6",
          "'6'",
          "'51'",
          "NaN"
        ],
        "answer_index": 2,
        "explanation": "+ concatenates when a string is involved.",
        "level": 2
      },
      {
        "question": "What is the result of '5' - 1 in JavaScript?",
        "options": [
          "'4'",
          "4",
          "'51'",
          "NaN"
        ],
        "answer_index": 1,
        "explanation": "- coerces to numbers.",
        "level": 2
      },
      {
        "question": "Which comparison checks value and type?",
        "options": [
          "==",
          "===",
          "=",
          "!="
        ],
        "answer_index": 1,
        "explanation": "=== is strict equality.",
        "level": 2
      },
      {
        "question": "Which function converts a string to an integer?",
        "options": [
          "parseInt",
          "int",
          "toInteger",
          "Number.int"
        ],
        "answer_index": 0,
        "explanation": "parseInt parses integers.",
        "level": 2
      },
      {
        "question": "What is the index of the first element in an array?",
        "options": [
          "1",
          "0",
          "-1",
          "first"
        ],
        "answer_index": 1,
        "explanation": "Arrays are zero-indexed.",
        "level": 2
      },
      {
        "question": "Which keyword creates a function?",
        "options": [
          "func",
          "function",
          "def",
          "method"
        ],
        "answer_index": 1,
        "explanation": "function declares a function.",
        "level": 2
      },
      {
        "question": "Which value is falsy?",
        "options": [
          "'0'",
          "[]",
          "0",
          "{}"
        ],
        "answer_index": 2,
        "explanation": "0 is falsy.",
        "level": 2
      },
      {
        "question": "What does Array.prototype.map return?",
        "options": [
          "The original array",
          "A new transformed array",
          "A number",
          "undefined"
        ],
        "answer_index": 1,
        "explanation": "map returns a new array.",
        "level": 3
      },
      {
        "question": "What does Array.prototype.filter return?",
        "options": [
          "A boolean",
          "The first match",
          "A new array of matching elements",
          "The original array"
        ],
        "answer_index": 2,
        "explanation": "filter returns matching elements.",
        "level": 3
      },
      {
        "question": "What does Array.prototype.find return?",
        "options": [
          "All matches",
          "The first matching element or undefined",
          "An index always",
          "A new array"
        ],
        "answer_index": 1,
        "explanation": "find returns first match.",
        "level": 3
      },
      {
        "question": "What is a template literal delimiter?",
        "options": [
          "'",
          "\"",
          "`",
          "~"
        ],
        "answer_index": 2,
        "explanation": "Backticks define template literals.",
        "level": 3
      },
      {
        "question": "What is destructuring used for?",
        "options": [
          "Deleting objects",
          "Unpacking values from arrays/objects",
          "Encrypting data",
          "Sorting arrays"
        ],
        "answer_index": 1,
        "explanation": "Destructuring extracts values.",
        "level": 3
      },
      {
        "question": "What does the spread operator (...) do in arrays?",
        "options": [
          "Multiplies values",
          "Expands elements into a new array/call",
          "Hides properties",
          "Creates a loop"
        ],
        "answer_index": 1,
        "explanation": "Spread expands iterables/properties.",
        "level": 3
      },
      {
        "question": "Which statement about arrow functions is true?",
        "options": [
          "They always have their own this",
          "They lexically capture this",
          "They can be used as constructors",
          "They have arguments by default"
        ],
        "answer_index": 1,
        "explanation": "Arrow functions don't bind their own this.",
        "level": 3
      },
      {
        "question": "What does Array.prototype.reduce do?",
        "options": [
          "Removes duplicates automatically",
          "Accumulates values into a single result",
          "Filters undefined values",
          "Sorts numbers"
        ],
        "answer_index": 1,
        "explanation": "reduce folds values with an accumulator.",
        "level": 3
      },
      {
        "question": "What is NaN?",
        "options": [
          "A string",
          "A special number meaning Not-a-Number",
          "null",
          "undefined"
        ],
        "answer_index": 1,
        "explanation": "NaN is a numeric value.",
        "level": 3
      },
      {
        "question": "Which method checks if an array includes a value?",
        "options": [
          "contains",
          "has",
          "includes",
          "inside"
        ],
        "answer_index": 2,
        "explanation": "includes returns true/false.",
        "level": 3
      },
      {
        "question": "What is a Promise?",
        "options": [
          "A loop",
          "An object representing an eventual async result",
          "A DOM element",
          "A JSON file"
        ],
        "answer_index": 1,
        "explanation": "Promises represent async completion/failure.",
        "level": 4
      },
      {
        "question": "Which keyword pauses inside an async function for a Promise?",
        "options": [
          "wait",
          "await",
          "yield always",
          "pause"
        ],
        "answer_index": 1,
        "explanation": "await unwraps a Promise.",
        "level": 4
      },
      {
        "question": "What does Promise.all do?",
        "options": [
          "Runs sequentially only",
          "Resolves when all fulfill, rejects if any rejects",
          "Returns fastest only",
          "Cancels promises"
        ],
        "answer_index": 1,
        "explanation": "Promise.all aggregates promises.",
        "level": 4
      },
      {
        "question": "What is the default return value of a function with no return?",
        "options": [
          "0",
          "null",
          "undefined",
          "false"
        ],
        "answer_index": 2,
        "explanation": "Functions return undefined by default.",
        "level": 4
      },
      {
        "question": "How do you handle errors with async/await?",
        "options": [
          "catch()",
          "try/catch",
          "onError",
          "ifError"
        ],
        "answer_index": 1,
        "explanation": "Use try/catch around await.",
        "level": 4
      },
      {
        "question": "What does event bubbling mean?",
        "options": [
          "Events move from target up through ancestors",
          "Events only fire once",
          "Events move down only",
          "Events are cancelled"
        ],
        "answer_index": 0,
        "explanation": "Bubbling propagates upward.",
        "level": 4
      },
      {
        "question": "Which method schedules a callback after a delay?",
        "options": [
          "setInterval",
          "setTimeout",
          "delay",
          "sleep"
        ],
        "answer_index": 1,
        "explanation": "setTimeout runs once after delay.",
        "level": 4
      },
      {
        "question": "What is JSON?",
        "options": [
          "A JavaScript function",
          "A text format for structured data",
          "A database",
          "A CSS framework"
        ],
        "answer_index": 1,
        "explanation": "JSON is a data interchange format.",
        "level": 4
      },
      {
        "question": "Which object method returns an array of an object's keys?",
        "options": [
          "Object.keys",
          "Object.values",
          "Object.entries",
          "Object.list"
        ],
        "answer_index": 0,
        "explanation": "Object.keys returns enumerable own keys.",
        "level": 4
      },
      {
        "question": "What is short-circuit evaluation?",
        "options": [
          "Skipping evaluation when result is determined",
          "A syntax error",
          "A faster CPU mode",
          "Loop unrolling"
        ],
        "answer_index": 0,
        "explanation": "Logical operators may skip right side.",
        "level": 4
      },
      {
        "question": "What is a closure?",
        "options": [
          "A closed file",
          "A function with access to its lexical scope",
          "A private class",
          "A blocked promise"
        ],
        "answer_index": 1,
        "explanation": "Closures retain outer scope references.",
        "level": 5
      },
      {
        "question": "What does 'this' refer to in a regular method call obj.f()?",
        "options": [
          "Global always",
          "obj",
          "The function itself",
          "undefined always"
        ],
        "answer_index": 1,
        "explanation": "In a method call, this is the receiver.",
        "level": 5
      },
      {
        "question": "What is the output type of typeof null?",
        "options": [
          "null",
          "object",
          "undefined",
          "unknown"
        ],
        "answer_index": 1,
        "explanation": "Historical JS quirk.",
        "level": 5
      },
      {
        "question": "Which method creates a shallow copy of part of an array?",
        "options": [
          "splice",
          "slice",
          "split",
          "cut"
        ],
        "answer_index": 1,
        "explanation": "slice returns a new array.",
        "level": 5
      },
      {
        "question": "Which method mutates an array by removing/replacing elements?",
        "options": [
          "slice",
          "splice",
          "map",
          "concat"
        ],
        "answer_index": 1,
        "explanation": "splice mutates the array.",
        "level": 5
      },
      {
        "question": "What is hoisting?",
        "options": [
          "Moving files to server",
          "Compile-time handling of declarations",
          "Lifting state up",
          "A React feature"
        ],
        "answer_index": 1,
        "explanation": "Declarations are processed before execution.",
        "level": 5
      },
      {
        "question": "What is the temporal dead zone?",
        "options": [
          "A server timeout",
          "Period before let/const initialization",
          "A memory leak",
          "An event loop phase"
        ],
        "answer_index": 1,
        "explanation": "Access before init throws ReferenceError.",
        "level": 5
      },
      {
        "question": "What does Object.freeze do?",
        "options": [
          "Deep clones an object",
          "Prevents adding/removing/reassigning top-level properties",
          "Serializes to JSON",
          "Encrypts fields"
        ],
        "answer_index": 1,
        "explanation": "freeze is shallow immutability.",
        "level": 5
      },
      {
        "question": "What is the difference between null and undefined?",
        "options": [
          "No difference",
          "undefined usually uninitialized; null intentional empty value",
          "null is a string",
          "undefined is an object"
        ],
        "answer_index": 1,
        "explanation": "They represent absence differently.",
        "level": 5
      },
      {
        "question": "What does Array.isArray([]) return?",
        "options": [
          "false",
          "true",
          "null",
          "undefined"
        ],
        "answer_index": 1,
        "explanation": "It reliably checks arrays.",
        "level": 5
      },
      {
        "question": "What is the event loop responsible for?",
        "options": [
          "Compiling JS",
          "Scheduling callbacks when call stack is free",
          "Garbage collection only",
          "Rendering CSS"
        ],
        "answer_index": 1,
        "explanation": "It coordinates stack and task queues.",
        "level": 6
      },
      {
        "question": "Which runs first after sync code: microtasks or macrotasks?",
        "options": [
          "macrotasks",
          "microtasks",
          "randomly",
          "neither"
        ],
        "answer_index": 1,
        "explanation": "Microtasks drain before next macrotask.",
        "level": 6
      },
      {
        "question": "What does Promise.race return?",
        "options": [
          "All results",
          "First settled promise result/error",
          "Slowest promise",
          "Only successes"
        ],
        "answer_index": 1,
        "explanation": "Settles with first settled promise.",
        "level": 6
      },
      {
        "question": "What is prototypal inheritance?",
        "options": [
          "Class-only inheritance",
          "Objects delegating property lookup through prototype chain",
          "Copying all properties",
          "SQL inheritance"
        ],
        "answer_index": 1,
        "explanation": "Lookup walks the prototype chain.",
        "level": 6
      },
      {
        "question": "What does 'use strict' do?",
        "options": [
          "Makes code faster always",
          "Enables stricter parsing/error rules",
          "Disables async",
          "Enables TypeScript"
        ],
        "answer_index": 1,
        "explanation": "Strict mode catches common mistakes.",
        "level": 6
      },
      {
        "question": "What is currying?",
        "options": [
          "Styling code",
          "Transforming a function into nested unary functions",
          "Merging arrays",
          "Caching DOM nodes"
        ],
        "answer_index": 1,
        "explanation": "Currying splits arguments across calls.",
        "level": 6
      },
      {
        "question": "What is a pure function?",
        "options": [
          "Uses global state",
          "Same input gives same output with no side effects",
          "Always async",
          "Mutates arguments"
        ],
        "answer_index": 1,
        "explanation": "Purity improves predictability.",
        "level": 6
      },
      {
        "question": "What does bind() return?",
        "options": [
          "Calls function immediately",
          "A new function with fixed this/args",
          "A promise",
          "A copy of object"
        ],
        "answer_index": 1,
        "explanation": "bind creates a bound function.",
        "level": 6
      },
      {
        "question": "Difference between call and apply?",
        "options": [
          "No difference",
          "call takes args individually, apply takes array",
          "apply is async",
          "call binds permanently"
        ],
        "answer_index": 1,
        "explanation": "Both invoke immediately; arg passing differs.",
        "level": 6
      },
      {
        "question": "What will Boolean('false') evaluate to?",
        "options": [
          "false",
          "true",
          "throws",
          "undefined"
        ],
        "answer_index": 1,
        "explanation": "Non-empty strings are truthy.",
        "level": 6
      },
      {
        "question": "What is memoization?",
        "options": [
          "Memory leak",
          "Caching function results by inputs",
          "Garbage collection",
          "DOM caching only"
        ],
        "answer_index": 1,
        "explanation": "Avoid recomputing pure functions.",
        "level": 7
      },
      {
        "question": "What is typeof NaN?",
        "options": [
          "nan",
          "number",
          "undefined",
          "object"
        ],
        "answer_index": 1,
        "explanation": "NaN is a number.",
        "level": 7
      },
      {
        "question": "How do you create a shallow clone of an object?",
        "options": [
          "obj.clone()",
          "{ ...obj }",
          "Object.deepClone(obj)",
          "clone obj"
        ],
        "answer_index": 1,
        "explanation": "Spread copies enumerable own properties shallowly.",
        "level": 7
      },
      {
        "question": "What is tail call optimization's benefit (when supported)?",
        "options": [
          "Faster DOM",
          "Reuse stack frame for tail-position calls",
          "Better CSS",
          "Automatic memoization"
        ],
        "answer_index": 1,
        "explanation": "TCO avoids growing stack in tail recursion.",
        "level": 7
      },
      {
        "question": "What does optional chaining (obj?.a) prevent?",
        "options": [
          "All bugs",
          "Errors when accessing properties on null/undefined",
          "Type coercion",
          "Async issues"
        ],
        "answer_index": 1,
        "explanation": "Short-circuits on nullish.",
        "level": 7
      },
      {
        "question": "What does nullish coalescing (a ?? b) do?",
        "options": [
          "Returns b for any falsy a",
          "Returns b only when a is null or undefined",
          "Compares types",
          "Throws on null"
        ],
        "answer_index": 1,
        "explanation": "Preserves valid falsy values like 0 or ''.",
        "level": 7
      },
      {
        "question": "What is a Symbol used for?",
        "options": [
          "Math operations",
          "Unique property keys",
          "String formatting",
          "DOM ids"
        ],
        "answer_index": 1,
        "explanation": "Symbols create unique identifiers.",
        "level": 7
      },
      {
        "question": "What does Array.prototype.flat do?",
        "options": [
          "Sorts arrays",
          "Flattens nested arrays by a depth",
          "Removes nulls only",
          "Freezes array"
        ],
        "answer_index": 1,
        "explanation": "Creates a flattened array.",
        "level": 7
      },
      {
        "question": "Difference between Map and plain objects for key-value storage?",
        "options": [
          "No difference",
          "Map preserves insertion order and allows any key type",
          "Objects allow function keys only",
          "Map is JSON"
        ],
        "answer_index": 1,
        "explanation": "Map is built for key-value operations.",
        "level": 7
      },
      {
        "question": "What does Object.assign(target, source) do?",
        "options": [
          "Deep merges",
          "Copies enumerable own properties from source to target",
          "Freezes target",
          "Creates JSON"
        ],
        "answer_index": 1,
        "explanation": "Shallow copy into target.",
        "level": 7
      },
      {
        "question": "What is a generator function?",
        "options": [
          "Returns random numbers",
          "Can pause and resume with yield",
          "An async function only",
          "A class constructor"
        ],
        "answer_index": 1,
        "explanation": "Generators yield values lazily.",
        "level": 8
      },
      {
        "question": "Difference between for...of and for...in?",
        "options": [
          "Same thing",
          "for...of iterates values; for...in iterates enumerable keys",
          "for...in is faster always",
          "for...of works only on objects"
        ],
        "answer_index": 1,
        "explanation": "Use for...of for values.",
        "level": 8
      },
      {
        "question": "What problem can 0.1 + 0.2 cause?",
        "options": [
          "Syntax error",
          "Precision rounding issues",
          "Memory leak",
          "Blocked thread"
        ],
        "answer_index": 1,
        "explanation": "Binary floating point is approximate.",
        "level": 8
      },
      {
        "question": "What is a WeakMap good for?",
        "options": [
          "Primitive keys",
          "Object keys that don't prevent garbage collection",
          "Iteration",
          "JSON serialization"
        ],
        "answer_index": 1,
        "explanation": "WeakMap keys are weakly held.",
        "level": 8
      },
      {
        "question": "What does the Reflect API provide?",
        "options": [
          "DOM reflection",
          "Standardized object operation functions",
          "CSS reflection",
          "Network mirroring"
        ],
        "answer_index": 1,
        "explanation": "Reflect exposes fundamental operations.",
        "level": 8
      },
      {
        "question": "What is a Proxy used for?",
        "options": [
          "HTTP proxy only",
          "Intercepting and customizing object operations",
          "Copying objects",
          "Sorting arrays"
        ],
        "answer_index": 1,
        "explanation": "Proxies wrap objects with traps.",
        "level": 8
      },
      {
        "question": "What happens when you await a non-Promise value?",
        "options": [
          "Throws",
          "It resolves to that value",
          "Returns undefined",
          "Blocks forever"
        ],
        "answer_index": 1,
        "explanation": "await wraps non-promises.",
        "level": 8
      },
      {
        "question": "What is event delegation?",
        "options": [
          "Creating many listeners",
          "Handling events on a parent using bubbling",
          "Removing events",
          "Preventing default"
        ],
        "answer_index": 1,
        "explanation": "One parent handles matching children.",
        "level": 8
      },
      {
        "question": "What is module scope default in ES modules?",
        "options": [
          "Global",
          "Module-local",
          "Function-local only",
          "Block-local only"
        ],
        "answer_index": 1,
        "explanation": "Top-level declarations are module-scoped.",
        "level": 8
      },
      {
        "question": "Why can == be dangerous?",
        "options": [
          "It is slower",
          "Type coercion can produce surprising results",
          "Only works on strings",
          "Throws on null"
        ],
        "answer_index": 1,
        "explanation": "Prefer === for predictable comparison.",
        "level": 8
      },
      {
        "question": "Pitfall of closures inside loops using var?",
        "options": [
          "No pitfall",
          "All callbacks share the same binding",
          "Loop crashes",
          "var is block-scoped"
        ],
        "answer_index": 1,
        "explanation": "var is function-scoped.",
        "level": 9
      },
      {
        "question": "How to deep-clone structured data safely in modern runtimes?",
        "options": [
          "JSON only always works",
          "structuredClone for supported data types",
          "Object.assign",
          "Spread operator"
        ],
        "answer_index": 1,
        "explanation": "structuredClone handles many built-in types.",
        "level": 9
      },
      {
        "question": "What does AbortController help with?",
        "options": [
          "Stopping CSS",
          "Cancelling fetch/async work that supports abort signals",
          "Killing process",
          "Pausing promises"
        ],
        "answer_index": 1,
        "explanation": "Provides cooperative cancellation signal.",
        "level": 9
      },
      {
        "question": "Why is mutating function inputs risky?",
        "options": [
          "Uses more syntax",
          "Creates hidden side effects and shared-state bugs",
          "Always faster",
          "Prevents GC"
        ],
        "answer_index": 1,
        "explanation": "Unexpected mutation makes code hard to reason about.",
        "level": 9
      },
      {
        "question": "Common cause of memory leaks in JS apps?",
        "options": [
          "Local variables",
          "Unremoved listeners/timers/references retaining objects",
          "Using const",
          "Small arrays"
        ],
        "answer_index": 1,
        "explanation": "Retained references prevent GC.",
        "level": 9
      },
      {
        "question": "Microtasks vs rendering timing issue?",
        "options": [
          "No relation",
          "Microtasks drain before rendering; long chains can block paint",
          "Rendering runs before microtasks",
          "Microtasks are macrotasks"
        ],
        "answer_index": 1,
        "explanation": "Promise chains can starve rendering.",
        "level": 9
      },
      {
        "question": "What does Object.hasOwn(obj, key) check?",
        "options": [
          "Prototype chain only",
          "Whether key is an own property",
          "Property value truthiness",
          "Enumerability only"
        ],
        "answer_index": 1,
        "explanation": "Checks own property only.",
        "level": 9
      },
      {
        "question": "Why can Promise.all be bad for partial-success workflows?",
        "options": [
          "It is slow",
          "It rejects whole batch on first rejection",
          "Runs sequentially",
          "Returns strings"
        ],
        "answer_index": 1,
        "explanation": "Use allSettled for per-item outcomes.",
        "level": 9
      },
      {
        "question": "Safe way to handle user-supplied object keys?",
        "options": [
          "Assign to __proto__ directly",
          "Use null-prototype Map/object and validate keys",
          "Use eval",
          "Merge into window"
        ],
        "answer_index": 1,
        "explanation": "Avoid prototype pollution.",
        "level": 9
      },
      {
        "question": "What does queueMicrotask do?",
        "options": [
          "Runs on next macrotask",
          "Schedules a microtask",
          "Runs synchronously",
          "Creates a thread"
        ],
        "answer_index": 1,
        "explanation": "Queues work in microtask queue.",
        "level": 9
      },
      {
        "question": "Async map with await inside: what's the real behavior?",
        "options": [
          "map awaits sequentially",
          "map returns promises immediately; control concurrency explicitly",
          "await is ignored",
          "map becomes synchronous"
        ],
        "answer_index": 1,
        "explanation": "Use Promise.all/allSettled or a limiter.",
        "level": 10
      },
      {
        "question": "A module imports a mutable object and mutates it. Risk?",
        "options": [
          "None",
          "Shared mutable state across importers",
          "Faster code",
          "Automatic immutability"
        ],
        "answer_index": 1,
        "explanation": "ES modules share live bindings/instances.",
        "level": 10
      },
      {
        "question": "Why can JSON.stringify be unsafe for some objects?",
        "options": [
          "Always safe",
          "Throws on circular refs and drops unsupported values",
          "Mutates objects",
          "Sorts keys incorrectly"
        ],
        "answer_index": 1,
        "explanation": "Handle cycles/non-JSON types.",
        "level": 10
      },
      {
        "question": "Issue with using for...in on arrays for data iteration?",
        "options": [
          "Identical to for...of",
          "Iterates keys (incl inherited/non-index) with different semantics",
          "Fastest",
          "Mutates array"
        ],
        "answer_index": 1,
        "explanation": "Use for...of or index loops.",
        "level": 10
      },
      {
        "question": "Pattern to avoid lost updates when async calls update same state?",
        "options": [
          "Last write wins blindly",
          "Functional updates/version checks/serialization",
          "Random delays",
          "Global var"
        ],
        "answer_index": 1,
        "explanation": "Base updates on previous state/version.",
        "level": 10
      },
      {
        "question": "Why is typeof insufficient for robust API type checks?",
        "options": [
          "Works perfectly",
          "Can't distinguish arrays/null/instances precisely",
          "Throws",
          "Is async"
        ],
        "answer_index": 1,
        "explanation": "Combine Array.isArray/instanceof/schema validation.",
        "level": 10
      },
      {
        "question": "Timer drift matters in animations. Better basis than interval count?",
        "options": [
          "Loop count",
          "Elapsed time from performance.now()/timestamps",
          "Random ticks",
          "CPU cycles"
        ],
        "answer_index": 1,
        "explanation": "Use real elapsed time.",
        "level": 10
      },
      {
        "question": "What happens if a Promise is resolved twice?",
        "options": [
          "Both values used",
          "First settlement wins; later calls ignored",
          "Throws always",
          "Loops"
        ],
        "answer_index": 1,
        "explanation": "Promise settlement is one-time.",
        "level": 10
      },
      {
        "question": "Why can heavy synchronous JSON parsing hurt UX?",
        "options": [
          "Uses disk",
          "Blocks the main thread",
          "Triggers CSS reflow only",
          "Invalidates TLS"
        ],
        "answer_index": 1,
        "explanation": "Large sync work delays input/paint.",
        "level": 10
      },
      {
        "question": "When is a Web Worker a good choice?",
        "options": [
          "DOM manipulation",
          "CPU-heavy work that should not block UI thread",
          "Simple string concat",
          "Reading CSS variables"
        ],
        "answer_index": 1,
        "explanation": "Workers run off main thread, no DOM.",
        "level": 10
      }
    ]
  },
  {
    "title": "System Design Fundamentals",
    "description": "100-question system design track split into 10 levels, from easy to hardest.",
    "category": "Engineering",
    "difficulty": "10 Levels",
    "questions": [
      {
        "question": "What is a server?",
        "options": [
          "A CSS file",
          "A computer/program that provides services to clients",
          "A browser tab",
          "A database index"
        ],
        "answer_index": 1,
        "explanation": "Servers respond to client requests.",
        "level": 1
      },
      {
        "question": "What does a database store?",
        "options": [
          "Only images",
          "Structured data",
          "Only logs",
          "Only passwords"
        ],
        "answer_index": 1,
        "explanation": "Databases persist and organize data.",
        "level": 1
      },
      {
        "question": "What is an API?",
        "options": [
          "A UI color",
          "An interface for software components to communicate",
          "A database table",
          "A server rack"
        ],
        "answer_index": 1,
        "explanation": "APIs define how systems exchange data/functionality.",
        "level": 1
      },
      {
        "question": "What does HTTP stand for?",
        "options": [
          "HyperText Transfer Protocol",
          "High Transfer Text Protocol",
          "Hyper Transfer Type Program",
          "Host Text Transfer Process"
        ],
        "answer_index": 0,
        "explanation": "HTTP is the web communication protocol.",
        "level": 1
      },
      {
        "question": "Which component distributes incoming traffic across servers?",
        "options": [
          "Cache",
          "Load balancer",
          "Compiler",
          "Queue"
        ],
        "answer_index": 1,
        "explanation": "Load balancers spread requests.",
        "level": 1
      },
      {
        "question": "What is latency?",
        "options": [
          "Total stored data",
          "Time taken for a request/response",
          "Number of servers",
          "Code size"
        ],
        "answer_index": 1,
        "explanation": "Latency measures delay.",
        "level": 1
      },
      {
        "question": "What is bandwidth?",
        "options": [
          "CPU speed",
          "Maximum data transfer capacity",
          "Disk type",
          "Code quality"
        ],
        "answer_index": 1,
        "explanation": "Bandwidth is transfer capacity over time.",
        "level": 1
      },
      {
        "question": "What is caching?",
        "options": [
          "Deleting data",
          "Storing copies for faster access",
          "Encrypting data",
          "Sorting requests"
        ],
        "answer_index": 1,
        "explanation": "Caches reuse previous results.",
        "level": 1
      },
      {
        "question": "What does SQL stand for?",
        "options": [
          "Structured Query Language",
          "Simple Query Logic",
          "System Queue Language",
          "Server Query Link"
        ],
        "answer_index": 0,
        "explanation": "SQL manages relational data.",
        "level": 1
      },
      {
        "question": "What is a client?",
        "options": [
          "A machine requesting services",
          "A database backup",
          "A network cable",
          "A load balancer"
        ],
        "answer_index": 0,
        "explanation": "Clients initiate requests.",
        "level": 1
      },
      {
        "question": "What is vertical scaling?",
        "options": [
          "Adding more machines",
          "Increasing resources of one machine",
          "Adding caches",
          "Splitting databases"
        ],
        "answer_index": 1,
        "explanation": "Bigger single machine.",
        "level": 2
      },
      {
        "question": "What is horizontal scaling?",
        "options": [
          "Bigger CPU",
          "Adding more machines",
          "Using one disk",
          "Removing replicas"
        ],
        "answer_index": 1,
        "explanation": "Add more instances.",
        "level": 2
      },
      {
        "question": "What is a CDN used for?",
        "options": [
          "Running business logic only",
          "Serving content from edge locations near users",
          "Storing passwords",
          "Replacing DNS"
        ],
        "answer_index": 1,
        "explanation": "CDNs reduce latency.",
        "level": 2
      },
      {
        "question": "What is DNS responsible for?",
        "options": [
          "Encrypting data",
          "Translating domain names to IP addresses",
          "Balancing load",
          "Storing sessions"
        ],
        "answer_index": 1,
        "explanation": "DNS resolves names to IPs.",
        "level": 2
      },
      {
        "question": "What is a relational database?",
        "options": [
          "Stores only files",
          "Stores data in related tables with schemas",
          "Stores only key-value pairs",
          "Stores only logs"
        ],
        "answer_index": 1,
        "explanation": "Relational DBs use tables/rows/relations.",
        "level": 2
      },
      {
        "question": "What is a primary key?",
        "options": [
          "A password",
          "A unique identifier for a row",
          "A foreign server",
          "A cache key only"
        ],
        "answer_index": 1,
        "explanation": "Primary key uniquely identifies a record.",
        "level": 2
      },
      {
        "question": "What does HTTPS add over HTTP?",
        "options": [
          "Compression only",
          "Encryption and integrity via TLS",
          "Faster DNS",
          "Bigger payloads"
        ],
        "answer_index": 1,
        "explanation": "HTTPS protects data in transit.",
        "level": 2
      },
      {
        "question": "What is a log used for?",
        "options": [
          "Styling UI",
          "Recording system events for debugging/monitoring",
          "Replacing databases",
          "Caching images"
        ],
        "answer_index": 1,
        "explanation": "Logs provide observability.",
        "level": 2
      },
      {
        "question": "What is uptime?",
        "options": [
          "Time to deploy",
          "Percentage/time a system is available",
          "Request size",
          "Memory used"
        ],
        "answer_index": 1,
        "explanation": "Uptime measures availability.",
        "level": 2
      },
      {
        "question": "What is a queue?",
        "options": [
          "Random storage",
          "FIFO-style buffer for work/messages",
          "A SQL table only",
          "A DNS record"
        ],
        "answer_index": 1,
        "explanation": "Queues decouple producers/consumers.",
        "level": 2
      },
      {
        "question": "What problem does replication solve?",
        "options": [
          "Spelling errors",
          "Availability and read scaling via copies",
          "CSS bugs",
          "Compiling code"
        ],
        "answer_index": 1,
        "explanation": "Replicas provide redundancy and read scaling.",
        "level": 3
      },
      {
        "question": "What is sharding?",
        "options": [
          "Caching responses",
          "Splitting data across multiple databases/nodes",
          "Compressing logs",
          "Encrypting disks"
        ],
        "answer_index": 1,
        "explanation": "Sharding partitions data.",
        "level": 3
      },
      {
        "question": "What is a cache miss?",
        "options": [
          "Cache found data",
          "Requested data not in cache",
          "Cache deleted",
          "Server crash"
        ],
        "answer_index": 1,
        "explanation": "Miss requires origin fetch.",
        "level": 3
      },
      {
        "question": "What is TTL in caching?",
        "options": [
          "Total transfer limit",
          "Time to live before expiration",
          "Thread task list",
          "Type to load"
        ],
        "answer_index": 1,
        "explanation": "TTL controls validity period.",
        "level": 3
      },
      {
        "question": "What does ACID stand for?",
        "options": [
          "Atomicity, Consistency, Isolation, Durability",
          "Availability, Consistency, Integrity, Durability",
          "Atomicity, Caching, Isolation, Delivery",
          "Access, Control, Identity, Data"
        ],
        "answer_index": 0,
        "explanation": "ACID defines transaction properties.",
        "level": 3
      },
      {
        "question": "What is a foreign key?",
        "options": [
          "A secret key",
          "A field referencing a primary key in another table",
          "A backup key",
          "A cache key"
        ],
        "answer_index": 1,
        "explanation": "Foreign keys enforce relationships.",
        "level": 3
      },
      {
        "question": "What is load average roughly indicating?",
        "options": [
          "Disk size",
          "System work demand over time",
          "Number of users",
          "Network brand"
        ],
        "answer_index": 1,
        "explanation": "Reflects queued/running work.",
        "level": 3
      },
      {
        "question": "Which is a NoSQL database type?",
        "options": [
          "Key-value store",
          "CSS grid",
          "DNS zone",
          "TLS cert"
        ],
        "answer_index": 0,
        "explanation": "NoSQL includes key-value/document/column/graph.",
        "level": 3
      },
      {
        "question": "What is an index in a database?",
        "options": [
          "A table backup",
          "A structure that speeds up lookups",
          "A password hash",
          "A network route"
        ],
        "answer_index": 1,
        "explanation": "Indexes speed reads with write/storage cost.",
        "level": 3
      },
      {
        "question": "What is failover?",
        "options": [
          "Deploying CSS",
          "Switching to standby when primary fails",
          "Scaling images",
          "Deleting logs"
        ],
        "answer_index": 1,
        "explanation": "Failover improves availability.",
        "level": 3
      },
      {
        "question": "What is CAP theorem about?",
        "options": [
          "CSS, API, Performance",
          "Trade-offs among Consistency, Availability, Partition tolerance",
          "Cache, Auth, Proxy",
          "CPU, App, Port"
        ],
        "answer_index": 1,
        "explanation": "Partitioned systems trade C and A.",
        "level": 4
      },
      {
        "question": "What is eventual consistency?",
        "options": [
          "Never consistent",
          "Replicas converge over time",
          "Immediate global consistency always",
          "No replication"
        ],
        "answer_index": 1,
        "explanation": "Reads may be briefly stale.",
        "level": 4
      },
      {
        "question": "What is a reverse proxy?",
        "options": [
          "A client browser",
          "A server that forwards client requests to backend services",
          "A database",
          "A DNS root"
        ],
        "answer_index": 1,
        "explanation": "Handles routing/TLS/caching/auth.",
        "level": 4
      },
      {
        "question": "What is rate limiting?",
        "options": [
          "Speeding up CPUs",
          "Restricting request frequency",
          "Limiting disk size",
          "Reducing image quality"
        ],
        "answer_index": 1,
        "explanation": "Protects from abuse/overload.",
        "level": 4
      },
      {
        "question": "What is a health check endpoint used for?",
        "options": [
          "User login",
          "Determining service readiness/liveness",
          "Storing metrics",
          "Serving images"
        ],
        "answer_index": 1,
        "explanation": "Used by orchestrators/load balancers.",
        "level": 4
      },
      {
        "question": "What is object storage best suited for?",
        "options": [
          "Transactional rows",
          "Large unstructured blobs like images/files",
          "CPU scheduling",
          "DNS"
        ],
        "answer_index": 1,
        "explanation": "Good for files/media.",
        "level": 4
      },
      {
        "question": "What does idempotent operation mean?",
        "options": [
          "Always fails",
          "Same repeated request has same effect as once",
          "Runs only async",
          "Needs a queue"
        ],
        "answer_index": 1,
        "explanation": "Makes retries safe.",
        "level": 4
      },
      {
        "question": "What is a message broker?",
        "options": [
          "A UI component",
          "Middleware that routes messages between producers/consumers",
          "A SQL index",
          "A firewall"
        ],
        "answer_index": 1,
        "explanation": "Manages queued/pub-sub messaging.",
        "level": 4
      },
      {
        "question": "What is read replica lag?",
        "options": [
          "CPU delay",
          "Delay before replica reflects primary writes",
          "Network cable length",
          "Cache TTL"
        ],
        "answer_index": 1,
        "explanation": "Async replication can be stale.",
        "level": 4
      },
      {
        "question": "Why use connection pooling?",
        "options": [
          "To add more CSS",
          "To reuse DB connections and reduce overhead",
          "To store images",
          "To avoid indexes"
        ],
        "answer_index": 1,
        "explanation": "Connection creation is expensive.",
        "level": 4
      },
      {
        "question": "What is a circuit breaker pattern?",
        "options": [
          "An electrical switch",
          "Stop calls to a failing dependency temporarily",
          "A load balancer",
          "A cache"
        ],
        "answer_index": 1,
        "explanation": "Prevents cascading failures.",
        "level": 5
      },
      {
        "question": "What is backpressure?",
        "options": [
          "DB backup",
          "Signaling producers to slow down when consumers overloaded",
          "Compression",
          "TLS handshake"
        ],
        "answer_index": 1,
        "explanation": "Protects from unbounded overload.",
        "level": 5
      },
      {
        "question": "What is the purpose of a write-ahead log (WAL)?",
        "options": [
          "UI logging",
          "Durable record of changes before applying them",
          "Image optimization",
          "Routing"
        ],
        "answer_index": 1,
        "explanation": "Supports crash recovery/durability.",
        "level": 5
      },
      {
        "question": "What is denormalization?",
        "options": [
          "Removing all indexes",
          "Adding redundant data to speed reads",
          "Encrypting tables",
          "Normalizing CSS"
        ],
        "answer_index": 1,
        "explanation": "Trades storage/consistency for read speed.",
        "level": 5
      },
      {
        "question": "What is a hot partition/shard?",
        "options": [
          "A warm cache",
          "A shard receiving disproportionate traffic",
          "A backup disk",
          "A fast CDN"
        ],
        "answer_index": 1,
        "explanation": "Skew overloads one partition.",
        "level": 5
      },
      {
        "question": "Which is a good use case for Redis?",
        "options": [
          "Primary archival storage",
          "Low-latency cache/session/rate-limit data",
          "Video transcoding",
          "DNS hosting"
        ],
        "answer_index": 1,
        "explanation": "Redis is fast in-memory store.",
        "level": 5
      },
      {
        "question": "What is optimistic locking?",
        "options": [
          "Locking everything first",
          "Detecting conflicts at write time using versions/timestamps",
          "No concurrency control",
          "Client-only validation"
        ],
        "answer_index": 1,
        "explanation": "Avoids heavy locks; handles conflicts.",
        "level": 5
      },
      {
        "question": "What is pessimistic locking?",
        "options": [
          "Assuming success",
          "Locking resources before modification",
          "Ignoring conflicts",
          "Using caches only"
        ],
        "answer_index": 1,
        "explanation": "Prevents concurrent conflicting writes.",
        "level": 5
      },
      {
        "question": "What is a dead-letter queue?",
        "options": [
          "A deleted DB",
          "Queue for messages that cannot be processed successfully",
          "A priority queue only",
          "A log file"
        ],
        "answer_index": 1,
        "explanation": "Isolates problematic messages.",
        "level": 5
      },
      {
        "question": "What does observability usually include?",
        "options": [
          "Only logs",
          "Logs, metrics and traces",
          "Only CPU graphs",
          "Only alerts"
        ],
        "answer_index": 1,
        "explanation": "Three pillars of observability.",
        "level": 5
      },
      {
        "question": "What is tail latency (p99) important for?",
        "options": [
          "Average color choice",
          "Understanding worst-case user experience",
          "Disk formatting",
          "CSS specificity"
        ],
        "answer_index": 1,
        "explanation": "High percentiles reveal slow experiences.",
        "level": 6
      },
      {
        "question": "What is cache stampede?",
        "options": [
          "Cache warming",
          "Many requests miss cache simultaneously and overload origin",
          "Cache hit",
          "Disk failure"
        ],
        "answer_index": 1,
        "explanation": "Hot key expiry causes herd.",
        "level": 6
      },
      {
        "question": "One mitigation for cache stampede is:",
        "options": [
          "Disable cache",
          "Request coalescing/singleflight or jittered TTL",
          "Bigger fonts",
          "More DNS records"
        ],
        "answer_index": 1,
        "explanation": "Coalescing/jitter reduce synchronized misses.",
        "level": 6
      },
      {
        "question": "What is leader election?",
        "options": [
          "Choosing a frontend framework",
          "Selecting one node to coordinate work",
          "Voting users",
          "Picking a DB index"
        ],
        "answer_index": 1,
        "explanation": "Distributed coordination needs a leader.",
        "level": 6
      },
      {
        "question": "What is quorum in replicated systems?",
        "options": [
          "All users online",
          "Minimum number of nodes required for an operation",
          "A cache size",
          "A queue depth"
        ],
        "answer_index": 1,
        "explanation": "Quorums balance consistency/availability.",
        "level": 6
      },
      {
        "question": "What is a bloom filter good for?",
        "options": [
          "Exact counts",
          "Probabilistic set membership with false positives",
          "Sorting",
          "Encryption"
        ],
        "answer_index": 1,
        "explanation": "Space-efficient maybe/definitely-not checks.",
        "level": 6
      },
      {
        "question": "Why use exponential backoff on retries?",
        "options": [
          "To retry faster",
          "To reduce synchronized load during failures",
          "To avoid logs",
          "To skip errors"
        ],
        "answer_index": 1,
        "explanation": "Spreads retries over time.",
        "level": 6
      },
      {
        "question": "What is data partitioning by time useful for?",
        "options": [
          "CSS loading",
          "Efficient retention and queries for time-series/log data",
          "Password hashing",
          "Image cropping"
        ],
        "answer_index": 1,
        "explanation": "Time partitions simplify pruning.",
        "level": 6
      },
      {
        "question": "What is a saga pattern?",
        "options": [
          "A CSS animation",
          "Coordinating distributed transactions via compensating steps",
          "A DB index",
          "A cache policy"
        ],
        "answer_index": 1,
        "explanation": "Sagas handle multi-service workflows.",
        "level": 6
      },
      {
        "question": "What is fan-out?",
        "options": [
          "Cooling servers",
          "Delivering one event/message to many recipients",
          "Database backup",
          "Load shedding"
        ],
        "answer_index": 1,
        "explanation": "Common in feeds/notifications.",
        "level": 6
      },
      {
        "question": "Difference between throughput and latency?",
        "options": [
          "Same metric",
          "Throughput is work/time; latency is time per request",
          "Latency bigger always",
          "Throughput only network"
        ],
        "answer_index": 1,
        "explanation": "Different performance dimensions.",
        "level": 7
      },
      {
        "question": "What is load shedding?",
        "options": [
          "Adding servers",
          "Intentionally dropping/limiting work to protect system",
          "Caching everything",
          "Deleting database"
        ],
        "answer_index": 1,
        "explanation": "Protects core availability.",
        "level": 7
      },
      {
        "question": "What is a sticky session?",
        "options": [
          "Encrypted session",
          "Routing a user to the same backend instance",
          "A long cookie",
          "A cached SQL query"
        ],
        "answer_index": 1,
        "explanation": "Can simplify state but hurts balancing.",
        "level": 7
      },
      {
        "question": "Why prefer stateless services behind load balancers?",
        "options": [
          "Use more memory",
          "Any instance can handle requests, easing scaling/failover",
          "Avoid databases",
          "Require sticky sessions"
        ],
        "answer_index": 1,
        "explanation": "Statelessness simplifies scaling.",
        "level": 7
      },
      {
        "question": "What is write amplification?",
        "options": [
          "Louder disks",
          "One logical write causing multiple physical writes",
          "Faster writes",
          "Duplicate APIs"
        ],
        "answer_index": 1,
        "explanation": "Impacts SSD life/perf.",
        "level": 7
      },
      {
        "question": "What is a materialized view?",
        "options": [
          "A UI view",
          "Precomputed query result stored for fast reads",
          "A log file",
          "A cache header"
        ],
        "answer_index": 1,
        "explanation": "Trades freshness/storage for speed.",
        "level": 7
      },
      {
        "question": "What does consistency level in distributed DBs control?",
        "options": [
          "CSS consistency",
          "How many replicas must acknowledge/read for an operation",
          "Disk size",
          "Thread count"
        ],
        "answer_index": 1,
        "explanation": "Tunes freshness vs latency/availability.",
        "level": 7
      },
      {
        "question": "What is split-brain?",
        "options": [
          "A UI bug",
          "Two partitions both acting as primary",
          "A slow query",
          "A cache miss"
        ],
        "answer_index": 1,
        "explanation": "Can cause conflicting writes.",
        "level": 7
      },
      {
        "question": "Why use heartbeats in distributed systems?",
        "options": [
          "User engagement",
          "Detect node liveness/failure",
          "Encrypt traffic",
          "Compress data"
        ],
        "answer_index": 1,
        "explanation": "Supports failure detection.",
        "level": 7
      },
      {
        "question": "What is a poisoned message?",
        "options": [
          "Encrypted message",
          "A message that repeatedly fails processing",
          "A fast message",
          "A duplicate index"
        ],
        "answer_index": 1,
        "explanation": "Can block consumers without DLQ.",
        "level": 7
      },
      {
        "question": "What is the thundering herd problem?",
        "options": [
          "Too many logs",
          "Many clients retry/wake simultaneously causing spikes",
          "Slow disk",
          "Bad CSS"
        ],
        "answer_index": 1,
        "explanation": "Synchronized retries overwhelm systems.",
        "level": 8
      },
      {
        "question": "Which technique helps with thundering herd retries?",
        "options": [
          "Immediate infinite retries",
          "Jittered exponential backoff",
          "No timeouts",
          "Bigger payloads"
        ],
        "answer_index": 1,
        "explanation": "Jitter spreads retries.",
        "level": 8
      },
      {
        "question": "What is read-after-write consistency?",
        "options": [
          "Reads always stale",
          "A user sees their own writes immediately",
          "Writes blocked",
          "No replication"
        ],
        "answer_index": 1,
        "explanation": "Important for user-facing correctness.",
        "level": 8
      },
      {
        "question": "How can you achieve read-after-write in replica setups?",
        "options": [
          "Read random replica always",
          "Read leader/sticky replica or use version tokens",
          "Disable writes",
          "Use CDN only"
        ],
        "answer_index": 1,
        "explanation": "Route reads to fresh source.",
        "level": 8
      },
      {
        "question": "What is a compensating transaction?",
        "options": [
          "A refund in UI only",
          "An action that undoes effects of a previous step",
          "A DB index",
          "A cache clear"
        ],
        "answer_index": 1,
        "explanation": "Used in sagas.",
        "level": 8
      },
      {
        "question": "Why are distributed transactions hard?",
        "options": [
          "Too much CSS",
          "Network partitions/failures/latency make atomic coordination expensive",
          "SQL is slow",
          "No APIs exist"
        ],
        "answer_index": 1,
        "explanation": "Coordination has failure/perf costs.",
        "level": 8
      },
      {
        "question": "What is exactly-once delivery in practice?",
        "options": [
          "Easy and default",
          "Usually approximated via at-least-once plus idempotency",
          "Impossible to care about",
          "Only for UDP"
        ],
        "answer_index": 1,
        "explanation": "Idempotent consumers are practical.",
        "level": 8
      },
      {
        "question": "What is schema migration risk in rolling deploys?",
        "options": [
          "No risk",
          "Old and new code may read/write incompatible schemas",
          "Only CSS breaks",
          "Indexes vanish"
        ],
        "answer_index": 1,
        "explanation": "Use compatible phased migrations.",
        "level": 8
      },
      {
        "question": "What is a feature flag's operational benefit?",
        "options": [
          "Bigger bundle",
          "Decouple deploy from release and enable quick rollback",
          "Faster SQL",
          "More servers"
        ],
        "answer_index": 1,
        "explanation": "Reduces rollout risk.",
        "level": 8
      },
      {
        "question": "What is cardinality in metrics labels?",
        "options": [
          "Chart color",
          "Number of unique label combinations",
          "CPU count",
          "Node age"
        ],
        "answer_index": 1,
        "explanation": "High cardinality explodes metrics cost.",
        "level": 8
      },
      {
        "question": "Global counter gets hotspot writes on one key. Best mitigation?",
        "options": [
          "Bigger single row lock",
          "Shard counter keys and aggregate",
          "Disable writes",
          "Use DNS"
        ],
        "answer_index": 1,
        "explanation": "Sharded counters distribute load.",
        "level": 9
      },
      {
        "question": "Why is clock skew dangerous for distributed ordering?",
        "options": [
          "Breaks CSS",
          "Wall-clock timestamps may misorder events across nodes",
          "Uses memory",
          "Blocks GC"
        ],
        "answer_index": 1,
        "explanation": "Use logical clocks/sequences.",
        "level": 9
      },
      {
        "question": "What is the purpose of a lease in distributed systems?",
        "options": [
          "Billing",
          "Time-bounded ownership to tolerate failures",
          "Permanent lock",
          "File compression"
        ],
        "answer_index": 1,
        "explanation": "Leases expire safely.",
        "level": 9
      },
      {
        "question": "How protect against retry storms after an outage?",
        "options": [
          "Retry instantly",
          "Circuit breakers, backoff+jitter, and load shedding",
          "Remove timeouts",
          "Increase payload size"
        ],
        "answer_index": 1,
        "explanation": "Layered protections.",
        "level": 9
      },
      {
        "question": "Good strategy for large file uploads?",
        "options": [
          "Single huge POST no resume",
          "Chunked/multipart upload with resumability and checksums",
          "Store in DB row",
          "Base64 in JSON always"
        ],
        "answer_index": 1,
        "explanation": "Chunking improves reliability.",
        "level": 9
      },
      {
        "question": "What is the N+1 query problem?",
        "options": [
          "One query too many indexes",
          "One query for list then one per item causing many queries",
          "A cache miss",
          "A DNS issue"
        ],
        "answer_index": 1,
        "explanation": "Batch/joins reduce query count.",
        "level": 9
      },
      {
        "question": "Why is multi-region active-active hard?",
        "options": [
          "More CSS",
          "Conflict resolution, latency, and data consistency across regions",
          "Too many images",
          "No load balancers"
        ],
        "answer_index": 1,
        "explanation": "Concurrent writes need conflict rules.",
        "level": 9
      },
      {
        "question": "What is a watermark in stream processing?",
        "options": [
          "Image logo",
          "A progress marker for event-time completeness",
          "A DB index",
          "A cache key"
        ],
        "answer_index": 1,
        "explanation": "Helps handle late events.",
        "level": 9
      },
      {
        "question": "What does backfill mean in data pipelines?",
        "options": [
          "Refill cache",
          "Reprocessing historical data for new logic/schema",
          "Deleting logs",
          "Scaling down"
        ],
        "answer_index": 1,
        "explanation": "Recompute past data.",
        "level": 9
      },
      {
        "question": "Why enforce quotas per tenant?",
        "options": [
          "UI polish",
          "Prevent noisy-neighbor resource exhaustion",
          "Faster CSS",
          "Better fonts"
        ],
        "answer_index": 1,
        "explanation": "Quotas isolate tenants.",
        "level": 9
      },
      {
        "question": "Designing an idempotent payment API: which is essential?",
        "options": [
          "Client-only dedupe",
          "Idempotency key persisted with operation result/state",
          "No retries",
          "Only GET requests"
        ],
        "answer_index": 1,
        "explanation": "Server-side dedupe makes retries safe.",
        "level": 10
      },
      {
        "question": "A feed shows duplicate posts after retries. Most robust fix?",
        "options": [
          "Hide duplicates in CSS",
          "Idempotent write keys + unique constraints + dedupe",
          "Longer timeout only",
          "Disable retries"
        ],
        "answer_index": 1,
        "explanation": "Make writes safe at storage layer.",
        "level": 10
      },
      {
        "question": "Need strong consistency for inventory decrement. Best approach?",
        "options": [
          "Eventual cache only",
          "Atomic conditional update/transaction with conflict checks",
          "Client-side check only",
          "Async overwrite"
        ],
        "answer_index": 1,
        "explanation": "Atomic DB ops prevent oversell.",
        "level": 10
      },
      {
        "question": "Global users see stale profile after update due to replicas. Best user-safe fix?",
        "options": [
          "Ignore",
          "Read-your-writes routing or versioned reads",
          "Cache forever",
          "Random replica"
        ],
        "answer_index": 1,
        "explanation": "Ensure requester sees own write.",
        "level": 10
      },
      {
        "question": "Queue consumer slow and backlog grows. Which is NOT a safe blind fix?",
        "options": [
          "Scale consumers",
          "Increase visibility timeout thoughtfully",
          "Drop messages without audit/DLQ",
          "Optimize processing/idempotency"
        ],
        "answer_index": 2,
        "explanation": "Silent drops lose data.",
        "level": 10
      },
      {
        "question": "For a multi-tenant system, which isolation failure is most severe?",
        "options": [
          "Different font sizes",
          "Cross-tenant data access",
          "Slower dashboard",
          "Different themes"
        ],
        "answer_index": 1,
        "explanation": "Data leakage is critical.",
        "level": 10
      },
      {
        "question": "When migrating a hot table schema, safest pattern is usually:",
        "options": [
          "Big bang rename in place",
          "Expand/dual-write/backfill/contract in compatible steps",
          "Drop and recreate",
          "Manual edits in prod"
        ],
        "answer_index": 1,
        "explanation": "Phased compatible migrations reduce risk.",
        "level": 10
      },
      {
        "question": "A distributed lock uses clocks; clocks jump backward. Risk?",
        "options": [
          "No risk",
          "Lock expiry/ordering can break mutual exclusion",
          "Faster locks",
          "Better consistency"
        ],
        "answer_index": 1,
        "explanation": "Time-based correctness is fragile.",
        "level": 10
      },
      {
        "question": "To prevent cascading failure from a slow dependency, combine:",
        "options": [
          "Retries only",
          "Timeouts + circuit breaker + bulkheads + fallback",
          "Bigger cache only",
          "More threads only"
        ],
        "answer_index": 1,
        "explanation": "Layered resilience limits blast radius.",
        "level": 10
      },
      {
        "question": "You must design audit logs for security actions. Most important property?",
        "options": [
          "Editable by admins easily",
          "Tamper-evident, append-only, access-controlled records",
          "Stored in browser",
          "Random retention"
        ],
        "answer_index": 1,
        "explanation": "Audit logs must be trustworthy.",
        "level": 10
      }
    ]
  }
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

  // Migration: add level column for quiz questions (1-10). Existing rows default to 1.
  const questionCols = db.prepare("PRAGMA table_info(questions)").all() as { name: string }[];
  if (!questionCols.some((c) => c.name === "level")) {
    db.exec("ALTER TABLE questions ADD COLUMN level INTEGER NOT NULL DEFAULT 1");
  }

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
        "INSERT INTO questions (quiz_id, question, options_json, answer_index, explanation, level) VALUES (?, ?, ?, ?, ?, ?)",
      );
      const updateQuestion = db.prepare(
        "UPDATE questions SET options_json = ?, answer_index = ?, explanation = ?, level = ? WHERE quiz_id = ? AND question = ?",
      );
      const getQuiz = db.prepare("SELECT id FROM quizzes WHERE title = ?");
      const getQuestions = db.prepare("SELECT question FROM questions WHERE quiz_id = ?");
      const deleteMissing = db.prepare(
        "DELETE FROM questions WHERE quiz_id = ? AND question NOT IN (SELECT value FROM json_each(?))",
      );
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
          const level = (question as { level?: number }).level ?? 1;
          if (existing.has(question.question)) {
            updateQuestion.run(
              JSON.stringify(question.options),
              question.answer_index,
              question.explanation,
              level,
              row.id,
              question.question,
            );
            continue;
          }
          insertQuestion.run(
            row.id,
            question.question,
            JSON.stringify(question.options),
            question.answer_index,
            question.explanation,
            level,
          );
        }
        deleteMissing.run(row.id, JSON.stringify(quiz.questions.map((q) => q.question)));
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
