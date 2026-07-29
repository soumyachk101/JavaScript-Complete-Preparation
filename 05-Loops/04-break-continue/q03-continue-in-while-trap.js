/* =============================================================
   05-Loops / 04-break-continue / Q03
   ============================================================= */

// ---- QUESTION ----
// Why is `continue` dangerous inside a while loop but safe inside a for loop?

// ---- BEKKHA (Bangla) ----
// for loop-e update (i++) header-e thake — continue korleo seta cholé.
// while loop-e update body-r bhitore thake — continue korle sei line skip
// hoye jay, counter kokhono bare na, infinite loop.
// Fix: update-ke continue-er AGE rakho.

// ---- CODE ----
// for-e nirapod:
for (let index = 0; index < 5; index++) {
  if (index === 2) continue;      // i++ tobu cholbe
  process.stdout.write(index + " ");
}
console.log("<- for loop thik moto sesh holo");

// while-e sothik bhabe likhle:
let counter = 0;
while (counter < 5) {
  counter++;                       // update AGE
  if (counter === 3) continue;
  process.stdout.write(counter + " ");
}
console.log("<- while loop-o thik moto sesh holo");

// ---- OUTPUT ----
// 0 1 3 4 <- for loop thik moto sesh holo
// 1 2 4 5 <- while loop-o thik moto sesh holo

// ---- UTTOR (short answer) ----
// while-e continue update-ke skip kore dey. Update-ke continue-er age rakho.
