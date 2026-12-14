import React from "react";
import { MdCheck, MdDeleteForever } from "react-icons/md";

const Todo_list = ({
  data,
  checked,
  onHandleDeleteToDo,
  onHandleCheckToDo,
}) => {
  return (
    <li className="todo-item">
      <span className={checked ? "checkList" : "notCheckList"}>{data}</span>
      <button
        type="button"
        className="check-btn"
        onClick={() => onHandleCheckToDo(data)}
      >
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
