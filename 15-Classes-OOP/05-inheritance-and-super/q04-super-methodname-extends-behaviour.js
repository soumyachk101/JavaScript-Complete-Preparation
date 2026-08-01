/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you extend a parent method's behaviour instead of replacing it
// entirely?

// ---- EXPLANATION ----
// Defining a method with the same name in the subclass overrides the parent
// version, but inside that override, super.methodName() still calls the
// original parent implementation.
// This lets the subclass reuse the parent's work and just add something
// extra on top, rather than duplicating the parent's logic.
// The trap is forgetting the () after super.methodName -> without calling it,
// you only reference the parent function instead of running it.

// ---- CODE ----
class Logger {
  log(message) {
    return `[LOG] ${message}`;
  }
}

class TimestampedLogger extends Logger {
  log(message) {
    const parentLine = super.log(message);
    return `2026-08-01 ${parentLine}`;
  }
}

const basicLogger = new Logger();
const fancyLogger = new TimestampedLogger();

console.log(basicLogger.log("server started"));
console.log(fancyLogger.log("server started"));

// ---- OUTPUT ----
// [LOG] server started
// 2026-08-01 [LOG] server started

// ---- ANSWER ----
// super.methodName() calls the parent's version of the method, letting an
// override build on top of it instead of replacing it completely.
