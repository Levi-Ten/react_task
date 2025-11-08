import React, { useState } from "react";
import "../ToggleButton/ToggleButton.css";
function ToggleButton() {
  const [isActive, setIsactive] = useState(false);
  const handleBtn = () => {
    setIsactive((prev) => !prev);
    console.log(isActive);
  };
  return (
    <div className="btn-container">
      <h1>First Task</h1>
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
