/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q17
   ============================================================= */

// ---- QUESTION ----
// What happens to a Date object in a JSON round trip?

// ---- EXPLANATION ----
// Date has a built-in toJSON that returns its ISO string, so stringify writes
// text. JSON has no date type, so parse has no reason to build a Date back.
// The result: what went in as a Date comes out as a plain string.
// Real-world use: every timestamp from an API arrives as a string.
// The common trap: calling getFullYear() on the parsed value throws, because a
// string has no date methods. Rebuild it with new Date(text) or a reviver.

// ---- CODE ----
const eventRecord = {
  name: "Launch",
  startsAt: new Date("2024-01-15T10:30:00.000Z"),
};

console.log("before, type =", typeof eventRecord.startsAt, "| is Date ->", eventRecord.startsAt instanceof Date);
console.log("stringified =", JSON.stringify(eventRecord));

const parsedEvent = JSON.parse(JSON.stringify(eventRecord));
console.log("after, type =", typeof parsedEvent.startsAt, "| is Date ->", parsedEvent.startsAt instanceof Date);

try {
  parsedEvent.startsAt.getFullYear();
} catch (dateError) {
  console.log("caught ->", dateError.message);
}

const revivedEvent = JSON.parse(JSON.stringify(eventRecord), (currentKey, currentValue) =>
  currentKey === "startsAt" ? new Date(currentValue) : currentValue
);
console.log("revived year =", revivedEvent.startsAt.getUTCFullYear());

// ---- OUTPUT ----
// before, type = object | is Date -> true
// stringified = {"name":"Launch","startsAt":"2024-01-15T10:30:00.000Z"}
// after, type = string | is Date -> false
// caught -> parsedEvent.startsAt.getFullYear is not a function
// revived year = 2024

// ---- ANSWER ----
// A Date becomes its ISO string and stays a string after parsing; use a reviver
// or new Date(text) to turn it back into a real Date.
