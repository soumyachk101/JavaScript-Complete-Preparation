/* =============================================================
   14-Error-Handling / 01-error-basics / Q18
   ============================================================= */

// ---- QUESTION ----
// When should you catch an error, and when should you let it crash the program?

// ---- EXPLANATION ----
// Catch when you can genuinely do something about the failure: fall back to a
// default, retry, or turn it into a message for the user. Let it crash when the
// program has no sensible way to continue, such as a missing configuration at
// startup - a loud failure beats corrupt data. The rule of thumb is that a
// catch block with no recovery plan should not exist. The trap is catching
// everywhere out of habit and turning bugs into silence.

// ---- CODE ----
function readCachedProfile(cache, userId) {
  try {
    return JSON.parse(cache[userId]);
  } catch (parseFailure) {
    console.log("recoverable:", parseFailure.name, "- falling back to an empty profile");
    return { userId, name: "unknown" };
  }
}

const profileCache = { "u1": '{"userId":"u1","name":"Rita"}', "u2": "not json at all" };
console.log("good entry:", readCachedProfile(profileCache, "u1").name);
console.log("bad entry :", readCachedProfile(profileCache, "u2").name);

function loadStartupConfig(configuration) {
  if (!configuration.databaseUrl) {
    throw new Error("databaseUrl is missing - refusing to start");
  }
  return configuration;
}

try {
  loadStartupConfig({});
} catch (fatalFailure) {
  console.log("unrecoverable:", fatalFailure.message);
  console.log("in a real app this would be left uncaught so the process stops");
}

// ---- OUTPUT ----
// good entry: Rita
// recoverable: SyntaxError - falling back to an empty profile
// bad entry : unknown
// unrecoverable: databaseUrl is missing - refusing to start
// in a real app this would be left uncaught so the process stops

// ---- ANSWER ----
// Catch only when you have a real recovery plan; let unrecoverable startup and
// programmer errors crash loudly instead of hiding them.
