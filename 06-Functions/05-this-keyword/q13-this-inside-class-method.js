/* =============================================================
   06-Functions / 05-this-keyword / Q13
   ============================================================= */

// ---- QUESTION ----
// What does `this` refer to inside a class method called on an instance?

// ---- BEKKHA (Bangla) ----
// Class method-o asole object method, tai instance.method() call korle this hoy
// sei instance. constructor-e this.property = value diye instance-er data set hoy.
// Class-er sob code automatically strict mode-e chole - eta pore important hobe
// jokhon method detach korbe.

// ---- CODE ----
class UserProfile {
  constructor(userName) {
    this.userName = userName;
  }

  showName() {
    console.log("class method-e this.userName =", this.userName);
  }
}

const soumyaProfile = new UserProfile("Soumya");
soumyaProfile.showName();
console.log("this instance-i ->", soumyaProfile.userName);

// ---- OUTPUT ----
// class method-e this.userName = Soumya
// this instance-i -> Soumya

// ---- UTTOR (short answer) ----
// Class method-e this mane je instance-er upor call kora hoyeche sei instance.
