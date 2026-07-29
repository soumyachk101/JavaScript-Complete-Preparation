/* =============================================================
   04-Conditionals / 05-switch-statement / Q03
   ============================================================= */

// ---- QUESTION ----
// What does the `default` case do in a switch statement, and when does it run?

// ---- EXPLANATION ----
// default is switch's version of else. If no case matches, default runs.
// It's really useful for handling unknown or bad input.
// Adding a break in default is good practice too, even though it's usually last anyway.
// Without a default and no match, the switch does nothing at all, silently.

// ---- CODE ----
function describeRole(userRole) {
  switch (userRole) {
    case "admin":
      console.log(userRole, "-> full access");
      break;
    case "editor":
      console.log(userRole, "-> can edit content");
      break;
    default:
      console.log(userRole, "-> unknown role, giving guest access");
      break;
  }
}

describeRole("admin");
describeRole("editor");
describeRole("hacker");

// ---- OUTPUT ----
// admin -> full access
// editor -> can edit content
// hacker -> unknown role, giving guest access

// ---- ANSWER ----
// default runs when no case matches, it's switch's version of else.
// It should be kept to handle unknown input.
