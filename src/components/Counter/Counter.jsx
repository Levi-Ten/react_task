import React from "react";
import { useState } from "react/cjs/react.development";

function Counter() {
  const [counter, setCounter] = useState(0);
  const [step, setStep] = useState(0);
  const increaseCounter = () => {
    setCounter(counter + 1);
  };
  return (
    <div>
      <div>
        <label htmlFor="step">Step: </label>
        <input type="number" name="step" required />
      </div>
      <div>
        <button>+</button>
        <button>-</button>
      </div>
    </div>
  );
}

export default Counter;
