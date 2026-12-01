// ===== Muistipeli =====
const symbols = ["🌲", "🦌", "🐻", "🦉", "🍄", "🫐", "🐟", "❄️"];

const board = document.getElementById("board");
const movesEl = document.getElementById("moves");
const pairsEl = document.getElementById("pairs");
const message = document.getElementById("message");

let firstCard = null;
let secondCard = null;
let lockBoard = false; // estää klikkaukset, kun kaksi korttia on auki
let moves = 0;
let pairs = 0;

// Sekoitetaan taulukko (Fisher–Yates)
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function startGame() {
  board.innerHTML = "";
  firstCard = secondCard = null;
  lockBoard = false;
  moves = pairs = 0;
  movesEl.textContent = 0;
  pairsEl.textContent = 0;
  message.textContent = "";

  // Jokaisesta symbolista kaksi korttia
  const deck = shuffle([...symbols, ...symbols]);

  deck.forEach((symbol) => {
    const card = document.createElement("button");
    card.className = "memory-card";
    card.dataset.symbol = symbol;
    card.setAttribute("aria-label", "Kortti");
    card.innerHTML = `<span class="symbol">${symbol}</span>`;
    card.addEventListener("click", () => flipCard(card));
    board.appendChild(card);
  });
}

function flipCard(card) {
  if (lockBoard || card === firstCard || card.classList.contains("matched")) return;

  card.classList.add("flipped");

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  moves++;
  movesEl.textContent = moves;
  checkMatch();
}

function checkMatch() {
  if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
    // Pari löytyi
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    pairs++;
    pairsEl.textContent = pairs;
    resetTurn();

    if (pairs === symbols.length) {
      message.textContent = `🎉 Hienoa! Löysit kaikki parit ${moves} siirrolla.`;
    }
  } else {
    // Ei paria: käännetään takaisin hetken päästä
    lockBoard = true;
    setTimeout(() => {
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      resetTurn();
    }, 900);
  }
}

function resetTurn() {
  firstCard = secondCard = null;
  lockBoard = false;
}

document.getElementById("restart").addEventListener("click", startGame);

startGame();