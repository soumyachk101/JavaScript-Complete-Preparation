/* =============================================================
   04-Conditionals / 05-switch-statement / Q08
   ============================================================= */

// ---- QUESTION ----
// Does `default` have to be the last clause in a switch? What happens if you
// write it in the middle?

// ---- EXPLANATION ----
// Where you write `default` doesn't matter at all, it can go anywhere.
// JS checks all the cases first, and only falls to default if none matched.
// So default is always a "last resort", regardless of position.
// But without a break at the end of default, it falls through to the next case.
// For readability, it's usually better to keep default at the end.

// ---- CODE ----
function showStock(itemName) {
  switch (itemName) {
    case "pen":
      console.log(itemName, "-> 50 pieces");
      break;
    default:
      console.log(itemName, "-> unknown item (default is in the middle)");
      break;
    case "book":
      console.log(itemName, "-> 12 pieces");
      break;
  }
}

showStock("pen");
showStock("book");
showStock("laptop");

// ---- OUTPUT ----
// pen -> 50 pieces
// book -> 12 pieces
// laptop -> unknown item (default is in the middle)

// ---- ANSWER ----
// Even placed anywhere, default only runs when no case matches.
// Still, for readability it's better to keep it at the end.
