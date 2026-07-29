/* =============================================================
   05-Loops / 08-practice-problems / Q12
   ============================================================= */

// ---- QUESTION ----
// Print a right-angled star triangle of 5 rows.

// ---- BEKKHA (Bangla) ----
// Pattern-e nested loop lage: bahirer loop ROW gone, bhitorer loop sei
// row-er star gone. Trap: bhitorer loop-e console.log likhle protita star
// alada line-e chole jabe. Tai ekta string banao, ar row sesh hole ekbar
// print koro. Ba repeat() diye ek line-ei kaj sesh.

// ---- CODE ----
const totalRow = 5;

for (let rowNumber = 1; rowNumber <= totalRow; rowNumber++) {
  let rowText = "";
  for (let starNumber = 1; starNumber <= rowNumber; starNumber++) {
    rowText += "*";
  }
  console.log(rowText);
}

console.log("repeat() diye:");
for (let rowNumber = 1; rowNumber <= 3; rowNumber++) {
  console.log("*".repeat(rowNumber));
}

// ---- OUTPUT ----
// *
// **
// ***
// ****
// *****
// repeat() diye:
// *
// **
// ***

// ---- UTTOR (short answer) ----
// Bhitorer loop-e string banao, row sesh hole ek bar print koro.
