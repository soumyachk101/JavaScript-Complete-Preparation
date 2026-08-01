/* =============================================================
   03-Operators / 04-logical-and-others / Q20
   ============================================================= */

// ---- QUESTION ----
// What does the delete operator actually do, and what can't it do?

// ---- EXPLANATION ----
// delete removes a property from an object entirely - after delete, "key in
// object" becomes false, which is different from setting the value to undefined
// (the key would still exist there).
// It returns true when the removal succeeds or the property never existed, and
// false when the property is non-configurable and cannot be removed.
// delete does NOT work on plain variables or function declarations - only on
// object properties - and using it on an array index leaves a HOLE (the length
// stays the same) rather than shifting elements down like splice would.

// ---- CODE ----
const userProfile = { name: "Ada", age: 30 };
console.log("before delete:", userProfile);
delete userProfile.age;
console.log("after delete :", userProfile);
console.log('"age" in userProfile:', "age" in userProfile);

// delete vs setting to undefined - the key still exists in the second case.
const settingsA = { theme: "dark" };
const settingsB = { theme: "dark" };
delete settingsA.theme;
settingsB.theme = undefined;
console.log('"theme" in settingsA (deleted)      :', "theme" in settingsA);
console.log('"theme" in settingsB (set undefined):', "theme" in settingsB);

// delete on an array index leaves a hole, length is unchanged.
const numberList = [10, 20, 30];
delete numberList[1];
console.log("after delete on array:", numberList, "| length:", numberList.length);

// It cannot remove a plain variable.
var localCounter = 1;
const removedVariable = delete localCounter;
console.log("delete on a var returns:", removedVariable, "| still exists:", localCounter);

// ---- OUTPUT ----
// before delete: { name: 'Ada', age: 30 }
// after delete : { name: 'Ada' }
// "age" in userProfile: false
// "theme" in settingsA (deleted)      : false
// "theme" in settingsB (set undefined): true
// after delete on array: [ 10, <1 empty item>, 30 ] | length: 3
// delete on a var returns: false | still exists: 1

// ---- ANSWER ----
// delete removes an object property so the key stops existing, but it cannot
// touch a plain variable and leaves a hole rather than reindexing an array.
