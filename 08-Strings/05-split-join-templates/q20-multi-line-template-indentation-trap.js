/* =============================================================
   08-Strings / 05-split-join-templates / Q20
   ============================================================= */

// ---- QUESTION ----
// Why does a multi-line template literal keep the code indentation inside the string?

// ---- BEKKHA (Bangla) ----
// Template literal ja dekhe thik tai rakhe - newline ar leading space
// sob string-er ongsho hoye jay. Code-e sundor indent korle sei space-o
// output-e chole ase, eta boro trap HTML ba email text banano-r somoy.
// Fix: line-gulo bam dik ghesha likhun, ba proti line trim() kore nin.

// ---- CODE ----
function buildMessageIndented(personName) {
  return `Hello ${personName},
    ei line-ta code-e indent kora chhilo.`;
}

function buildMessageClean(personName) {
  return `Hello ${personName},
ei line-ta indent chhara likha.`;
}

const indentedText = buildMessageIndented("Soumya");

console.log("indent kora version:");
console.log(indentedText);
console.log("clean version:");
console.log(buildMessageClean("Soumya"));
console.log("indented line 2 length:", indentedText.split("\n")[1].length);
console.log("trim korar por length :", indentedText.split("\n")[1].trim().length);

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// Template literal newline ar leading space hubohu rakhe, tai indent string-e dhuke jay.
