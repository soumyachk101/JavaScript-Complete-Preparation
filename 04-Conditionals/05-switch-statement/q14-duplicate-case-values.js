/* =============================================================
   04-Conditionals / 05-switch-statement / Q14
   ============================================================= */

// ---- QUESTION ----
// What happens if the same value appears in two different `case` labels?

// ---- BEKKHA (Bangla) ----
// JS kono error dey na, duplicate case chuppi chap allow kore.
// Match kora hoy upor theke niche, tai prothom case-tai jete.
// Dwitiyo duplicate case kokhono chholbe na -> dead code.
// Boro switch-e ei bug lukiye thake, tai case value gulo unique rakho.

// ---- CODE ----
function checkStatus(statusCode) {
  switch (statusCode) {
    case 200:
      console.log(statusCode, "-> prothom 200 case (ei ta jete)");
      break;
    case 404:
      console.log(statusCode, "-> not found");
      break;
    case 200:
      console.log(statusCode, "-> dwitiyo 200 case (kokhono chholbe na)");
      break;
    default:
      console.log(statusCode, "-> unknown status");
  }
}

checkStatus(200);
checkStatus(404);
checkStatus(500);

// ---- OUTPUT ----
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// Duplicate case value-te error hoy na, prothom-tai match kore jete.
// Porer duplicate case dead code hoye pore thake.
