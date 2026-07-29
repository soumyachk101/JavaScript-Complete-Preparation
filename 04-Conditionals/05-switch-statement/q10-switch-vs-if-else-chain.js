/* =============================================================
   04-Conditionals / 05-switch-statement / Q10
   ============================================================= */

// ---- QUESTION ----
// Solve the same problem twice, once with an if / else if chain and once with a
// switch. When is each one the better choice?

// ---- EXPLANATION ----
// When one value needs to match many fixed options, a switch reads more easily.
// For a range or complex condition (age > 18 && isMember), if/else if is better.
// A switch only compares the same value with ===, you can't write a condition in it.
// Both give the same result, only the readability and intent differ.

// ---- CODE ----
function feeWithIfChain(membershipType) {
  if (membershipType === "silver") {
    return 100;
  } else if (membershipType === "gold") {
    return 200;
  } else if (membershipType === "platinum") {
    return 500;
  } else {
    return 0;
  }
}

function feeWithSwitch(membershipType) {
  switch (membershipType) {
    case "silver":
      return 100;
    case "gold":
      return 200;
    case "platinum":
      return 500;
    default:
      return 0;
  }
}

const membershipList = ["silver", "gold", "platinum", "bronze"];
for (const membershipType of membershipList) {
  const ifResult = feeWithIfChain(membershipType);
  const switchResult = feeWithSwitch(membershipType);
  console.log(membershipType, "-> if:", ifResult, "| switch:", switchResult, "| same:", ifResult === switchResult);
}

// ---- OUTPUT ----
// silver -> if: 100 | switch: 100 | same: true
// gold -> if: 200 | switch: 200 | same: true
// platinum -> if: 500 | switch: 500 | same: true
// bronze -> if: 0 | switch: 0 | same: true

// ---- ANSWER ----
// One value against many fixed options -> a switch is clearer.
// A range or complex condition -> an if/else if chain is right.
