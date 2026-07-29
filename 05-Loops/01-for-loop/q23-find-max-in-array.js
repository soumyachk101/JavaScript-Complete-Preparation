/* =============================================================
   05-Loops / 01-for-loop / Q23
   ============================================================= */

// ---- QUESTION ----
// Find the largest number in an array using a for loop (without Math.max).

// ---- BEKKHA (Bangla) ----
// Prothom element-ke "ekhon porjonto sobcheye boro" dhore nao, tarpor index 1
// theke loop koro. Kaake beshi pele take notun max koro.
// SAVDHAN: max = 0 diye shuru korle sob negative array-te bhul uttor dibe.

// ---- CODE ----
const temperatureList = [-5, -12, -3, -20];

let maximumValue = temperatureList[0];   // 0 noy — prothom element

for (let index = 1; index < temperatureList.length; index++) {
  if (temperatureList[index] > maximumValue) {
    maximumValue = temperatureList[index];
  }
}

console.log("sobcheye boro:", maximumValue);
console.log("Math.max diye milie dekho:", Math.max(...temperatureList));

// ---- OUTPUT ----
// sobcheye boro: -3
// Math.max diye milie dekho: -3

// ---- UTTOR (short answer) ----
// arr[0] theke shuru koro, index 1 theke compare koro. 0 theke shuru korio na.
