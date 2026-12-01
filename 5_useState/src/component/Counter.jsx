import React, { useState } from "react";
import "../styling/Counter.css";

//counter componant...
const Counter = () => {

  //creating state (useState)
  const [count, setCount] = useState(0); // 1..count = initional value
                                         // 2..setCount = function() {how to change that count value}

   //function that execute when button is clicked                                      
  const incrementFunction = () => {
    setCount((count) => count + 1);
  };

  const decrementFunction = () => {
    setCount((count) => count - 1);
  };

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={incrementFunction}>Increse Me</button>
      <button onClick={decrementFunction}>Decrese Me</button>
    </div>
  );
};

export default Counter;
