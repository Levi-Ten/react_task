import React from "react";
import { useState } from "react";
import "../ControlInput/ControlInput.css";
function ControlInput() {
  const [inputValue, setInputValue] = useState("");
  const handleInput = (event) => {
    setInputValue(event.target.value);
  };
  return (
    <div className="container">
      <h3>Задача 2: Echo Input</h3>
      <div className="input-wrapper">
        <input
          type="text"
          value={inputValue}
          onChange={(event) => handleInput(event)}
          required
        />
        <p>
          Current input: <b>{inputValue}</b>
        </p>
      </div>
    </div>
  );
}

export default ControlInput;
