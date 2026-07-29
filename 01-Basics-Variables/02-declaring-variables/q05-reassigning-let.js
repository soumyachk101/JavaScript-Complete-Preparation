/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q05
   ============================================================= */

// ---- QUESTION ----
// Can a let variable change its value AND its type later in the program?

// ---- BEKKHA (Bangla) ----
// Ha -- let-e jotobar khushi notun value deoa jay, ar JavaScript dynamically
// typed bole type-o palte jete pare (number theke string).
// Kintu eta korte para mane eta kora UCHIT noy. Ek variable-e ek dhoroner
// jinis rakho, noile pore typeof check kore kore code bhorti hoye jabe.

// ---- CODE ----
let orderStatus = 1;
console.log("orderStatus =", orderStatus, "| type:", typeof orderStatus);

orderStatus = "shipped";
console.log("orderStatus =", orderStatus, "| type:", typeof orderStatus);

orderStatus = true;
console.log("orderStatus =", orderStatus, "| type:", typeof orderStatus);

let stableStatus = "pending";
stableStatus = "delivered";
console.log("Better habit, always a string:", stableStatus, "| type:", typeof stableStatus);

// ---- OUTPUT ----
// orderStatus = 1 | type: number
// orderStatus = shipped | type: string
// orderStatus = true | type: boolean
// Better habit, always a string: delivered | type: string

// ---- UTTOR (short answer) ----
// let-e value ar type dutoi badlano jay, kintu ek variable-e ek type rakhai
// bhalo obhyash.
