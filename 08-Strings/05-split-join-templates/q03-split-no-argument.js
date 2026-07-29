/* =============================================================
   08-Strings / 05-split-join-templates / Q03
   ============================================================= */

// ---- QUESTION ----
// What does split() return when it is called with no argument at all?

// ---- EXPLANATION ----
// Without an argument, split() gets no separator, so no cutting happens at all.
// The whole string goes into the array as a single element.
// Many students think this breaks it into characters — that's a
// misconception; for characters you need split("") (covered in the next file).

// ---- CODE ----
const cityName = "Kolkata";
const noArgResult = cityName.split();

console.log("original string      :", cityName);
console.log("split() result  :", JSON.stringify(noArgResult));
console.log("array length    :", noArgResult.length);
console.log("element 0 same? :", noArgResult[0] === cityName);

// ---- OUTPUT ----
// original string      : Kolkata
// split() result  : ["Kolkata"]
// array length    : 1
// element 0 same? : true

// ---- ANSWER ----
// Without an argument, split() gives a single-element array containing the whole string: ["Kolkata"].
