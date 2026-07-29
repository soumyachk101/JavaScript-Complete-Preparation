/* =============================================================
   04-Conditionals / 05-switch-statement / Q10
   ============================================================= */

// ---- QUESTION ----
// Solve the same problem twice, once with an if / else if chain and once with a
// switch. When is each one the better choice?

// ---- BEKKHA (Bangla) ----
// Ekta value-ke onek fixed option-er sathe milate hole switch porte sohoj.
// Range ba complex condition (age > 18 && isMember) lagle if / else if bhalo.
// Switch sudhu === diye ek-i value compare kore, condition lekha jay na.
// Duitor result ek-i, sudhu readability ar intent alada.

// ---- CODE ----
function feeWithIfChain(membershipType) {
  if (membershipType === "silver") {
    return 100;
  } else if (membershipType === "gold") {
    return 200;
  } else if (membershipType === "platinum") {
    return 500;
  } else {
    return 0;
  }
}

function feeWithSwitch(membershipType) {
  switch (membershipType) {
    case "silver":
      return 100;
    case "gold":
      return 200;
    case "platinum":
      return 500;
    default:
      return 0;
  }
}

const membershipList = ["silver", "gold", "platinum", "bronze"];
for (const membershipType of membershipList) {
  const ifResult = feeWithIfChain(membershipType);
  const switchResult = feeWithSwitch(membershipType);
  console.log(membershipType, "-> if:", ifResult, "| switch:", switchResult, "| same:", ifResult === switchResult);
}

// ---- OUTPUT ----
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// Ek value bonam onek fixed option -> switch porishkar.
// Range ba jotil condition -> if / else if chain-i thik.
