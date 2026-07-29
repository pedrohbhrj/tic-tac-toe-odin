const board = {
  boardPositions: ["", "", "", "", "", "", "", "", ""],
  winnerPossibilities: [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ],
  addPlayInPosition(position, player) {
    this.boardPositions[position] = player.target.textContent;
  },
  settingUpPossibilities() {
    let newSet = undefined;
    for (let i = 0; i < this.winnerPossibilities.length; i++) {
      for (let j = 0; j < this.winnerPossibilities[i].length; j++) {
        const possibilitiesValues = this.winnerPossibilities[i][j];
        const boardValue = this.boardPositions[possibilitiesValues];
        if (!boardValue) {
          continue;
        }
        this.winnerPossibilities[i][j] = boardValue;
      }
      newSet = new Set(this.winnerPossibilities[i]);
      const valueNow = this.winnerPossibilities[i][0];
      if (newSet.size === 1) {
        display.clearDisplay(game, board);
        alert(`We have a winner: ${valueNow}`);
        return;
      }
    }
  },
  checkingTie() {
    if (this.boardPositions.every((item) => item !== "")) {
      display.clearDisplay(game, board);
      alert("We have a tie");
      return;
    }
  },
};

const game = {
  buttons: document.querySelectorAll(".play"),
  turn: true,
  GameRules(button) {
    const actualButton = button.target.textContent;
    if (this.turn && actualButton === "O") {
      return;
    }
    if (!this.turn && actualButton === "X") {
      return;
    }
    if (!this.turn) {
      display.updateDisplay("O", button);
      this.turn = !this.turn;
      return;
    }
    if (this.turn) {
      display.updateDisplay("X", button);
      this.turn = !this.turn;
      return;
    }
  },
  initGame() {
    const initBoard = board.boardPositions;
    this.buttons.forEach((buttons, position) => {
      buttons.addEventListener("click", (button) => {
        this.GameRules(button);
        board.addPlayInPosition(position, button);
        board.checkingTie();
        board.settingUpPossibilities();
      });
    });
  },
};

const refreshGame = {
  button: document.querySelector(".refresh"),
  refresh() {
    this.button.addEventListener("click", () => {
      display.clearDisplay(game);
    });
  },
};

const display = {
  updateDisplay(play, button) {
    button.target.textContent = play;
  },
  clearDisplay(game, board) {
    game.turn = !game.turn;
    game.buttons.forEach((button) => (button.textContent = ""));
    game.haveWinner = false;
    board.boardPositions = new Array(9).fill("");
    board.winnerPossibilities = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
  },
};

game.initGame();

refreshGame.refresh();
