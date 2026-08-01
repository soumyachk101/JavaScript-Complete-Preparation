/* =============================================================
   03-Operators / 02-assignment / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the difference between =, == and ===?

// ---- EXPLANATION ----
// = ASSIGNS: it stores the right-hand value into the variable and evaluates to
// that value.
// == COMPARES with type coercion, so "5" == 5 is true.
// === COMPARES without coercion, so "5" === 5 is false.
// Writing = inside an if condition is the classic bug: the assignment runs, the
// variable is overwritten, and the condition tests the assigned value instead of
// comparing anything.

// ---- CODE ----
let userRole = "guest";
console.log("after assignment, userRole is:", userRole);

console.log('userRole == "admin"  :', userRole == "admin");
console.log('userRole === "admin" :', userRole === "admin");
console.log('"5" == 5             :', "5" == 5);
console.log('"5" === 5            :', "5" === 5);

// Wrong way: = inside a condition silently overwrites and always passes.
let accessLevel = "guest";
if ((accessLevel = "admin")) {
  console.log("wrong way - branch taken, accessLevel became:", accessLevel);
}

// Right way: compare with ===.
let checkedLevel = "guest";
if (checkedLevel === "admin") {
  console.log("right way - admin branch");
} else {
  console.log("right way - branch skipped, checkedLevel stays:", checkedLevel);
}

// ---- OUTPUT ----
// after assignment, userRole is: guest
// userRole == "admin"  : false
// userRole === "admin" : false
// "5" == 5             : true
// "5" === 5            : false
// wrong way - branch taken, accessLevel became: admin
// right way - branch skipped, checkedLevel stays: guest

// ---- ANSWER ----
// = stores a value, == compares after coercion, === compares value and type;
// only === belongs in a condition.
