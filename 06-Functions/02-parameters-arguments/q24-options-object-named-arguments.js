/* =============================================================
   06-Functions / 02-parameters-arguments / Q24
   ============================================================= */

// ---- QUESTION ----
// How do you build a named-arguments style API in JavaScript using an options
// object?

// ---- BEKKHA (Bangla) ----
// JavaScript e Python er moto named argument nai, tai standard pattern holo ekta
// options object pathano ar parameter e destructure kora.
// Ei pattern e call site poriskar hoy (kono rohossoymoy true/false noy), argument
// order matter kore na, ar notun option add korle purono call gulo bhange na.
// Common bug 1: "= {}" default dite bhule jawa -> no-argument call e TypeError.
// Common bug 2: default gulo Object.assign diye merge kora ar 0 / false / ""
// valid value ke overwrite kore fela -- destructuring default eta thik kore dey.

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

// ---- UTTOR (short answer) ----
// Options object + destructuring default = JavaScript er named-arguments pattern.
// Call site poriskar hoy, order matter kore na, ar "= {}" default dile no-arg call o safe.
