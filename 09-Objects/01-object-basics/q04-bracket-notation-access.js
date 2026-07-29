/* =============================================================
   09-Objects / 01-object-basics / Q04
   ============================================================= */

// ---- QUESTION ----
// How does bracket notation work for accessing object properties?

// ---- BEKKHA (Bangla) ----
// Bracket notation-e obj["key"] likhi, mane bracket-er bhitor ekta STRING lage.
// Ei string ta runtime-e toiri hote pare, tai dynamic access er jonno ei ta lage.
// Bracket-er bhitor je expression dei, JS take string-e convert kore key banay.
// Bhul kore obj[key] likhle key naam-er variable khoja hoy, "key" string noy.

// ---- CODE ----
const employeeRecord = {
  name: "Riya",
  department: "Engineering",
};

console.log("string diye =", employeeRecord["department"]);
console.log("expression diye =", employeeRecord["depart" + "ment"]);

const fieldToRead = "name";
console.log("variable diye =", employeeRecord[fieldToRead]);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// obj["key"] bracket-e string ney, tai runtime-e toiri kora key-o kaj kore.
