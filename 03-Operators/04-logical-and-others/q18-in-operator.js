/* =============================================================
   03-Operators / 04-logical-and-others / Q18
   ============================================================= */

// ---- QUESTION ----
// What does the "in" operator check, and how is it different from checking a
// value with truthiness?

// ---- EXPLANATION ----
// "key in object" returns true when the object (or anything up its prototype
// chain) HAS that key, regardless of what value is stored there.
// That is different from "object.key" truthiness checks, which return false for
// a key that exists but holds a falsy value like 0, "" or undefined.
// "in" also works on array indexes as string keys, and it walks the prototype
// chain, so it can return true for inherited methods too.
// Object.hasOwn (or hasOwnProperty) is the tool when you need OWN keys only.

// ---- CODE ----
const productRecord = { name: "Mouse", price: 0, discountCode: undefined };

console.log('"price" in productRecord         :', "price" in productRecord);
console.log("truthy check on price            :", Boolean(productRecord.price));
console.log('"discountCode" in productRecord  :', "discountCode" in productRecord);
console.log("truthy check on discountCode     :", Boolean(productRecord.discountCode));
console.log('"stock" in productRecord         :', "stock" in productRecord);

// Works with array indexes as string keys.
const colorList = ["red", "green", "blue"];
console.log('"1" in colorList  :', "1" in colorList);
console.log('"5" in colorList  :', "5" in colorList);

// It also sees inherited properties, unlike hasOwnProperty.
console.log('"toString" in productRecord          :', "toString" in productRecord);
console.log("productRecord.hasOwnProperty('toString'):", productRecord.hasOwnProperty("toString"));
console.log("Object.hasOwn(productRecord, 'price')   :", Object.hasOwn(productRecord, "price"));

// ---- OUTPUT ----
// "price" in productRecord         : true
// truthy check on price            : false
// "discountCode" in productRecord  : true
// truthy check on discountCode     : false
// "stock" in productRecord         : false
// "1" in colorList  : true
// "5" in colorList  : false
// "toString" in productRecord          : true
// productRecord.hasOwnProperty('toString'): false
// Object.hasOwn(productRecord, 'price')   : true

// ---- ANSWER ----
// "key in object" checks existence of the key (including inherited ones), not
// the truthiness of its value - use Object.hasOwn for own-keys-only checks.
