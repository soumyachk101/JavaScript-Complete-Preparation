/* =============================================================
   04-Conditionals / 05-switch-statement / Q02
   ============================================================= */

// ---- QUESTION ----
// How do `case` and `break` work together inside a switch statement?

// ---- EXPLANATION ----
// `case` is a possible value, and `break` is the exit door out of the switch.
// JS jumps to the matching case and runs the code, continuing until it hits a break.
// Once break is hit, it leaves the switch block entirely.
// So it's normal practice to put a break at the end of every case.

// ---- CODE ----
const trafficLight = "yellow";
console.log("trafficLight =", trafficLight);

switch (trafficLight) {
  case "red":
    console.log("red case -> stop the car");
    break;
  case "yellow":
    console.log("yellow case -> slow down");
    console.log("no break yet, so this line runs too");
    break;
  case "green":
    console.log("green case -> you can go");
    break;
}

console.log("break took us out of the switch");

// ---- OUTPUT ----
// trafficLight = yellow
// yellow case -> slow down
// no break yet, so this line runs too
// break took us out of the switch

// ---- ANSWER ----
// case matches the value, break ends the switch right there.
// A case can have multiple lines, all of them run until a break is reached.
