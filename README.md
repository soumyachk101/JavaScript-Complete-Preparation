# 🚀 JavaScript Complete Preparation & Mastery Course

[![JavaScript](https://img.shields.io/badge/Language-JavaScript%20ES6%2B-yellow.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Total Exercises](https://img.shields.io/badge/Total%20Files-2033%20Scripts-blue.svg)](#-curriculum--module-breakdown)
[![Modules](https://img.shields.io/badge/Modules-16%20Comprehensive%20Modules-brightgreen.svg)](#-curriculum--module-breakdown)
[![Node.js Compatibility](https://img.shields.io/badge/Node.js-v14%2B-green.svg)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-purple.svg)](#)

Welcome to the **JavaScript Complete Preparation & Mastery Course**! This repository is an exhaustive, practical, zero-to-hero curriculum designed to take you from core fundamental programming principles to advanced modern JavaScript, object-oriented programming (OOP), asynchronous mechanics, DOM manipulation, and interview-level problem solving.

Containing **2,033+ executable JavaScript files** across **16 structured modules**, every script in this repository is self-contained, fully commented, and includes standard question-and-answer pairs, deep technical explanations, code demonstrations, and verified console output.

---

## 📌 Table of Contents

- [✨ Key Features](#-key-features)
- [📂 Anatomy of a Question File](#-anatomy-of-a-question-file)
- [🗺️ Learning Roadmap](#️-learning-roadmap)
- [📊 Curriculum & Module Breakdown](#-curriculum--module-breakdown)
- [💻 How to Run & Practice](#-how-to-run--practice)
- [🎯 Interview Preparation Highlights](#-interview-preparation-highlights)
- [📝 Contributing & Usage](#-contributing--usage)

---

## ✨ Key Features

- 🧠 **Comprehensive Coverage**: 16 dedicated modules covering variables, data types, operators, conditionals, loops, functions, closures, prototypes, async/promises, DOM, events, error handling, and OOP.
- 🧪 **2,033 Practical Executable Scripts**: Every single `.js` file is runnable using standard Node.js without third-party external dependencies.
- 📐 **Standardized Problem Template**: Each file breaks down the prompt into Question, Deep Explanation, Clean Code, Expected Output, and Answer Summary.
- ⚡ **Interview Ready**: Deep dives into JS engine internals including hoisting, execution context, prototype chain, microtask queue, dynamic `this` binding, closures, and defensive programming.
- 🚀 **Progressive Difficulty**: Smooth trajectory from beginner fundamentals to advanced ES6+ features and architectural patterns.

---

## 📂 Anatomy of a Question File

Every JavaScript script in this repository follows a consistent, structured template that makes self-study and code review effortless:

```javascript
/* =============================================================
   15-Classes-OOP / 01-class-basics / Q01
   ============================================================= */

// ---- QUESTION ----
// What is a class in JavaScript and how does it relate to the objects it creates?

// ---- EXPLANATION ----
// A class is a blueprint that describes how one kind of object is built.
// The constructor runs once for every object and stores that object's own data.
// Methods written in the class body are shared by every object the class builds.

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

// ---- OUTPUT ----
// title stored on the instance: Deep Work

// ---- ANSWER ----
// A class is a blueprint: the constructor gives each instance its own data while
// the methods stay shared, and the class itself stores none of that data.
```

---

## 🗺️ Learning Roadmap

```mermaid
flowchart TD
    A[Level 1: Language Foundations<br/>Modules 01 - 03] --> B[Level 2: Control Flow & Logic<br/>Modules 04 - 05]
    B --> C[Level 3: Core Building Blocks<br/>Modules 06 - 09]
    C --> D[Level 4: Browser & Events<br/>Modules 10 - 11]
    D --> E[Level 5: Modern & Async JS<br/>Modules 12 - 15]
    E --> F[Level 6: Projects & Capstones<br/>Module 16]
```

1. **Foundations (Modules 01–03)**: Master variables, scope, hoisting, primitive data types, memory model, arithmetic, comparison, and logical operators.
2. **Control Flow (Modules 04–05)**: Deepen knowledge in `if/else`, switch statements, truthy/falsy coercion, ternary operators, `for`, `while`, `do-while`, `for-of`, `for-in`, and array iteration methods.
3. **Core Data Structures & Functions (Modules 06–09)**: Master functional programming, closures, higher-order functions, callbacks, recursion, array transformations (`map`, `filter`, `reduce`), string manipulations, regular expressions, object literals, prototype chain, and static methods.
4. **DOM & Browser Interactivity (Modules 10–11)**: Learn element selection, dynamic DOM creation, traversal, class/style manipulations, bubbling, capturing, event delegation, and form widgets.
5. **Advanced Concepts & OOP (Modules 12–15)**: Modern ES6+ syntax (`let`/`const`, destructuring, modules, map/set), Promises, `async`/`await`, combinators, built-in and custom error handling, class syntax, inheritance, getters/setters, private fields, and prototype internals.
6. **Real-World Projects (Module 16)**: Capstone projects applying all concepts into real-world applications.

---

## 📊 Curriculum & Module Breakdown

| Module ID | Module Title | Subfolders | Total Exercises | Primary Concepts & Topics Covered |
| :--- | :--- | :---: | :---: | :--- |
| **01** | `01-Basics-Variables` | 4 | **62** | JS intro, `var`/`let`/`const`, block scope, temporal dead zone (TDZ), hoisting, identifier rules |
| **02** | `02-DataTypes` | 4 | **77** | Primitives vs Objects, Number precision, String methods, Boolean rules, Type conversion & coercion |
| **03** | `03-Operators` | 4 | **60** | Arithmetic, compound assignment, strict vs loose equality (`===` vs `==`), logical short-circuiting |
| **04** | `04-Conditionals` | 7 | **160** | `if-else`, truthy/falsy values, ternary chaining, `switch` fallthrough, logical AND/OR evaluations |
| **05** | `05-Loops` | 8 | **178** | `for`, `while`, `do-while`, `break`/`continue`, `for...of`, `for...in`, nested loops, iteration safety |
| **06** | `06-Functions` | 8 | **194** | Declarations vs expressions, default/rest parameters, arrow functions, lexical scope, closures, dynamic `this`, HOFs, recursion |
| **07** | `07-Arrays` | 8 | **190** | Array mutations, search methods (`indexOf`, `includes`), functional helpers (`map`, `filter`, `reduce`), sorting, destructuring, 2D arrays |
| **08** | `08-Strings` | 8 | **186** | String immutability, index methods, slicing, case conversions, template literals, RegExp matching, Unicode |
| **09** | `09-Objects` | 8 | **186** | Object literals, methods, static functions (`keys`, `values`, `entries`, `assign`), dynamic keys, spread, prototypal inheritance, `Map`/`Set` |
| **10** | `10-DOM` | 8 | **186** | Document Object Model selection (`querySelector`), attributes, text vs HTML content, dynamic node creation, element traversal, form handling |
| **11** | `11-Events` | 8 | **128** | Event listeners, event object (`target`, `preventDefault`), mouse & keyboard events, bubbling vs capturing, event delegation |
| **12** | `12-ES6-Features` | 8 | **92** | Modern JS features, block scope, arrow behavior, template literals, deep destructuring, rest/spread parameters, ES modules |
| **13** | `13-Async-Promises` | 8 | **149** | Event loop, callback hell, Promise state & chaining, `async`/`await`, error propagation, `Promise.all`/`race`/`allSettled` |
| **14** | `14-Error-Handling` | 8 | **93** | `try...catch...finally`, custom error classes, throwing errors, defensive programming, optional chaining (`?.`), nullish coalescing (`??`) |
| **15** | `15-Classes-OOP` | 5 | **92** | ES6 Class declarations, constructors, instance fields, prototype delegation, static methods, inheritance (`extends`/`super`), OOP practice |
| **16** | `16-Projects` | Capstones | **Projects** | Real-world applications, interactive mini-apps, and challenge problems |
| **TOTAL** | **16 Modules** | **104 Folders** | **2,033 Files** | **Complete JavaScript Masterclass** |

---

## 📂 Detailed Folder Index

<details>
<summary><b>🔍 Click to expand the full folder directory index</b></summary>

<br/>

### `01-Basics-Variables`
- `01-javascript-intro`: 14 exercises
- `02-declaring-variables`: 20 exercises
- `03-scope-and-hoisting`: 18 exercises
- `04-naming-and-values`: 10 exercises

### `02-DataTypes`
- `01-types-overview`: 15 exercises
- `02-numbers`: 22 exercises
- `03-strings-and-booleans`: 20 exercises
- `04-objects-and-conversion`: 20 exercises

### `03-Operators`
- `01-arithmetic`: 18 exercises
- `02-assignment`: 14 exercises
- `03-comparison`: 22 exercises
- `04-logical-and-others`: 6 exercises

### `04-Conditionals`
- `01-if-basics`: 22 exercises
- `02-else-and-else-if`: 22 exercises
- `03-truthy-falsy`: 24 exercises
- `04-ternary-operator`: 20 exercises
- `05-switch-statement`: 28 exercises
- `06-logical-operators`: 22 exercises
- `07-practice-problems`: 22 exercises

### `05-Loops`
- `01-for-loop`: 25 exercises
- `02-while-loop`: 22 exercises
- `03-do-while-loop`: 15 exercises
- `04-break-continue`: 22 exercises
- `05-for-of-for-in`: 22 exercises
- `06-nested-loops`: 22 exercises
- `07-array-loop-methods`: 25 exercises
- `08-practice-problems`: 25 exercises

### `06-Functions`
- `01-function-basics`: 24 exercises
- `02-parameters-arguments`: 24 exercises
- `03-arrow-functions`: 20 exercises
- `04-scope-and-closure`: 26 exercises
- `05-this-keyword`: 24 exercises
- `06-callbacks-and-hof`: 24 exercises
- `07-recursion`: 22 exercises
- `08-practice-problems`: 30 exercises

### `07-Arrays`
- `01-array-basics`: 24 exercises
- `02-add-and-remove`: 24 exercises
- `03-search-and-check`: 22 exercises
- `04-map-filter-foreach`: 26 exercises
- `05-reduce`: 22 exercises
- `06-sort-and-reverse`: 24 exercises
- `07-destructuring-and-2d`: 22 exercises
- `08-practice-problems`: 26 exercises

### `08-Strings`
- `01-string-basics`: 24 exercises
- `02-search-methods`: 22 exercises
- `03-extract-and-slice`: 22 exercises
- `04-transform-methods`: 24 exercises
- `05-split-join-templates`: 22 exercises
- `06-regex-basics`: 24 exercises
- `07-comparison-and-unicode`: 20 exercises
- `08-practice-problems`: 28 exercises

### `09-Objects`
- `01-object-basics`: 23 exercises
- `02-methods-and-this`: 22 exercises
- `03-object-static-methods`: 23 exercises
- `04-destructuring-and-spread`: 24 exercises
- `05-nested-objects-and-json`: 24 exercises
- `06-prototype-and-inheritance`: 22 exercises
- `07-map-set-vs-object`: 20 exercises
- `08-practice-problems`: 28 exercises

### `10-DOM`
- `01-dom-introduction`: 20 exercises
- `02-selecting-elements`: 24 exercises
- `03-content-and-attributes`: 24 exercises
- `04-styles-and-classes`: 22 exercises
- `05-create-insert-remove`: 24 exercises
- `06-traversal`: 20 exercises
- `07-events-basics`: 26 exercises
- `08-forms-and-practice`: 26 exercises

### `11-Events`
- `01-listener-basics`: 20 exercises
- `02-the-event-object`: 22 exercises
- `03-mouse-and-pointer`: 20 exercises
- `04-keyboard-events`: 20 exercises
- `05-form-events`: 22 exercises
- `06-bubbling-and-delegation`: 24 exercises

### `12-ES6-Features`
- `01-let-const-and-blocks`: 18 exercises
- `02-arrow-functions`: 22 exercises
- `03-template-literals`: 18 exercises
- `04-destructuring`: 12 exercises
- `05-spread-and-rest`: 1 exercise
- `06-modules`: 20 exercises
- `07-map-set-symbol-iterators`: 1 exercise

### `13-Async-Promises`
- `01-sync-vs-async`: 18 exercises
- `02-callbacks`: 20 exercises
- `03-promise-basics`: 24 exercises
- `04-promise-chaining`: 22 exercises
- `05-async-await`: 24 exercises
- `06-error-handling-async`: 22 exercises
- `07-promise-combinators`: 14 exercises
- `08-practice-async`: 5 exercises

### `14-Error-Handling`
- `01-error-basics`: 20 exercises
- `02-try-catch-finally`: 22 exercises
- `03-throwing-errors`: 5 exercises
- `04-built-in-error-types`: 18 exercises
- `05-custom-errors`: 10 exercises
- `06-async-errors`: 6 exercises
- `07-defensive-code`: 10 exercises
- `08-practice-error-handling`: 6 exercises

### `15-Classes-OOP`
- `01-class-basics`: 22 exercises
- `02-constructor-and-fields`: 20 exercises
- `03-methods-and-this`: 12 exercises
- `07-prototypes-behind-classes`: 20 exercises
- `08-practice-oop`: 18 exercises

</details>

---

## 💻 How to Run & Practice

### Prerequisites

All you need is **Node.js** installed on your system (v14+ recommended). No external `npm` packages are required!

```bash
# Check node version
node -v
```

### Running an Individual Exercise Script

Navigate to any directory and execute the script directly:

```bash
node "01-Basics-Variables/01-javascript-intro/q01-what-is-javascript.js"
node "06-Functions/04-scope-and-closure/q01-lexical-scope.js"
node "13-Async-Promises/05-async-await/q01-async-function-syntax.js"
node "15-Classes-OOP/01-class-basics/q01-what-a-class-is.js"
```

### Searching for Specific Topics

You can easily locate exercises covering specific concepts (e.g., `closure`, `prototype`, `reduce`, `Promise.all`) using standard shell commands:

```bash
# Search for files containing 'closure'
grep -rn "closure" . --include="*.js"

# Search for files containing 'this keyword'
grep -rn "this keyword" 06-Functions/
```

---

## 🎯 Interview Preparation Highlights

This repository acts as an intensive coding sandbox for technical interviews. Key high-frequency interview topics covered in depth include:

1. **Scope & Execution Context**: Hoisting differences between `var`, `let`, `const`, block scope, function scope, Temporal Dead Zone (TDZ).
2. **Closures**: Preserving state, private variables, factory functions, memory management.
3. **`this` Keyword Mechanics**: Global binding, implicit binding, explicit binding (`call`, `apply`, `bind`), and dynamic arrow function lexical `this`.
4. **Prototypes & OOP**: Modern `class` syntax vs underlying `__proto__` and `prototype` chain, prototype inheritance, shadowing, `Object.create()`.
5. **Asynchronous JS & Event Loop**: Execution stack vs Task Queue vs Microtask Queue (`Promise` jobs), callback hell, `async`/`await` exception handling.
6. **Defensive Coding & Errors**: `try...catch...finally`, custom error hierarchy, optional chaining (`?.`), nullish coalescing (`??`), type-checking guards.

---

## 📝 Contributing & Usage

Feel free to fork this repository, star it for reference, and use it as your daily practice guide!

- **Study Strategy**: Open each question file, try solving the code prompt yourself before viewing the `// ---- CODE ----` and `// ---- ANSWER ----` blocks.
- **Run & Experiment**: Modify variable values in the `.js` files and run them using `node` to observe output changes.

Happy Coding! 🚀
