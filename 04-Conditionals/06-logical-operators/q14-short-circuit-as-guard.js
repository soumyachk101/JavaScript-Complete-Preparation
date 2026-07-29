/* =============================================================
   04-Conditionals / 06-logical-operators / Q14
   ============================================================= */

// ---- QUESTION ----
// How can the short circuit behaviour of `&&` be used as a guard that stops a
// TypeError from being thrown?

// ---- BEKKHA (Bangla) ----
// null ba undefined-er property porte gele TypeError hoy.
// obj && obj.prop likhle bam pash falsy hole dan pash chole-i na - tai crash nei.
// Ei ke bole guard: age astitto check, tarpor byabohar.
// Result null ba undefined ashte pare, tai display-er age default diye nao.

// ---- CODE ----
const userProfile = null;

try {
  console.log("guard chhara:", userProfile.email);
} catch (error) {
  console.log("error name =", error.name, "-> crash hoye gelo");
}

console.log("guard soho:", userProfile && userProfile.email);

const loggedInProfile = { email: "soumya@example.com" };
console.log("guard soho (real user):", loggedInProfile && loggedInProfile.email);

function sendMail(profile) {
  const address = (profile && profile.email) || "no-email";
  console.log("mail pathanor address =", address);
}

sendMail(null);
sendMail(loggedInProfile);

// ---- OUTPUT ----
// TO_FILL

// ---- UTTOR (short answer) ----
// obj && obj.prop -> obj falsy hole dan pash chole na, tai TypeError hoy na.
// Ekei bole short circuit guard.
