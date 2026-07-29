/* =============================================================
   04-Conditionals / 06-logical-operators / Q14
   ============================================================= */

// ---- QUESTION ----
// How can the short circuit behaviour of `&&` be used as a guard that stops a
// TypeError from being thrown?

// ---- EXPLANATION ----
// Reading a property of null or undefined throws a TypeError.
// Writing `obj && obj.prop` means: if the left side is falsy, the right side doesn't even run - so no crash.
// This is called a guard: check existence first, then use it.
// The result can still be null or undefined, so give it a default before displaying it.

// ---- CODE ----
const userProfile = null;

try {
  console.log("without a guard:", userProfile.email);
} catch (error) {
  console.log("error name =", error.name, "-> it crashed");
}

console.log("with a guard:", userProfile && userProfile.email);

const loggedInProfile = { email: "soumya@example.com" };
console.log("with a guard (real user):", loggedInProfile && loggedInProfile.email);

function sendMail(profile) {
  const address = (profile && profile.email) || "no-email";
  console.log("address to send mail to =", address);
}

sendMail(null);
sendMail(loggedInProfile);

// ---- OUTPUT ----
// error name = TypeError -> it crashed
// with a guard: null
// with a guard (real user): soumya@example.com
// address to send mail to = no-email
// address to send mail to = soumya@example.com

// ---- ANSWER ----
// obj && obj.prop -> if obj is falsy, the right side doesn't run, so there's no TypeError.
// This is called a short circuit guard.
