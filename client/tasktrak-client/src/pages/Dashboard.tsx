// for signed in users
import React from "react";
import Column from "../components/columns";
import Cards from "../components/cards";
import NewTaskButton from "../components/newTaskButton";
import { useState, useEffect } from "react";
import { ColumnTypes } from "../components/constants/enums";
import { dummyData } from "../components/constants/useData";
import type { Task } from "../../../../types/task";

type Props = object;

const Dashboard = (props: Props) => {
  const [tasks, setTasks] = useState<Task[]>(dummyData as unknown as Task[]);

  const columnItem = (columnName: string) => {
    return tasks
      ?.filter(task => task.status === columnName)
      .map((task, index) => (
        <Cards
          key={task.id}
          name={task.name}
          setTasks={setTasks}
          index={index}
          priority={task.priority}
          description={task.description}
          startedAt={task.startedAt}
          finishBy={task.finishedAt}
        />
      ));
  };

  return (
    <div className="App">
      <div className="examplePage">
        <Column name={ColumnTypes.NEW}>{columnItem(ColumnTypes.NEW)}</Column>
        <Column name={ColumnTypes.IN_PROGRESS}>
          {columnItem(ColumnTypes.IN_PROGRESS)}
        </Column>
        <Column name={ColumnTypes.FINISHED}>
          {columnItem(ColumnTypes.FINISHED)}
        </Column>
        <Column name={ColumnTypes.CANCELLED}>
          {columnItem(ColumnTypes.CANCELLED)}
        </Column>
        <NewTaskButton />
      </div>
    </div>
  );
};

export default Dashboard;
