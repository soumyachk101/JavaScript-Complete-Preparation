/* =============================================================
   09-Objects / 02-methods-and-this / Q07
   ============================================================= */

// ---- QUESTION ----
// Why is an arrow function *inside* a normal method actually a good thing?

// ---- EXPLANATION ----
// This is the reverse situation. Inside a normal method, this is correct (the object).
// Writing an arrow function inside that method makes the arrow borrow this
// from the outside — meaning it gets the object.
// So using an arrow function in a map/filter/forEach callback doesn't lose this.
// Older code used to write `const self = this`, but now an arrow does the job.

// ---- CODE ----
const quizPaper = {
  subjectName: "Physics",
  questionList: ["Q1", "Q2", "Q3"],
  listAll() {
    return this.questionList.map((currentQuestion) => {
      return this.subjectName + " -> " + currentQuestion;
    });
  },
};

console.log(quizPaper.listAll());

// ---- OUTPUT ----
// [ 'Physics -> Q1', 'Physics -> Q2', 'Physics -> Q3' ]

// ---- ANSWER ----
// An arrow inside a method borrows the outer this (the object), making it safe in callbacks.
