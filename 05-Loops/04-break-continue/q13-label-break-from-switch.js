/* =============================================================
   05-Loops / 04-break-continue / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you actually stop the loop from inside a switch?

// ---- EXPLANATION ----
// Give the loop a label and write "break labelName" inside the case. The label
// names the loop, so the break skips past the switch and ends the loop instead.
// This is one of the few places where a label really earns its keep, because a
// plain break there can only mean "end the switch".
// A common alternative is to move the switch into a function and use return.
// Real-world use: stopping a command reader as soon as a quit command arrives.

// ---- CODE ----
const commandList = ["load", "print", "quit", "print", "save"];

readLoop:
for (const currentCommand of commandList) {
  switch (currentCommand) {
    case "quit":
      console.log("quit received, stopping the loop");
      break readLoop;
    default:
      console.log("running command:", currentCommand);
  }
}

console.log("reader stopped");

// ---- OUTPUT ----
// running command: load
// running command: print
// quit received, stopping the loop
// reader stopped

// ---- ANSWER ----
// Label the loop and use "break labelName" inside the case, or move the switch
// into a function and return from it.
