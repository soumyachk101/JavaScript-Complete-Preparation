/* =============================================================
   07-Arrays / 03-search-and-check / Q06
   ============================================================= */

// ---- QUESTION ----
// Check whether a permission exists in a list of granted permissions using includes(),
// and explain why includes() reads better than writing indexOf(...) !== -1.

// ---- BEKKHA (Bangla) ----
// includes() sorasori true ba false dey, tai code-ta English bakya-r moto pora jay.
// indexOf(...) !== -1 lekhle du-ta jinis mone rakhte hoy: -1 magic number ar comparison.
// Onek somoy manush bhule !== -1 na likhe khali if(indexOf(...)) likhe fele.
// Trap: index 0-e thaka item falsy hoye jay, tai oi bug chup chap pass hoye jay.
// Jokhon sudhu "ache ki nai" janar dorkar, tokhon includes() sob somoy better choice.

// ---- CODE ----
const grantedPermissions = ["read", "write", "delete"];

console.log("Step 1 - granted permissions:", grantedPermissions);
console.log("Step 2 - includes read:", grantedPermissions.includes("read"));
console.log("Step 3 - includes admin:", grantedPermissions.includes("admin"));

console.log("Step 4 - old style indexOf !== -1 for read:", grantedPermissions.indexOf("read") !== -1);
console.log("Step 5 - old style indexOf !== -1 for admin:", grantedPermissions.indexOf("admin") !== -1);

const buggyReadCheck = Boolean(grantedPermissions.indexOf("read"));
console.log("Step 6 - buggy if(indexOf) for read at index 0:", buggyReadCheck);
console.log("Step 7 - includes gets it right:", grantedPermissions.includes("read"));

function canUserDelete(permissionList) {
  return permissionList.includes("delete");
}
console.log("Step 8 - canUserDelete:", canUserDelete(grantedPermissions));
console.log("Step 9 - canUserDelete on empty list:", canUserDelete([]));

// ---- OUTPUT ----
// Step 1 - granted permissions: [ 'read', 'write', 'delete' ]
// Step 2 - includes read: true
// Step 3 - includes admin: false
// Step 4 - old style indexOf !== -1 for read: true
// Step 5 - old style indexOf !== -1 for admin: false
// Step 6 - buggy if(indexOf) for read at index 0: false
// Step 7 - includes gets it right: true
// Step 8 - canUserDelete: true
// Step 9 - canUserDelete on empty list: false

// ---- UTTOR (short answer) ----
// includes() sorasori boolean dey, tai presence check-er jonno eta clean ar nirapod.
// indexOf() sudhu tokhon lagbe jokhon actual position-tao dorkar.
