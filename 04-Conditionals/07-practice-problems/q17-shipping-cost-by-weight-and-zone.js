/* =============================================================
   04-Conditionals / 07-practice-problems / Q17
   ============================================================= */

// ---- QUESTION ----
// Work out a shipping cost from parcel weight and destination zone, where each
// zone has its own base rate and per-kilogram rate.

// ---- BEKKHA (Bangla) ----
// Duita input mile cost thik hocche, tai zone theke rate ber kore tarpor weight
// diye hisheb koro. Zone-er jonno switch, weight-er jonno arithmetic.
// Unknown zone hole null return kore agei beriye jao (guard clause).
// Free shipping-er ekta bonus rule-o add korlam, seta && diye check hoy.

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
  // local zone, halka parcel hole free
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

// ---- UTTOR (short answer) ----
// Zone theke rate ber korte switch, tarpor weight diye cost hisheb koro.
// Unknown zone ar invalid weight guard clause diye age-i thamiye dao.
