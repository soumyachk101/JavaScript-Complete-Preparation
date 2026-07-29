/* =============================================================
   04-Conditionals / 07-practice-problems / Q15
   ============================================================= */

// ---- QUESTION ----
// Calculate a cinema ticket price from the visitor's age and whether it is a
// weekend, with children and seniors getting a discount.

// ---- BEKKHA (Bangla) ----
// Duita factor ache: age ar weekend, tai age base price ber koro, tarpor
// weekend surcharge add koro. Ekshathe sob mishiye felle bug khuje pawa jay na.
// Step-e step-e korle prottek step-er value console-e dekha jay.
// Trap: age boundary (5, 12, 60) e >= naki > seta thik kore nao.

// ---- CODE ----
function findTicketPrice(visitorAge, isWeekend) {
  let basePrice;
  if (visitorAge < 5) {
    basePrice = 0;
  } else if (visitorAge <= 12) {
    basePrice = 100;
  } else if (visitorAge >= 60) {
    basePrice = 120;
  } else {
    basePrice = 200;
  }

  const weekendSurcharge = isWeekend && basePrice > 0 ? 50 : 0;
  return { basePrice: basePrice, weekendSurcharge: weekendSurcharge, finalPrice: basePrice + weekendSurcharge };
}

const visitorsToTest = [
  [3, false],
  [10, false],
  [10, true],
  [30, false],
  [30, true],
  [65, true],
];

for (const visitor of visitorsToTest) {
  const price = findTicketPrice(visitor[0], visitor[1]);
  console.log("age =", visitor[0], "| weekend =", visitor[1], "| base =", price.basePrice, "| surcharge =", price.weekendSurcharge, "| final =", price.finalPrice);
}

// ---- OUTPUT ----
// age = 3 | weekend = false | base = 0 | surcharge = 0 | final = 0
// age = 10 | weekend = false | base = 100 | surcharge = 0 | final = 100
// age = 10 | weekend = true | base = 100 | surcharge = 50 | final = 150
// age = 30 | weekend = false | base = 200 | surcharge = 0 | final = 200
// age = 30 | weekend = true | base = 200 | surcharge = 50 | final = 250
// age = 65 | weekend = true | base = 120 | surcharge = 50 | final = 170

// ---- UTTOR (short answer) ----
// Age theke base price ber koro, tarpor weekend surcharge alada kore jodo.
// Step alada rakhle prottek value dekha jay ar debug sohoj hoy.
