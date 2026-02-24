let board;
let turn;
let winner;
let tie;

/*------------------------ Step 2: Element References ------------------------*/
const squareEls = document.querySelectorAll('.sqr');
const messageEl = document.querySelector('#message');

/*----------------------------- Step 5: Constants --------------------------------*/
const winningCombos = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
  [0, 4, 8], [2, 4, 6]             // Diagonals
];



// Step 3: Initialize the game
function init() {
  console.log("Game Initialized!");
  board = ['', '', '', '', '', '', '', '', ''];
  turn = 'X';
  winner = false;
  tie = false;
  render();
}

// Step 4: Render state to user
function render() {
  updateBoard();
  updateMessage();
}

function updateBoard() {
  board.forEach((cellValue, index) => {
    // Step 4c: Access square by index and update text
    squareEls[index].innerText = cellValue;
    
    // Optional: Style squares based on X or O
    if (cellValue === 'X') squareEls[index].style.color = '#ff043a';
    else if (cellValue === 'O') squareEls[index].style.color = '#4caf50';
  });
}

function updateMessage() {
  if (!winner && !tie) {
    messageEl.innerText = `It's ${turn}'s turn`;
  } else if (!winner && tie) {
    messageEl.innerText = "Meow! It's a Cat's game (Tie)!";
  } else {
    messageEl.innerText = `Congratulations! ${winner} won the game!`;
  }
}

/*----------------------------- Step 6: Handle Clicks -----------------------------*/

function handleClick(event) {
  // Step 6c: Get index from ID
  const squareIndex = parseInt(event.target.id);

  // Step 6d: Check if square is taken or game is over
  if (board[squareIndex] !== '' || winner) return;

  placePiece(squareIndex);
  checkForWinner();
  checkForTie();
  switchPlayerTurn();
  render();
}

// 6.1: Update board array
function placePiece(index) {
  board[index] = turn;
  console.log(board); // For testing
}

// 6.2: Check for a winner using winningCombos
function checkForWinner() {
  winningCombos.forEach((combo) => {
    if (board[combo[0]] !== '' && 
        board[combo[0]] === board[combo[1]] && 
        board[combo[0]] === board[combo[2]]) {
      winner = board[combo[0]];
    }
  });
}

function checkForTie() {
  if (winner) return;
  if (!board.includes('')) tie = true;
}

function switchPlayerTurn() {
  if (winner) return;
  turn = turn === 'X' ? 'O' : 'X';
}

/*----------------------------- Event Listeners -----------------------------*/
// Step 6b (Option 1): Loop through squares and add listeners
squareEls.forEach((square) => {
  square.addEventListener('click', handleClick);
});

// Run init on load
init();
document.querySelector('#reset').addEventListener('click', init);