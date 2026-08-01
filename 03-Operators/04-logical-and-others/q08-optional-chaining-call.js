/* =============================================================
   03-Operators / 04-logical-and-others / Q08
   ============================================================= */

// ---- QUESTION ----
// How does optional chaining ?.() work for calling a possibly-missing function?

// ---- EXPLANATION ----
// "callback?.()" calls callback only if it is not null and not undefined;
// otherwise the call is skipped and the expression evaluates to undefined.
// This replaces the old "callback && callback()" guard pattern and reads more
// clearly, especially when the callback is a method that might not exist on an
// object.
// If the property EXISTS but is not actually callable, ?.() still throws a
// TypeError - it only guards against a missing function, not a wrong type.

// ---- CODE ----
function runTask(taskName, onFinish) {
  console.log("running", taskName);
  const result = onFinish?.(taskName);
  console.log("onFinish returned:", result);
}
runTask("build", (name) => `${name} done`);
runTask("deploy", undefined);

// A method that may or may not exist on an object.
const loggerWithDebug = { debug: (message) => console.log("[debug]", message) };
const loggerWithoutDebug = {};
loggerWithDebug.debug?.("verbose details");
loggerWithoutDebug.debug?.("this line never runs");
console.log("no crash after missing method call");

// It only guards against missing, not against the wrong type.
const brokenHandler = { onClick: "not a function" };
try {
  brokenHandler.onClick?.();
} catch (error) {
  console.log("caught:", error.name + ":", error.message);
}

// ---- OUTPUT ----
// running build
// onFinish returned: build done
// running deploy
// onFinish returned: undefined
// [debug] verbose details
// no crash after missing method call
// caught: TypeError: brokenHandler.onClick is not a function

// ---- ANSWER ----
// callback?.() calls the function only when it exists, replacing the old
// "callback && callback()" guard; it still throws if the value is the wrong type.
