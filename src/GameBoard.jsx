import React from "react";
import Box from "./Box";

export default function GameBoard({ board, colors, currentRow }) {
  return (
    <div className="board">
      {board.map((word, rIdx) => (
        <div className="row" key={rIdx}>
          {Array.from({ length: 5 }).map((_, cIdx) => {
            const letter = word[cIdx] ? word[cIdx] : "";
            const color = colors[rIdx] ? colors[rIdx][cIdx] : "";
            const isActive = rIdx === currentRow;
            return (
              <Box
                key={cIdx}
                letter={letter.toUpperCase()}
                color={color}
                isActive={isActive && letter === ""}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
