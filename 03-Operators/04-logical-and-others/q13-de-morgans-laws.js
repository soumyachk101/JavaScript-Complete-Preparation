/* =============================================================
   03-Operators / 04-logical-and-others / Q13
   ============================================================= */

// ---- QUESTION ----
// What do De Morgan's laws say about negating && and || expressions?

// ---- EXPLANATION ----
// De Morgan's laws: !(A && B) equals (!A || !B), and !(A || B) equals
// (!A && !B) - negating a combined condition flips both the operator and each
// operand's negation.
// This matters because "not (logged in and verified)" reads naturally as
// "not logged in OR not verified", not as "not logged in AND not verified".
// Applying the law correctly avoids a very common off-by-logic bug when
// inverting a compound condition, especially in guard clauses.

// ---- CODE ----
function checkPair(isLoggedIn, isVerified) {
  const direct = !(isLoggedIn && isVerified);
  const viaDeMorgan = !isLoggedIn || !isVerified;
  console.log(
    "loggedIn:", isLoggedIn, "verified:", isVerified,
    "| !(A&&B):", direct, "| !A||!B:", viaDeMorgan, "| match:", direct === viaDeMorgan
  );
}
checkPair(true, true);
checkPair(true, false);
checkPair(false, true);
checkPair(false, false);

function checkEither(hasCoupon, isMember) {
  const direct = !(hasCoupon || isMember);
  const viaDeMorgan = !hasCoupon && !isMember;
  console.log(
    "coupon:", hasCoupon, "member:", isMember,
    "| !(A||B):", direct, "| !A&&!B:", viaDeMorgan, "| match:", direct === viaDeMorgan
  );
}
checkEither(true, false);
checkEither(false, false);

// A realistic guard clause rewritten with De Morgan's law.
function canCheckout(cartItemCount, hasShippingAddress) {
  // Instead of: if (!(cartItemCount > 0 && hasShippingAddress))
  if (cartItemCount <= 0 || !hasShippingAddress) {
    return "blocked";
  }
  return "allowed";
}
console.log(canCheckout(2, true));
console.log(canCheckout(0, true));
console.log(canCheckout(2, false));

// ---- OUTPUT ----
// loggedIn: true verified: true | !(A&&B): false | !A||!B: false | match: true
// loggedIn: true verified: false | !(A&&B): true | !A||!B: true | match: true
// loggedIn: false verified: true | !(A&&B): true | !A||!B: true | match: true
// loggedIn: false verified: false | !(A&&B): true | !A||!B: true | match: true
// coupon: true member: false | !(A||B): false | !A&&!B: false | match: true
// coupon: false member: false | !(A||B): true | !A&&!B: true | match: true
// allowed
// blocked
// blocked

// ---- ANSWER ----
// !(A && B) equals !A || !B, and !(A || B) equals !A && !B - negating a
// compound condition flips both the operator and every operand.
