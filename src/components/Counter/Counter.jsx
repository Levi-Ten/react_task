import React from "react";
import { useState } from "react";
import "../Counter/Counter.css";
function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(0);
  console.log(count);
  console.log(typeof count);
  return (
    <div className="container">
      <h3>Задача 4: Счетчик с шагом</h3>
      <div className="wrapper">
        <label htmlFor="step">Step: </label>
        <input
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
          type="number" // как я понял не работает ?
          name="step"
        />
        <p>Count: {count}</p>
      </div>
      <div className="buttons">
        <button onClick={() => setCount((count) => count + step)}>+</button>
        <button onClick={() => setCount((count) => count - step)}>-</button>
      </div>
    </div>
  );
}

export default Counter;
