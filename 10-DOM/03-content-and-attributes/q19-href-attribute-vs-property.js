/* =============================================================
   10-DOM / 03-content-and-attributes / Q19
   ============================================================= */

// ---- QUESTION ----
// Why does `link.getAttribute("href")` differ from `link.href`?

// ---- EXPLANATION ----
// getAttribute("href") returns the raw string exactly as written in the HTML -
// usually a relative path like "pages/docs.html".
// The .href property returns the RESOLVED absolute URL, built against the
// page's own address, so it always starts with a protocol.
// The same reflection happens for src on img/script and action on form.
// Use getAttribute when you care about what the author wrote; use the property
// when you need a real URL to compare, fetch, or log.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const docsLinkElement = document.getElementById("docsLink");

  console.log("attribute:", docsLinkElement.getAttribute("href"));
  console.log("property:", docsLinkElement.href);
  console.log("the property is absolute:", docsLinkElement.href.includes("://"));
  console.log("an <a> also splits the URL for you -> pathname:", docsLinkElement.pathname);

  const productImageElement = document.querySelector("img");
  console.log("img attribute src:", productImageElement.getAttribute("src"));
  console.log("img property src:", productImageElement.src);
}

// ---- OUTPUT ----
// Browser: nothing changes - this file only reads.
// Console: attribute: pages/docs.html
//          property: file:///.../10-DOM/03-content-and-attributes/pages/docs.html
//          the property is absolute: true
//          an <a> also splits the URL for you -> pathname: /.../pages/docs.html
//          img attribute src: product.png
//          img property src: file:///.../10-DOM/03-content-and-attributes/product.png

// ---- ANSWER ----
// getAttribute("href") gives the raw relative string; .href gives the resolved absolute URL.
