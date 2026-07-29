/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q05
   ============================================================= */

// ---- QUESTION ----
// How does console.log behave when you pass it several values at once, and how
// is that different from joining them with the + operator?

// ---- EXPLANATION ----
// When you give console.log several values separated by commas, each one
// gets printed separately, with a space between them, and it shows the
// structure if it's an object.
// But joining with + turns everything into a STRING -- an object will show
// as "[object Object]". So using commas while debugging is much safer.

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

// ---- ANSWER ----
// Using commas keeps the values shown separately; using + turns everything
// into a string and ruins the object.
