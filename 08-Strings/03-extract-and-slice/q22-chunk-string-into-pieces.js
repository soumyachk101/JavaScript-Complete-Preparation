/* =============================================================
   08-Strings / 03-extract-and-slice / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you break a long string into fixed-size chunks using slice inside a
// loop?

// ---- EXPLANATION ----
// Advance the loop counter by chunkSize, and each time take
// slice(start, start + size). slice doesn't crash even if the range goes
// out of bounds — it just gives whatever is there, so the last chunk being
// shorter causes no error.
// This technique is useful when displaying a card number or an OTP.

// ---- CODE ----
function chunkString(fullText, chunkSize) {
  const chunkList = [];
  for (let startIndex = 0; startIndex < fullText.length; startIndex += chunkSize) {
    chunkList.push(fullText.slice(startIndex, startIndex + chunkSize));
  }
  return chunkList;
}

const cardNumber = "4539123412341234";
console.log("chunks of 4 ->", JSON.stringify(chunkString(cardNumber, 4)));
console.log("display form ->", chunkString(cardNumber, 4).join(" "));
console.log("uneven length ->", JSON.stringify(chunkString("abcdefg", 3)));

// ---- OUTPUT ----
// chunks of 4 -> ["4539","1234","1234","1234"]
// display form -> 4539 1234 1234 1234
// uneven length -> ["abc","def","g"]

// ---- ANSWER ----
// In a loop, take slice(start, start + size); a shorter last chunk is handled safely.
