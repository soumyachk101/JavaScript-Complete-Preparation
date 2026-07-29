/* =============================================================
   08-Strings / 01-string-basics / Q05
   ============================================================= */

// ---- QUESTION ----
// What do the escape sequences \n, \t, \\, \" and \' actually produce inside a string?

// ---- BEKKHA (Bangla) ----
// Backslash string-er bhitore ekta "signal" character, tar porer character
// ke special meaning dey: \n newline, \t tab, \" quote etc.
// Nijer ekta real backslash chaile double backslash \\ likhte hoy.
// Trap holo: Windows path likhte giye single backslash dile \n ba \t
// accidentally newline ba tab hoye jay, ar length-o kome jay.

// ---- CODE ----
const newLineDemo = "first\nsecond";
const tabDemo = "name\tage";
const backslashDemo = "C:\\Users\\Soumya";
const quoteDemo = "she said \"ok\" and I said \'fine\'";

console.log("newline demo ->");
console.log(newLineDemo);
console.log("tab demo ->");
console.log(tabDemo);
console.log("backslash demo ->", backslashDemo);
console.log("backslash demo length ->", backslashDemo.length);
console.log("quote demo ->", quoteDemo);

// ---- OUTPUT ----
// newline demo ->
// first
// second
// tab demo ->
// name	age
// backslash demo -> C:\Users\Soumya
// backslash demo length -> 15
// quote demo -> she said "ok" and I said 'fine'

// ---- UTTOR (short answer) ----
// Backslash porer character-ke special banay; real backslash-er jonno \\ lagbe.
