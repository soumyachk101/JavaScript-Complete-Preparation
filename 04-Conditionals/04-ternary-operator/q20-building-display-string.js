/* =============================================================
   04-Conditionals / 04-ternary-operator / Q20
   ============================================================= */

// ---- QUESTION ----
// Build a complete order status line using several ternaries together for
// pluralisation, a status label and a payment note.

// ---- BEKKHA (Bangla) ----
// Ekta line-e onek choto choto decision lage: singular / plural, label, note.
// Prottekta-r jonno alada choto ternary rakho, boro nested ternary banio na.
// Ternary gulo age variable-e rakhle template literal porte sohoj hoy.
// Ei style-e code porishkar thake ar debug kora sohoj hoy.

// ---- CODE ----
function buildOrderLine(itemCount, isPaid, isExpress) {
  const itemWord = itemCount === 1 ? "item" : "items";
  const paymentNote = isPaid ? "paid" : "payment pending";
  const speedNote = isExpress ? "express delivery" : "standard delivery";
  return `${itemCount} ${itemWord} | ${paymentNote} | ${speedNote}`;
}

console.log(buildOrderLine(1, true, false));
console.log(buildOrderLine(3, false, true));
console.log(buildOrderLine(0, false, false));
console.log(buildOrderLine(12, true, true));

// ---- OUTPUT ----
// 1 item | paid | standard delivery
// 3 items | payment pending | express delivery
// 0 items | payment pending | standard delivery
// 12 items | paid | express delivery

// ---- UTTOR (short answer) ----
// Boro nested ternary na likhe, prottek decision-er jonno alada choto ternary
// variable-e rakho, tarpor template literal-e jodo.
