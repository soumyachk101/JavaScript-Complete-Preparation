/* =============================================================
   07-Arrays / 05-reduce / Q07
   ============================================================= */

// ---- QUESTION ----
// How do you find the largest number in an array using reduce()?

// ---- BEKKHA (Bangla) ----
// Accumulator-e "ekhon porjonto sob-cheye boro" ta rakhi ar protibar compare kori.
// Initial value hisebe prothom element diye dile negative number-eo thik kaj kore.
// Bhul: initial value 0 dile shob negative array-te answer 0 ashbe - trap!
// Math.max(...list) chhoto, kintu khub boro array-te spread fail korte pare.

// ---- CODE ----
const temperatureList = [-5, -12, -3, -20];

const highestTemperature = temperatureList.reduce(function (highestSoFar, currentTemperature) {
  return currentTemperature > highestSoFar ? currentTemperature : highestSoFar;
}, temperatureList[0]);

const buggyHighest = temperatureList.reduce(function (highestSoFar, currentTemperature) {
  return currentTemperature > highestSoFar ? currentTemperature : highestSoFar;
}, 0);

console.log("sothik highest ->", highestTemperature);
console.log("initial 0 dile bhul ->", buggyHighest);
console.log("Math.max diye ->", Math.max(...temperatureList));

// ---- OUTPUT ----
// sothik highest -> -3
// initial 0 dile bhul -> 0
// Math.max diye -> -3

// ---- UTTOR (short answer) ----
// Max ber korte accumulator-e boro-ta rakho; initial value prothom element dao, 0 noy.
