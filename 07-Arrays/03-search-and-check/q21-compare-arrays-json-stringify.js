/* =============================================================
   07-Arrays / 03-search-and-check / Q21
   ============================================================= */

// ---- QUESTION ----
// Show why comparing two arrays with === always returns false, then compare them with
// JSON.stringify() and demonstrate the cases where that shortcut gives a wrong answer.

// ---- BEKKHA (Bangla) ----
// Array object, tai === reference compare kore - alada duita array kokhono === hobe na.
// JSON.stringify() duitake string banay, tai [1,2] ar [1,2] same string hoye compare hoy.
// Kintu eta ekta shortcut, purno solution noy - onek edge case-e bhul uttor dey.
// Trap 1: undefined ar null dutoi "null" hoye jay, tai tara same mone hoy.
// Trap 2: NaN o "null" hoye jay, ar order alada holei false dey (jeta thik-i, but mone rakhte hobe).
// Trap 3: boro array-e string banano dhire, ar circular reference thakle error throw kore.

// ---- CODE ----
const firstColorList = ["red", "green"];
const secondColorList = ["red", "green"];

console.log("Step 1 - first list:", firstColorList);
console.log("Step 2 - second list:", secondColorList);
console.log("Step 3 - firstColorList === secondColorList:", firstColorList === secondColorList);
console.log("Step 4 - same reference compared to itself:", firstColorList === firstColorList);

function areArraysEqualByJson(leftList, rightList) {
  return JSON.stringify(leftList) === JSON.stringify(rightList);
}

console.log("Step 5 - JSON compare equal lists:", areArraysEqualByJson(firstColorList, secondColorList));
console.log("Step 6 - JSON compare different order:", areArraysEqualByJson(["red", "green"], ["green", "red"]));
console.log("Step 7 - JSON compare different length:", areArraysEqualByJson([1, 2], [1, 2, 3]));

console.log("Step 8 - undefined vs null trap:", areArraysEqualByJson([undefined], [null]));
console.log("Step 9 - stringified undefined becomes:", JSON.stringify([undefined]));
console.log("Step 10 - NaN vs null trap:", areArraysEqualByJson([NaN], [null]));

const circularList = [1, 2];
circularList.push(circularList);
try {
  console.log("Step 11 - stringifying a circular array...");
  console.log(JSON.stringify(circularList));
} catch (compareError) {
  console.log("Step 12 - caught error:", compareError.message.split("\n")[0]);
}

// ---- OUTPUT ----
// Step 1 - first list: [ 'red', 'green' ]
// Step 2 - second list: [ 'red', 'green' ]
// Step 3 - firstColorList === secondColorList: false
// Step 4 - same reference compared to itself: true
// Step 5 - JSON compare equal lists: true
// Step 6 - JSON compare different order: false
// Step 7 - JSON compare different length: false
// Step 8 - undefined vs null trap: true
// Step 9 - stringified undefined becomes: [null]
// Step 10 - NaN vs null trap: true
// Step 11 - stringifying a circular array...
// Step 12 - caught error: Converting circular structure to JSON

// ---- UTTOR (short answer) ----
// === array-er reference milay, tai alada duita array kokhono === hobe na.
// JSON.stringify() choto simple array-e chole, kintu undefined/NaN/circular-e bhul ba error dey.
