import React from "react";
import styles from "./styles/test.module.css";
import TaskContainer from "./TaskContainer";
import Task from "./Task";
import { DndContext } from "@dnd-kit/core";

type Props = {};

const TestPage = (props: Props) => {
  return (
    <div className={styles.testPage}>
      <DndContext>
        <TaskContainer id="taskContainer1" items={["1", "nexUYS", "1xRTT"]} />
        <TaskContainer id="taskContainer2" items={["2", "coUYS", "9xEVDO"]} />
      </DndContext>
    </div>
  );
};

export default TestPage;
