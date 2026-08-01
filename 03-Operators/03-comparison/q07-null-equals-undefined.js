/* =============================================================
   03-Operators / 03-comparison / Q07
   ============================================================= */

// ---- QUESTION ----
// Why is null == undefined true but null === undefined false?

// ---- EXPLANATION ----
// null and undefined are two different types with the same intent: "no value".
// The == algorithm has a hard-coded rule saying they equal each other and
// NOTHING else - not 0, not "", not false.
// === compares types first, and their types differ, so it returns false.
// This special case is what makes "value == null" a compact and safe test for
// "missing", which is the one place == is genuinely worth using.

// ---- CODE ----
console.log("null == undefined  :", null == undefined);
console.log("null === undefined :", null === undefined);
console.log("typeof null        :", typeof null);
console.log("typeof undefined   :", typeof undefined);

// They equal nothing else.
for (const otherValue of [0, "", false, NaN, [], {}]) {
  console.log(
    ("null == " + JSON.stringify(otherValue)).padEnd(22),
    ":", String(null == otherValue).padEnd(6),
    "| undefined ==",
    JSON.stringify(otherValue).padEnd(16),
    ":", undefined == otherValue
  );
}

// Where each one shows up.
const configObject = { explicitlyEmpty: null };
console.log("missing property   :", configObject.notThere);
console.log("explicit null      :", configObject.explicitlyEmpty);

function noReturnValue() {}
console.log("function with no return:", noReturnValue());

// ---- OUTPUT ----
// null == undefined  : true
// null === undefined : false
// typeof null        : object
// typeof undefined   : undefined
// null == 0              : false  | undefined == 0                : false
// null == ""             : false  | undefined == ""               : false
// null == false          : false  | undefined == false            : false
// null == null           : false  | undefined == null             : false
// null == []             : false  | undefined == []               : false
// null == {}             : false  | undefined == {}               : false
// missing property   : undefined
// explicit null      : null
// function with no return: undefined

// ---- ANSWER ----
// == treats null and undefined as equal to each other and to nothing else, while
// === sees two different types.
