/* =============================================================
   15-Classes-OOP / 01-class-basics / Q16
   ============================================================= */

// ---- QUESTION ----
// What is the difference between redeclaring a class in the same scope and
// shadowing it inside a nested block?

// ---- EXPLANATION ----
// Class declarations are block scoped, like `let` and `const`.
// Declaring the same class name twice in one scope is a SyntaxError, the same way
// two `let` declarations of one name would be.
// Declaring it again inside a nested block is legal shadowing: the inner class hides
// the outer one only inside that block.
// The trap is thinking the inner class replaced the outer one -> the outer class is
// untouched once the block ends.

// ---- CODE ----
class NotificationWidget {
  constructor() {
    this.origin = "outer scope";
  }
}

{
  class NotificationWidget {
    constructor() {
      this.origin = "inner block";
    }
  }
  console.log("inside the block:", new NotificationWidget().origin);
}

console.log("after the block ends:", new NotificationWidget().origin);

try {
  eval("class DuplicateName {} class DuplicateName {}");
} catch (error) {
  console.log("redeclaring in one scope throws:", error.constructor.name);
  console.log("the reason given:", error.message);
}

// ---- OUTPUT ----
// inside the block: inner block
// after the block ends: outer scope
// redeclaring in one scope throws: SyntaxError
// the reason given: Identifier 'DuplicateName' has already been declared

// ---- ANSWER ----
// Two class declarations of one name in the same scope is a SyntaxError, while a
// nested block may shadow the name harmlessly.
