/* =============================================================
   06-Functions / 04-scope-and-closure / Q11
   ============================================================= */

// ---- QUESTION ----
// Inside a block, why does reading a name fail with a TDZ error even though an outer variable with the same name exists?

// ---- EXPLANATION ----
// Declaring a name with let/const anywhere inside a block "reserves" that name for the whole block.
// So reading that name before the declaration line means the engine doesn't
// fall back to the outer variable - it gives a TDZ error instead.
// This is because the shadow is already created, only its value isn't set yet.
// Common bug: trying to read an outer config at the start of a block, while a
// local const with the same name exists further down -> a sudden crash.
// Fix: give the inner variable a different name, or put the declaration at the very top of the block.

// ---- CODE ----
const cityName = "Kolkata";
console.log("outer cityName before block ->", cityName);

{
  try {
    console.log(cityName);
  } catch (error) {
    console.log("inside block TDZ ->", error.message);
  }

  const cityName = "Delhi";
  console.log("after inner declaration ->", cityName);
}

console.log("outside block again ->", cityName);

function loadConfig() {
  const appMode = "production";

  function readTooEarly() {
    try {
      console.log(appMode);
    } catch (error) {
      console.log("function-level TDZ ->", error.message);
    }
    const appMode = "debug";
    console.log("local appMode ->", appMode);
  }

  readTooEarly();
  console.log("outer appMode still ->", appMode);
}

loadConfig();

// ---- OUTPUT ----
// outer cityName before block -> Kolkata
// inside block TDZ -> Cannot access 'cityName' before initialization
// after inner declaration -> Delhi
// outside block again -> Kolkata
// function-level TDZ -> Cannot access 'appMode' before initialization
// local appMode -> debug
// outer appMode still -> production

// ---- ANSWER ----
// Declaring a let/const name anywhere in a block reserves that name for the whole block, so reading it early gives a TDZ error instead of falling back to the outer variable.
