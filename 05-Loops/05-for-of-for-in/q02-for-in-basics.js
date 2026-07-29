/* =============================================================
   05-Loops / 05-for-of-for-in / Q02
   ============================================================= */

// ---- QUESTION ----
// What does `for...in` give you on each iteration?

// ---- BEKKHA (Bangla) ----
// KEY dey (property-r naam), value noy. Value chaile object[key] likhte hobe.
// Eta object-er jonno banano — array-r jonno noy (porer question dekho).

// ---- CODE ----
const studentInfo = { name: "Soumya", age: 25, city: "Kolkata" };

for (const propertyName in studentInfo) {
  console.log(propertyName, "->", studentInfo[propertyName]);
}

// ---- OUTPUT ----
// name -> Soumya
// age -> 25
// city -> Kolkata

// ---- UTTOR (short answer) ----
// for...in key dey; value pete obj[key] likhte hoy.
