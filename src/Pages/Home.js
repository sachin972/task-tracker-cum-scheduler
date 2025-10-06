import React from "react";
import Status from "../Utilities/StatusEnums";
import Card from "../Components/Card";

function generateStatusBased(a, status) {
  if (!a.length) {
    a.push({});
  }
  return (
    <div className="flex flex-col border-2">
      <div className="border-b-2 text-2xl font-extrabold">
        {status.toUpperCase()}
      </div>
      {a.map((value, index) => {
        return (
          <Card
            id={value.id}
            task={value.task}
            priority={value.priority}
            dueDate={value.dueDate}
          />
        );
      })}
    </div>
  );
}

function getData(data) {
  const a = [],
    b = [],
    c = [],
    d = [],
    e = [],
    f = [];
  for (let i = 0; i < data.length; i++) {
    // if(data[i].status === Status.)
    switch (data[i].status) {
      case Status.TO_DO:
        a.push(data[i]);
        break;
      case Status.SYSTEM_DESIGN:
        b.push(data[i]);
        break;
      case Status.DEVELOPMENT:
        c.push(data[i]);
        break;
      case Status.TESTING:
        d.push(data[i]);
        break;
      case Status.CANARY:
        e.push(data[i]);
        break;
      case Status.FULL_ROLLOUT:
        f.push(data[i]);
        break;
      default:
        break;
    }
  }

  return { a, b, c, d, e, f };
}

export default function Home() {
  const data = [
    {
      id: "task-1",
      task: "do something",
      priority: "p0",
      dueDate: Date.now() + 50000,
      status: Status.TO_DO,
    },
    {
      id: "task-2",
      task: "complete dashboard",
      priority: "p1",
      dueDate: Date.now() + 100000,
      status: Status.DEVELOPMENT,
    },
    {
      id: "task-3",
      task: "finish up prioritising",
      priority: "p2",
      dueDate: Date.now() + 1500000,
      status: Status.TO_DO,
    },
    {
      id: "task-4",
      task: "get done with canary",
      priority: "p1",
      dueDate: Date.now() + 2000000,
      status: Status.TESTING,
    },
    {
      id: "task-5",
      task: "finish full rollout",
      priority: "p0",
      dueDate: Date.now() + 2500000,
      status: Status.TO_DO,
    },
  ];
  const statusBasedTasks = getData(data);

  return (
    <div className="flex mx-5">
      {generateStatusBased(statusBasedTasks.a, Status.TO_DO)}
      {generateStatusBased(statusBasedTasks.b, Status.SYSTEM_DESIGN)}
      {generateStatusBased(statusBasedTasks.c, Status.DEVELOPMENT)}
      {generateStatusBased(statusBasedTasks.d, Status.TESTING)}
      {generateStatusBased(statusBasedTasks.e, Status.CANARY)}
      {generateStatusBased(statusBasedTasks.f, Status.FULL_ROLLOUT)}
    </div>
  );
}
