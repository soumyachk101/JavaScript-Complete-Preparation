/* =============================================================
   05-Loops / 04-break-continue / Q14
   ============================================================= */

// ---- QUESTION ----
// Does continue work inside a for...of loop?

// ---- EXPLANATION ----
// Yes. for...of is a real loop, so both break and continue behave normally in
// it. continue simply moves on to the next value produced by the iterator.
// There is no counter to forget to increment here, so the classic while-loop
// trap where continue causes an endless loop cannot happen with for...of.
// Real-world use: walking a list of values and quietly skipping the empty ones.

// ---- CODE ----
const submittedNameList = ["Ravi", "", "Meera", "   ", "Arjun"];
const cleanedNameList = [];

for (const currentName of submittedNameList) {
  if (currentName.trim() === "") {
    console.log("skipping an empty name entry");
    continue;
  }
  cleanedNameList.push(currentName);
  console.log("kept:", currentName);
}

console.log("cleaned list:", cleanedNameList);

// ---- OUTPUT ----
// kept: Ravi
// skipping an empty name entry
// kept: Meera
// skipping an empty name entry
// kept: Arjun
// cleaned list: [ 'Ravi', 'Meera', 'Arjun' ]

// ---- ANSWER ----
// Yes, continue skips to the next value of the iterator, and unlike while there
// is no counter that can be skipped by accident.
