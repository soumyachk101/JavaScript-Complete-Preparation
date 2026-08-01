/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you build a safeJsonParse helper that hands back a fallback value
// instead of throwing when the text is not valid JSON?

// ---- EXPLANATION ----
// JSON.parse throws on malformed text, so one bad string can crash a whole
// request handler. Wrapping the call in try/catch and returning a caller
// supplied fallback turns that crash into a value the caller can keep using.
// The common trap is treating every falsy result as a failure: valid JSON can
// legitimately be null or false, so only the catch branch may fall back.

// ---- CODE ----
function safeJsonParse(rawText, fallbackValue) {
  try {
    return JSON.parse(rawText);
  } catch {
    return fallbackValue;
  }
}

const validConfigText = '{"theme":"dark","retries":3}';
const brokenConfigText = '{"theme":"dark",}';
const defaultConfig = { theme: "light", retries: 0 };

const parsedValidConfig = safeJsonParse(validConfigText, defaultConfig);
const parsedBrokenConfig = safeJsonParse(brokenConfigText, defaultConfig);

console.log("valid theme    :", parsedValidConfig.theme);
console.log("valid retries  :", parsedValidConfig.retries);
console.log("broken theme   :", parsedBrokenConfig.theme);
console.log("broken retries :", parsedBrokenConfig.retries);
console.log("fallback object reused?", parsedBrokenConfig === defaultConfig);
console.log("literal false stays false:", safeJsonParse("false", "fallback"));
console.log("literal null stays null  :", safeJsonParse("null", "fallback"));

// ---- OUTPUT ----
// valid theme    : dark
// valid retries  : 3
// broken theme   : light
// broken retries : 0
// fallback object reused? true
// literal false stays false: false
// literal null stays null  : null

// ---- ANSWER ----
// safeJsonParse wraps JSON.parse in try/catch and returns the fallback only
// when parsing throws, so valid null and false results survive untouched.
