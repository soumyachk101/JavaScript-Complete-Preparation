/* =============================================================
   04-Conditionals / 05-switch-statement / Q03
   ============================================================= */

// ---- QUESTION ----
// What does the `default` case do in a switch statement, and when does it run?

// ---- BEKKHA (Bangla) ----
// default holo switch-er else. Kono case match na korle default cholé.
// Eta unknown ba bhul input handle korar jonno khub kaje lage.
// default-eo break dewa bhalo obhyash, jodio sadharoncoto seta sesh-e thake.
// default na thakle ar match na hole switch chup kore kichhui kore na.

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
      console.log(userRole, "-> unknown role, guest access dilam");
      break;
  }
}

describeRole("admin");
describeRole("editor");
describeRole("hacker");

// ---- OUTPUT ----
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// default cholé jokhon kono case match kore na, eta switch-er else.
// Unknown input handle korar jonno default rakha uchit.
