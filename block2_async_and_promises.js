// ============================================================
// LIFE CHOICES ACADEMY | YouthCode Off-Site | Cohort 2, 2026
// JavaScript Part 2 Review | Block 2: Async and Promises
// Topics: setTimeout, Callbacks, Promises, Chaining,
//         fetch API, async/await
// Facilitator: Khanyiso Haman
// Date: Monday, 1 June 2026 | 10:00 AM
// Run: node block2_async_and_promises.js
// Duration: ~40 minutes
//
// NOTE: This file uses the built-in fetch API.
// Node.js 18 or higher is required. No additional packages needed.
// ============================================================


// ── 1. SYNCHRONOUS VS ASYNCHRONOUS ───────────────────────────
//
// JavaScript runs code line by line — synchronously by default.
// Asynchronous code allows certain tasks to be scheduled
// without blocking everything else from running.
//
// Think of it like submitting a support ticket:
// You send the ticket, continue with your day, and get notified
// when it is resolved. You do not sit and wait at your desk.
//
// setTimeout() lets us schedule a callback after a delay (ms).
// It is non-blocking — the rest of the code continues running.

console.log("1. SYNCHRONOUS VS ASYNCHRONOUS");
console.log("---");

console.log("[1] System starting up...");

// Schedule a message to appear after 2 seconds
setTimeout(() => {
  console.log("[3] Status check complete: all services online.");
}, 2000);

// This line runs immediately — it does not wait for the timeout
console.log("[2] Loading user dashboard...");

// Expected output order:
// [1] System starting up...
// [2] Loading user dashboard...
// [3] Status check complete: all services online.  (after 2s)

console.log("---");


// ── TRAINEE TASK — setTimeout ────────────────────────────────
//
// Write a short script that:
// 1. Logs "Build started..." immediately
// 2. Uses setTimeout to log "Build complete: no errors found."
//    after 3 seconds
// 3. Logs "Waiting for build result..." immediately after the timeout
//
// Predict the order of output before you run it.
//
// ─────────────────────────────────────────────────────────────


// ── 2. CALLBACK FUNCTIONS ────────────────────────────────────
//
// A callback is a function passed as an argument to another function,
// to be called once a task has completed.
// This was the original way JavaScript handled async operations.
//
// WORKED EXAMPLE
// A user form is submitted. The system validates the data first,
// then calls a callback to handle the result.

console.log("2. CALLBACK FUNCTIONS");
console.log("---");

const validateEmail = (email, onSuccess, onError) => {
  // A simple check: must include "@" and "."
  const isValid = email.includes("@") && email.includes(".");

  if (isValid) {
    // Call the success callback with the cleaned email
    onSuccess(email.trim().toLowerCase());
  } else {
    // Call the error callback with a descriptive message
    onError(`Invalid email address: "${email}"`);
  }
};

// Define the callback functions separately for clarity
const handleSuccess = (cleanEmail) => {
  console.log(`Email accepted: ${cleanEmail}`);
};

const handleError = (message) => {
  console.error(`Validation failed: ${message}`);
};

// Call the validator — each run will trigger one of the callbacks
validateEmail("sipho.dlamini@devpulse.io", handleSuccess, handleError);
validateEmail("not-an-email", handleSuccess, handleError);

console.log("---");


// ── TRAINEE TASK — Callbacks ─────────────────────────────────
//
// Write a function called processPayment(amount, onApproved, onDeclined).
// - If amount is greater than 0 and less than or equal to 5000,
//   call onApproved with the message: "Payment of R[amount] approved."
// - Otherwise call onDeclined with: "Payment of R[amount] declined."
//
// Test with processPayment(1200, ...) and processPayment(7500, ...)
//
// ─────────────────────────────────────────────────────────────


// ── 3. PROMISES ──────────────────────────────────────────────
//
// A Promise represents an operation that will complete in the future.
// It has three possible states:
//   pending   — the operation has not finished yet
//   fulfilled — the operation succeeded (resolve was called)
//   rejected  — the operation failed (reject was called)
//
// WORKED EXAMPLE
// A background job checks whether a deployment environment is ready.

console.log("3. PROMISES");
console.log("---");

const checkDeploymentEnvironment = (environmentName) => {
  return new Promise((resolve, reject) => {
    // Simulate a background check with a short delay
    setTimeout(() => {
      const readyEnvironments = ["staging", "production"];

      if (readyEnvironments.includes(environmentName)) {
        // Resolve the promise with a success payload
        resolve({
          environment: environmentName,
          status: "ready",
          timestamp: new Date().toISOString(),
        });
      } else {
        // Reject the promise with a descriptive error
        reject(new Error(`Environment "${environmentName}" not found or not configured.`));
      }
    }, 1000);
  });
};

// Handle the result using .then() for success and .catch() for failure
checkDeploymentEnvironment("staging")
  .then((result) => {
    console.log(`Deployment check passed: ${result.environment} is ${result.status}.`);
    console.log(`Timestamp: ${result.timestamp}`);
  })
  .catch((error) => {
    console.error(`Deployment check failed: ${error.message}`);
  });

console.log("---");


// ── TRAINEE TASK — Promises ──────────────────────────────────
//
// Create a Promise called verifyLicenceKey(key):
// - If key is exactly 16 characters long, resolve with:
//   "Licence verified for key: [first 4 chars]****"
// - Otherwise reject with:
//   "Invalid licence key: must be 16 characters"
//
// Use .then() and .catch() to handle both outcomes.
// Test with a 16-character key and a short invalid key.
//
// ─────────────────────────────────────────────────────────────


// ── 4. PROMISE CHAINING ──────────────────────────────────────
//
// .then() can be chained — each handler receives the return value
// of the previous one. This keeps async steps clean and readable.
// .catch() at the end catches any rejection from any step above it.
//
// WORKED EXAMPLE
// Fetch a support ticket, then fetch the assignee profile linked to it.
// Each step depends on the result of the one before it.

console.log("4. PROMISE CHAINING");
console.log("---");

// Step 1: Retrieve a support ticket by ID
const fetchTicket = (ticketId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ ticketId, assigneeId: "USR-204", issue: "API timeout on checkout" });
    }, 500);
  });
};

// Step 2: Retrieve the assignee's profile using their ID
const fetchAssignee = (userId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const profiles = {
        "USR-204": { name: "Lerato Mokoena", team: "Platform Engineering" },
      };
      const profile = profiles[userId];
      if (profile) {
        resolve(profile);
      } else {
        reject(new Error(`No profile found for user ID: ${userId}`));
      }
    }, 500);
  });
};

// Chain the two steps: each .then() passes its result to the next
fetchTicket("TKT-887")
  .then((ticket) => {
    // Log the ticket and return the assignee ID for the next step
    console.log(`Ticket retrieved: ${ticket.ticketId} | Issue: ${ticket.issue}`);
    return fetchAssignee(ticket.assigneeId);
  })
  .then((assignee) => {
    // This .then() receives the resolved value from fetchAssignee
    console.log(`Assigned to: ${assignee.name}, ${assignee.team}`);
  })
  .catch((error) => {
    // One .catch() handles failures from any step in the chain
    console.error(`Ticket workflow failed: ${error.message}`);
  });

console.log("---");


// ── TRAINEE TASK — Chaining ──────────────────────────────────
//
// Write two Promises:
//   getOrder(orderId) — resolves with { orderId, customerId: "C-55" }
//   getCustomer(customerId) — resolves with { name: "Zanele Khumalo", email: "z@shop.io" }
//
// Chain them so that:
// 1. getOrder is called first
// 2. Its result is passed into getCustomer
// 3. The final .then() logs:
//    "Order [orderId] belongs to [name] | Email: [email]"
//
// ─────────────────────────────────────────────────────────────


// ── 5. FETCH API ──────────────────────────────────────────────
//
// fetch() is built into Node.js 18+ and returns a Promise.
// It is used to make HTTP requests to external APIs.
//
// Two steps always happen:
//   1. Await the raw response from the server
//   2. Await response.json() to convert the body to a JS object
//
// We use JSONPlaceholder as a safe, free mock API for practice.
// https://jsonplaceholder.typicode.com
//
// WORKED EXAMPLE
// Retrieve a blog post from the API and display its details.

console.log("5. FETCH API");
console.log("---");

// Wrap the fetch in an immediately invoked async function
// so we can use await at the top level of this file.
// try/catch handles network errors or bad responses gracefully.
(async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/5");

    // Convert the response body to a JavaScript object
    const post = await response.json();

    // Display the retrieved data in a readable format
    console.log(`Post ID     : ${post.id}`);
    console.log(`User ID     : ${post.userId}`);
    console.log(`Title       : ${post.title}`);
    console.log(`Body snippet: ${post.body.slice(0, 60)}...`);
  } catch (error) {
    console.error(`fetch failed: ${error.message}`);
  }
})();

console.log("---");


// ── TRAINEE TASK — fetch ─────────────────────────────────────
//
// Use fetch to retrieve a user profile from:
// https://jsonplaceholder.typicode.com/users/3
//
// Log the following fields from the response:
//   - name
//   - email
//   - phone
//   - company.name
//
// Wrap your fetch in an async IIFE (as shown above).
//
// ─────────────────────────────────────────────────────────────


// ── 6. ASYNC/AWAIT ────────────────────────────────────────────
//
// async/await is syntactic sugar over Promises.
// It makes asynchronous code read like synchronous code.
//
// Rules:
//   - A function marked async always returns a Promise
//   - await pauses execution inside the async function until the Promise resolves
//   - Use try/catch to handle errors (replaces .catch())
//
// WORKED EXAMPLE
// Retrieve a list of tasks assigned to a user and summarise them.

console.log("6. ASYNC/AWAIT");
console.log("---");

const fetchUserTaskSummary = async (userId) => {
  try {
    // Step 1: Fetch all todos for this user
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/todos?userId=${userId}`
    );

    // Step 2: Parse the response body as JSON
    const todos = await response.json();

    // Step 3: Compute a summary from the retrieved data
    const total = todos.length;
    const completed = todos.filter((todo) => todo.completed).length;
    const pending = total - completed;

    // Step 4: Display the formatted summary
    console.log(`Task Summary for User ${userId}:`);
    console.log(`  Total tasks  : ${total}`);
    console.log(`  Completed    : ${completed}`);
    console.log(`  Pending      : ${pending}`);
  } catch (error) {
    // If the fetch or JSON parse fails, this block handles it
    console.error(`Failed to retrieve tasks for user ${userId}: ${error.message}`);
  }
};

// Call the async function like any other function
fetchUserTaskSummary(1);

console.log("---");


// ── TRAINEE TASK — async/await ───────────────────────────────
//
// Write an async function called getLatestPost(userId) that:
// - Fetches posts from:
//   https://jsonplaceholder.typicode.com/posts?userId=[userId]
// - Finds the last post in the returned array
// - Logs: "Latest post by user [userId]: [title]"
// - Uses try/catch to handle any errors
//
// Call getLatestPost(2) to test it.
//
// ─────────────────────────────────────────────────────────────
