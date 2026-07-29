/* =============================================================
   05-Loops / 04-break-continue / Q12
   ============================================================= */

// ---- QUESTION ----
// If a switch sits inside a loop, does break stop the loop?

// ---- EXPLANATION ----
// No. A break always belongs to the nearest enclosing switch, loop, or labeled
// block. When a switch is the nearest one, the break only ends the switch and
// the loop keeps running with its next iteration.
// This surprises people who expect the loop to stop, so the code below prints
// every status even though a break is written in each case.
// Real-world use: knowing this stops silent bugs in menu or state handling code.

// ---- CODE ----
const paymentStatusList = ["paid", "failed", "paid", "refunded"];
let failureCount = 0;

for (const currentStatus of paymentStatusList) {
  switch (currentStatus) {
    case "paid":
      console.log("counted a paid payment");
      break;
    case "failed":
      failureCount++;
      console.log("counted a failure, loop still continues");
      break;
    default:
      console.log("unhandled status:", currentStatus);
  }
}

console.log("loop finished, failures:", failureCount);

// ---- OUTPUT ----
// counted a paid payment
// counted a failure, loop still continues
// counted a paid payment
// unhandled status: refunded
// loop finished, failures: 1

// ---- ANSWER ----
// No, the break belongs to the switch. It ends the switch only and the loop
// carries on to the next iteration.
