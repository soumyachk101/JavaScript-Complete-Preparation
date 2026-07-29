/* =============================================================
   08-Strings / 01-string-basics / Q10
   ============================================================= */

// ---- QUESTION ----
// How does .at(-1) help compared to using bracket access with a negative index?

// ---- BEKKHA (Bangla) ----
// Bracket-e negative index kaj kore na, karon [-1] ke property name
// hisebe khoje ar na peye undefined dey.
// .at() method negative index bojhe, -1 mane sesh character.
// Tai sesh character ante ar length - 1 lekhar dorkar hoy na.
// Trap holo: purono code-e [-1] likhe undefined peye confuse hoya.

// ---- CODE ----
const cityName = "Kolkata";

console.log("cityName ->", cityName);
console.log("bracket [-1] ->", cityName[-1]);
console.log("at(-1) ->", cityName.at(-1));
console.log("at(-2) ->", cityName.at(-2));
console.log("at(0) ->", cityName.at(0));
console.log("purono style sesh char ->", cityName[cityName.length - 1]);
console.log("at(100) ->", cityName.at(100));

// ---- OUTPUT ----
// cityName -> Kolkata
// bracket [-1] -> undefined
// at(-1) -> a
// at(-2) -> t
// at(0) -> K
// purono style sesh char -> a
// at(100) -> undefined

// ---- UTTOR (short answer) ----
// [-1] dey undefined, kintu .at(-1) sesh character dey.
