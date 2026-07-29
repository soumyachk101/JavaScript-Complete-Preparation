/* =============================================================
   10-DOM / 03-content-and-attributes / Q13
   ============================================================= */

// ---- QUESTION ----
// Why is reading `innerText` slower than reading `textContent`?

// ---- EXPLANATION ----
// textContent just walks the DOM tree and joins the raw source text - no
// layout involved, so it is cheap.
// innerText has to answer "what does a human actually SEE", so the browser
// must flush pending style and layout work first. That is a reflow.
// Reading innerText inside a loop can force one reflow per read - the classic
// layout thrashing bug. Use textContent unless you truly need visible text.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const taskListElement = document.getElementById("taskList");
  const readCount = 300;

  const textContentStart = performance.now();
  let textContentTotal = 0;
  for (let readIndex = 0; readIndex < readCount; readIndex++) {
    taskListElement.style.paddingLeft = readIndex % 2 === 0 ? "20px" : "21px";
    textContentTotal += taskListElement.textContent.length;
  }
  const textContentMs = performance.now() - textContentStart;

  const innerTextStart = performance.now();
  let innerTextTotal = 0;
  for (let readIndex = 0; readIndex < readCount; readIndex++) {
    taskListElement.style.paddingLeft = readIndex % 2 === 0 ? "20px" : "21px";
    innerTextTotal += taskListElement.innerText.length;
  }
  const innerTextMs = performance.now() - innerTextStart;

  console.log("textContent chars:", textContentTotal, "in ms:", textContentMs.toFixed(2));
  console.log("innerText chars:", innerTextTotal, "in ms:", innerTextMs.toFixed(2));
  console.log("innerText was slower:", innerTextMs > textContentMs);
}

// ---- OUTPUT ----
// Browser: nothing visible changes - the padding wobbles by 1px and settles back.
// Console: textContent chars: 18300 in ms: 0.90
//          innerText chars: 13500 in ms: 14.30
//          innerText was slower: true
//          (the exact numbers differ per machine, the gap is the point)

// ---- ANSWER ----
// textContent reads raw source text; innerText forces a layout pass (reflow), so it is far slower.
