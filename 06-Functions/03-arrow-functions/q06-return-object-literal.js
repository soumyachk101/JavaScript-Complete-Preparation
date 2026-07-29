/* =============================================================
   06-Functions / 03-arrow-functions / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you return an object literal directly from an arrow function, and why does it need extra parentheses?

// ---- EXPLANATION ----
// When JavaScript sees `{` right after `=>`, it treats it as a function BODY, not an object.
// So `(userName) => { userName: userName }` doesn't return an object -- it gives undefined.
// Solution: wrap the object in parentheses -> `(userName) => ({ userName: userName })`.
// Common bug: this is one of the most popular arrow function bugs, especially inside map().
// Remember: to return an object, wrap it in parens, or use braces with an explicit return.

// ---- CODE ----
// with one key, it's a silent bug: it becomes a label statement, returns undefined
const brokenUserMaker = (userName) => { userName: userName };
const fixedUserMaker = (userName, userAge) => ({ userName: userName, userAge: userAge });
const longFormUserMaker = (userName, userAge) => {
  return { userName: userName, userAge: userAge };
};

console.log("broken version:", brokenUserMaker("Soumya"));
console.log("fixed with parens:", fixedUserMaker("Soumya", 22));
console.log("long form:", longFormUserMaker("Soumya", 22));

// with two keys there's no silent bug, it's a direct SyntaxError
try {
  eval('const twoKeyBroken = (userName, userAge) => { userName: userName, userAge: userAge };');
} catch (err) {
  console.log("two keys without parens:", err.name);
}

const nameList = ["pen", "book"];
console.log("map without parens:", nameList.map((itemName) => { itemName: itemName }));
console.log("map with parens:", nameList.map((itemName) => ({ itemName: itemName })));

// ---- OUTPUT ----
// broken version: undefined
// fixed with parens: { userName: 'Soumya', userAge: 22 }
// long form: { userName: 'Soumya', userAge: 22 }
// two keys without parens: SyntaxError
// map without parens: [ undefined, undefined ]
// map with parens: [ { itemName: 'pen' }, { itemName: 'book' } ]

// ---- ANSWER ----
// To return an object literal, wrap it in parens: `=> ({ key: value })`.
// Otherwise `{` is treated as the body and undefined is returned.
