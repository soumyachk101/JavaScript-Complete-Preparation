/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q22
   ============================================================= */

// ---- QUESTION ----
// Can object and array patterns be mixed inside one destructuring statement?

// ---- EXPLANATION ----
// Yes - the pattern simply mirrors the shape of the data, so braces and brackets
// can be nested in any combination and to any depth.
// Inside an array pattern a hole (an empty slot between commas) skips an element,
// which is handy when you only care about the second or third item.
// Common trap: deep patterns break loudly the moment the shape changes, so add
// "= {}" or "= []" defaults when parsing data you do not control.

// ---- CODE ----
const apiResult = {
  status: 200,
  data: {
    itemList: [
      { itemId: 1, label: "first" },
      { itemId: 2, label: "second" },
    ],
  },
};

const {
  status,
  data: { itemList: [, { label: secondLabel, itemId: secondId }] },
} = apiResult;

console.log("status:", status);
console.log("second item:", secondId, secondLabel);

// The same idea with the outer container being an array.
const rowList = [
  { rowName: "alpha", valueList: [10, 20] },
  { rowName: "beta", valueList: [30, 40] },
];
const [{ rowName: firstRowName, valueList: [firstValue] }] = rowList;
console.log("firstRowName:", firstRowName, "firstValue:", firstValue);

// A shape that does not match throws unless defaults are supplied.
try {
  const { data: { missingList: [firstMissing] } } = apiResult;
  console.log("never reached:", firstMissing);
} catch (error) {
  console.log("caught:", error.message);
}

// ---- OUTPUT ----
// status: 200
// second item: 2 second
// firstRowName: alpha firstValue: 10
// caught: undefined is not iterable (cannot read property Symbol(Symbol.iterator))

// ---- ANSWER ----
// Yes, patterns nest freely and mirror the data shape; array holes skip items,
// but mismatched shapes throw unless you add defaults.
