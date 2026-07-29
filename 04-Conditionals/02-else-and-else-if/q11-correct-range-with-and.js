/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you correctly write chained range checks in an `if / else if` chain
// using the `&&` operator?

// ---- BEKKHA (Bangla) ----
// Range check-e sob somoy duita alada comparison && diye jora lagate hoy.
// Jemon: `userAge >= 18 && userAge <= 60` -- duitai true hole tobei true.
// Chain-e uporer branch already boro value chheke ney, tai niche upper bound
// bar bar lekha lage na, kintu likhle code aro poriskar hoy.
// Niche prottek age-er jonno loop chalie chain-er result print korlam.

// ---- CODE ----
const ageList = [5, 17, 18, 40, 60, 61, 95];
console.log("ageList =", ageList.join(", "));

for (let index = 0; index < ageList.length; index++) {
  const userAge = ageList[index];
  let category = "";

  if (userAge >= 0 && userAge <= 12) {
    category = "child";
  } else if (userAge >= 13 && userAge <= 17) {
    category = "teen";
  } else if (userAge >= 18 && userAge <= 60) {
    category = "adult";
  } else if (userAge > 60) {
    category = "senior";
  } else {
    category = "invalid age";
  }

  console.log("userAge " + userAge + " -> " + category);
}

const testAge = 95;
console.log("Bhul way (18 <= testAge <= 60) =", 18 <= testAge <= 60);
console.log("Thik way (testAge >= 18 && testAge <= 60) =", testAge >= 18 && testAge <= 60);

// ---- OUTPUT ----
// ageList = 5, 17, 18, 40, 60, 61, 95
// userAge 5 -> child
// userAge 17 -> teen
// userAge 18 -> adult
// userAge 40 -> adult
// userAge 60 -> adult
// userAge 61 -> senior
// userAge 95 -> senior
// Bhul way (18 <= testAge <= 60) = true
// Thik way (testAge >= 18 && testAge <= 60) = false

// ---- UTTOR (short answer) ----
// Range check mane duita comparison && diye jora: value >= low && value <= high.
// Chain-e prottek branch-e ei form use korle result sob age-er jonno thik ase.
