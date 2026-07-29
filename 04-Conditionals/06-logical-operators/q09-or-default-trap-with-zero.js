/* =============================================================
   04-Conditionals / 06-logical-operators / Q09
   ============================================================= */

// ---- QUESTION ----
// Why is `||` a dangerous way to supply a default when the real value can
// legitimately be `0`, an empty string, or `false`?

// ---- BEKKHA (Bangla) ----
// || sudhu undefined / null dekhe na, shob falsy value-ke reject kore.
// 0, "", false eguloo falsy -> egulo valid data holeo default-e chapa pore.
// Bug ta chup kore ashe: user 0 dilo, screen-e default number dekhachhe.
// Solution: hoy explicit check koro, na hoy ?? use koro (porer question).

// ---- CODE ----
const userDiscount = 0;
const userNickname = "";
const wantsEmails = false;

console.log("userDiscount || 10       =", userDiscount || 10, "<- 0 hariye gelo");
console.log("userNickname || 'Anonymous' =", userNickname || "Anonymous", "<- khali string hariye gelo");
console.log("wantsEmails || true      =", wantsEmails || true, "<- false hariye gelo");

// Thik upay: sudhu undefined / null hole default dao
const safeDiscount = userDiscount === undefined || userDiscount === null ? 10 : userDiscount;
console.log("safeDiscount =", safeDiscount);

const safeEmails = wantsEmails === undefined || wantsEmails === null ? true : wantsEmails;
console.log("safeEmails   =", safeEmails);

// ---- OUTPUT ----
// TO_FILL

// ---- UTTOR (short answer) ----
// || shob falsy value-ke default diye bodle dey, tai 0 / "" / false valid data
// hole || byabohar kora bipojjonok.
