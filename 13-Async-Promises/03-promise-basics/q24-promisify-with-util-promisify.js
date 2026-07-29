/* =============================================================
   13-Async-Promises / 03-promise-basics / Q24
   ============================================================= */

// ---- QUESTION ----
// Does Node provide a built-in way to promisify a callback function?

// ---- EXPLANATION ----
// Yes - util.promisify takes a function whose last argument is an error-first
// callback and returns a version that returns a promise instead.
// It only works for the standard shape callback(error, result); a callback with a
// different signature needs a hand-written wrapper.
// The trap is promisifying a method and losing its `this` binding - bind the object
// first, or wrap the call in an arrow function.

// ---- CODE ----
const util = require("util");

function countWordsWithCallback(sentenceText, callbackFunction) {
  setTimeout(function () {
    if (typeof sentenceText !== "string") {
      callbackFunction(new Error("input must be a string"));
      return;
    }
    callbackFunction(null, sentenceText.split(" ").length);
  }, 10);
}

const countWords = util.promisify(countWordsWithCallback);

console.log("promisified type :", typeof countWords);

countWords("promises make async code readable")
  .then(function (wordCount) {
    console.log("word count       :", wordCount);
    return countWords(42);
  })
  .catch(function (failureReason) {
    console.log("rejected with    :", failureReason.message);
  })
  .finally(function () {
    console.log("promisify demo finished");
  });

// ---- OUTPUT ----
// promisified type : function
// word count       : 5
// rejected with    : input must be a string
// promisify demo finished

// ---- ANSWER ----
// util.promisify converts any error-first callback function into one that returns a
// promise, so you get .then, .catch and .finally for free.
