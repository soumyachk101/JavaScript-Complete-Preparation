/* =============================================================
   07-Arrays / 03-search-and-check / Q06
   ============================================================= */

// ---- QUESTION ----
// Check whether a permission exists in a list of granted permissions using includes(),
// and explain why includes() reads better than writing indexOf(...) !== -1.

// ---- EXPLANATION ----
// includes() returns true or false directly, so the code reads almost like an English sentence.
// Writing indexOf(...) !== -1 requires remembering two things: the -1 magic number and the comparison.
// People often forget the !== -1 and just write if(indexOf(...)) instead.
// Trap: an item at index 0 becomes falsy, so that bug passes silently.
// When you only need to know "is it there or not", includes() is always the better choice.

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

// ---- ANSWER ----
// includes() gives a direct boolean, so it's clean and safe for presence checks.
// indexOf() is only needed when you also need the actual position.
