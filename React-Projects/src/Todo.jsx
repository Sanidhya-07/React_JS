import React, { useState } from "react";
import "./Todo.css";

import Todo_DateTime from "./components/Todo_DateTime";
import Todo_form from "./components/Todo_form";
import Todo_list from "./components/Todo_list";

const todoKey = "reactTodo";

const Todo = () => {
  const [task, settask] = useState(() => {
    const savedData = localStorage.getItem(todoKey);

    if (!savedData) return [];
    return JSON.parse(savedData);
  });

  const handleFormSubmit = (inputvalue) => {
    // destructuring
    const { id, content, checked } = inputvalue;

    const trimmedInputValue = content.trim();

    if (!trimmedInputValue) return;

    //here inputvalue is object
    if (task.find((curObject) => curObject.content === content)) return;

    settask((prevTask) => [...prevTask, { id, content, checked }]);
  };

  const handleInputDeletetask = (value) => {
    const updatedTask = task.filter((CurValue) => CurValue.content !== value);
    settask(updatedTask);
  };

  const onHandleCheckToDo = (data) => {
    const updatedtask = task.map((curObj) => {
      if (curObj.content === data) {
        return { ...curObj, checked: !curObj.checked };
      } else {
        return curObj;
      }
    });

    settask(updatedtask);
  };

  localStorage.setItem(todoKey, JSON.stringify(task));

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
          {task.map((curElement) => {
            return (
              <Todo_list
                key={curElement.id}
                data={curElement.content}
                checked={curElement.checked}
                onHandleDeleteToDo={handleInputDeletetask}
                onHandleCheckToDo={onHandleCheckToDo}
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
