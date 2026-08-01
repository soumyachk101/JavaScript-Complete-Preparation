# JavaScript Ultimate Prep

A JavaScript curriculum built as standalone, runnable practice files — one question per file, no notebooks, no build step. 2,366 `.js` files across 15 modules, each following the same simple format so you can predict the output before you run it.

## Format

Every file has five parts:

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

The `OUTPUT` block is real captured `node` output, not a guess — running the file reproduces it exactly. Variable names are always descriptive (`userAge`, not `a`). Files that trigger an intentional error wrap it in `try/catch` so the script still exits cleanly.

## Modules

| # | Folder | Files | Topics |
|---|---|---|---|
| 01 | `01-Basics-Variables` | 63 | var/let/const, scope, hoisting, TDZ, naming |
| 02 | `02-DataTypes` | 77 | primitives vs objects, numbers, strings, booleans, conversion |
| 03 | `03-Operators` | 80 | arithmetic, assignment, comparison, logical |
| 04 | `04-Conditionals` | 160 | if/else, truthy/falsy, ternary, switch |
| 05 | `05-Loops` | 178 | for, while, do-while, break/continue, for-of/for-in, nested |
| 06 | `06-Functions` | 194 | declarations, arrow functions, closures, this, HOFs, recursion |
| 07 | `07-Arrays` | 190 | mutating vs non-mutating methods, map/filter/reduce, sorting, destructuring |
| 08 | `08-Strings` | 186 | string methods, template literals, regex, unicode |
| 09 | `09-Objects` | 186 | literals, static methods, destructuring, spread, prototypes, Map/Set |
| 10 | `10-DOM` | 186 | selectors, content/attributes, node creation, traversal |
| 11 | `11-Events` | 176 | listeners, event object, bubbling/capturing, delegation, widgets |
| 12 | `12-ES6-Features` | 170 | destructuring, spread/rest, modules, Map/Set/Symbol, generators |
| 13 | `13-Async-Promises` | 174 | callbacks, promises, async/await, event loop, combinators |
| 14 | `14-Error-Handling` | 170 | try/catch/finally, custom errors, defensive code |
| 15 | `15-Classes-OOP` | 176 | classes, getters/setters, inheritance, private fields, prototype chain |

`16-Projects/` exists but is empty — reserved for capstones, not started yet.

Each module folder is split into 4-8 subfolders by subtopic (e.g. `06-Functions/04-scope-and-closure/`), and inside each subfolder files are numbered `q01`, `q02`, ... in order of difficulty.

## Folder structure

```
01-Basics-Variables/
├── 01-javascript-intro/
├── 02-declaring-variables/
├── 03-scope-and-hoisting/
└── 04-naming-and-values/
02-DataTypes/
├── 01-types-overview/
├── 02-numbers/
├── 03-strings-and-booleans/
└── 04-objects-and-conversion/
03-Operators/
├── 01-arithmetic/
├── 02-assignment/
├── 03-comparison/
└── 04-logical-and-others/
04-Conditionals/
├── 01-if-basics/
├── 02-else-and-else-if/
├── 03-truthy-falsy/
├── 04-ternary-operator/
├── 05-switch-statement/
├── 06-logical-operators/
└── 07-practice-problems/
05-Loops/
├── 01-for-loop/
├── 02-while-loop/
├── 03-do-while-loop/
├── 04-break-continue/
├── 05-for-of-for-in/
├── 06-nested-loops/
├── 07-array-loop-methods/
└── 08-practice-problems/
06-Functions/
├── 01-function-basics/
├── 02-parameters-arguments/
├── 03-arrow-functions/
├── 04-scope-and-closure/
├── 05-this-keyword/
├── 06-callbacks-and-hof/
├── 07-recursion/
└── 08-practice-problems/
07-Arrays/
├── 01-array-basics/
├── 02-add-and-remove/
├── 03-search-and-check/
├── 04-map-filter-foreach/
├── 05-reduce/
├── 06-sort-and-reverse/
├── 07-destructuring-and-2d/
└── 08-practice-problems/
08-Strings/
├── 01-string-basics/
├── 02-search-methods/
├── 03-extract-and-slice/
├── 04-transform-methods/
├── 05-split-join-templates/
├── 06-regex-basics/
├── 07-comparison-and-unicode/
└── 08-practice-problems/
09-Objects/
├── 01-object-basics/
├── 02-methods-and-this/
├── 03-object-static-methods/
├── 04-destructuring-and-spread/
├── 05-nested-objects-and-json/
├── 06-prototype-and-inheritance/
├── 07-map-set-vs-object/
└── 08-practice-problems/
10-DOM/                          (each subfolder has its own index.html)
├── 01-dom-introduction/
├── 02-selecting-elements/
├── 03-content-and-attributes/
├── 04-styles-and-classes/
├── 05-create-insert-remove/
├── 06-traversal/
├── 07-events-basics/
└── 08-forms-and-practice/
11-Events/                       (each subfolder has its own index.html)
├── 01-listener-basics/
├── 02-the-event-object/
├── 03-mouse-and-pointer/
├── 04-keyboard-events/
├── 05-form-events/
├── 06-bubbling-and-delegation/
├── 07-advanced-listeners/
└── 08-practice-widgets/
12-ES6-Features/
├── 01-let-const-and-blocks/
├── 02-arrow-functions/
├── 03-template-literals/
├── 04-destructuring/
├── 05-spread-and-rest/
├── 06-modules/
├── 07-map-set-symbol-iterators/
└── 08-modern-syntax-round-up/
13-Async-Promises/
├── 01-sync-vs-async/
├── 02-callbacks/
├── 03-promise-basics/
├── 04-promise-chaining/
├── 05-async-await/
├── 06-error-handling-async/
├── 07-promise-combinators/
└── 08-practice-async/
14-Error-Handling/
├── 01-error-basics/
├── 02-try-catch-finally/
├── 03-throwing-errors/
├── 04-built-in-error-types/
├── 05-custom-errors/
├── 06-async-errors/
├── 07-defensive-code/
└── 08-practice-error-handling/
15-Classes-OOP/
├── 01-class-basics/
├── 02-constructor-and-fields/
├── 03-methods-and-this/
├── 04-getters-setters-static/
├── 05-inheritance-and-super/
├── 06-encapsulation-and-private/
├── 07-prototypes-behind-classes/
└── 08-practice-oop/
16-Projects/                     (empty, reserved)
```

## Using it

Requires Node 18+.

```bash
node "06-Functions/04-scope-and-closure/q05-closure-counter.js"
```

Read the question, guess the output, then run the file and check. Run a whole subfolder in order:

```bash
for f in 05-Loops/01-for-loop/*.js; do node "$f"; echo "---"; done
```

Search for a topic across the course:

```bash
grep -rln "closure" --include="*.js" .
```

Work through the modules in order — later ones assume earlier concepts.

## DOM and Events (10, 11)

These cover browser APIs, so plain `node` can't run them for real. Each file detects that and prints a note instead of crashing:

```javascript
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  // real DOM/event code runs here
}
```

To actually see it work: open the `index.html` in the relevant subfolder, point its `<script src>` at the question file you want, and check the browser console.

## License

MIT.
