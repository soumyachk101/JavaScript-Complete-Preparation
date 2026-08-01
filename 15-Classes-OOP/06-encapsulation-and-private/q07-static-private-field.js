/* =============================================================
   15-Classes-OOP / 06-encapsulation-and-private / Q07
   ============================================================= */

// ---- QUESTION ----
// How do you declare a private field that is shared by the class itself,
// rather than by each instance?

// ---- EXPLANATION ----
// Combining `static` and `#` gives a field that lives on the class, is
// shared by everything, and is completely invisible from outside the class
// body, the static equivalent of a normal private instance field.
// It is written and read with ClassName.#fieldName from inside static
// methods, the same # rule as instance-level private fields just applied at
// the class level.
// The trap is trying to reach it through an instance -> like any static
// member it lives on the class, not on instances, and it is private on top of
// that.

// ---- CODE ----
class ApiClient {
  static #requestCount = 0;

  static request() {
    ApiClient.#requestCount += 1;
    return `request #${ApiClient.#requestCount} sent`;
  }

  static get requestCount() {
    return ApiClient.#requestCount;
  }
}

console.log(ApiClient.request());
console.log(ApiClient.request());
console.log("total requests so far:", ApiClient.requestCount);

// ---- OUTPUT ----
// request #1 sent
// request #2 sent
// total requests so far: 2

// ---- ANSWER ----
// static #field combines both rules: one shared copy on the class, invisible
// from anywhere outside the class body.
