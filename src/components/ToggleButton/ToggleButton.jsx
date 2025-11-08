import React, { useState } from "react";
import "../ToggleButton/ToggleButton.css";
function ToggleButton() {
  const [isActive, setIsactive] = useState(false);
  const handleBtn = () => {
    setIsactive((prev) => !prev);
  };
  return (
    <div className="container">
      <h3>Задача 1: Toggle Button</h3>
      <button
        className={`toggle-btn ${isActive ? "active" : ""}`}
        onClick={() => handleBtn()}
      >
        {isActive ? "Включено" : "Выключено"}
      </button>
    </div>
  );
}

export default ToggleButton;
