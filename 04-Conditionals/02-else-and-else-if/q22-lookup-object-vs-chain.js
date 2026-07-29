/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q22
   ============================================================= */

// ---- QUESTION ----
// When a long `else if` chain only maps one key to one value, how can a
// lookup object replace it, and what are the trade-offs of each approach?

// ---- BEKKHA (Bangla) ----
// Chain jodi sudhu `key === "x"` cheak kore ekta value dey, seta ekta MAP.
// Map-er kaj object diye onek sundor hoy: roleAccess[userRole].
// Missing key hole object `undefined` dey, tai `??` diye default bosate hobe.
// Lookup object bhalo: exact key matching, choto code, notun entry add kora sohoj.
// else if chain bhalo: range (>=, <=) ba jotil combined condition-er jonno.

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

console.log("Missing key-te object direct ki dey:", roleAccess["designer"]);

const examScore = 74;
const gradeFromRange = examScore >= 90 ? "A" : examScore >= 80 ? "B" : examScore >= 70 ? "C" : "F";
console.log("Range logic lookup object diye hoy na, chain/ternary lage. grade =", gradeFromRange);

// ---- OUTPUT ----
// admin -> chain: full | lookup: full | match: true
// editor -> chain: edit | lookup: edit | match: true
// viewer -> chain: read | lookup: read | match: true
// designer -> chain: none | lookup: none | match: true
// Missing key-te object direct ki dey: undefined
// Range logic lookup object diye hoy na, chain/ternary lage. grade = C

// ---- UTTOR (short answer) ----
// Exact key -> value mapping hole lookup object chain-er cheye choto ar poriskar.
// Kintu range ba jotil condition-er jonno else if chain-i thik choice.
