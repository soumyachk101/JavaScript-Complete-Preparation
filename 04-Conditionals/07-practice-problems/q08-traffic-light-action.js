/* =============================================================
   04-Conditionals / 07-practice-problems / Q08
   ============================================================= */

// ---- QUESTION ----
// Write a function that tells a driver what to do at a traffic light, handling
// red, yellow, green and any unknown colour.

// ---- BEKKHA (Bangla) ----
// Ekta value-r sathe kichu fixed option match korte hocche, tai switch perfect.
// Prottek case-e break dite hobe, na hole fallthrough hoye porer case-o cholé.
// default case unknown colour dhorbe, jemon signal noshto thakle.
// Input lowercase kore nile "RED" ar "red" dutoi kaj korbe.

// ---- CODE ----
function actionForLight(lightColour) {
  switch (lightColour.toLowerCase()) {
    case "red":
      return "stop";
    case "yellow":
      return "slow down and get ready";
    case "green":
      return "go";
    default:
      return "signal not working, drive carefully";
  }
}

const coloursToTest = ["red", "YELLOW", "green", "blue", "Red"];
for (const lightColour of coloursToTest) {
  console.log("light =", lightColour, "->", actionForLight(lightColour));
}

// ---- OUTPUT ----
// light = red -> stop
// light = YELLOW -> slow down and get ready
// light = green -> go
// light = blue -> signal not working, drive carefully
// light = Red -> stop

// ---- UTTOR (short answer) ----
// Fixed option gulor jonno switch use koro, default-e unknown case dhoro.
// Input lowercase kore nile case sensitivity-r bug hoy na.
