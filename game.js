const cells = document.querySelectorAll(".cell");
const message = document.getElementById("message");
const currentPlayerLabel = document.getElementById("current-player");
const resetButton = document.getElementById("reset-button");
const clearScoreButton = document.getElementById("clear-score");

const scoreXLabel = document.getElementById("score-x");
const scoreOLabel = document.getElementById("score-o");
const scoreDrawLabel = document.getElementById("score-draw");

const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;
let scores = { X: 0, O: 0, draw: 0 };

function updatePlayerIndicator() {
  currentPlayerLabel.textContent = currentPlayer;
  currentPlayerLabel.style.color = currentPlayer === "X" ? "var(--x)" : "var(--o)";
}

function updateScoreboard() {
  scoreXLabel.textContent = scores.X;
  scoreOLabel.textContent = scores.O;
  scoreDrawLabel.textContent = scores.draw;
}

function checkWinner() {
  for (const combination of winningCombinations) {
    const [a, b, c] = combination;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return combination;
    }
  }
  return null;
}

function finishGame(winningCells) {
  gameActive = false;
  if (winningCells) {
    winningCells.forEach(index => cells[index].classList.add("winner"));
    scores[currentPlayer]++;
    message.textContent = `Jogador ${currentPlayer} venceu!`;
  } else {
    scores.draw++;
    message.textContent = "A partida terminou em empate!";
  }
  cells.forEach(cell => cell.disabled = true);
  updateScoreboard();
}

function playTurn(event) {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);

  if (!gameActive || board[index]) return;

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
  cell.disabled = true;

  const winningCells = checkWinner();
  if (winningCells) {
    finishGame(winningCells);
    return;
  }

  if (board.every(value => value !== "")) {
    finishGame(null);
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updatePlayerIndicator();
  message.textContent = `Vez do jogador ${currentPlayer}`;
}

function newGame() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameActive = true;

  cells.forEach(cell => {
    cell.textContent = "";
    cell.disabled = false;
    cell.classList.remove("x", "o", "winner");
  });

  message.textContent = "Jogador X começa!";
  updatePlayerIndicator();
}

cells.forEach(cell => cell.addEventListener("click", playTurn));
resetButton.addEventListener("click", newGame);

clearScoreButton.addEventListener("click", () => {
  scores = { X: 0, O: 0, draw: 0 };
  updateScoreboard();
  newGame();
});

updatePlayerIndicator();
updateScoreboard();
