/* =============================================================
   05-Loops / 08-practice-problems / Q08
   ============================================================= */

// ---- QUESTION ----
// Remove duplicate values from an array.

// ---- BEKKHA (Bangla) ----
// Loop diye korte hole ekta notun array rakho ar includes() diye dekho
// value age ache kina. Eta O(n^2), karon includes protibar puro array
// khoje. Sob theke sohoj ar fast upay [...new Set(list)] — Set duplicate
// rakhtei pare na. Kintu mone rekho Set object-er khetre REFERENCE dekhe,
// tai duita alada {a:1} duitai thakbe.

// ---- CODE ----
const numberList = [1, 2, 2, 3, 1, 4];

const uniqueViaLoop = [];
for (const currentNumber of numberList) {
  if (!uniqueViaLoop.includes(currentNumber)) {
    uniqueViaLoop.push(currentNumber);
  }
}

console.log("Loop diye:", uniqueViaLoop);
console.log("Set diye:", [...new Set(numberList)]);

const objectList = [{ itemId: 1 }, { itemId: 1 }];
console.log("Object-e Set kaj kore na:", [...new Set(objectList)].length);

// ---- OUTPUT ----
// Loop diye: [ 1, 2, 3, 4 ]
// Set diye: [ 1, 2, 3, 4 ]
// Object-e Set kaj kore na: 2

// ---- UTTOR (short answer) ----
// [...new Set(list)] sob theke sohoj; object-er khetre reference dekhe, tai kaj kore na.
