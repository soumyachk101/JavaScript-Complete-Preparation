/* =============================================================
   12-ES6-Features / 01-let-const-and-blocks / Q12
   ============================================================= */

// ---- QUESTION ----
// What is shadowing, and what happens to the outer binding while an inner block
// reuses its name?

// ---- EXPLANATION ----
// Shadowing is declaring a name in an inner scope that already exists in an
// outer scope.
// Inside that inner scope every mention of the name resolves to the inner
// binding; the outer one is hidden but completely untouched.
// When the inner block ends, the outer name is visible again with its original
// value.
// Block scope makes this useful: you can borrow a short, meaningful name for a
// few lines without disturbing anything.
// The trap is thinking you are updating the outer value when you are actually
// creating a separate one.

// ---- CODE ----
const userRole = "guest";
console.log("outer before the block:", userRole);

{
  const userRole = "admin";
  console.log("first inner block:     ", userRole);

  {
    const userRole = "owner";
    console.log("nested inner block:    ", userRole);
  }

  console.log("back in the first block:", userRole);
}

console.log("outer after the blocks:", userRole);

function shadowInsideFunction() {
  let userRole = "editor";
  userRole = "moderator";
  return userRole;
}

console.log("function local value:", shadowInsideFunction(), "| outer still:", userRole);

// ---- OUTPUT ----
// outer before the block: guest
// first inner block:      admin
// nested inner block:     owner
// back in the first block: admin
// outer after the blocks: guest
// function local value: moderator | outer still: guest

// ---- ANSWER ----
// Shadowing hides an outer name behind a new inner binding for the length of
// the inner scope; the outer value is never modified.
