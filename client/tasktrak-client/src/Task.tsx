import React from "react";
import { useDraggable } from "@dnd-kit/core";
import styles from "./styles/task.module.css";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

type Props = {
  id: string;
  children: string;
};

const Task = (props: Props) => {
  const { setNodeRef, attributes, listeners, transform, transition } =
    useSortable({ id: props.id });

  const transformStyles = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      className={styles.task}
      {...attributes}
      {...listeners}
      style={transformStyles}>
      <div id={props.id}>
        <h1>{props.children}</h1>
      </div>
    </div>
  );
};

export default Task;
