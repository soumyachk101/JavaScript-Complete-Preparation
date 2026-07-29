/* =============================================================
   07-Arrays / 02-add-and-remove / Q23
   ============================================================= */

// ---- QUESTION ----
// Remove an item by its VALUE (not its index) using indexOf() plus splice(), and
// handle the case where the value does not exist in the array.

// ---- BEKKHA (Bangla) ----
// splice() index chay, kintu amader kachhe prai value thake, tai indexOf() diye index ber kori.
// indexOf() na pele -1 return kore, ar seta seja splice() e dile SESH item muche jay - boro bug.
// Tai age check korte hoy: if (foundIndex !== -1) tarpor splice kora.
// indexOf() sudhu PROTHOM match tai dey, tai duplicate thakle ekta-i muchbe.
// Object khujte indexOf kaj kore na (reference compare), tokhon findIndex() lagbe.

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

// ---- UTTOR (short answer) ----
// indexOf() diye index ber kore splice(index, 1) korle value diye item mocha jay.
// indexOf() -1 dile splice na kore return korte hobe, na hole bhul item muche jabe.
