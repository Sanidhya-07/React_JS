import React, { useState } from "react";

const Lifting_state_up = () => {
  //lifting state up means we are moving the state to the parent component
  //  and passing it down to the child component as props.
  //  This way we can share the state between multiple components.
  
  const [inputValue, setInputValue] = useState("");

  return (
    <>
      <InputComponent inputValue={inputValue} setInputValue={setInputValue} />
      <DisplayComponent inputValue={inputValue} />
    </>
  );
};

export default Lifting_state_up;

export const InputComponent = ({ inputValue, setInputValue }) => {
  return (
    <input
      type="text"
      placeholder="Enter your name"
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
    />
  );
};

export const DisplayComponent = ({ inputValue }) => {
  return <p>Input Value is : {inputValue}</p>;
};
