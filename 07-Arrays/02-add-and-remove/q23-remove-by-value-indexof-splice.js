/* =============================================================
   07-Arrays / 02-add-and-remove / Q23
   ============================================================= */

// ---- QUESTION ----
// Remove an item by its VALUE (not its index) using indexOf() plus splice(), and
// handle the case where the value does not exist in the array.

// ---- EXPLANATION ----
// splice() needs an index, but we usually have the value, so we use indexOf() to find the index first.
// If indexOf() doesn't find it, it returns -1, and passing that straight to splice() deletes the LAST item - a serious bug.
// So you must check first: if (foundIndex !== -1) and only then call splice.
// indexOf() only gives the FIRST match, so if there are duplicates, only one gets removed.
// indexOf() doesn't work for finding objects (it compares by reference) - in that case you need findIndex().

// ---- CODE ----
function removeOneByValue(targetList, valueToRemove) {
  const foundIndex = targetList.indexOf(valueToRemove);
  if (foundIndex === -1) {
    console.log("  not found ->", valueToRemove);
    return false;
  }
  targetList.splice(foundIndex, 1);
  console.log("  removed", valueToRemove, "from index", foundIndex);
  return true;
}

const cityList = ["Dhaka", "Kolkata", "Sylhet", "Kolkata"];
console.log("Start cityList ->", cityList);

removeOneByValue(cityList, "Sylhet");
console.log("After removing Sylhet ->", cityList);

removeOneByValue(cityList, "Paris");
console.log("After trying Paris ->", cityList);

removeOneByValue(cityList, "Kolkata");
console.log("Only first duplicate went ->", cityList);

const wrongList = ["one", "two", "three"];
const missingIndex = wrongList.indexOf("four");
wrongList.splice(missingIndex, 1);
console.log("BUG demo: splice(-1) deleted the last item ->", wrongList);

// ---- OUTPUT ----
// Start cityList -> [ 'Dhaka', 'Kolkata', 'Sylhet', 'Kolkata' ]
//   removed Sylhet from index 2
// After removing Sylhet -> [ 'Dhaka', 'Kolkata', 'Kolkata' ]
//   not found -> Paris
// After trying Paris -> [ 'Dhaka', 'Kolkata', 'Kolkata' ]
//   removed Kolkata from index 1
// Only first duplicate went -> [ 'Dhaka', 'Kolkata' ]
// BUG demo: splice(-1) deleted the last item -> [ 'one', 'two' ]

// ---- ANSWER ----
// Getting the index with indexOf() and then calling splice(index, 1) removes an item by value.
// If indexOf() returns -1, you must return without calling splice, otherwise the wrong item gets removed.
