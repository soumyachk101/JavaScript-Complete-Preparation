/* =============================================================
   14-Error-Handling / 02-try-catch-finally / Q05
   ============================================================= */

// ---- QUESTION ----
// Can you write try/finally with no catch at all, and where does the error go?

// ---- EXPLANATION ----
// try/finally without catch is legal. The finally block still runs, but the
// error is not handled here - it keeps travelling up to the caller.
// This is the right shape when the function must clean up but has no idea
// how to recover; the decision belongs to whoever called it.
// The trap: forgetting that some caller further up still has to catch it,
// otherwise the error reaches the top level and kills the process.

// ---- CODE ----
function readSettingWithoutCatch(settings, settingKey) {
  try {
    if (!(settingKey in settings)) {
      throw new Error("missing setting: " + settingKey);
    }
    return settings[settingKey];
  } finally {
    console.log("finally ran while looking up:", settingKey);
  }
}

const applicationSettings = { theme: "dark", retries: 3 };

try {
  console.log("theme value:", readSettingWithoutCatch(applicationSettings, "theme"));
  console.log("language value:", readSettingWithoutCatch(applicationSettings, "language"));
  console.log("this line is never reached");
} catch (error) {
  console.log("the caller handled it:", error.message);
}

// ---- OUTPUT ----
// finally ran while looking up: theme
// theme value: dark
// finally ran while looking up: language
// the caller handled it: missing setting: language

// ---- ANSWER ----
// try/finally with no catch runs the cleanup and then lets the error keep
// propagating, so an outer catch has to deal with it.
