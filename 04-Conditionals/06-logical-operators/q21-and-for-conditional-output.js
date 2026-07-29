/* =============================================================
   04-Conditionals / 06-logical-operators / Q21
   ============================================================= */

// ---- QUESTION ----
// How can `&&` be used to produce conditional output in one line instead of an
// `if` statement, and what trap must you avoid when doing that?

// ---- BEKKHA (Bangla) ----
// condition && value -> condition true hole value, na hole condition-er falsy value.
// Ei pattern UI-te khub cholé: badgeCount > 0 && "New!" type.
// Trap: number ke direct condition banale 0 falsy hoye 0-i return kore,
// ar screen-e "0" chhape. Tai comparison likho: count > 0 && ...
// Dui-ta branch lagle && noy, ternary use koro.

// ---- CODE ----
let unreadCount = 3;
console.log("unreadCount =", unreadCount);
console.log("output ->", unreadCount > 0 && "Tomar " + unreadCount + " ta notun message ache");

unreadCount = 0;
console.log("unreadCount =", unreadCount);
console.log("thik way   ->", unreadCount > 0 && "Tomar notun message ache");
console.log("bhul way   ->", unreadCount && "Tomar notun message ache", "<- 0 chapa porlo");

const isPremiumUser = true;
console.log("badge ->", isPremiumUser && "[PREMIUM]");

// dui branch lagle ternary
console.log("ternary ->", unreadCount > 0 ? "notun message ache" : "kono notun message nei");

// ---- OUTPUT ----
// TO_FILL

// ---- UTTOR (short answer) ----
// condition && value ek line-e conditional output dey.
// Number-ke direct condition banio na, count > 0 likho - na hole 0 print hoye jabe.
