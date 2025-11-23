import React, { useEffect, useState } from "react";
import GameBoard from "./GameBoard";
import Keyboard from "./Keyboard";
import WORDS from "./wordList";
import Popup from "./Popup";


function App() {
  const [popupMsg, setPopupMsg] = useState("");

  const [solution] = useState(() => {
    const w = WORDS[Math.floor(Math.random() * WORDS.length)];
    return w.toLowerCase();
  });

  const [board, setBoard] = useState(Array.from({ length: 6 }, () => ""));
  const [colors, setColors] = useState(
    Array.from({ length: 6 }, () => Array.from({ length: 5 }, () => ""))
  ); 

  const [row, setRow] = useState(0);
  const [message, setMessage] = useState("");
  const [gameOver, setGameOver] = useState(false);

  const [keyStatus, setKeyStatus] = useState({});

  useEffect(() => {
    function onKey(e) {
      if (gameOver) return;
      const key = e.key;
      if (key === "Enter") {
        handleEnter();
      } else if (key === "Backspace") {
        handleDelete();
      } else if (/^[a-zA-Z]$/.test(key)) {
        handleLetter(key.toLowerCase());
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [board, row, gameOver]);

  function handleLetter(letter) {
    setBoard(prev => {
      const newBoard = [...prev];
      if (newBoard[row].length < 5) {
        newBoard[row] = newBoard[row] + letter;
      }
      return newBoard;
    });
  }

  function handleDelete() {
    setBoard(prev => {
      const newBoard = [...prev];
      newBoard[row] = newBoard[row].slice(0, -1);
      return newBoard;
    });
  }

  function evaluateGuess(guess) {

    const result = Array(5).fill("grey");
    const solArr = solution.split("");
    const guessArr = guess.split("");

    const remaining = {};
    for (let i = 0; i < 5; i++) {
      if (guessArr[i] === solArr[i]) {
        result[i] = "green";
      } else {
        remaining[solArr[i]] = (remaining[solArr[i]] || 0) + 1;
      }
    }

    for (let i = 0; i < 5; i++) {
      if (result[i] === "green") continue;
      const letter = guessArr[i];
      if (remaining[letter]) {
        result[i] = "yellow";
        remaining[letter]--;
      } else {
        result[i] = "grey";
      }
    }

    return result;
  }

  function handleEnter() {
    if (gameOver) return;
    const current = board[row];
    if (current.length < 5) {
      setMessage("Not enough letters");
      setTimeout(() => setMessage(""), 1200);
      return;
    }

    const rowColors = evaluateGuess(current);
    setColors(prev => {
      const newColors = prev.map(arr => [...arr]);
      newColors[row] = rowColors;
      return newColors;
    });

    setKeyStatus(prev => {
      const newStatus = { ...prev };
      for (let i = 0; i < 5; i++) {
        const letter = current[i];
        const col = rowColors[i];
        const old = newStatus[letter];
        if (old === "green") continue;
        if (old === "yellow" && col === "grey") continue;
        if (old === "yellow" && col === "yellow") continue;
        newStatus[letter] = col;
      }
      return newStatus;
    });

    if (current === solution) {
      setPopupMsg(`Congratulations! You guessed it! The word is ${solution.toUpperCase()}`);
      setGameOver(true);

      return;
    } else {
      if (row + 1 >= 6) {
        setPopupMsg(`❌ Try Again! The word was: ${solution.toUpperCase()}`);
        setGameOver(true);

      } else {
        setRow(r => r + 1);
      }
    }
  }

  function onKeyPressFromKeyboard(key) {
    if (gameOver) return;
    if (key === "ENTER") handleEnter();
    else if (key === "DEL") handleDelete();
    else handleLetter(key.toLowerCase());
  }

  function resetGame() {
    window.location.reload();
  }

  return (
    <div className="app">
      <h1>Wordle</h1>
      <p className="hint">Guess the 5-letter word. You have 6 tries.</p>

      <GameBoard board={board} colors={colors} currentRow={row} />

      <div className="controls">
        <button onClick={handleEnter} disabled={gameOver}>Enter</button>
        <button onClick={handleDelete} disabled={gameOver}>Delete</button>
        <button onClick={resetGame}>Reset</button>
      </div>

      <Keyboard onKeyPress={onKeyPressFromKeyboard} keyStatus={keyStatus} />

      <div className="message">{message}</div>

      <Popup
        message={popupMsg}
        onClose={() => window.location.reload()}
      />
    </div>
  );
}
export default App