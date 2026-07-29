/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q09
   ============================================================= */

// ---- QUESTION ----
// What is the Node.js error-first callback convention, and how do you write a function that follows it?

// ---- BEKKHA (Bangla) ----
// Node style e callback er first parameter sob somoy error: callback(error, data).
// Kaj thik moto hole error hoy null, ar data thake; fail korle error ekta Error object hoy.
// Keno ei niyom: async kaj e try/catch kaj kore na, tai error ke data er sathe pathate hoy.
// Common bug: success path e callback(data) likhe fela - tokhon data ta error slot e chole jay
// ar caller mone kore fail hoyeche.
// Aro ekta bug: error pathanor por return na dile niche success callback o chole jay - double call.

// ---- CODE ----
const userDatabase = {
  1: { userId: 1, userName: "Soumya" },
  2: { userId: 2, userName: "Rahim" }
};

function fetchUserData(userId, resultCallback) {
  setTimeout(function lookUpUser() {
    const foundUser = userDatabase[userId];
    if (!foundUser) {
      resultCallback(new Error("user not found for id " + userId), null);
      return; // important: stop here, otherwise both branches fire
    }
    resultCallback(null, foundUser);
  }, 50);
}

console.log("asking for user 1 ...");
fetchUserData(1, function handleUser(fetchError, userData) {
  if (fetchError) {
    console.log("error branch:", fetchError.message);
    return;
  }
  console.log("success branch, userName is:", userData.userName);
});

console.log("asking for user 99 ...");
fetchUserData(99, (fetchError, userData) => {
  if (fetchError) {
    console.log("error branch:", fetchError.message);
    return;
  }
  console.log("success branch, userName is:", userData.userName);
});

console.log("both requests are pending, sync code finished");

// ---- OUTPUT ----
// __OUTPUT__

// ---- UTTOR (short answer) ----
// Node convention: callback(error, data) - success hole error null.
// Error pathanor por return dite bhulbe na.
