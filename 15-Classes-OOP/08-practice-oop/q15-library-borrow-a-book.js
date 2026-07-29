/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q15
   ============================================================= */

// ---- QUESTION ----
// How do two classes cooperate so a Library can lend a Book to a member?

// ---- EXPLANATION ----
// The Book knows its own availability and the Library knows the collection, so each
// class owns exactly the data it can answer questions about.
// borrow() looks the book up, refuses if it is already out, and records who has it,
// which keeps every rule in one place.
// The trap is letting outside code flip book.isAvailable directly -> then two members
// can hold the same copy and nothing in the class can stop it.

// ---- CODE ----
class Book {
  #borrowedBy = null;

  constructor(title, author) {
    this.title = title;
    this.author = author;
  }

  get isAvailable() {
    return this.#borrowedBy === null;
  }

  get borrower() {
    return this.#borrowedBy;
  }

  lendTo(memberName) {
    if (!this.isAvailable) {
      throw new Error(`"${this.title}" is already borrowed by ${this.#borrowedBy}`);
    }
    this.#borrowedBy = memberName;
  }
}

class Library {
  #books = [];

  addBook(book) {
    this.#books.push(book);
    return this;
  }

  findByTitle(title) {
    return this.#books.find((book) => book.title === title);
  }

  borrow(title, memberName) {
    const book = this.findByTitle(title);
    if (!book) {
      throw new Error(`no book titled "${title}" in this library`);
    }
    book.lendTo(memberName);
    return book;
  }

  get availableTitles() {
    return this.#books.filter((book) => book.isAvailable).map((book) => book.title);
  }
}

const cityLibrary = new Library();
cityLibrary
  .addBook(new Book("Eloquent JavaScript", "Marijn Haverbeke"))
  .addBook(new Book("Clean Code", "Robert Martin"))
  .addBook(new Book("The Pragmatic Programmer", "Andy Hunt"));

console.log("available at the start:", cityLibrary.availableTitles);

const lentBook = cityLibrary.borrow("Clean Code", "Soumya");
console.log("lent:", lentBook.title, "to", lentBook.borrower);
console.log("available now:", cityLibrary.availableTitles);

try {
  cityLibrary.borrow("Clean Code", "Riya");
} catch (libraryError) {
  console.log("rejected:", libraryError.message);
}

try {
  cityLibrary.borrow("Dune", "Riya");
} catch (libraryError) {
  console.log("rejected:", libraryError.message);
}

console.log("is Clean Code available?", cityLibrary.findByTitle("Clean Code").isAvailable);

// ---- OUTPUT ----

// ---- ANSWER ----
// Book guards its own borrowed state behind a private field and Library routes every
// loan through it, so a copy can never be lent twice.
