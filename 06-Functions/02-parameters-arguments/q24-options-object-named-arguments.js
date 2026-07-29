/* =============================================================
   06-Functions / 02-parameters-arguments / Q24
   ============================================================= */

// ---- QUESTION ----
// How do you build a named-arguments style API in JavaScript using an options
// object?

// ---- EXPLANATION ----
// JavaScript doesn't have named arguments like Python, so the standard pattern
// is to pass an options object and destructure it in the parameter.
// With this pattern, the call site is clear (no mysterious true/false),
// argument order doesn't matter, and adding a new option doesn't break old calls.
// Common bug 1: forgetting the "= {}" default -> a no-argument call throws a TypeError.
// Common bug 2: merging defaults with Object.assign and accidentally
// overwriting valid values like 0 / false / "" -- destructuring defaults fix this.

// ---- CODE ----
// Boolean-trap version -> unreadable at the call site
function createServerBad(portNumber, enableLogs, enableCors, useHttps) {
  console.log("bad ->", portNumber, enableLogs, enableCors, useHttps);
}
createServerBad(3000, true, false, true); // what do these booleans mean?

// Options-object version -> self documenting and order free
function createServer({
  portNumber = 3000,
  hostName = "localhost",
  enableLogs = false,
  enableCors = false,
  retryCount = 0,
} = {}) {
  console.log(
    "server ->",
    hostName + ":" + portNumber,
    "| logs:", enableLogs,
    "| cors:", enableCors,
    "| retries:", retryCount
  );
}

createServer();
createServer({ portNumber: 8080, enableLogs: true });
createServer({ enableCors: true, hostName: "0.0.0.0", portNumber: 5000 });

// Required value positional + optional values in the options object
function sendEmail(recipientAddress, { subjectLine = "(no subject)", isUrgent = false, retryCount = 3 } = {}) {
  console.log("to:", recipientAddress, "| subject:", subjectLine, "| urgent:", isUrgent, "| retries:", retryCount);
}
sendEmail("soumya@mail.com");
sendEmail("rahul@mail.com", { subjectLine: "Invoice", isUrgent: true });

// Explicit falsy values survive -> this is where Object.assign style merging fails
createServer({ retryCount: 0, enableLogs: false, portNumber: 9000 });

// Collect the leftover options with rest inside destructuring
function startJob({ jobName, ...extraOptions } = {}) {
  console.log("jobName:", jobName, "| extraOptions:", extraOptions);
}
startJob({ jobName: "cleanup", priority: "high", timeoutMs: 2000 });

// ---- OUTPUT ----
// bad -> 3000 true false true
// server -> localhost:3000 | logs: false | cors: false | retries: 0
// server -> localhost:8080 | logs: true | cors: false | retries: 0
// server -> 0.0.0.0:5000 | logs: false | cors: true | retries: 0
// to: soumya@mail.com | subject: (no subject) | urgent: false | retries: 3
// to: rahul@mail.com | subject: Invoice | urgent: true | retries: 3
// server -> localhost:9000 | logs: false | cors: false | retries: 0
// jobName: cleanup | extraOptions: { priority: 'high', timeoutMs: 2000 }

// ---- ANSWER ----
// An options object + destructuring defaults is JavaScript's named-arguments pattern.
// The call site stays clean, order doesn't matter, and a "= {}" default makes no-argument calls safe too.
