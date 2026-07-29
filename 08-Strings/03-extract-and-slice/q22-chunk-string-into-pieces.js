/* =============================================================
   08-Strings / 03-extract-and-slice / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you break a long string into fixed-size chunks using slice inside a
// loop?

// ---- BEKKHA (Bangla) ----
// Loop-e counter ke chunkSize kore barao ar protibar slice(start, start + size)
// koro. slice range-er baire cheye felle o crash kore na - jotota ache totota dey,
// tai shesh chunk chhoto hole o kono error hobe na.
// Card number ba OTP display korar somoy ei technique kaje lage.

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

// ---- UTTOR (short answer) ----
// Loop-e slice(start, start + size) koro; shesh chunk chhoto hole o safe.
