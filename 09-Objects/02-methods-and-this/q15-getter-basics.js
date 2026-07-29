/* =============================================================
   09-Objects / 02-methods-and-this / Q15
   ============================================================= */

// ---- QUESTION ----
// What is a getter and how is it used differently from a method?

// ---- BEKKHA (Bangla) ----
// get keyword diye lekha function-take property-r moto pora jay - bracket lage na.
// obj.fullName likhle bhitore function chole, kintu dekhte normal property-r moto.
// Subidha: computed value-take data-r moto dekhano jay.
// Trap: bracket dile (obj.fullName()) crash korbe, karon result already string.

// ---- CODE ----
const personRecord = {
  firstName: "Soumya",
  lastName: "Chakraborty",
  get fullName() {
    return this.firstName + " " + this.lastName;
  },
  fullNameMethod() {
    return this.firstName + " " + this.lastName;
  },
};

console.log("getter (bracket nei) =", personRecord.fullName);
console.log("method (bracket ache) =", personRecord.fullNameMethod());

personRecord.firstName = "Riya";
console.log("data paltale getter-o palte jay =", personRecord.fullName);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Getter function chalay kintu property-r moto pora jay - bracket lage na.
