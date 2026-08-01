/* =============================================================
   15-Classes-OOP / 06-encapsulation-and-private / Q10
   ============================================================= */

// ---- QUESTION ----
// Can you get around private-field privacy using bracket access or
// JSON.stringify?

// ---- EXPLANATION ----
// Bracket access like instance["#field"] does not work at all -> "#field" is
// just a string that happens to contain a hash character, completely
// unrelated to the actual private field, so it simply returns undefined.
// JSON.stringify only serializes normal enumerable own properties, and
// private fields are not that kind of property at all, so they are silently
// skipped from the output entirely.
// The trap is thinking privacy is just "hidden from typing it directly" -> it
// is hidden from every generic reflection technique too.

// ---- CODE ----
class Employee {
  #salary;

  constructor(name, salary) {
    this.name = name;
    this.#salary = salary;
  }
}

const employee = new Employee("Ravi", 85000);

console.log("bracket access with a string that looks similar:", employee["#salary"]);
console.log("JSON.stringify skips the private field entirely:", JSON.stringify(employee));

// ---- OUTPUT ----
// bracket access with a string that looks similar: undefined
// JSON.stringify skips the private field entirely: {"name":"Ravi"}

// ---- ANSWER ----
// Neither bracket access nor JSON.stringify can reach a private field -> it
// is invisible to every generic property-access technique, not just dot
// syntax.
