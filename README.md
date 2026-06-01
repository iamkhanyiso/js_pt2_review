# JavaScript Part 2 Review — Session Files
**Life Choices Academy | YouthCode Off-Site | Cohort 2, 2026**

> **Important:** These files are for review and learning purposes only. They are not answer keys. The worked examples are there to help you understand how each concept works and why. The trainee tasks are yours to attempt independently. Sitting with a problem, making mistakes, and working through them is how learning happens. Use these files to deepen your understanding, not to skip the thinking.

---

## About This Session

**Session:** JavaScript Part 2 Review
**Facilitator:** Khanyiso Haman

This session revisits the core concepts from Week 7 of Course 1. It builds directly on what was covered in JavaScript Part 1 and introduces the most important shift in modern JavaScript development: writing code that does not block.

By the end of this session you should be able to explain what asynchronous JavaScript is, why it exists, and use Promises, async/await, and the fetch API to write code that communicates with external services.

---

## Requirements

- **Node.js 18 or higher** — required for the built-in `fetch` API (no packages to install)
- **Internet access** — required for the fetch and async/await sections in `block2_async_and_promises.js` and `devpulse_async.js`
- No additional npm packages are needed. All three files run as-is.

Check your Node.js version before the session:

```bash
node --version
```

If the version is below 18, download the latest LTS from [https://nodejs.org](https://nodejs.org).

---

## Running the Files

Each file is run independently from your terminal. Navigate to the folder where the files are saved, then use the commands below.

```bash
node block1_recap.js
node block2_async_and_promises.js
node devpulse_async.js
```

All output appears in the terminal. No browser is needed.

---

## File Breakdown

### `block1_recap.js` — Recap: Functions, Objects, and Error Handling

**Aim:** To reconnect with the foundations before moving into async concepts. Functions, objects, and error handling are the building blocks that async code is written on top of. If these feel uncertain, the async section will feel harder than it needs to. This block gives you a quick, professional context for each concept.

**What it covers:**

| Topic | Worked Example | Trainee Task |
|---|---|---|
| Functions | `getDaysRemaining()` calculates sprint deadline countdowns | Write a function that formats a job title |
| Objects | `candidateProfile` models a recruitment platform profile with a `getSummary()` method | Build a `supportTicket` object with a status method |
| Error Handling | `loadConfig()` parses a JSON config string with `try/catch/finally` | Write a `safeDivide()` function that throws on division by zero |

**How this technology is used in the real world:**

Functions are the most fundamental tool in every codebase. In production applications, they handle everything from formatting data for display to triggering background jobs. Objects are used to model real entities: a user, a product, a booking, a transaction. Error handling is not optional in professional code — any time your application reads from a file, calls an API, or processes user input, something can go wrong. Catching those errors cleanly is the difference between an app that fails silently with a useful message and one that crashes with a stack trace in your user's face.

---

### `block2_async_and_promises.js` — Async and Promises

**Aim:** This is the main block of the session. It takes you through the full progression of how JavaScript handles asynchronous operations, from the earliest approach (callbacks) through to the modern standard (async/await). Each section builds on the one before it. Do not skip ahead — understanding why each approach exists makes the next one make more sense.

**What it covers:**

| Section | Topic | Worked Example |
|---|---|---|
| 1 | Synchronous vs Asynchronous | `setTimeout` to schedule a system status check without blocking the dashboard load |
| 2 | Callback Functions | `validateEmail()` — a form validation function that calls different callbacks on success and failure |
| 3 | Promises | `checkDeploymentEnvironment()` — checks if a deployment target is ready, resolves or rejects after a simulated delay |
| 4 | Promise Chaining | Fetch a support ticket, then use its data to fetch the assigned developer profile |
| 5 | fetch API | Retrieve a blog post from JSONPlaceholder and display its fields |
| 6 | async/await | `fetchUserTaskSummary()` — retrieves all tasks for a user and logs a completion summary |

**How this technology is used in the real world:**

Almost everything a modern web application does is asynchronous. When you open a banking app and your balance loads, that is an async fetch call to a server. When you book a flight and the page waits for confirmation, that is a Promise resolving or rejecting. When you submit a form and the page shows "processing", that is a callback or async function running in the background.

Before async/await existed, developers used callbacks for everything — which led to deeply nested, hard-to-read code. Promises were introduced to flatten that structure. async/await was introduced later as a cleaner syntax that makes asynchronous code read like synchronous code, which is far easier to reason about and debug.

The `fetch` API is the standard tool for making HTTP requests in JavaScript. Every time your frontend application needs to talk to a backend server or a third-party API, fetch (or a wrapper around it) is what makes that happen.

**Note on the fetch sections:** Sections 5 and 6 make live calls to [JSONPlaceholder](https://jsonplaceholder.typicode.com), a free mock API used for development practice. You need an active internet connection for these sections to return data.

---

### `devpulse_async.js` — DevPulse: Async Edition (Session Capstone)

**Aim:** This is the session closer. It takes everything covered in this session — Promises, async/await, fetch, error handling, and function composition — and applies it in a single, realistic scenario. DevPulse has been with us since JavaScript Part 1. Previously it processed hard-coded local data. In this version, it connects to an external API, retrieves live data, and generates a formatted report. This is how real applications are built.

**What it covers:**

- `fetchDeveloperProfile()` — an async function that fetches a user profile from an API and throws a descriptive error if the request fails
- `fetchDeveloperActivity()` — uses `Promise.all` to fetch two endpoints simultaneously (posts and todos), then maps the data to DevPulse's activity model
- `computeScore()` — calculates a DevPulse score from the retrieved activity data
- `renderReport()` — formats and displays the full report with ANSI colour coding, an ASCII progress bar, a status label, and a closing line
- `runDevPulse()` — the main orchestrator, written as an async function with a single try/catch that handles any failure anywhere in the chain

**How this technology is used in the real world:**

This file models a pattern that appears in almost every real-world application: fetch data from one or more external sources, transform it, and display it in a useful format. GitHub does this when it builds your profile. LinkedIn does this when it loads your feed. Any dashboard — analytics, sales, HR, developer activity — does exactly this.

`Promise.all` is particularly important in production code. Instead of fetching two pieces of data one after the other (slower), it sends both requests at the same time and waits for both to complete (faster). When you are building applications that rely on multiple API calls, this pattern directly affects how fast your app feels to users.

The structured error handling in `runDevPulse()` mirrors what professional teams call a "service layer" — a single point of entry that manages data retrieval and fails gracefully when something goes wrong, rather than letting an unhandled error crash the programme.

**To try a different profile:** Change the number in `runDevPulse(3)` on the last line to any number between 1 and 10.

---

## JSONPlaceholder — The Mock API Used in This Session

[https://jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com)

JSONPlaceholder is a free, public REST API used for testing and prototyping. It requires no account, no authentication, and no setup. It returns realistic-looking JSON data across several endpoints.

Endpoints used in this session:

| Endpoint | What it returns |
|---|---|
| `/posts/5` | A single blog post object |
| `/posts?userId=3` | All posts by user 3 (mapped to commits in DevPulse) |
| `/todos?userId=3` | All tasks assigned to user 3 (mapped to DevPulse task metrics) |
| `/users/3` | A full user profile including name, email, company, and address |

In a real project, you would replace these endpoints with your own backend API, a third-party service like a weather API or payments provider, or a database-connected REST server you have built yourself.

---

## DevPulse Continuity

DevPulse is a fictional developer activity tracker that has been running across all JavaScript review sessions. Here is how it has evolved:

| Session | DevPulse Version | What it did |
|---|---|---|
| JavaScript Part 1 | Local data | Processed hard-coded developer stats and generated a formatted report |
| JavaScript Part 2 (this session) | API-connected | Fetches live data from a remote API, maps it to the DevPulse model, and renders the same report format |

This progression mirrors how real applications grow. You start with local data to get the logic right, then connect it to real data sources once the structure is solid.

---

*Life Choices Academy | YouthCode Off-Site Programme | 2026*
*Content is subject to change.*
