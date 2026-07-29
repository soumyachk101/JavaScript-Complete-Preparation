/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q18
   ============================================================= */

// ---- QUESTION ----
// How does the nullish coalescing operator `??` fix the `||` default trap, and
// exactly which values make it fall back to the default?

// ---- BEKKHA (Bangla) ----
// ?? sudhu null ar undefined dekhe, baki kono falsy value dekhe na.
// a ?? b mane: a null ba undefined hole b, na hole a.
// Tai 0, "", false, NaN sob nijer value niye thake - default boshe na.
// Rule of thumb: "value nei" bojhate ??, "falsy manei nei" bojhate ||.
// Sabdhan: a || b ?? c ek sathe likhle SyntaxError, bracket dite hobe.

// ---- CODE ----
const userLimit = 0;
console.log("userLimit || 10 =", userLimit || 10, "(bhul)");
console.log("userLimit ?? 10 =", userLimit ?? 10, "(thik)");

const userNickname = "";
console.log('userNickname || "Guest" =', userNickname || "Guest", "(bhul)");
console.log('userNickname ?? "Guest" =', userNickname ?? "Guest", "(thik, khali string-i rakhlo)");

const isSubscribed = false;
console.log("isSubscribed ?? true =", isSubscribed ?? true, "(false thik-i roilo)");

const missingSetting = undefined;
const nulledSetting = null;
console.log("missingSetting ?? 'default' =", missingSetting ?? "default");
console.log("nulledSetting ?? 'default' =", nulledSetting ?? "default");

console.log("NaN ?? 5 =", NaN ?? 5, "(NaN null noy, tai NaN-i roilo)");

// ---- OUTPUT ----
// userLimit || 10 = 10 (bhul)
// userLimit ?? 10 = 0 (thik)
// userNickname || "Guest" = Guest (bhul)
// userNickname ?? "Guest" =  (thik, khali string-i rakhlo)
// isSubscribed ?? true = false (false thik-i roilo)
// missingSetting ?? 'default' = default
// nulledSetting ?? 'default' = default
// NaN ?? 5 = NaN (NaN null noy, tai NaN-i roilo)

// ---- UTTOR (short answer) ----
// ?? sudhu null ar undefined-e default dey, onno falsy value chhue-o dekhe na.
// Number ba string default dite sob somoy ?? use koro, || noy.
