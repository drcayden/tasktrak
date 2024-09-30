import React, { useState } from "react";
import styles from "./styles/test.module.css";
import TaskContainer from "./TaskContainer";
import Task from "./Task";
import {
  DndContext,
  DragEndEvent,
  DragStartEvent,
  UniqueIdentifier,
} from "@dnd-kit/core";

type Props = {};

// @ ts-nocheck

const TestPage = (props: Props) => {
  interface ITasks {
    column1: string[];
    column2: string[];
  }

  const [tasks, setTasks] = useState<ITasks>({
    column1: ["1", "nexUYS", "1xRTT"],
    column2: ["2", "coUYS", "9xEVDO"],
  });

  const [heldTask, setHeldTask] = useState<UniqueIdentifier | null>(null);

  const findColumn = (id: UniqueIdentifier | undefined) => {
    // @ts-ignore-next-line
    return Object.keys(tasks).find(column => tasks[column].includes(id));
  };

  const handleDragStart = (event: DragStartEvent) => {
    // console.log("%a, drag start", event);
    setHeldTask(event.active.id);
    console.log("heldTask: ", heldTask);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    // console.log("%a, drag over", event);
    const activeTask = event.active.id;
    const activeTaskColumn = findColumn(activeTask);

    const overTask = event.over?.id;
    const overTaskColumn = findColumn(overTask);

    console.log("After columns found");

    if (
      !activeTaskColumn ||
      !overTaskColumn ||
      activeTaskColumn !== overTaskColumn
    ) {
      console.log("Returning early");
      return;
    }

    // @ts-ignore-next-line
    const activeIndex = tasks[activeTaskColumn].indexOf(activeTask);
    // @ts-ignore-next-line
    const overIndex = tasks[overTaskColumn].indexOf(overTask);

    if (activeIndex === overIndex) {
      return;
    }

    console.log("After indexes found");

    setTasks((tasks: ITasks) => {
      const newTask = { ...tasks };
      // @ts-ignore-next-line
      newTask[activeTaskColumn] = tasks[activeTaskColumn].filter(
        // @ts-ignore-next-line
        task => task !== activeTask,
      );
      // @ts-ignore-next-line
      newTask[overTaskColumn].splice(overIndex, 0, activeTask);
      return newTask;
    });

    console.log("Should have worked here...");
    setHeldTask(null);
    console.log("heldTask: ", heldTask);
  };

  return (
    <div className={styles.testPage}>
      <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <TaskContainer id="taskContainer1" items={tasks.column1} />
        <TaskContainer id="taskContainer2" items={tasks.column2} />
      </DndContext>
    </div>
  );
};

export default TestPage;
