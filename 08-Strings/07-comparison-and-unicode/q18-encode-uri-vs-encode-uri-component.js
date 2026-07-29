/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q18
   ============================================================= */

// ---- QUESTION ----
// What is the difference between encodeURI and encodeURIComponent?

// ---- BEKKHA (Bangla) ----
// encodeURI purota URL encode korar jonno - tai eta : / ? & = # er moto
// structure character-gulo chere dey, noile URL bhenge jabe.
// encodeURIComponent ekta chhoto tukro (query value) encode korar jonno -
// eta oi structure character-guloke-o escape kore dey.
// Trap: query value-te encodeURI use korle & ba = kete giye extra parameter
// toiri kore dey, seta injection-er moto bug.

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

// ---- UTTOR (short answer) ----
// encodeURI pura URL-er jonno, structure character (: / ? & = #) chere dey.
// encodeURIComponent ekta value-r jonno, oi character-gulo-o escape kore.
