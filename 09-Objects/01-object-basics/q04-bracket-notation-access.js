/* =============================================================
   09-Objects / 01-object-basics / Q04
   ============================================================= */

// ---- QUESTION ----
// How does bracket notation work for accessing object properties?

// ---- EXPLANATION ----
// In bracket notation you write obj["key"], meaning a STRING is needed
// inside the brackets.
// This string can be built at runtime, which is why it's used for dynamic access.
// Whatever expression you put inside the brackets, JS converts it to a
// string to form the key.
// If you mistakenly write obj[key], it looks for a variable named key, not the string "key".

// ---- CODE ----
const employeeRecord = {
  name: "Riya",
  department: "Engineering",
};

console.log("with a string =", employeeRecord["department"]);
console.log("with an expression =", employeeRecord["depart" + "ment"]);

const fieldToRead = "name";
console.log("with a variable =", employeeRecord[fieldToRead]);

// ---- OUTPUT ----
// with a string = Engineering
// with an expression = Engineering
// with a variable = Riya

// ---- ANSWER ----
// obj["key"] takes a string in the brackets, so a key built at runtime works too.
