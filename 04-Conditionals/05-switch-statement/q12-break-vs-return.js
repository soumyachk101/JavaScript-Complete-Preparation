/* =============================================================
   04-Conditionals / 05-switch-statement / Q12
   ============================================================= */

// ---- QUESTION ----
// What is the difference between using `break` and using `return` inside a
// switch that is written inside a function?

// ---- BEKKHA (Bangla) ----
// break sudhu switch block theke ber kore, function-er baki code cholte thake.
// return puro function-i sesh kore dey, tar por-er kono line cholé na.
// Switch-er por-eo kichhu kaj (log, cleanup) korte hole break use koro.
// Sathe sathe value ferot dite hole return-i sohoj.

// ---- CODE ----
function withBreak(orderStatus) {
  let messageText = "";
  switch (orderStatus) {
    case "paid":
      messageText = "payment complete";
      break;
    default:
      messageText = "payment pending";
      break;
  }
  console.log("  [withBreak] switch-er por-er line cholé");
  return messageText;
}

function withReturn(orderStatus) {
  switch (orderStatus) {
    case "paid":
      return "payment complete";
    default:
      return "payment pending";
  }
  // eslint-disable-next-line no-unreachable
  console.log("  [withReturn] ei line kokhono chholbe na");
}

console.log("withBreak('paid') ->", withBreak("paid"));
console.log("withReturn('paid') ->", withReturn("paid"));

// ---- OUTPUT ----
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// break sudhu switch chere, function chalu thake; return puro function sesh kore.
// Switch-er por-o kaj thakle break, na thakle return.
