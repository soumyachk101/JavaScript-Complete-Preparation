/* =============================================================
   08-Strings / 02-search-methods / Q19
   ============================================================= */

// ---- QUESTION ----
// How does the /i regex flag give case-insensitive searching without changing the text?

// ---- BEKKHA (Bangla) ----
// /i flag regex engine-ke bole case ignore korte, tai text badlate hoy na.
// Ei way-te original casing thake, tai match kora text hubohu ferot pao.
// Trap: /i shudhu regex-e chole -- includes() ba indexOf()-e kono flag nei.
// test() boolean dey, search() index dey, match() actual matched text dey.

// ---- CODE ----
const headline = "Breaking NEWS from Dhaka";

console.log("headline ->", headline);
console.log("test /news/ ->", /news/.test(headline));
console.log("test /news/i ->", /news/i.test(headline));
console.log("search /news/i ->", headline.search(/news/i));
console.log("matched text ->", headline.match(/news/i)[0]);
console.log("all with gi ->", headline.match(/a/gi));

// ---- OUTPUT ----
// headline -> Breaking NEWS from Dhaka
// test /news/ -> false
// test /news/i -> true
// search /news/i -> 9
// matched text -> NEWS
// all with gi -> [ 'a', 'a', 'a' ]

// ---- UTTOR (short answer) ----
// /i flag case ignore kore ar original text achute rakhe; includes()-e eta kaj kore na.
