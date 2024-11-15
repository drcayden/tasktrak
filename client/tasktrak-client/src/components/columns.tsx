import React from "react";
import { useDrop } from "react-dnd";
import { cardType } from "./constants/enums";
import styles from "./styles/column.module.css";

type ColumnNames = {
  name: "NEW" | "IN_PROGRESS" | "FINISHED" | "CANCELLED";
};

const columnHeaders = {
  NEW: "New",
  IN_PROGRESS: "In Progress",
  FINISHED: "Finished",
  CANCELLED: "Cancelled",
};

function Column({
  children,
  name,
}: {
  children: any;
  name: ColumnNames["name"];
}) {
  const [{ isOver }, dropref] = useDrop({
    accept: cardType.TASK,
    drop: () => ({
      name,
    }),
    collect: monitor => ({
      isOver: monitor.isOver(),
    }),
  });

  return (
    <div className={styles.column}>
      <h2 className={styles.columnHeader}>{columnHeaders[name]}</h2>
      <div
        ref={dropref}
        className={isOver ? styles.cardHolderOver : styles.cardHolder}>
        {children}
      </div>
    </div>
  );
}

export default Column;
