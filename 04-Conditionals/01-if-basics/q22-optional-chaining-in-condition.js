/* =============================================================
   04-Conditionals / 01-if-basics / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you safely read a nested object property inside an `if` condition,
// and what does optional chaining `?.` do when a middle level is missing?

// ---- BEKKHA (Bangla) ----
// guestProfile.address.city likhle, address jodi undefined hoy -> TypeError.
// Purono somadhan: && diye ek ek kore guard kora (a && a.b && a.b.c).
// Notun somadhan: optional chaining ?. - majher kono step null/undefined hole
// pura expression sathe sathe undefined dey, error thromay na.
// undefined === "Kolkata" false, tai if block chup kore skip hoy.
// TypeError ekta runtime error, tai try/catch diye dhora jay - niche dekhano holo.

// ---- CODE ----
const userProfile = {
  name: "Soumya",
  address: {
    city: "Kolkata"
  }
};

const guestProfile = {
  name: "Guest"
};

console.log("userProfile.address.city =", userProfile.address.city);

if (userProfile.address && userProfile.address.city === "Kolkata") {
  console.log("Purono way: && diye guard kore check");
}

if (userProfile?.address?.city === "Kolkata") {
  console.log("Optional chaining: ?. diye ek line-e safe check");
}

console.log("guestProfile?.address?.city =", guestProfile?.address?.city);

if (guestProfile?.address?.city === "Kolkata") {
  console.log("Ei line chhapbe na, value undefined");
}

try {
  if (guestProfile.address.city === "Kolkata") {
    console.log("Ei line-o chhapbe na");
  }
} catch (error) {
  console.log("?. chhara error:", error.name);
  console.log("Message:", error.message);
}

// ---- OUTPUT ----
// userProfile.address.city = Kolkata
// Purono way: && diye guard kore check
// Optional chaining: ?. diye ek line-e safe check
// guestProfile?.address?.city = undefined
// ?. chhara error: TypeError
// Message: Cannot read properties of undefined (reading 'city')

// ---- UTTOR (short answer) ----
// ?. majher step missing hole undefined dey, error dey na.
// Tai nested property condition-e ?. use kore safe bhabe check koro.
