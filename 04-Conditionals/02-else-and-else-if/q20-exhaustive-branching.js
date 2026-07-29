/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q20
   ============================================================= */

// ---- QUESTION ----
// What is the difference between exhaustive and non-exhaustive branching, and
// why is a default `else` safer when new values appear later?

// ---- BEKKHA (Bangla) ----
// Exhaustive mane: sombhabbo SOB case-er jonno ekta branch ache (ba else ache).
// Non-exhaustive mane: kichu value kono branch-e pore na -- undefined result ase.
// Ajke tomar 3ta status thakte pare, kal team ekta notun status jog korlo.
// else fallback thakle notun value-o ekta safe/known result pay, crash hoy na.
// else na thakle chup kore undefined chole jay ar bug onek pore dhora pore.

// ---- CODE ----
function labelNonExhaustive(orderStatus) {
  if (orderStatus === "pending") {
    return "Opekkhay ache";
  } else if (orderStatus === "shipped") {
    return "Pathano hoyeche";
  } else if (orderStatus === "delivered") {
    return "Pouche geche";
  }
}

function labelExhaustive(orderStatus) {
  if (orderStatus === "pending") {
    return "Opekkhay ache";
  } else if (orderStatus === "shipped") {
    return "Pathano hoyeche";
  } else if (orderStatus === "delivered") {
    return "Pouche geche";
  } else {
    return "Ojana status: " + String(orderStatus);
  }
}

const statusList = ["pending", "delivered", "cancelled", undefined];
for (let index = 0; index < statusList.length; index++) {
  const orderStatus = statusList[index];
  console.log("status " + String(orderStatus) + " -> non-exhaustive:", labelNonExhaustive(orderStatus), "| exhaustive:", labelExhaustive(orderStatus));
}

try {
  const badLabel = labelNonExhaustive("cancelled");
  console.log("badLabel.toUpperCase() try kortesi...");
  console.log(badLabel.toUpperCase());
} catch (error) {
  console.log("Runtime error dhora porlo:", error.message);
}

// ---- OUTPUT ----
// status pending -> non-exhaustive: Opekkhay ache | exhaustive: Opekkhay ache
// status delivered -> non-exhaustive: Pouche geche | exhaustive: Pouche geche
// status cancelled -> non-exhaustive: undefined | exhaustive: Ojana status: cancelled
// status undefined -> non-exhaustive: undefined | exhaustive: Ojana status: undefined
// badLabel.toUpperCase() try kortesi...
// Runtime error dhora porlo: Cannot read properties of undefined (reading 'toUpperCase')

// ---- UTTOR (short answer) ----
// Exhaustive branching-e sob case cover thake, tai kokhono silent undefined ase na.
// Default else rakhle notun/ojana value-o safe result pay ar bug taratari dhora pore.
