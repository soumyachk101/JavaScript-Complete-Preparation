/* =============================================================
   04-Conditionals / 05-switch-statement / Q08
   ============================================================= */

// ---- QUESTION ----
// Does `default` have to be the last clause in a switch? What happens if you
// write it in the middle?

// ---- BEKKHA (Bangla) ----
// default kothay likhecho ta motei jorurio noy, jekono jaygay bosha jay.
// JS prothome sob case check kore, kono ta match na korle tobei default-e jay.
// Mane default sob somoy "last resort", position ja-i hok.
// Kintu default-er sesh-e break na dile porer case-e fallthrough hobe.
// Porar subidhar jonno default sadharoncoto sesh-e rakhai bhalo.

// ---- CODE ----
function showStock(itemName) {
  switch (itemName) {
    case "pen":
      console.log(itemName, "-> 50 pieces");
      break;
    default:
      console.log(itemName, "-> unknown item (default majhkhane ache)");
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
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// default jekono position-e likhle-o sudhu tokhon-i cholé jokhon kono case match kore na.
// Tobu porar subidhar jonno seta sesh-e rakha bhalo.
