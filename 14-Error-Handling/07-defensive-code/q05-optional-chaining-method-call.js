/* =============================================================
   14-Error-Handling / 07-defensive-code / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you call a method that might not exist on an object without crashing?

// ---- EXPLANATION ----
// `object.method?.()` calls the method only when it actually exists; otherwise
// the whole call expression evaluates to undefined.
// This is the defensive way to talk to optional plugins, callbacks and adapters
// that may or may not implement a hook.
// The trap: `?.()` only guards against null or undefined. If the property
// exists but holds a number or string, the call still throws a TypeError.

// ---- CODE ----
const logAdapters = [
  {
    label: "console adapter",
    write(message) {
      return "wrote: " + message;
    },
  },
  { label: "silent adapter" },
  { label: "broken adapter", write: 42 },
];

for (const adapter of logAdapters) {
  try {
    const writeResult = adapter.write?.("deploy started");
    console.log(adapter.label, "->", writeResult ?? "(no write method)");
  } catch (error) {
    // the trap in action: write exists (it is 42) so ?. does not skip the
    // call, and calling a non-function still throws.
    console.log(adapter.label, "-> optional call still threw:", error.name);
  }
}

try {
  logAdapters[1].write("this one is missing");
} catch (error) {
  console.log("plain call on a missing method:", error.name);
}

try {
  logAdapters[2].write?.("this one is not a function");
} catch (error) {
  console.log("optional call on a non-function:", error.name);
}

// ---- OUTPUT ----
// console adapter -> wrote: deploy started
// silent adapter -> (no write method)
// broken adapter -> optional call still threw: TypeError
// plain call on a missing method: TypeError
// optional call on a non-function: TypeError

// ---- ANSWER ----
// `object.method?.()` skips the call when the method is null or undefined, but
// it still throws if the property exists and is not callable.
