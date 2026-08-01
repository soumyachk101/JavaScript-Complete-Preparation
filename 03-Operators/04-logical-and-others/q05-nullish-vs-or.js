/* =============================================================
   03-Operators / 04-logical-and-others / Q05
   ============================================================= */

// ---- QUESTION ----
// What is the exact difference between ?? and || ?

// ---- EXPLANATION ----
// || falls back on any FALSY value; ?? falls back only on null and undefined.
// The two agree on null and undefined and disagree on exactly four values:
// 0, "", false and NaN.
// "Missing" almost always means null or undefined, so ?? is the safer default
// for filling in configuration and API responses.
// Both short-circuit, so the right side is skipped when the left side is used.

// ---- CODE ----
const testValues = [0, "", false, NaN, null, undefined, "text", 42];
const labelFor = (value) => (Number.isNaN(value) ? "NaN" : JSON.stringify(value) ?? "undefined");

for (const currentValue of testValues) {
  const orResult = currentValue || "FALLBACK";
  const nullishResult = currentValue ?? "FALLBACK";
  console.log(
    labelFor(currentValue).padEnd(11),
    "| || :", String(orResult).padEnd(10),
    "| ?? :", String(nullishResult).padEnd(10),
    "| differ:", !Object.is(orResult, nullishResult)
  );
}

// A realistic settings merge.
const incomingSettings = { volume: 0, retries: null, autoSave: false };
console.log(
  "volume  ->",
  "|| gives", incomingSettings.volume || 50,
  "| ?? gives", incomingSettings.volume ?? 50
);
console.log(
  "retries ->",
  "|| gives", incomingSettings.retries || 3,
  "| ?? gives", incomingSettings.retries ?? 3
);
console.log(
  "autoSave->",
  "|| gives", incomingSettings.autoSave || true,
  "| ?? gives", incomingSettings.autoSave ?? true
);

// ---- OUTPUT ----
// 0           | || : FALLBACK   | ?? : 0          | differ: true
// ""          | || : FALLBACK   | ?? :            | differ: true
// false       | || : FALLBACK   | ?? : false      | differ: true
// NaN         | || : FALLBACK   | ?? : NaN        | differ: true
// null        | || : FALLBACK   | ?? : FALLBACK   | differ: false
// undefined   | || : FALLBACK   | ?? : FALLBACK   | differ: false
// "text"      | || : text       | ?? : text       | differ: false
// 42          | || : 42         | ?? : 42         | differ: false
// volume  -> || gives 50 | ?? gives 0
// retries -> || gives 3 | ?? gives 3
// autoSave-> || gives true | ?? gives false

// ---- ANSWER ----
// ?? only replaces null and undefined while || replaces every falsy value; they
// differ exactly on 0, "", false and NaN.
