/* =============================================================
   10-DOM / 03-content-and-attributes / Q05
   ============================================================= */

// ---- QUESTION ----
// Why is putting user input into `innerHTML` a security risk (XSS)?

// ---- EXPLANATION ----
// If a user types "<img src=x onerror=alert(1)>" and you put that into
// innerHTML, the browser actually builds that HTML and RUNS the onerror code.
// This is called XSS - an attacker can run their own JS on your page (like stealing cookies).
// Fix: user text = textContent. Only use innerHTML for markup you wrote yourself.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const dangerousUserInput = '<img src=x onerror="console.log(\'ATTACKER CODE RAN\')">';
  const outputBoxElement = document.getElementById("outputBox");

  outputBoxElement.innerHTML = dangerousUserInput;
  console.log("using innerHTML created an img:", outputBoxElement.querySelector("img") !== null);

  outputBoxElement.textContent = dangerousUserInput;
  console.log("using textContent created an img:", outputBoxElement.querySelector("img") !== null);
  console.log("with textContent, the attacker's code stays as plain text.");
}

// ---- OUTPUT ----
// Browser: first a broken image icon appears (and "ATTACKER CODE RAN" in the console),
//          then #outputBox shows the whole thing as literal text.
// Console: ATTACKER CODE RAN
//          using innerHTML created an img: true
//          using textContent created an img: false
//          with textContent, the attacker's code stays as plain text.

// ---- ANSWER ----
// innerHTML turns user input into code (XSS); always put user text into textContent.
