/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q05
   ============================================================= */

// ---- QUESTION ----
// How does console.log behave when you pass it several values at once, and how
// is that different from joining them with the + operator?

// ---- BEKKHA (Bangla) ----
// console.log-e comma diye koyekta value dile protita alada bhabe print hoy,
// majhe ekta space bosay, ar object hole structure dekhay.
// Kintu + diye jog korle sob-i STRING hoye jay -- object hole "[object Object]"
// dekhabe. Tai debug korar somoy comma use korao onek beshi safe.

// ---- CODE ----
const userName = "Soumya";
const userAge = 21;
const userProfile = { userName: userName, userAge: userAge };

console.log("With commas:", userName, userAge, userProfile);
console.log("With plus:  " + userName + " " + userAge + " " + userProfile);
console.log("Numbers stay numbers:", 10, 20);
console.log("Joined numbers become text:", 10 + 20, "but", "10" + "20");

// ---- OUTPUT ----
// With commas: Soumya 21 { userName: 'Soumya', userAge: 21 }
// With plus:  Soumya 21 [object Object]
// Numbers stay numbers: 10 20
// Joined numbers become text: 30 but 1020

// ---- UTTOR (short answer) ----
// Comma diye dile value gulo alada bhabe dekha jay; + diye dile sob string
// hoye jay ar object noshto hoye jay.
