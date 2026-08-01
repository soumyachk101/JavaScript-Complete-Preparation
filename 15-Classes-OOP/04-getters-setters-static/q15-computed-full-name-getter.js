/* =============================================================
   15-Classes-OOP / 04-getters-setters-static / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you build a fullName getter out of separate firstName and lastName
// fields?

// ---- EXPLANATION ----
// The getter simply combines the two stored fields with a template string,
// computed fresh on every read.
// Because it recomputes each time, changing either field is instantly
// reflected in fullName without any extra work.
// This is the same "derive, don't duplicate" idea as the earlier computed
// getters, applied to strings instead of numbers.

// ---- CODE ----
class Person {
  constructor(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
  }

  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  }
}

const employee = new Person("Soumya", "Chakraborty");
console.log("fullName:", employee.fullName);

employee.lastName = "Roy";
console.log("fullName after changing lastName:", employee.fullName);

// ---- OUTPUT ----
// fullName: Soumya Chakraborty
// fullName after changing lastName: Soumya Roy

// ---- ANSWER ----
// A fullName getter concatenates firstName and lastName on every read, so it
// always matches whatever the two fields currently hold.
