import React from "react";
import { MdCheck, MdDeleteForever } from "react-icons/md";

const Todo_list = ({ data, key, onHandleDeleteToDo }) => {
  return (
    <li key={key} className="todo-item">
      <span>{data}</span>
      <button type="button" className="check-btn">
        <MdCheck />
      </button>
      <button
        type="button"
        className="delete-btn"
        onClick={() => onHandleDeleteToDo(data)}
      >
        <MdDeleteForever />
      </button>
    </li>
  );
};

export default Todo_list;
