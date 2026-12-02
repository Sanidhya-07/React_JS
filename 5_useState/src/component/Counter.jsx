import React, { useState } from "react";
import "../styling/Counter.css";

//counter componant...
const Counter = () => {

  //creating state (useState)

  // 1..count = initional value
  // 2..setCount = function() {how to change that count value}
  const [count, setCount] = useState(0); 


  //function that execute when button is clicked
  const incrementFunction = () => {
    setCount((count) => count + 1);
  };

  const decrementFunction = () => {
    setCount((count) => count - 1);
  };

  
  return (
    <div className="container">
      <section className="counter1">
        <h1>{count}</h1>

        <section className="count-btns">
          <button onClick={incrementFunction}>Increse Me</button>
          <button id="second-btn" onClick={decrementFunction}>
            Decrese Me
          </button>
        </section>
      </section>
    </div>
  );
};

export default Counter;
