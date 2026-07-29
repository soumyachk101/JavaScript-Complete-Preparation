/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q17
   ============================================================= */

// ---- QUESTION ----
// What is the `||` default-value trap, and why does `const count = input || 10`
// break when the real input is `0` or an empty string?

// ---- BEKKHA (Bangla) ----
// a || b mane: a truthy hole a, na hole b.
// Onek somoy default dite eta likha hoy: const limit = userLimit || 10.
// Kintu userLimit = 0 hole 0 falsy -> default 10 boshe jay, jeta bhul.
// Same bug "" (empty string) ar false-er khetreo hoy.
// Mane || "value nei" ar "value ache kintu falsy" - ei duita alada korte pare na.
// Ei somossar thik samadhan ?? (nullish coalescing) - porer question-e.

// ---- CODE ----
const userLimit = 0;
const limitWithOr = userLimit || 10;
console.log("userLimit =", userLimit);
console.log("userLimit || 10 =", limitWithOr, "(BUG: user 0 chaichilo)");

const userNickname = "";
const nicknameWithOr = userNickname || "Guest";
console.log("userNickname =", JSON.stringify(userNickname));
console.log('userNickname || "Guest" =', nicknameWithOr, "(BUG: khali naam-o overwrite holo)");

const isSubscribed = false;
console.log("isSubscribed || true =", isSubscribed || true, "(BUG: false hariye gelo)");

const missingLimit = undefined;
console.log("missingLimit || 10 =", (missingLimit || 10), "(ekhane || thik-i kaj korlo)");

// ---- OUTPUT ----
// userLimit = 0
// userLimit || 10 = 10 (BUG: user 0 chaichilo)
// userNickname = ""
// userNickname || "Guest" = Guest (BUG: khali naam-o overwrite holo)
// isSubscribed || true = true (BUG: false hariye gelo)
// missingLimit || 10 = 10 (ekhane || thik-i kaj korlo)

// ---- UTTOR (short answer) ----
// || sob falsy value-ke "nei" mone kore, tai 0, "" ar false-o default diye replace hoy.
// Sudhu tokhon-i || use koro jokhon sob falsy value-ke sotti-i "nei" dhorte chao.
