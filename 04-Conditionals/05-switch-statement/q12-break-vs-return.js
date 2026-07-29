/* =============================================================
   04-Conditionals / 05-switch-statement / Q12
   ============================================================= */

// ---- QUESTION ----
// What is the difference between using `break` and using `return` inside a
// switch that is written inside a function?

// ---- EXPLANATION ----
// break only exits the switch block, the rest of the function's code keeps running.
// return ends the entire function right away, no line after it runs.
// If there's more work to do after the switch (logging, cleanup), use break.
// If you want to return a value immediately, return is simpler.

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
  console.log("  [withBreak] the line after the switch runs");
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
  console.log("  [withReturn] this line will never run");
}

console.log("withBreak('paid') ->", withBreak("paid"));
console.log("withReturn('paid') ->", withReturn("paid"));

// ---- OUTPUT ----
//   [withBreak] the line after the switch runs
// withBreak('paid') -> payment complete
// withReturn('paid') -> payment complete

// ---- ANSWER ----
// break only leaves the switch, the function keeps running; return ends the whole function.
// Use break if there's more work after the switch, otherwise use return.
