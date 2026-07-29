/* =============================================================
   07-Arrays / 01-array-basics / Q13
   ============================================================= */

// ---- QUESTION ----
// Assign a smaller number to an array's length property and show that the extra
// elements are permanently deleted.

// ---- BEKKHA (Bangla) ----
// length shudhu read korar jinis noy - eta writable, mane tumi set korte paro.
// Choto value set korle JavaScript baki element gulo mucche fele - eta truncate.
// length = 0 dile puro array khali hoye jay, tobe eta same array object-i thake
// (notun array toiri hoy na) - tai onno reference-o ei change dekhe.
// Trap: truncate kora data ferot ashe na - length abar barale khali hole pabe,
// purano value phire ashe na.

// ---- CODE ----
const monthNames = ["Jan", "Feb", "Mar", "Apr", "May"];
console.log("start ->", monthNames, "| length ->", monthNames.length);

monthNames.length = 3;
console.log("after length = 3 ->", monthNames, "| length ->", monthNames.length);

monthNames.length = 5;
console.log("back to length 5 ->", monthNames);
console.log("index 4 value ->", monthNames[4]);

monthNames.length = 0;
console.log("after length = 0 ->", monthNames, "| length ->", monthNames.length);

// ---- OUTPUT ----
// start -> [ 'Jan', 'Feb', 'Mar', 'Apr', 'May' ] | length -> 5
// after length = 3 -> [ 'Jan', 'Feb', 'Mar' ] | length -> 3
// back to length 5 -> [ 'Jan', 'Feb', 'Mar', <2 empty items> ]
// index 4 value -> undefined
// after length = 0 -> [] | length -> 0

// ---- UTTOR (short answer) ----
// length choto set korle element permanently mucha jay.
// Abar barale purano data phire ashe na, shudhu hole pao.
