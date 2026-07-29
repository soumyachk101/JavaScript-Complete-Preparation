/* =============================================================
   08-Strings / 05-split-join-templates / Q12
   ============================================================= */

// ---- QUESTION ----
// What separator does join() use when you pass no argument at all?

// ---- BEKKHA (Bangla) ----
// join() argument chhara comma use kore, khali string noy - eta boro trap.
// Onek student bhabe join() mane sob jode jabe, kintu comma dhuke jay.
// Same jinis String(array) ba array-r toString()-e-o hoy.
// Comma na chaile spashto bhabe join("") likhte hobe.

// ---- CODE ----
const digitList = ["4", "0", "7"];

console.log("join() default  :", digitList.join());
console.log("join(\"\") diye   :", digitList.join(""));
console.log("String(array)   :", String(digitList));
console.log("default == comma?:", digitList.join() === digitList.join(","));

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// join()-er default separator comma; khali chai hole join("") likhte hobe.
