/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q02
   ============================================================= */

// ---- QUESTION ----
// Where does JavaScript code actually run, and what is a JavaScript engine?

// ---- EXPLANATION ----
// JavaScript doesn't run on its own -- it needs an ENGINE. In Chrome that
// engine is V8, in Firefox it's SpiderMonkey. Node.js also uses that same
// V8 engine, but outside the browser. So code that runs in the browser
// mostly runs in Node too -- except for browser-only things like
// document/window. This file runs in Node, so there's no document here.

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

// ---- ANSWER ----
// JS runs on top of an engine (like V8); that same engine exists in the
// browser and in Node.
