/* =============================================================
   09-Objects / 03-object-static-methods / Q16
   ============================================================= */

// ---- QUESTION ----
// What does Object.seal() allow that Object.freeze() does not?

// ---- BEKKHA (Bangla) ----
// Seal korle key-r list lock hoye jay - notun add ba purono delete kora jabe na.
// Kintu je key gulo ache tader VALUE bodlano jay.
// Mane shape fixed, data changeable. Jokhon object-er structure thik rakhte chao
// kintu value update dorkar, tokhon seal kaje lage.

// ---- CODE ----
const sealedUser = Object.seal({
  userName: "soumya",
  loginCount: 0,
});

sealedUser.loginCount = 5;
sealedUser.newField = "add hobe na";
delete sealedUser.userName;

console.log("seal-er por =", sealedUser);
console.log("isSealed =", Object.isSealed(sealedUser));
console.log("isFrozen =", Object.isFrozen(sealedUser));

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// seal add/delete atkay kintu existing value change korte dey.
