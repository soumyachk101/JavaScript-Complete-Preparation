/* =============================================================
   04-Conditionals / 05-switch-statement / Q22
   ============================================================= */

// ---- QUESTION ----
// If a switch is written inside a loop, does `break` stop the switch or stop the
// loop?

// ---- EXPLANATION ----
// break always targets the closest enclosing block.
// If a switch is inside a loop, break only ends the switch, the loop keeps running.
// To stop the loop, you need a flag outside the switch, or a labeled break.
// The same way, continue from inside a switch also moves the loop to its next iteration.

// ---- CODE ----
const commandList = ["start", "pause", "stop", "start"];

console.log("--- break only stops the switch ---");
for (const commandName of commandList) {
  switch (commandName) {
    case "stop":
      console.log(commandName, "-> exited the switch, but the loop keeps running");
      break;
    default:
      console.log(commandName, "-> processing");
  }
}

console.log("--- stopping the loop needs a flag ---");
let shouldStop = false;
for (const commandName of commandList) {
  switch (commandName) {
    case "stop":
      shouldStop = true;
      break;
    default:
      console.log(commandName, "-> processing");
  }
  if (shouldStop) {
    console.log("got stop -> ending the loop");
    break;
  }
}

// ---- OUTPUT ----
// --- break only stops the switch ---
// start -> processing
// pause -> processing
// stop -> exited the switch, but the loop keeps running
// start -> processing
// --- stopping the loop needs a flag ---
// start -> processing
// pause -> processing
// got stop -> ending the loop

// ---- ANSWER ----
// break inside a switch that's inside a loop only ends the switch, not the loop.
// Stopping the loop needs a flag or a labeled break.
