/* =============================================================
   12-ES6-Features / 04-destructuring / Q22
   ============================================================= */

// ---- QUESTION ----
// Can array rest and object rest appear together in one nested destructuring
// pattern?

// ---- EXPLANATION ----
// Yes - a rest element belongs to whichever pattern it sits inside, so an
// object pattern nested inside an array pattern can have its own {...rest},
// completely separate from the array pattern's own [...rest].
// Each rest collects only what its own level leaves over: object rest gathers
// unmentioned properties into a new object, array rest gathers unconsumed
// positions into a new array, and nesting one inside the other does not blend
// the two collections.
// This is the natural extension of the single-level rules covered earlier -
// rest must still be last in its own pattern, and there is still only one rest
// per pattern level.
// The trap is expecting the array rest to also exclude properties consumed by
// an inner object rest, or vice versa - the two rest collections are computed
// independently, one per nesting level.

// ---- CODE ----
const shipmentList = [
  { id: "SHIP-1", weightKg: 12, express: true, insured: false },
  { id: "SHIP-2", weightKg: 5, express: false, insured: true },
  { id: "SHIP-3", weightKg: 20, express: false, insured: false },
];

// object rest nested inside an array pattern: unpack the first shipment's id
// and weight, keep its other properties as a leftover object, and keep the
// remaining shipments as a leftover array
const [{ id: firstShipmentId, weightKg: firstShipmentWeight, ...firstShipmentExtras }, ...otherShipments] =
  shipmentList;
console.log("first shipment id:", firstShipmentId);
console.log("first shipment weight:", firstShipmentWeight);
console.log("first shipment extras:", firstShipmentExtras);
console.log("other shipments count:", otherShipments.length);

// array rest nested inside an object pattern: an object that carries a list
const warehouseReport = {
  location: "Kolkata",
  readings: [101, 88, 95, 77],
};
const {
  location: warehouseLocation,
  readings: [firstReading, ...remainingReadings],
} = warehouseReport;
console.log("warehouse location:", warehouseLocation);
console.log("first reading:", firstReading);
console.log("remaining readings:", remainingReadings);

// the two rest collections never overlap - each is scoped to its own level
console.log(
  "extras does not include otherShipments:",
  "otherShipments" in firstShipmentExtras
);

// ---- OUTPUT ----
// first shipment id: SHIP-1
// first shipment weight: 12
// first shipment extras: { express: true, insured: false }
// other shipments count: 2
// warehouse location: Kolkata
// first reading: 101
// remaining readings: [ 88, 95, 77 ]
// extras does not include otherShipments: false

// ---- ANSWER ----
// Array rest and object rest can nest freely inside each other; each rest only
// gathers what is left over at its own pattern level, so the two collections
// stay completely independent.
