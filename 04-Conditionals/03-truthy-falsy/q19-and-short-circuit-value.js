/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q19
   ============================================================= */

// ---- QUESTION ----
// What does the `&&` operator actually return in JavaScript, and why is the
// result often not a boolean at all?

// ---- EXPLANATION ----
// `a && b` does not return a boolean - it returns an OPERAND.
// If `a` is falsy, `a` itself is returned (`b` isn't even evaluated) - this is short circuit.
// If `a` is truthy, `b` is returned.
// Similarly for `a || b`: if `a` is truthy, `a` is returned, otherwise `b`.
// This is why writing `{count && <List/>}` in React prints 0 on screen when count is 0.
// Use `!!(...)` or a comparison if you need an actual boolean.

// ---- CODE ----
console.log('"hello" && "world" =', "hello" && "world");
console.log('"" && "world" =', JSON.stringify("" && "world"));
console.log("0 && 100 =", 0 && 100);
console.log("5 && 100 =", 5 && 100);

console.log("null && anything =", null && "never reached");
console.log('"a" || "b" =', "a" || "b");
console.log('"" || "b" =', "" || "b");

function loadHeavyData() {
  console.log("  loadHeavyData() was called");
  return "big data";
}

const isLoggedIn = false;
const dataIfLoggedIn = isLoggedIn && loadHeavyData();
console.log("isLoggedIn is false -> the function wasn't even called, result:", dataIfLoggedIn);

const isAdmin = true;
const dataIfAdmin = isAdmin && loadHeavyData();
console.log("isAdmin is true -> result:", dataIfAdmin);

const itemCount = 0;
console.log("itemCount && 'has stock' =", itemCount && "has stock", "(0 printed, not the string)");
console.log("Boolean version:", Boolean(itemCount && "has stock"));

// ---- OUTPUT ----
// "hello" && "world" = world
// "" && "world" = ""
// 0 && 100 = 0
// 5 && 100 = 100
// null && anything = null
// "a" || "b" = a
// "" || "b" = b
// isLoggedIn is false -> the function wasn't even called, result: false
//   loadHeavyData() was called
// isAdmin is true -> result: big data
// itemCount && 'has stock' = 0 (0 printed, not the string)
// Boolean version: false

// ---- ANSWER ----
// && returns the left value when falsy, or the right value when truthy - not a boolean.
// Because of short circuit, the expression on the right often doesn't even run.
