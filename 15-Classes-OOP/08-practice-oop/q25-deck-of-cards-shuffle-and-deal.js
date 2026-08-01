/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q25
   ============================================================= */

// ---- QUESTION ----
// How do you model a deck of cards with a class that can shuffle and deal?

// ---- EXPLANATION ----
// The deck builds its 52 cards once in the constructor by combining every
// suit with every rank.
// shuffle() reorders the private card array in place using a seeded swap loop
// so the demo output is repeatable instead of different on every run.
// deal(count) removes and returns cards from the top of the deck, so dealt
// cards are gone from the deck afterward -> a good example of a method that
// mutates private state and hands back a slice of it.

// ---- CODE ----
class Deck {
  #cards;

  constructor() {
    const suits = ["Hearts", "Diamonds", "Clubs", "Spades"];
    const ranks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
    this.#cards = suits.flatMap((suit) => ranks.map((rank) => `${rank} of ${suit}`));
  }

  get remaining() {
    return this.#cards.length;
  }

  shuffle(seed) {
    let randomState = seed;
    const nextRandom = () => {
      randomState = (randomState * 1103515245 + 12345) % 2147483648;
      return randomState / 2147483648;
    };
    for (let index = this.#cards.length - 1; index > 0; index--) {
      const swapIndex = Math.floor(nextRandom() * (index + 1));
      [this.#cards[index], this.#cards[swapIndex]] = [this.#cards[swapIndex], this.#cards[index]];
    }
    return this;
  }

  deal(count) {
    return this.#cards.splice(0, count);
  }
}

const deck = new Deck();
console.log("fresh deck size:", deck.remaining);

deck.shuffle(42);
console.log("size unchanged after shuffle:", deck.remaining);

const playerHand = deck.deal(5);
console.log("dealt hand:", playerHand);
console.log("remaining after dealing 5:", deck.remaining);

// ---- OUTPUT ----
// fresh deck size: 52
// size unchanged after shuffle: 52
// dealt hand: [
//   '8 of Spades',
//   'Q of Clubs',
//   '5 of Diamonds',
//   '10 of Clubs',
//   '3 of Diamonds'
// ]
// remaining after dealing 5: 47

// ---- ANSWER ----
// The deck stores its cards privately, shuffle() reorders them with a
// repeatable seeded swap, and deal() splices cards off the top and returns
// them.
