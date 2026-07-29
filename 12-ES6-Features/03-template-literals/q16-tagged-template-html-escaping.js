/* =============================================================
   12-ES6-Features / 03-template-literals / Q16
   ============================================================= */

// ---- QUESTION ----
// How does a tag function make interpolation safe by escaping HTML in the
// values only?

// ---- EXPLANATION ----
// A plain template drops user text straight into markup, so a value containing
// tags becomes real markup - the classic injection bug.
// A tag can escape every value while leaving the literal chunks alone, which is
// exactly right: the chunks are markup you wrote, the values are data you do
// not control.
// Replace &, <, >, " and ' with their entities, and always replace & first or
// you double-escape the entities you just produced.
// The trap is applying the escape to the whole finished string, which would
// destroy your own tags.

// ---- CODE ----
function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeHtml(strings, ...values) {
  return strings.reduce(
    (output, chunk, index) => output + chunk + (index < values.length ? escapeHtmlText(values[index]) : ""),
    ""
  );
}

const untrustedComment = "<b>Ada</b> & \"friends\"";

console.log("unsafe:", `<p>${untrustedComment}</p>`);
console.log("safe  :", safeHtml`<p>${untrustedComment}</p>`);
console.log("markup chunks survive:", safeHtml`<li class="row">${untrustedComment}</li>`);

// ---- OUTPUT ----
// unsafe: <p><b>Ada</b> & "friends"</p>
// safe  : <p>&lt;b&gt;Ada&lt;/b&gt; &amp; &quot;friends&quot;</p>
// markup chunks survive: <li class="row">&lt;b&gt;Ada&lt;/b&gt; &amp; &quot;friends&quot;</li>

// ---- ANSWER ----
// Escape each value inside the tag - never the literal chunks - so your markup
// stays markup and user text becomes harmless entities.
