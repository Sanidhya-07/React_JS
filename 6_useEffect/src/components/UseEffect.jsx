import React from "react";
import { useState, useEffect } from "react";

const UseEffect = () => {
  const [value, setValue] = useState(0);
  const [something, setSomething] = useState(0);

  //useEffect
  useEffect(() => {
    console.log("call useEffect");
    document.title = `Increment ${value}`;
  }, [value]);

  const handleClick = () => {
    setValue(value + 1);
  };

  return (
    <section>
      <h2>{value}</h2>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={() => setSomething(something + 1)}>
        Something click
      </button>
    </section>
  );
};

export default UseEffect;
