/* =============================================================
   04-Conditionals / 07-practice-problems / Q08
   ============================================================= */

// ---- QUESTION ----
// Write a function that tells a driver what to do at a traffic light, handling
// red, yellow, green and any unknown colour.

// ---- EXPLANATION ----
// Matching a value against a few fixed options is exactly what a switch is for.
// Each case needs a break, otherwise fallthrough causes the next case to run too.
// The default case catches unknown colors, like when a signal is broken.
// Lowercasing the input means "RED" and "red" both work.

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

// ---- ANSWER ----
// Use a switch for fixed options, and catch unknown cases in default.
// Lowercasing the input avoids case-sensitivity bugs.
