import React, { useEffect, useState } from "react";
import "./Todo.css";
import { MdCheck, MdDeleteForever } from "react-icons/md";

const Todo = () => {
  const [inputvalue, setInputValue] = useState("");
  const [task, settask] = useState([]);
  const [dateTime, setDateTime] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const date = new Date();
      const formatedDate = date.toLocaleDateString();
      const formatedTime = date.toLocaleTimeString();

      setDateTime(`${formatedDate}  -  ${formatedTime}`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleInputChange = (userInputvalue) => {
    setInputValue(userInputvalue);
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();

    const trimmedInputValue = inputvalue.trim();

    if (!trimmedInputValue) return;

    if (task.includes(trimmedInputValue)) {
      setInputValue("");
      return;
    }

    settask((prevTask) => [...prevTask, trimmedInputValue]);
    setInputValue("");
  };

  const handleInputDeletetask = (value) => {
    const updatedTask = task.filter((CurValue) => CurValue !== value);
    settask(updatedTask);
  };

  return (
    <section className="todo-container">
      <header>
        <h1>TO - DO LIST</h1>
        <h2 className="date-time">{dateTime}</h2>
      </header>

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

      <section className="myOrdList">
        <ul>
          {task.map((curElement, index) => (
            <li key={index} className="todo-item">
              <span>{curElement}</span>
              <button type="button" className="check-btn">
                <MdCheck />
              </button>
              <button
                type="button"
                className="delete-btn"
                onClick={() => handleInputDeletetask(curElement)}
              >
                <MdDeleteForever />
              </button>
            </li>
          ))}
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
