/* =============================================================
   03-Operators / 02-assignment / Q08
   ============================================================= */

// ---- QUESTION ----
// Why is ??= usually the right operator for filling in default settings?

// ---- EXPLANATION ----
// "target ??= value" assigns only when target is null or undefined - genuinely
// missing - and leaves 0, "", false and NaN alone.
// That matches what "no value was provided" actually means in configuration,
// which is why ??= is the safe default-filler.
// It short-circuits like ||= and &&=, so an expensive right side is skipped when
// the key already exists.
// A missing property and a property explicitly set to undefined behave the same,
// which is normally what you want.

// ---- CODE ----
function applyDefaults(userConfig) {
  const finalConfig = { ...userConfig };
  finalConfig.port ??= 8080;
  finalConfig.host ??= "localhost";
  finalConfig.verbose ??= true;
  finalConfig.retryCount ??= 3;
  return finalConfig;
}

console.log("empty config   :", JSON.stringify(applyDefaults({})));
console.log("zero retries   :", JSON.stringify(applyDefaults({ retryCount: 0 })));
console.log("verbose false  :", JSON.stringify(applyDefaults({ verbose: false })));
console.log("explicit null  :", JSON.stringify(applyDefaults({ host: null })));

// Compare the three logical assignment operators on the same falsy value.
let orTarget = 0;
let andTarget = 0;
let nullishTarget = 0;
orTarget ||= 99;
andTarget &&= 99;
nullishTarget ??= 99;
console.log("0 ||= 99 ->", orTarget, "| 0 &&= 99 ->", andTarget, "| 0 ??= 99 ->", nullishTarget);

// Short-circuit proof.
function loadFallback() {
  console.log("  -> loadFallback() ran");
  return "fallback";
}
let existingValue = "";
existingValue ??= loadFallback();
console.log('empty string kept  :', JSON.stringify(existingValue));

let missingValue;
missingValue ??= loadFallback();
console.log("undefined replaced :", missingValue);

// ---- OUTPUT ----
// empty config   : {"port":8080,"host":"localhost","verbose":true,"retryCount":3}
// zero retries   : {"retryCount":0,"port":8080,"host":"localhost","verbose":true}
// verbose false  : {"verbose":false,"port":8080,"host":"localhost","retryCount":3}
// explicit null  : {"host":"localhost","port":8080,"verbose":true,"retryCount":3}
// 0 ||= 99 -> 99 | 0 &&= 99 -> 0 | 0 ??= 99 -> 0
// empty string kept  : ""
//   -> loadFallback() ran
// undefined replaced : fallback

// ---- ANSWER ----
// ??= fills in a value only when it is null or undefined, so real values like 0
// and false survive.
