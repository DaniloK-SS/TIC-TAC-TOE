import { useState } from "react";

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];

    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }

  return null;
}

function Square({ value, onSquareClick }) {
  return (
    <button
      onClick={onSquareClick}
      className="w-20 h-20 border-2 border-black flex items-center justify-center text-2xl font-bold bg-white hover:bg-gray-100 transition"
    >
      {value}
    </button>
  );
}

function Board({ squares, onPlay, xIsNext }) {
  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) return;

    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";

    onPlay(nextSquares);
  }

  return (
    <div className="grid grid-cols-3 border-4 border-black">
      {squares.map((value, i) => (
        <Square
          key={i}
          value={value}
          onSquareClick={() => handleClick(i)}
        />
      ))}
    </div>
  );
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);

  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  const winner = calculateWinner(currentSquares);
  const isDraw =
    !winner && currentSquares.every((square) => square !== null);

  function handlePlay(nextSquares) {
    const nextHistory = [
      ...history.slice(0, currentMove + 1),
      nextSquares,
    ];

    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(move) {
    setCurrentMove(move);
  }

  function resetGame() {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
  }

  let status;

  if (winner) status = "Winner: " + winner;
  else if (isDraw) status = "Draw!";
  else status = "Next player: " + (xIsNext ? "X" : "O");

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 gap-6">
      <div className="text-xl font-bold">{status}</div>

      <Board
        squares={currentSquares}
        onPlay={handlePlay}
        xIsNext={xIsNext}
      />

      <div className="flex flex-col gap-2">
        {history.map((_, move) => (
          <button
            key={move}
            onClick={() => jumpTo(move)}
            className="px-4 py-2 border border-black bg-white hover:bg-gray-200"
          >
            {move === 0 ? "Go to game start" : "Go to move #" + move}
          </button>
        ))}
      </div>

      <button
        onClick={resetGame}
        className="px-6 py-2 border-2 border-black bg-white hover:bg-gray-200 font-bold"
      >
        Reset Game
      </button>
    </div>
  );
}