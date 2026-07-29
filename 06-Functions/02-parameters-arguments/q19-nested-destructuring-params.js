/* =============================================================
   06-Functions / 02-parameters-arguments / Q19
   ============================================================= */

// ---- QUESTION ----
// How does nested destructuring work in a parameter list and what is its
// biggest danger?

// ---- EXPLANATION ----
// Nested destructuring can pull fields directly from an object nested inside
// another object, like { userProfile: { address: { cityName } } }.
// Benefit: you get a deep value in one line. Downside: if any level in between
// is missing, you get an immediate TypeError -- because you can't destructure
// inside undefined.
// Common bug: assuming an API response's optional nested object will always
// exist. Fix -> give a "= {}" default at every nested level, or use optional
// chaining (?.) inside the function.

// ---- CODE ----
function showCity({ userName, address: { cityName, pinCode } }) {
  console.log("userName:", userName, "| cityName:", cityName, "| pinCode:", pinCode);
}
showCity({ userName: "Soumya", address: { cityName: "Kolkata", pinCode: 700001 } });

// Missing nested object -> TypeError
try {
  showCity({ userName: "Rahul" });
} catch (error) {
  console.log("Caught error:", error.message);
}

// Fix -> default at every nested level
function showCitySafe({ userName = "Guest", address: { cityName = "Unknown", pinCode = 0 } = {} } = {}) {
  console.log("safe -> userName:", userName, "| cityName:", cityName, "| pinCode:", pinCode);
}
showCitySafe({ userName: "Rahul" });
showCitySafe();
showCitySafe({ userName: "Anita", address: { cityName: "Delhi" } });

// Nested object + nested array together
function showFirstOrder({ customerName, orderList: [{ productName, quantity } = {}] = [] } = {}) {
  console.log("customerName:", customerName, "| productName:", productName, "| quantity:", quantity);
}
showFirstOrder({ customerName: "Soumya", orderList: [{ productName: "Laptop", quantity: 2 }] });
showFirstOrder({ customerName: "Karim", orderList: [] });

// Note: the intermediate object itself is NOT available unless you also name it
function keepAddress({ address: fullAddress, address: { cityName } }) {
  console.log("fullAddress:", fullAddress, "| cityName:", cityName);
}
keepAddress({ address: { cityName: "Howrah", pinCode: 711101 } });

// ---- OUTPUT ----
// userName: Soumya | cityName: Kolkata | pinCode: 700001
// Caught error: Cannot read properties of undefined (reading 'cityName')
// safe -> userName: Rahul | cityName: Unknown | pinCode: 0
// safe -> userName: Guest | cityName: Unknown | pinCode: 0
// safe -> userName: Anita | cityName: Delhi | pinCode: 0
// customerName: Soumya | productName: Laptop | quantity: 2
// customerName: Karim | productName: undefined | quantity: undefined
// fullAddress: { cityName: 'Howrah', pinCode: 711101 } | cityName: Howrah

// ---- ANSWER ----
// Nested destructuring pulls a deep value in one line, but a missing intermediate level throws a TypeError.
// Give a "= {}" default at every level, or use optional chaining inside the function.
