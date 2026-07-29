/* =============================================================
   02-DataTypes / 04-objects-and-conversion / Q20  (PRACTICE)
   ============================================================= */

// ---- QUESTION ----
// Write a function that reads user data from an API-style response safely:
// return the name, the first order total as a number, and whether the profile
// is empty - without ever throwing on missing data.

// ---- EXPLANATION ----
// This combines the whole subfolder: optional chaining for the missing levels,
// ?? for defaults, Number() for the string amount arriving from the API, and
// Object.keys().length for the emptiness check.
// Notice the total arrives as text - a very common API detail that silently
// breaks arithmetic if you skip the conversion.

// ---- CODE ----
function readUserSummary(response) {
  const name = response?.data?.user?.name ?? "Unknown";

  const rawTotal = response?.data?.user?.orders?.[0]?.total;
  const firstOrderTotal = Number(rawTotal ?? 0);

  const profile = response?.data?.user?.profile ?? {};
  const profileIsEmpty = Object.keys(profile).length === 0;

  return { name, firstOrderTotal, profileIsEmpty };
}

const fullResponse = {
  data: { user: { name: "Soumya", orders: [{ total: "1250.50" }], profile: { city: "Kolkata" } } },
};
const partialResponse = { data: { user: { name: "Rahul" } } };

console.log("full   :", readUserSummary(fullResponse));
console.log("partial:", readUserSummary(partialResponse));
console.log("empty  :", readUserSummary(null));

// ---- OUTPUT ----
// full   : { name: 'Soumya', firstOrderTotal: 1250.5, profileIsEmpty: false }
// partial: { name: 'Rahul', firstOrderTotal: 0, profileIsEmpty: true }
// empty  : { name: 'Unknown', firstOrderTotal: 0, profileIsEmpty: true }

// ---- ANSWER ----
// Chain with ?., default with ??, convert API strings with Number(), and test
// emptiness with Object.keys().length.
