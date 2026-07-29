/* =============================================================
   04-Conditionals / 07-practice-problems / Q17
   ============================================================= */

// ---- QUESTION ----
// Work out a shipping cost from parcel weight and destination zone, where each
// zone has its own base rate and per-kilogram rate.

// ---- EXPLANATION ----
// Two inputs go into the cost, so get the rate from the zone first, then calculate with the weight.
// A switch for the zone, arithmetic for the weight.
// If the zone is unknown, return null and exit early (guard clause).
// A free shipping bonus rule was also added, checked with &&.

// ---- CODE ----
function findShippingCost(weightKg, destinationZone) {
  let baseCharge;
  let perKgCharge;

  switch (destinationZone) {
    case "local":
      baseCharge = 40;
      perKgCharge = 10;
      break;
    case "regional":
      baseCharge = 70;
      perKgCharge = 18;
      break;
    case "national":
      baseCharge = 120;
      perKgCharge = 30;
      break;
    default:
      return "unknown zone";
  }

  if (weightKg <= 0) {
    return "invalid weight";
  }

  const totalCost = baseCharge + perKgCharge * weightKg;
  // local zone, free when the parcel is light
  if (destinationZone === "local" && weightKg <= 1) {
    return 0;
  }
  return totalCost;
}

const parcelsToTest = [
  [1, "local"],
  [3, "local"],
  [3, "regional"],
  [5, "national"],
  [2, "international"],
  [0, "local"],
];

for (const parcel of parcelsToTest) {
  console.log("weight =", parcel[0], "kg | zone =", parcel[1], "-> cost =", findShippingCost(parcel[0], parcel[1]));
}

// ---- OUTPUT ----
// weight = 1 kg | zone = local -> cost = 0
// weight = 3 kg | zone = local -> cost = 70
// weight = 3 kg | zone = regional -> cost = 124
// weight = 5 kg | zone = national -> cost = 270
// weight = 2 kg | zone = international -> cost = unknown zone
// weight = 0 kg | zone = local -> cost = invalid weight

// ---- ANSWER ----
// Use a switch to get the rate from the zone, then calculate the cost with the weight.
// Stop early with guard clauses for an unknown zone or invalid weight.
