/* =============================================================
   08-Strings / 03-extract-and-slice / Q13
   ============================================================= */

// ---- QUESTION ----
// How does the at() method read a character, including from the end?

// ---- BEKKHA (Bangla) ----
// at(index) ekta character dey, ar bracket notation-er theke boro subidha
// holo eta NEGATIVE index nite pare. at(-1) mane last character.
// Age likhte hoto text[text.length - 1] - ekhon onek porishkar.
// Mone rakho at() ekta STRING dey, character type bole JS-e kichu nei.

// ---- CODE ----
const userName = "Soumya";

console.log("at(0) ->", userName.at(0));
console.log("at(2) ->", userName.at(2));
console.log("at(-1) last character ->", userName.at(-1));
console.log("purono style ->", userName[userName.length - 1]);

// ---- OUTPUT ----
// at(0) -> S
// at(2) -> u
// at(-1) last character -> a
// purono style -> a

// ---- UTTOR (short answer) ----
// at() character dey ar negative index-e shesh theke gone.
