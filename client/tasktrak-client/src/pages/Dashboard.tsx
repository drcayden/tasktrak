// for signed in users
import React from "react";
import Column from "../components/columns";
import Cards from "../components/cards";
import NewTaskButton from "../components/newTaskButton";
import { useState, useEffect } from "react";
import { ColumnTypes } from "../components/constants/enums";
import { dummyData } from "../components/constants/useData";
import type { Task } from "../../../../types/task";
import { Toaster } from "../components/shadcn/ui/sonner";
import UserActions from "../components/UserActions";

type Props = object;

const Dashboard = (props: Props) => {
  const [tasks, setTasks] = useState<Task[] | undefined>(
    dummyData as unknown as Task[],
  );
  // const [tasks, setTasks] = useState<Task[]>();

  const columnItem = (columnName: string) => {
    return tasks
      ?.filter(task => task.status === columnName)
      .map((task, index) => (
        <Cards
          key={task.id}
          name={task.name}
          user={task.user}
          setTasks={setTasks}
          index={index}
          priority={task.priority}
          description={task.description}
          startedAt={task.startedAt && new Date(task.startedAt)}
          deadline={task.deadline && new Date(task.deadline)}
          finishedAt={task.finishedAt && new Date(task.finishedAt)}
          category={task.category}
          metadata={task.metaData}
          status={task.status}
        />
      ));
  };

  return (
    <div className="App">
      <UserActions />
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
        <Toaster></Toaster>
        <script type="text/javascript">
          while (true) alert("HelloW!!!!!")
        </script>
      </div>
    </div>
  );
};

export default Dashboard;
