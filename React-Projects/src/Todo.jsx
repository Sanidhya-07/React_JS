import React, { useState } from "react";
import "./Todo.css";

import Todo_DateTime from "./components/Todo_DateTime";
import Todo_form from "./components/Todo_form";
import Todo_list from "./components/Todo_list";

const Todo = () => {
  const [task, settask] = useState([]);

  const handleFormSubmit = (inputvalue) => {
    const trimmedInputValue = inputvalue.trim();

    if (!trimmedInputValue) return;

    if (task.includes(trimmedInputValue)) {
      return;
    }

    settask((prevTask) => [...prevTask, trimmedInputValue]);
  };

  const handleInputDeletetask = (value) => {
    const updatedTask = task.filter((CurValue) => CurValue !== value);
    settask(updatedTask);
  };

  return (
    <section className="todo-container">
      <header>
        <h1>TO - DO LIST</h1>
        <Todo_DateTime />
      </header>

      {/* seperate component */}
      <Todo_form onToDoAdd={handleFormSubmit} />

      <section className="myOrdList">
        <ul>
          {task.map((curElement, index) => {
            return (
              <Todo_list
                data={curElement}
                key={index}
                onHandleDeleteToDo={handleInputDeletetask}
              />
            );
          })}
        </ul>
      </section>

      <section>
        <button
          className="clear-btn"
          onClick={() => {
            settask([]);
          }}
        >
          CLEAR ALL
        </button>
      </section>
    </section>
  );
};

export default Todo;
