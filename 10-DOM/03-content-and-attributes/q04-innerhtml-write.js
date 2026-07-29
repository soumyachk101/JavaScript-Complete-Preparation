/* =============================================================
   10-DOM / 03-content-and-attributes / Q04
   ============================================================= */

// ---- QUESTION ----
// What happens when you assign a string containing tags to `innerHTML`?

// ---- BEKKHA (Bangla) ----
// innerHTML-e string dile browser sei string-take HTML hishebe PARSE kore
// real element banay. Tai <strong>bold</strong> sotti bold hoy.
// Purano content puro muche jay.
// Trap: user-er dewa text kokhono direct innerHTML-e diyo na (Q05 dekho).

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const outputBoxElement = document.getElementById("outputBox");

  outputBoxElement.innerHTML = "<strong>Bold text</strong> ar <em>italic text</em>";
  console.log("Bhitore ekhon element koyta:", outputBoxElement.children.length);
  console.log("Prothom child tag:", outputBoxElement.children[0].tagName);

  const textVersionBox = document.querySelector(".card-text");
  textVersionBox.textContent = "<strong>Ei tag ta kaj korbe na</strong>";
  console.log("textContent diye dile tag literal thake.");
}

// ---- OUTPUT ----
// Browser: #outputBox-e "Bold text ar italic text" (sotti bold/italic);
//          card-er paragraph-e literally "<strong>Ei tag ta kaj korbe na</strong>" lekha thakbe.
// Console: Bhitore ekhon element koyta: 2
//          Prothom child tag: STRONG
//          textContent diye dile tag literal thake.

// ---- UTTOR (short answer) ----
// innerHTML string-take HTML kore parse kore; textContent tag-ke text-i rakhe.
