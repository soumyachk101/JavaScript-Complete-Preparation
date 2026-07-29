# JavaScript Complete Preparation & Mastery Course

[![JavaScript](https://img.shields.io/badge/Language-JavaScript%20ES6%2B-yellow.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Total Exercises](https://img.shields.io/badge/Total%20Files-2033%20Scripts-blue.svg)](#curriculum--module-breakdown)
[![Modules](https://img.shields.io/badge/Modules-16%20Modules-brightgreen.svg)](#curriculum--module-breakdown)
[![Node.js Compatibility](https://img.shields.io/badge/Node.js-v14%2B-green.svg)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-purple.svg)](#)

Welcome to the JavaScript Complete Preparation & Mastery Course repository. This repository serves as a comprehensive, structured curriculum for learning JavaScript from core programming fundamentals to advanced ECMAScript (ES6+) standards, asynchronous architecture, object-oriented programming (OOP), DOM manipulation, and interview-level problem solving.

The repository contains 2,033 executable JavaScript files organized across 16 primary modules and 104 topic directories. Every script is self-contained and runnable using Node.js.

---

## Table of Contents

- [Overview and Key Features](#overview-and-key-features)
- [Directory and File Structure](#directory-and-file-structure)
- [Anatomy of an Exercise File](#anatomy-of-an-exercise-file)
- [Learning Roadmap](#learning-roadmap)
- [Curriculum & Module Breakdown](#curriculum--module-breakdown)
- [How to Run & Execute Code](#how-to-run--execute-code)
- [Interview Preparation Focus Areas](#interview-preparation-focus-areas)
- [License](#license)

---

## Overview and Key Features

- Comprehensive Coverage: 16 dedicated modules covering variables, scope, functions, closures, objects, prototypes, promises, async/await, DOM, event handling, error handling, and OOP.
- 2,033 Executable Scripts: Every .js file is a standalone runnable script containing hands-on practice problems, conceptual questions, and edge-case demonstrations.
- Standardized Problem Template: Every file contains a structured format breaking down the problem into Question, Explanation, Executable Code, Expected Output, and Answer Summary.
- Zero External Dependencies: All scripts run natively using standard Node.js without requiring third-party libraries.
- Technical Interview Focus: In-depth exploration of JavaScript engine mechanics, including lexical scoping, event loop microtasks, dynamic `this` binding, prototypal inheritance, and defensive programming.

---

## Directory and File Structure

Below is the complete module and directory tree of the repository:

```text
JavaScript-Complete-Preparation/
├── 01-Basics-Variables/
│   ├── 01-javascript-intro/
│   ├── 02-declaring-variables/
│   ├── 03-scope-and-hoisting/
│   └── 04-naming-and-values/
├── 02-DataTypes/
│   ├── 01-types-overview/
│   ├── 02-numbers/
│   ├── 03-strings-and-booleans/
│   └── 04-objects-and-conversion/
├── 03-Operators/
│   ├── 01-arithmetic/
│   ├── 02-assignment/
│   ├── 03-comparison/
│   └── 04-logical-and-others/
├── 04-Conditionals/
│   ├── 01-if-basics/
│   ├── 02-else-and-else-if/
│   ├── 03-truthy-falsy/
│   ├── 04-ternary-operator/
│   ├── 05-switch-statement/
│   ├── 06-logical-operators/
│   └── 07-practice-problems/
├── 05-Loops/
│   ├── 01-for-loop/
│   ├── 02-while-loop/
│   ├── 03-do-while-loop/
│   ├── 04-break-continue/
│   ├── 05-for-of-for-in/
│   ├── 06-nested-loops/
│   ├── 07-array-loop-methods/
│   └── 08-practice-problems/
├── 06-Functions/
│   ├── 01-function-basics/
│   ├── 02-parameters-arguments/
│   ├── 03-arrow-functions/
│   ├── 04-scope-and-closure/
│   ├── 05-this-keyword/
│   ├── 06-callbacks-and-hof/
│   ├── 07-recursion/
│   └── 08-practice-problems/
├── 07-Arrays/
│   ├── 01-array-basics/
│   ├── 02-add-and-remove/
│   ├── 03-search-and-check/
│   ├── 04-map-filter-foreach/
│   ├── 05-reduce/
│   ├── 06-sort-and-reverse/
│   ├── 07-destructuring-and-2d/
│   └── 08-practice-problems/
├── 08-Strings/
│   ├── 01-string-basics/
│   ├── 02-search-methods/
│   ├── 03-extract-and-slice/
│   ├── 04-transform-methods/
│   ├── 05-split-join-templates/
│   ├── 06-regex-basics/
│   ├── 07-comparison-and-unicode/
│   └── 08-practice-problems/
├── 09-Objects/
│   ├── 01-object-basics/
│   ├── 02-methods-and-this/
│   ├── 03-object-static-methods/
│   ├── 04-destructuring-and-spread/
│   ├── 05-nested-objects-and-json/
│   ├── 06-prototype-and-inheritance/
│   ├── 07-map-set-vs-object/
│   └── 08-practice-problems/
├── 10-DOM/
│   ├── 01-dom-introduction/
│   ├── 02-selecting-elements/
│   ├── 03-content-and-attributes/
│   ├── 04-styles-and-classes/
│   ├── 05-create-insert-remove/
│   ├── 06-traversal/
│   ├── 07-events-basics/
│   └── 08-forms-and-practice/
├── 11-Events/
│   ├── 01-listener-basics/
│   ├── 02-the-event-object/
│   ├── 03-mouse-and-pointer/
│   ├── 04-keyboard-events/
│   ├── 05-form-events/
│   ├── 06-bubbling-and-delegation/
│   ├── 07-advanced-listeners/
│   └── 08-practice-widgets/
├── 12-ES6-Features/
│   ├── 01-let-const-and-blocks/
│   ├── 02-arrow-functions/
│   ├── 03-template-literals/
│   ├── 04-destructuring/
│   ├── 05-spread-and-rest/
│   ├── 06-modules/
│   ├── 07-map-set-symbol-iterators/
│   └── 08-modern-syntax-round-up/
├── 13-Async-Promises/
│   ├── 01-sync-vs-async/
│   ├── 02-callbacks/
│   ├── 03-promise-basics/
│   ├── 04-promise-chaining/
│   ├── 05-async-await/
│   ├── 06-error-handling-async/
│   ├── 07-promise-combinators/
│   └── 08-practice-async/
├── 14-Error-Handling/
│   ├── 01-error-basics/
│   ├── 02-try-catch-finally/
│   ├── 03-throwing-errors/
│   ├── 04-built-in-error-types/
│   ├── 05-custom-errors/
│   ├── 06-async-errors/
│   ├── 07-defensive-code/
│   └── 08-practice-error-handling/
├── 15-Classes-OOP/
│   ├── 01-class-basics/
│   ├── 02-constructor-and-fields/
│   ├── 03-methods-and-this/
│   ├── 07-prototypes-behind-classes/
│   └── 08-practice-oop/
└── 16-Projects/
```

---

## Anatomy of an Exercise File

Each script file in the repository follows a strict, clean structural layout:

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

## Learning Roadmap

```mermaid
flowchart TD
    A[Level 1: Language Foundations<br/>Modules 01 - 03] --> B[Level 2: Control Flow & Logic<br/>Modules 04 - 05]
    B --> C[Level 3: Core Data Structures & Functions<br/>Modules 06 - 09]
    C --> D[Level 4: DOM & Browser Integration<br/>Modules 10 - 11]
    D --> E[Level 5: Modern Syntax, Async & OOP<br/>Modules 12 - 15]
    E --> F[Level 6: Practical Projects<br/>Module 16]
```

1. Foundations (Modules 01 - 03): Variables (`var`, `let`, `const`), block vs function scope, temporal dead zone, hoisting, data types, type coercion, equality checks (`==` vs `===`), and operators.
2. Control Flow (Modules 04 - 05): Conditional logic (`if-else`, `switch`, ternary operator), truthy/falsy coercion, and loop variants (`for`, `while`, `do-while`, `for...of`, `for...in`).
3. Core Building Blocks (Modules 06 - 09): Function declarations vs expressions, arrow functions, closures, dynamic `this`, array methods (`map`, `filter`, `reduce`), string manipulations, regular expressions, and object prototypes.
4. DOM & Browser Events (Modules 10 - 11): DOM tree traversal, element selection, attribute modification, dynamic element creation, event bubbling, event capturing, and event delegation.
5. Modern JS, Async & OOP (Modules 12 - 15): ES6 features, Promises, `async`/`await`, microtasks, exception handling, custom errors, defensive programming, ES6 classes, and prototypal inheritance.
6. Projects & Applications (Module 16): Real-world application development consolidating all curriculum concepts.

---

## Curriculum & Module Breakdown

| Module ID | Module Name | Subfolders | JS Files | Core Topics |
| :--- | :--- | :---: | :---: | :--- |
| **01** | `01-Basics-Variables` | 4 | **62** | JavaScript history, `var`/`let`/`const`, block scope, TDZ, hoisting |
| **02** | `02-DataTypes` | 4 | **77** | Primitives vs Objects, Number precision, Strings, Booleans, Type conversion |
| **03** | `03-Operators` | 4 | **60** | Arithmetic, assignment, comparison, logical short-circuiting |
| **04** | `04-Conditionals` | 7 | **160** | `if-else`, truthy/falsy coercion, ternary operator, `switch` statement |
| **05** | `05-Loops` | 8 | **178** | `for`, `while`, `do-while`, `break`/`continue`, `for...of`, `for...in`, nested loops |
| **06** | `06-Functions` | 8 | **194** | Parameters, arrow functions, lexical scope, closures, `this` binding, HOFs, recursion |
| **07** | `07-Arrays` | 8 | **190** | Mutating/non-mutating methods, `map`/`filter`/`reduce`, sorting, destructuring, 2D arrays |
| **08** | `08-Strings` | 8 | **186** | String methods, slicing, template literals, Regex basics, Unicode |
| **09** | `09-Objects` | 8 | **186** | Object literals, static methods, destructuring, spread, prototypes, `Map`/`Set` |
| **10** | `10-DOM` | 8 | **186** | DOM selectors, content/attributes, dynamic node insertion, traversal |
| **11** | `11-Events` | 8 | **128** | Event listeners, event object, bubbling, capturing, event delegation |
| **12** | `12-ES6-Features` | 8 | **92** | Modern JS syntax, destructuring, rest/spread parameters, ES modules |
| **13** | `13-Async-Promises` | 8 | **149** | Synchronous vs Asynchronous, callbacks, Promises, `async`/`await`, combinators |
| **14** | `14-Error-Handling` | 8 | **93** | `try...catch...finally`, throwing errors, custom error classes, defensive code |
| **15** | `15-Classes-OOP` | 5 | **92** | ES6 classes, constructors, methods, static members, prototype chain, inheritance |
| **16** | `16-Projects` | Capstones | **Projects** | Real-world mini-apps and challenge problems |
| **TOTAL** | **16 Modules** | **104 Folders** | **2,033 Files** | **Complete JavaScript Curriculum** |

---

## How to Run & Execute Code

### Prerequisites

Node.js (v14 or higher) installed on your system.

```bash
node -v
```

### Running an Individual Exercise

Execute any script file directly using the `node` command:

```bash
node "01-Basics-Variables/01-javascript-intro/q01-what-is-javascript.js"
node "06-Functions/04-scope-and-closure/q01-lexical-scope.js"
node "13-Async-Promises/05-async-await/q01-async-function-syntax.js"
node "15-Classes-OOP/01-class-basics/q01-what-a-class-is.js"
```

### Searching for Specific Topics

Use `grep` to locate scripts covering specific concepts:

```bash
# Search for closure exercises
grep -rn "closure" . --include="*.js"

# Search for Promise exercises
grep -rn "Promise" 13-Async-Promises/
```

---

## Interview Preparation Focus Areas

1. Scope and Execution Context: Function scope vs block scope, hoisting behaviors of functions and variables, Temporal Dead Zone.
2. Closures and Memory: Encapsulated state, factory functions, retaining lexical environment references.
3. `this` Binding Rules: Default binding, implicit binding, explicit binding (`call`, `apply`, `bind`), lexical `this` in arrow functions.
4. Prototype Chain and OOP: Modern `class` syntax versus prototype-based inheritance (`Object.create`, `__proto__`, `prototype`).
5. Asynchronous Architecture: Event loop call stack, Microtask Queue vs Macrotask Queue, Promise handling, async error propagation.
6. Defensive Coding: Type checking guards, optional chaining (`?.`), nullish coalescing (`??`), custom error hierarchies.

---

## License

This repository is available under the MIT License.
