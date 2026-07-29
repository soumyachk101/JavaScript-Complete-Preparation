/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q22
   ============================================================= */

// ---- QUESTION ----
// When a long `else if` chain only maps one key to one value, how can a
// lookup object replace it, and what are the trade-offs of each approach?

// ---- EXPLANATION ----
// If a chain only checks `key === "x"` and gives a value, that's a MAP.
// A map's job is done much more cleanly with an object: `roleAccess[userRole]`.
// A missing key gives `undefined` from an object, so use `??` to set a default.
// Lookup object is good for: exact key matching, less code, easy to add new entries.
// else-if chain is good for: ranges (>=, <=) or complex combined conditions.

// ---- CODE ----
function accessFromChain(userRole) {
  if (userRole === "admin") {
    return "full";
  } else if (userRole === "editor") {
    return "edit";
  } else if (userRole === "viewer") {
    return "read";
  } else {
    return "none";
  }
}

const roleAccess = {
  admin: "full",
  editor: "edit",
  viewer: "read"
};

function accessFromLookup(userRole) {
  return roleAccess[userRole] ?? "none";
}

const roleList = ["admin", "editor", "viewer", "designer"];
for (let index = 0; index < roleList.length; index++) {
  const userRole = roleList[index];
  console.log(userRole + " -> chain: " + accessFromChain(userRole) + " | lookup: " + accessFromLookup(userRole) + " | match: " + (accessFromChain(userRole) === accessFromLookup(userRole)));
}

console.log("What the object directly gives for a missing key:", roleAccess["designer"]);

const examScore = 74;
const gradeFromRange = examScore >= 90 ? "A" : examScore >= 80 ? "B" : examScore >= 70 ? "C" : "F";
console.log("Range logic can't be done with a lookup object, it needs a chain/ternary. grade =", gradeFromRange);

// ---- OUTPUT ----
// admin -> chain: full | lookup: full | match: true
// editor -> chain: edit | lookup: edit | match: true
// viewer -> chain: read | lookup: read | match: true
// designer -> chain: none | lookup: none | match: true
// What the object directly gives for a missing key: undefined
// Range logic can't be done with a lookup object, it needs a chain/ternary. grade = C

// ---- ANSWER ----
// For an exact key -> value mapping, a lookup object is shorter and cleaner than a chain.
// But for ranges or complex conditions, an else-if chain is the right choice.
