class TicTacToe {
  constructor() {
    this.board = ["", "", "", "", "", "", "", "", ""];
    this.currentPlayer = "X";
    this.gameActive = true;
    this.scoreX = 0;
    this.score0 = 0;

    this.winningConditions = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8], // filas
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8], // columnas
      [0, 4, 8],
      [2, 4, 6], // diagonales
    ];

    this.initializeGame();
  }

  initializeGame() {
    document.querySelectorAll(".cell").forEach((cell) => {
      cell.addEventListener("click", this.handleCellClick.bind(this));
    });
    document
      .getElementById("reset-game")
      .addEventListener("click", this.resetGame.bind(this));
    document
      .getElementById("reset-score")
      .addEventListener("click", this.resetScore.bind(this));

    this.updateDisplay();
  }

  handleCellClick(event) {
    const cell = event.target;
    const index = parseInt(cell.getAttribute("data-index"));
    if (this.board[index] !== "" || !this.gameActive) {
      return;
    }
    this.makeMove(index, cell);
  }

  makeMove(index, cell) {
    this.board[index] = this.currentPlayer;
    cell.textContent = this.currentPlayer;
    cell.classList.add(this.currentPlayer.toLowerCase());

    if (this.checkWinner()) {
      this.handleGameEnd("win");
    } else if (this.checkDraw()) {
      this.handleGameEnd("draw");
    } else {
      this.switchPlayer();
    }
  }

  checkWinner() {
    for (let condition of this.winningConditions) {
      const [a, b, c] = condition;
      if (
        this.board[a] &&
        this.board[a] === this.board[b] &&
        this.board[a] === this.board[c]
      ) {
        this.highlightWinningCells(condition);
        return true;
      }
    }
    return false;
  }

  highlightWinningCells(winningCondition) {
    winningCondition.forEach((index) => {
      document
        .querySelector(`[data-index="${index}"]`)
        .classList.add("winning");
    });
  }

  checkDraw() {
    return this.board.every((cell) => cell !== "");
  }

  handleGameEnd(result) {
    this.gameActive = false;
    const statusElement = document.getElementById("game-status");

    if (result === "win") {
      statusElement.textContent = `Jugador ${this.currentPlayer} gana!`;
      statusElement.className = "game-status winner";

      if (this.currentPlayer === "X") {
        this.scoreX++;
      } else {
        this.score0++;
      }
    } else {
      statusElement.textContent = "Es un empate!";
      statusElement.className = "game-status draw";
    }

    this.updateScore();
  }

  switchPlayer() {
    this.currentPlayer = this.currentPlayer === "X" ? "0" : "X";
    this.updateDisplay();
  }

  updateDisplay() {
    document.getElementById("current-player").textContent = this.currentPlayer;
    if (!this.gameActive) return;
    const statusElement = document.getElementById("game-status");
    statusElement.textContent = `Turno del jugador ${this.currentPlayer}`;
    statusElement.className = "game-status";
  }

  updateScore() {
    document.getElementById("score-x").textContent = this.scoreX;
    document.getElementById("score-o").textContent = this.score0;
  }

  resetGame() {
    this.board = ["", "", "", "", "", "", "", "", ""];
    this.currentPlayer = "X";
    this.gameActive = true;
    document.querySelectorAll(".cell").forEach((cell) => {
      cell.textContent = "";
      cell.className = "cell";
    });
    document.getElementById("game-status").textContent = "";
    document.getElementById("game-status").className = "game-status";
    this.updateDisplay();
  }

  resetScore() {
    this.scoreX = 0;
    this.score0 = 0;
    this.updateScore();
    this.resetGame();
  }
}

// Inicializar el juego cuando se carga la página
document.addEventListener("DOMContentLoaded", () => {
  new TicTacToe();
});
