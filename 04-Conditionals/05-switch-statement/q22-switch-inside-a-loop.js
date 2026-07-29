/* =============================================================
   04-Conditionals / 05-switch-statement / Q22
   ============================================================= */

// ---- QUESTION ----
// If a switch is written inside a loop, does `break` stop the switch or stop the
// loop?

// ---- BEKKHA (Bangla) ----
// break sob somoy sobcheye kachher enclosing block-take target kore.
// Loop-er bhitor switch thakle break sudhu switch-take sesh kore, loop cholte thake.
// Loop thamate hole switch-er baire flag ba labeled break dorkar.
// Ek-i bhabe continue switch-er bhitor thekeo loop-er porer iteration-e chole jay.

// ---- CODE ----
const commandList = ["start", "pause", "stop", "start"];

console.log("--- break sudhu switch thamay ---");
for (const commandName of commandList) {
  switch (commandName) {
    case "stop":
      console.log(commandName, "-> switch theke berolam, kintu loop cholche");
      break;
    default:
      console.log(commandName, "-> processing");
  }
}

console.log("--- loop thamate hole flag lagbe ---");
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
    console.log("stop pelam -> loop bondho");
    break;
  }
}

// ---- OUTPUT ----
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// Loop-er bhitor switch-e break sudhu switch-take sesh kore, loop noy.
// Loop thamate flag ba labeled break lagbe.
