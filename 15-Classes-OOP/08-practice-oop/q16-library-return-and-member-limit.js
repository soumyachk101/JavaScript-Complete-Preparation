/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you return a book and cap how many books one member may hold?

// ---- EXPLANATION ----
// The return path must undo exactly what borrowing did, and it must check that the
// person returning the book is the person who has it.
// A per-member borrow count is a rule about members, so a Map from member name to
// count lives on the Library, not on any single Book.
// The trap is clearing the borrower without decrementing the count -> the member is
// permanently stuck at the limit even with empty hands.

// ---- CODE ----
class Book {
  borrowedBy = null;

  constructor(title) {
    this.title = title;
  }
}

class Library {
  static MAX_BOOKS_PER_MEMBER = 2;

  #books = [];
  #countByMember = new Map();

  addBook(title) {
    this.#books.push(new Book(title));
    return this;
  }

  #find(title) {
    const book = this.#books.find((candidate) => candidate.title === title);
    if (!book) {
      throw new Error(`no book titled "${title}"`);
    }
    return book;
  }

  borrow(title, memberName) {
    const book = this.#find(title);
    if (book.borrowedBy !== null) {
      throw new Error(`"${title}" is already out with ${book.borrowedBy}`);
    }
    const currentCount = this.#countByMember.get(memberName) ?? 0;
    if (currentCount >= Library.MAX_BOOKS_PER_MEMBER) {
      throw new Error(`${memberName} already holds the limit of ${Library.MAX_BOOKS_PER_MEMBER} books`);
    }
    book.borrowedBy = memberName;
    this.#countByMember.set(memberName, currentCount + 1);
    return `${memberName} borrowed "${title}"`;
  }

  returnBook(title, memberName) {
    const book = this.#find(title);
    if (book.borrowedBy === null) {
      throw new Error(`"${title}" was never borrowed`);
    }
    if (book.borrowedBy !== memberName) {
      throw new Error(`"${title}" is held by ${book.borrowedBy}, not ${memberName}`);
    }
    book.borrowedBy = null;
    this.#countByMember.set(memberName, this.#countByMember.get(memberName) - 1);
    return `${memberName} returned "${title}"`;
  }

  countFor(memberName) {
    return this.#countByMember.get(memberName) ?? 0;
  }
}

const collegeLibrary = new Library();
collegeLibrary.addBook("Algorithms").addBook("Databases").addBook("Networks").addBook("Compilers");

console.log(collegeLibrary.borrow("Algorithms", "Soumya"));
console.log(collegeLibrary.borrow("Databases", "Soumya"));
console.log("Soumya holds:", collegeLibrary.countFor("Soumya"));

try {
  collegeLibrary.borrow("Networks", "Soumya");
} catch (libraryError) {
  console.log("rejected:", libraryError.message);
}

try {
  collegeLibrary.returnBook("Algorithms", "Riya");
} catch (libraryError) {
  console.log("rejected:", libraryError.message);
}

console.log(collegeLibrary.returnBook("Algorithms", "Soumya"));
console.log("Soumya holds:", collegeLibrary.countFor("Soumya"));
console.log(collegeLibrary.borrow("Networks", "Soumya"));

try {
  collegeLibrary.returnBook("Compilers", "Soumya");
} catch (libraryError) {
  console.log("rejected:", libraryError.message);
}

console.log("Soumya holds at the end:", collegeLibrary.countFor("Soumya"));

// ---- OUTPUT ----

// ---- ANSWER ----
// Returning verifies the holder, clears the book and decrements the member's count,
// so the per-member limit stays accurate over many loans.
