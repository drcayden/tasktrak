import React from "react";
import { useDrop } from "react-dnd";
import { cardType } from "./constants/enums";
import styles from "./styles/column.module.css";
import { SkeletonCard } from "./skeletonCard";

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

  const showRandomSkeleton = () => {
    const randNum = Math.floor(Math.random() * 5);
    const elements = [];
    for (let i = 0; i < randNum; i++) {
      elements.push(<SkeletonCard />);
    }
    return elements;
  };

  return (
    <div className={styles.column}>
      <h2 className={styles.columnHeader}>{columnHeaders[name]}</h2>
      <div
        ref={dropref}
        className={isOver ? styles.cardHolderOver : styles.cardHolder}>
        {children ? children : showRandomSkeleton()}
      </div>
    </div>
  );
}

export default Column;
