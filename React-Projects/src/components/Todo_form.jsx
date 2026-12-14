import React, { useState } from "react";

const Todo_form = ({ onToDoAdd }) => {
  const [inputvalue, setInputValue] = useState("");

  const handleInputChange = (inputValue) => {
    setInputValue(inputValue);
  };

  const handleFormSubmit = (event) => {

    event.preventDefault();

    onToDoAdd(inputvalue);
    
    setInputValue("");
  };

  return (
    <section className="form">
      <form onSubmit={handleFormSubmit}>
        <div>
          <input
            type="text"
            autoComplete="off"
            className="todo-input"
            value={inputvalue}
            onChange={(event) => handleInputChange(event.target.value)}
          />
        </div>
        <div>
          <button type="submit" className="form-button">
            Add Task
          </button>
        </div>
      </form>
    </section>
  );
};

export default Todo_form;
