// ============================================================
// LIFE CHOICES ACADEMY | YouthCode Off-Site | Cohort 2, 2026
// JavaScript Part 2 Review | DevPulse Async Capstone
// Session closer — tying together async/await, Promises,
// fetch, and error handling in a real-world scenario
// Facilitator: Khanyiso Haman
// Date: Monday, 1 June 2026 | 10:00 AM
// Run: node devpulse_async.js
//
// NOTE: This file uses the built-in fetch API.
// Node.js 18 or higher is required. No additional packages needed.
// ============================================================

// ── DEVPULSE: ASYNC EDITION ──────────────────────────────────
//
// Previously, DevPulse processed a developer's activity
// from local hard-coded data. In the real world, that data
// would live on a server and be retrieved on demand.
//
// In this session, DevPulse fetches a developer profile
// from a remote API, retrieves their recent activity,
// and generates a live developer report.
//
// Data source: JSONPlaceholder (https://jsonplaceholder.typicode.com)
// We map their mock data onto DevPulse's reporting model.
// ─────────────────────────────────────────────────────────────


// ── ANSI COLOUR CODES ────────────────────────────────────────
// DevPulse brand colours applied through terminal colour codes

const colour = {
  purple: "\x1b[35m",
  cyan: "\x1b[36m",
  green: "\x1b[92m",
  yellow: "\x1b[33m",
  red: "\x1b[91m",
  bold: "\x1b[1m",
  reset: "\x1b[0m",
};


// ── UTILITY: ASCII PROGRESS BAR ─────────────────────────────
// Reused from previous DevPulse sessions
// Generates a visual bar based on a score out of 100

const buildProgressBar = (score) => {
  const filled = Math.round(score / 5);   // 20 segments total
  const empty = 20 - filled;
  const bar = "█".repeat(filled) + "░".repeat(empty);
  return `[${bar}] ${score}%`;
};


// ── UTILITY: STATUS LABEL ────────────────────────────────────
// Maps a numeric score to a DevPulse status message

const getStatusLabel = (score) => {
  if (score >= 90) return { label: "On Fire", col: colour.red };
  if (score >= 75) return { label: "Strong Performance", col: colour.green };
  if (score >= 60) return { label: "Good Progress", col: colour.cyan };
  if (score >= 45) return { label: "Getting There", col: colour.yellow };
  return { label: "Keep Going", col: colour.reset };
};


// ── STEP 1: FETCH DEVELOPER PROFILE ─────────────────────────
// Returns a Promise that resolves with the user profile object

const fetchDeveloperProfile = async (userId) => {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/users/${userId}`
  );

  // If the server responded with an error status, throw explicitly
  if (!response.ok) {
    throw new Error(`Profile not found for user ID ${userId} (HTTP ${response.status})`);
  }

  // Parse and return the profile object
  const profile = await response.json();
  return profile;
};


// ── STEP 2: FETCH RECENT ACTIVITY ───────────────────────────
// Retrieves the developer's posts and maps them to DevPulse activity
// Returns an object summarising their activity metrics

const fetchDeveloperActivity = async (userId) => {
  const [postsResponse, todosResponse] = await Promise.all([
    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`),
    fetch(`https://jsonplaceholder.typicode.com/todos?userId=${userId}`),
  ]);

  // Parse both responses in parallel
  const posts = await postsResponse.json();
  const todos = await todosResponse.json();

  // Map API data onto DevPulse's activity model
  const commits = posts.length;              // posts treated as commits
  const tasksTotal = todos.length;
  const tasksCompleted = todos.filter((t) => t.completed).length;
  const completionRate = Math.round((tasksCompleted / tasksTotal) * 100);

  return { commits, tasksTotal, tasksCompleted, completionRate };
};


// ── STEP 3: COMPUTE DEVPULSE SCORE ──────────────────────────
// Combines commit count and task completion into a single score
// Commit score: capped at 50 points (each commit = 5 pts up to 10)
// Completion score: 50 points based on task completion rate

const computeScore = (activity) => {
  const commitScore = Math.min(activity.commits * 5, 50);
  const completionScore = Math.round(activity.completionRate * 0.5);
  return commitScore + completionScore;
};


// ── STEP 4: RENDER THE DEVPULSE REPORT ──────────────────────
// Takes a profile and activity object and prints the full report

const renderReport = (profile, activity) => {
  const score = computeScore(activity);
  const status = getStatusLabel(score);
  const bar = buildProgressBar(score);

  // Closing lines rotate based on score bracket
  const closingLines = [
    "Every commit counts. Keep shipping.",
    "Progress is not always loud. Keep building.",
    "The best developers never stop learning.",
    "Consistency is the foundation of excellence.",
    "You are closer than you think.",
  ];
  const closing = closingLines[Math.floor(score / 20)];

  // Print the DevPulse report header
  console.log(`\n${colour.purple}${colour.bold}╔══════════════════════════════════════════╗${colour.reset}`);
  console.log(`${colour.purple}${colour.bold}  DEVPULSE | ASYNC DEVELOPER REPORT        ${colour.reset}`);
  console.log(`${colour.purple}${colour.bold}╚══════════════════════════════════════════╝${colour.reset}`);

  // Developer identity block
  console.log(`\n${colour.cyan}${colour.bold}Developer      :${colour.reset} ${profile.name}`);
  console.log(`${colour.cyan}${colour.bold}Username       :${colour.reset} @${profile.username}`);
  console.log(`${colour.cyan}${colour.bold}Organisation   :${colour.reset} ${profile.company.name}`);
  console.log(`${colour.cyan}${colour.bold}Contact        :${colour.reset} ${profile.email}`);

  // Activity metrics block
  console.log(`\n${colour.green}${colour.bold}── Activity Metrics ─────────────────────────${colour.reset}`);
  console.log(`  Commits logged   : ${activity.commits}`);
  console.log(`  Tasks total      : ${activity.tasksTotal}`);
  console.log(`  Tasks completed  : ${activity.tasksCompleted}`);
  console.log(`  Completion rate  : ${activity.completionRate}%`);

  // Score block
  console.log(`\n${colour.green}${colour.bold}── DevPulse Score ───────────────────────────${colour.reset}`);
  console.log(`  Score  : ${score}/100`);
  console.log(`  ${bar}`);

  // Status block
  console.log(`\n${colour.bold}  Status: ${status.col}${status.label}${colour.reset}`);

  // Closing line
  console.log(`\n${colour.purple}  "${closing}"${colour.reset}`);
  console.log(`\n${colour.purple}${colour.bold}══════════════════════════════════════════════${colour.reset}\n`);
};


// ── MAIN: ORCHESTRATE THE FULL FLOW ─────────────────────────
// This is the entry point for DevPulse Async.
// It coordinates the fetch calls, score computation, and rendering.
// All errors are handled in one place with a clear message.

const runDevPulse = async (userId) => {
  try {
    console.log(`\n${colour.cyan}Connecting to DevPulse API...${colour.reset}`);
    console.log(`${colour.cyan}Fetching profile for user ID: ${userId}${colour.reset}`);

    // Step 1: Fetch the developer profile
    const profile = await fetchDeveloperProfile(userId);
    console.log(`${colour.green}Profile loaded: ${profile.name}${colour.reset}`);

    // Step 2: Fetch activity data (posts and todos run in parallel)
    console.log(`${colour.cyan}Retrieving activity data...${colour.reset}`);
    const activity = await fetchDeveloperActivity(userId);
    console.log(`${colour.green}Activity data loaded.${colour.reset}`);

    // Step 3 and 4 happen inside renderReport
    renderReport(profile, activity);

  } catch (error) {
    // If any fetch or parse step fails, this catches it cleanly
    console.error(`\n${colour.red}DevPulse Error: ${error.message}${colour.reset}`);
    console.error(`${colour.yellow}Check your internet connection and try again.${colour.reset}\n`);
  }
};

// Run the report for user ID 3
// Change this number (1 to 10) to retrieve a different developer
runDevPulse(3);
