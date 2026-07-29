/* =============================================================
   08-Strings / 03-extract-and-slice / Q08
   ============================================================= */

// ---- QUESTION ----
// How does substring(start, end) extract a portion of a string?

// ---- BEKKHA (Bangla) ----
// substring o slice-er moto start theke end porjonto tukro dey, ar end
// ekhaneo exclusive. Simple positive index-er khetre duita ek-i kaj kore.
// Parthokko shudhu negative ba ulta-order argument dile dekha jay.
// Bhalo hoy ekta project-e ekta-i method-e beshi bhorsha kora.

// ---- CODE ----
const cityName = "Kolkata";

console.log("substring(0, 3) ->", cityName.substring(0, 3));
console.log("slice(0, 3) ->", cityName.slice(0, 3));
console.log("duita same ->", cityName.substring(0, 3) === cityName.slice(0, 3));

// ---- OUTPUT ----
// substring(0, 3) -> Kol
// slice(0, 3) -> Kol
// duita same -> true

// ---- UTTOR (short answer) ----
// Positive index-e substring ar slice ek-i result dey.
