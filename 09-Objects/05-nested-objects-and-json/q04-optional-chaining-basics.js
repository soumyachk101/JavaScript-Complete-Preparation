/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q04
   ============================================================= */

// ---- QUESTION ----
// What does the optional chaining operator ?. do?

// ---- EXPLANATION ----
// a?.b returns undefined when a is null or undefined, instead of throwing.
// If a has any other value the access continues exactly like a normal dot.
// Unlike &&, it only reacts to null and undefined, so 0 and "" pass through.
// Real-world use: reading optional sections of a config or API response.
// The common trap: it protects the step it is written on, not the whole line,
// so a?.b.c still throws if b is missing.

// ---- CODE ----
const employeeRecord = { name: "Arjun", manager: { name: "Priya" } };
const internRecord = { name: "Dev" };

console.log("manager name =", employeeRecord.manager?.name);
console.log("no manager at all =", internRecord.manager?.name);

const countHolder = { visitCount: 0 };
console.log("&& stops on zero =", countHolder.visitCount && countHolder.visitCount.toFixed(2));
console.log("?. does not stop on zero =", countHolder.visitCount?.toFixed(2));

try {
  console.log(employeeRecord.manager?.address.city);
} catch (chainError) {
  console.log("only the marked step is protected ->", chainError.message);
}

// ---- OUTPUT ----
// manager name = Priya
// no manager at all = undefined
// && stops on zero = 0
// ?. does not stop on zero = 0.00
// only the marked step is protected -> Cannot read properties of undefined (reading 'city')

// ---- ANSWER ----
// ?. short-circuits to undefined when the left side is null or undefined,
// avoiding a TypeError, but it only guards the step it is written on.
