import React from "react";

 function Box({ letter, color, isActive }) {
  const className = `box ${color ? color : ""} ${isActive ? "active" : ""}`;
  return <div className={className}>{letter}</div>;
}
export default Box