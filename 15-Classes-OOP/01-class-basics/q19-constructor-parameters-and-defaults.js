/* =============================================================
   15-Classes-OOP / 01-class-basics / Q19
   ============================================================= */

// ---- QUESTION ----
// How do default parameter values and an options object help a constructor with
// many inputs?

// ---- EXPLANATION ----
// Constructor parameters behave exactly like function parameters, so they accept
// default values.
// A default only applies when the argument is missing or `undefined`, never when it
// is `null`, `0`, or an empty string.
// Once a constructor needs several optional inputs, a single destructured options
// object reads better than a long positional list.
// The trap is passing `null` and expecting the default to step in.

// ---- CODE ----
class HttpRequestConfig {
  constructor(requestUrl, timeoutMs = 5000, retryCount = 3) {
    this.requestUrl = requestUrl;
    this.timeoutMs = timeoutMs;
    this.retryCount = retryCount;
  }
}

const defaultConfig = new HttpRequestConfig("https://example.com");
const explicitConfig = new HttpRequestConfig("https://example.com", 1000, 0);
const nullConfig = new HttpRequestConfig("https://example.com", null);

console.log("defaults applied:", defaultConfig.timeoutMs, defaultConfig.retryCount);
console.log("explicit zero is kept, not defaulted:", explicitConfig.retryCount);
console.log("null does not trigger the default:", nullConfig.timeoutMs);

class MailerSettings {
  constructor({ senderName = "System", replyTo = "no-reply@example.com", useTls = true } = {}) {
    this.senderName = senderName;
    this.replyTo = replyTo;
    this.useTls = useTls;
  }
}

const namedOptions = new MailerSettings({ senderName: "Soumya" });
console.log("options object keeps the call readable:", namedOptions.senderName, namedOptions.replyTo, namedOptions.useTls);
console.log("even with no argument at all:", new MailerSettings().senderName);

// ---- OUTPUT ----
// defaults applied: 5000 3
// explicit zero is kept, not defaulted: 0
// null does not trigger the default: null
// options object keeps the call readable: Soumya no-reply@example.com true
// even with no argument at all: System

// ---- ANSWER ----
// Constructor parameters take defaults like any function, defaults fire only on
// `undefined`, and an options object keeps many inputs readable.
