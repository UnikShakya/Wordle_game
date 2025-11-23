import React from "react";

const ROWS = [
  ["q","w","e","r","t","y","u","i","o","p"],
  ["a","s","d","f","g","h","j","k","l"],
  ["z","x","c","v","b","n","m"]
];

export default function Keyboard({ onKeyPress, keyStatus }) {
  function renderKey(k) {
    const status = keyStatus[k];
    const className = `key ${status ? status : ""}`;
    return (
      <button key={k} className={className} onClick={() => onKeyPress(k.toUpperCase())}>
        {k.toUpperCase()}
      </button>
    );
  }

  return (
    <div className="keyboard">
      <div className="kb-row">{ROWS[0].map(renderKey)}</div>
      <div className="kb-row second">{ROWS[1].map(renderKey)}</div>
      <div className="kb-row third">
        <button className="key special" onClick={() => onKeyPress("ENTER")}>Enter</button>
        {ROWS[2].map(renderKey)}
        <button className="key special" onClick={() => onKeyPress("DEL")}>Del</button>
      </div>
    </div>
  );
}
