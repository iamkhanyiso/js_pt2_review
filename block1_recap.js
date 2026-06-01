// ============================================================
// LIFE CHOICES ACADEMY | YouthCode Off-Site | Cohort 2, 2026
// JavaScript Part 2 Review | Block 1: Recap
// Topics: Functions, Objects, Error Handling
// Facilitator: Khanyiso Haman
// Date: Monday, 1 June 2026 | 10:00 AM
// Run: node block1_recap.js
// Duration: 10 minutes
// ============================================================


// ── FUNCTIONS ────────────────────────────────────────────────
//
// A function is a named, reusable block of logic.
// It can accept inputs (parameters) and return an output.
//
// WORKED EXAMPLE
// A project management tool needs to display how many days
// remain before a sprint deadline.

const getDaysRemaining = (deadlineDate) => {
  const today = new Date();
  const deadline = new Date(deadlineDate);

  // Calculate the difference in milliseconds, then convert to days
  const diffMs = deadline - today;
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  // Return a readable status message
  if (diffDays < 0) return `Sprint closed ${Math.abs(diffDays)} day(s) ago.`;
  if (diffDays === 0) return "Sprint deadline is today.";
  return `${diffDays} day(s) remaining in this sprint.`;
};

// Call the function with a future deadline
const sprintStatus = getDaysRemaining("2026-06-15");
console.log("Sprint Status:", sprintStatus);


// ── TRAINEE TASK — Functions ─────────────────────────────────
//
// Write a function called formatJobTitle that:
// - Accepts two parameters: firstName (string) and role (string)
// - Returns a formatted string in this shape:
//   "Sipho Dlamini | Junior Backend Developer"
// - Call the function with your own name and a role of your choice
// - Log the result to the console
//
// ─────────────────────────────────────────────────────────────


// ── OBJECTS ──────────────────────────────────────────────────
//
// An object groups related properties and behaviour together.
// Properties store data. Methods are functions on the object.
//
// WORKED EXAMPLE
// A recruitment platform stores a candidate's profile as an object.

const candidateProfile = {
  name: "Amara Dube",
  role: "Junior Frontend Developer",
  skills: ["HTML", "CSS", "JavaScript", "Vue.js"],
  applicationStatus: "shortlisted",

  // A method is a function stored inside the object
  // 'this' refers to the object itself
  getSummary() {
    const skillList = this.skills.join(", ");
    return `${this.name} (${this.role}) | Skills: ${skillList} | Status: ${this.applicationStatus}`;
  },
};

// Access a property directly
console.log("Candidate:", candidateProfile.name);

// Call the method
console.log(candidateProfile.getSummary());

// Update a property and call the method again to see the change
candidateProfile.applicationStatus = "interview scheduled";
console.log("Updated:", candidateProfile.getSummary());


// ── TRAINEE TASK — Objects ───────────────────────────────────
//
// Create an object called supportTicket with these properties:
// - ticketId (string, e.g. "TKT-001")
// - issue (string, e.g. "Login page not rendering correctly")
// - priority ("low", "medium", or "high")
// - resolved (boolean, start as false)
//
// Add a method called getStatus that returns:
// "Ticket [ticketId]: [issue] | Priority: [priority] | Resolved: [true/false]"
//
// Log the result of getStatus().
// Then set resolved to true and log getStatus() again.
//
// ─────────────────────────────────────────────────────────────


// ── ERROR HANDLING ───────────────────────────────────────────
//
// try/catch allows us to intercept runtime errors and handle
// them gracefully instead of crashing the programme.
// The finally block always runs, success or failure.
//
// WORKED EXAMPLE
// A configuration loader reads a JSON string from a source.
// If the string is malformed, the error is caught and logged.

const loadConfig = (jsonString, source) => {
  try {
    // Attempt to parse the incoming JSON string
    const config = JSON.parse(jsonString);
    console.log(`Config loaded from ${source}:`, config);
    return config;
  } catch (error) {
    // Parsing failed — log a clear, specific error message
    console.error(`Config error from ${source}: ${error.message}`);
    return null;
  } finally {
    // This runs regardless of whether parsing succeeded or failed
    console.log(`Config load attempt from ${source} complete.`);
  }
};

// Valid JSON — this will succeed
loadConfig('{"theme": "dark", "autoSave": true}', "user-settings.json");

console.log("---");

// Invalid JSON — this will trigger the catch block
loadConfig("theme: dark, autoSave: true", "corrupted-backup.json");


// ── TRAINEE TASK — Error Handling ───────────────────────────
//
// Write a function called safeDivide(a, b) that:
// - Uses try/catch
// - If b is 0, throws a new Error: "Division by zero is not allowed"
// - Otherwise returns the result of a divided by b
// - Log the result for safeDivide(50, 5)
// - Log the error message for safeDivide(10, 0)
//
// Hint: inside the catch block, log error.message
//
// ─────────────────────────────────────────────────────────────
