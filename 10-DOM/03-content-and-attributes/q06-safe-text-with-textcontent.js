/* =============================================================
   10-DOM / 03-content-and-attributes / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you safely show user-typed text that may contain HTML characters?

// ---- BEKKHA (Bangla) ----
// Sob theke shohoj ar safe: textContent = userText. Browser nijei
// "<", ">", "&" ke escape kore dey - tumi kichu korte hobe na.
// Tag soho design lagle: element banao (createElement) ar sudhu text-ta
// textContent-e boshao.
// Trap: nijer hate string replace kore "sanitize" korte jeo na - vul hobei.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const userTypedText = "Ami <b>bold</b> & special char likhchi";
  const outputBoxElement = document.getElementById("outputBox");

  const messageParagraph = document.createElement("p");
  messageParagraph.className = "user-message";
  messageParagraph.textContent = userTypedText;

  outputBoxElement.textContent = "";
  outputBoxElement.appendChild(messageParagraph);

  console.log("Dekhano text:", messageParagraph.textContent);
  console.log("Browser-er escape kora markup:", messageParagraph.innerHTML);
}

// ---- OUTPUT ----
// Browser: #outputBox-e literally lekha - Ami <b>bold</b> & special char likhchi
// Console: Dekhano text: Ami <b>bold</b> & special char likhchi
//          Browser-er escape kora markup: Ami &lt;b&gt;bold&lt;/b&gt; &amp; special char likhchi

// ---- UTTOR (short answer) ----
// Element banao + textContent-e user text boshao - browser nijei escape kore dey.
