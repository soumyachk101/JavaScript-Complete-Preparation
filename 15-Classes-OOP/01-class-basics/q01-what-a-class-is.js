/* =============================================================
   15-Classes-OOP / 01-class-basics / Q01
   ============================================================= */

// ---- QUESTION ----
// What is a class in JavaScript and how does it relate to the objects it creates?

// ---- EXPLANATION ----
// A class is a blueprint that describes how one kind of object is built.
// The constructor runs once for every object and stores that object's own data.
// Methods written in the class body are shared by every object the class builds.
// The class is the factory, not the product, so the data lives on the instance.
// The common trap is expecting the class itself to hold the values you passed in.

// ---- CODE ----
class LibraryBook {
  constructor(bookTitle, pageCount) {
    this.bookTitle = bookTitle;
    this.pageCount = pageCount;
  }

  describe() {
    return this.bookTitle + " has " + this.pageCount + " pages";
  }
}

const deepWorkBook = new LibraryBook("Deep Work", 296);
console.log("title stored on the instance:", deepWorkBook.bookTitle);
console.log("page count stored on the instance:", deepWorkBook.pageCount);
console.log("method result:", deepWorkBook.describe());
console.log("the class itself holds no title:", LibraryBook.bookTitle);
console.log("the instance is an ordinary object:", typeof deepWorkBook);

// ---- OUTPUT ----
// title stored on the instance: Deep Work
// page count stored on the instance: 296
// method result: Deep Work has 296 pages
// the class itself holds no title: undefined
// the instance is an ordinary object: object

// ---- ANSWER ----
// A class is a blueprint: the constructor gives each instance its own data while
// the methods stay shared, and the class itself stores none of that data.
