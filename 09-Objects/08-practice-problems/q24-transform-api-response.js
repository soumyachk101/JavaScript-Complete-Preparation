/* =============================================================
   09-Objects / 08-practice-problems / Q24
   ============================================================= */

// ---- QUESTION ----
// Write a function that reshapes a messy API response into a flat, clean list your UI can render.

// ---- EXPLANATION ----
// APIs often nest data and use different names than your UI wants, so map each
// record into the shape you actually need.
// The trap is assuming every optional block exists — one record without a
// profile crashes the whole map, so use optional chaining plus a ?? default.
// Doing the reshape once at the boundary keeps the rest of the code simple.

// ---- CODE ----
const apiResponse = {
  status: "ok",
  data: {
    users: [
      { user_id: 1, profile: { first_name: "Soumya", city: "Kolkata" }, is_active: true },
      { user_id: 2, profile: { first_name: "Rahul" }, is_active: false },
      { user_id: 3, is_active: true },
    ],
  },
};

function normalizeUsers(responseObject) {
  return (responseObject.data?.users ?? []).map((rawUser) => ({
    id: rawUser.user_id,
    name: rawUser.profile?.first_name ?? "Unknown",
    city: rawUser.profile?.city ?? "Not provided",
    active: Boolean(rawUser.is_active),
  }));
}

const normalizedUsers = normalizeUsers(apiResponse);

console.log("raw user count =", apiResponse.data.users.length);
console.log("normalized =", normalizedUsers);
console.log("active names =", normalizedUsers.filter((user) => user.active).map((user) => user.name));
console.log("empty response =", normalizeUsers({ status: "error" }));

// ---- OUTPUT ----
// raw user count = 3
// normalized = [
//   { id: 1, name: 'Soumya', city: 'Kolkata', active: true },
//   { id: 2, name: 'Rahul', city: 'Not provided', active: false },
//   { id: 3, name: 'Unknown', city: 'Not provided', active: true }
// ]
// active names = [ 'Soumya', 'Unknown' ]
// empty response = []

// ---- ANSWER ----
// Map each raw record into the shape the UI needs, guarding every optional block with ?. and a ?? default.
