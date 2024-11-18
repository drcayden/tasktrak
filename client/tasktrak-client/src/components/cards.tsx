import type React from "react";
import { useDrag } from "react-dnd";
import { cardType, ColumnTypes } from "./constants/enums";
import type { Task } from "../../../../types/task";
import styles from "./styles/cards.module.css";
import moment from "moment";

type Column = {
  name: "NEW" | "IN_PROGRESS" | "FINISHED" | "CANCELLED";
};

function Cards({
  name,
  description,
  priority,
  startedAt,
  finishBy,
  setTasks,
}: {
  name: string;
  description?: string;
  priority: string;
  startedAt?: Date;
  finishBy?: Date;
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  index: number;
}) {
  const PriorityStyles: Record<string, string> = {
    URGENT: `${styles.cardUP}`,
    HIGH: `${styles.cardHP}`,
    MEDIUM: `${styles.cardMP}`,
    LOW: `${styles.cardLP}`,
  };

  const taskColumnChange = (CurrentTask: Task, columnName: string) => {
    setTasks((prevState: Task[]) => {
      return prevState.map((item: any) => {
        return {
          ...item,
          status: item.name === CurrentTask.name ? columnName : item.status,
        };
      });
    });
  };

  const [{ isDragging }, drag] = useDrag({
    type: cardType.TASK,
    item: { name },
    end: (task, monitor) => {
      const dropResult = monitor.getDropResult<Column>();

      if (dropResult) {
        const { NEW, IN_PROGRESS, FINISHED, CANCELLED } = ColumnTypes;

        switch (dropResult.name) {
          case NEW:
            taskColumnChange(task as Task, ColumnTypes.NEW);
            break;
          case IN_PROGRESS:
            taskColumnChange(task as Task, ColumnTypes.IN_PROGRESS);
            break;
          case FINISHED:
            taskColumnChange(task as Task, ColumnTypes.FINISHED);
            break;
          case CANCELLED:
            taskColumnChange(task as Task, ColumnTypes.CANCELLED);
            break;
          default:
            break;
        }
      }
    },

    collect: monitor => ({
      isDragging: monitor.isDragging(),
    }),
  });

  return (
    <div
      className={`
        ${PriorityStyles[priority]}
        ${styles.card}
      `}
      ref={drag}>
      <div className={styles.cardContent}>
        <div className={styles.cardHeader}>
          <h3 className={styles.cardTitle}>{name}</h3>
        </div>
        <div className={styles.cardBody}>
          <p className={styles.cardDescription}>{description}</p>
        </div>
        <div className={styles.cardFooter}>
          <p className={styles.startedDate}>
            <small>Started: {moment(startedAt).fromNow()}</small>
          </p>
          <p className={styles.deadlineDate}>
            <small>
              {finishBy
                ? `Deadline: ${moment(finishBy).fromNow()}`
                : "No deadline"}
            </small>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Cards;
