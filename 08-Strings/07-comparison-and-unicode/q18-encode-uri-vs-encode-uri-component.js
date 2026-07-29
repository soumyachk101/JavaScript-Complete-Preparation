/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q18
   ============================================================= */

// ---- QUESTION ----
// What is the difference between encodeURI and encodeURIComponent?

// ---- EXPLANATION ----
// encodeURI is for encoding a whole URL — so it leaves structure characters
// like : / ? & = # untouched, otherwise the URL would break.
// encodeURIComponent is for encoding a single small piece (a query value)
// — it escapes those structure characters too.
// Trap: using encodeURI on a query value lets a stray & or = create an
// extra parameter, which is an injection-like bug.

// ---- CODE ----
const fullUrl = "https://site.com/search?q=hello world&page=2";
console.log("encodeURI          ->", encodeURI(fullUrl));
console.log("encodeURIComponent ->", encodeURIComponent(fullUrl));

const userValue = "tea & coffee=hot";
console.log("value with encodeURI          ->", "?q=" + encodeURI(userValue));
console.log("value with encodeURIComponent ->", "?q=" + encodeURIComponent(userValue));

console.log("encodeURI keeps ->", encodeURI("a:b/c?d=e#f"));
console.log("encodeURIComponent escapes ->", encodeURIComponent("a:b/c?d=e#f"));

// ---- OUTPUT ----
// encodeURI          -> https://site.com/search?q=hello%20world&page=2
// encodeURIComponent -> https%3A%2F%2Fsite.com%2Fsearch%3Fq%3Dhello%20world%26page%3D2
// value with encodeURI          -> ?q=tea%20&%20coffee=hot
// value with encodeURIComponent -> ?q=tea%20%26%20coffee%3Dhot
// encodeURI keeps -> a:b/c?d=e#f
// encodeURIComponent escapes -> a%3Ab%2Fc%3Fd%3De%23f

// ---- ANSWER ----
// encodeURI is for a whole URL and leaves structure characters (: / ? & = #) alone.
// encodeURIComponent is for a single value, and escapes those characters too.
