/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q02
   ============================================================= */

// ---- QUESTION ----
// Where does JavaScript code actually run, and what is a JavaScript engine?

// ---- BEKKHA (Bangla) ----
// JavaScript nije nije chole na -- eke ekta ENGINE lage. Chrome-e sei engine
// holo V8, Firefox-e SpiderMonkey. Node.js-o sei same V8 engine use kore,
// kintu browser-er bahire. Tai jei code browser-e chole, seta prai purotai
// Node-eo chole -- SUDHU document/window-er moto browser-only jinis chara.
// Ei file-ta Node-e cholche, tai ekhane document nei.

// ---- CODE ----
const engineNamesByHost = {
  "Google Chrome": "V8",
  "Mozilla Firefox": "SpiderMonkey",
  "Node.js": "V8",
};

for (const hostName of Object.keys(engineNamesByHost)) {
  console.log(hostName + " uses engine -> " + engineNamesByHost[hostName]);
}

const isBrowserEnvironment = typeof document !== "undefined";
console.log("Is this a browser environment?", isBrowserEnvironment);
console.log("Node version running this file:", typeof process.version);

// ---- OUTPUT ----
// Google Chrome uses engine -> V8
// Mozilla Firefox uses engine -> SpiderMonkey
// Node.js uses engine -> V8
// Is this a browser environment? false
// Node version running this file: string

// ---- UTTOR (short answer) ----
// JS ekta engine (jemon V8) er upor chole; sei engine browser-eo ache,
// Node-eo ache.
