/* =============================================================
   06-Functions / 02-parameters-arguments / Q19
   ============================================================= */

// ---- QUESTION ----
// How does nested destructuring work in a parameter list and what is its
// biggest danger?

// ---- BEKKHA (Bangla) ----
// Nested destructuring e object er bhitorer object theke sorasori field tana jay,
// jemon { userProfile: { address: { cityName } } }.
// Bhalo dik: ek line e deep value pao. Kharap dik: majher kono level missing
// hole sathe sathe TypeError -- karon undefined er bhitore destructure kora jay na.
// Common bug: API response er optional nested object dhore neoa. Fix -> protyekta
// nested level e "= {}" default dao, na hole function er bhitore optional
// chaining (?.) use koro.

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

// ---- UTTOR (short answer) ----
// Nested destructuring deep value ek line e ene dey, kintu majher level missing hole TypeError.
// Protyek level e "= {}" default dao, na hole bhitore optional chaining use koro.
