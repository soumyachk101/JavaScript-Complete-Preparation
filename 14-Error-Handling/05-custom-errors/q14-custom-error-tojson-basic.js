/* =============================================================
   14-Error-Handling / 05-custom-errors / Q14
   ============================================================= */

// ---- QUESTION ----
// Why does `JSON.stringify(someError)` give back `{}`, and how does a
// `toJSON` method fix that for logging?

// ---- EXPLANATION ----
// `name`, `message` and `stack` on a real Error are non-enumerable, so
// `JSON.stringify` - which only serialises enumerable own properties - skips
// all of them and produces an empty object. Custom fields you add normally
// (like `this.code = code`) ARE enumerable, so they alone would show up.
// Defining a `toJSON()` method fixes this: `JSON.stringify` calls it
// automatically if it exists, so you control exactly what gets logged.
// The trap: forgetting this means your error monitoring tool logs `{}` for
// every single error - technically valid JSON, completely useless.

// ---- CODE ----
class PaymentError extends Error {
  constructor(message, code) {
    super(message);
    this.name = "PaymentError";
    this.code = code;
  }

  toJSON() {
    return { name: this.name, message: this.message, code: this.code };
  }
}

const paymentError = new PaymentError("card was declined", "CARD_DECLINED");

console.log("stringify without toJSON logic (plain Error):", JSON.stringify(new Error("plain")));
console.log("stringify with toJSON:", JSON.stringify(paymentError));

// ---- OUTPUT ----
// stringify without toJSON logic (plain Error): {}
// stringify with toJSON: {"name":"PaymentError","message":"card was declined","code":"CARD_DECLINED"}

// ---- ANSWER ----
// Error's own fields are non-enumerable so JSON.stringify skips them; a
// toJSON() method lets you hand back exactly the fields worth logging.
