import React from "react";

export default function Card({ id, task, priority, dueDate }) {
  return (
    <div className="h-40 w-40 border-2 m-5 p-5 rounded-lg">
      <div>{id}</div>
      <div>{task}</div>
      <div>{priority}</div>
      <div>{dueDate}</div>
    </div>
  );
}
