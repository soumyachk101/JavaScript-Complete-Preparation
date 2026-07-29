/* =============================================================
   04-Conditionals / 05-switch-statement / Q02
   ============================================================= */

// ---- QUESTION ----
// How do `case` and `break` work together inside a switch statement?

// ---- BEKKHA (Bangla) ----
// case holo ekta possible value, ar break holo switch theke beronor darja.
// JS match hoya case-e ese code chalu kore, ar break na pawa porjonto cholte thake.
// break peleyi switch block puro chere beriye jay.
// Tai proti case-er sesh-e break rakha normal habit.

// ---- CODE ----
const trafficLight = "yellow";
console.log("trafficLight =", trafficLight);

switch (trafficLight) {
  case "red":
    console.log("red case -> gari thamao");
    break;
  case "yellow":
    console.log("yellow case -> dhire cholo");
    console.log("ekhono break asheni, tai ei line-o cholé");
    break;
  case "green":
    console.log("green case -> cholte paro");
    break;
}

console.log("break switch theke ber kore dilo");

// ---- OUTPUT ----
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// case value match kore, break sei jaygay switch bondho kore dey.
// Ek case-e ekadhik line thakte pare, break na asha porjonto sob cholé.
