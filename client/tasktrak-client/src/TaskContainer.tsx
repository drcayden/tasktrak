import React, { Children } from "react";
import styles from "./styles/taskContainer.module.css";

import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";

import Task from "./Task";

type Props = {
  id: string;
  items?: string[];
};

const TaskContainer = (props: Props) => {
  const { id, items } = props;

  const { setNodeRef } = useDroppable({ id });

  return (
    <SortableContext
      id={id}
      items={items || []}
      strategy={verticalListSortingStrategy}>
      <div ref={setNodeRef} className={styles.container}>
        {items?.map(id => (
          <Task id={id} children={`Task: ${id}`} />
        ))}
      </div>
    </SortableContext>
  );
};

export default TaskContainer;
