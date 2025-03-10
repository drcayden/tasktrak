import type React from "react";
import { useDrag } from "react-dnd";
import { cardType, ColumnTypes } from "./constants/enums";
import type { Task } from "../../../../types/task";
import styles from "./styles/cards.module.css";
import CardDropDown from "./CardDropDown";
import { DateTime } from "luxon";
import { Progress } from "./shadcn/ui/progress";
import { Badge } from "./shadcn/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "./shadcn/ui/tooltip";
import type { Statuses } from "../../../../types/task";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./shadcn/ui/accordion";

type Column = {
  name: "NEW" | "IN_PROGRESS" | "FINISHED" | "CANCELLED";
};

function Cards({
  name,
  user,
  description,
  priority,
  startedAt,
  deadline,
  finishedAt,
  category,
  metadata,
  status,
  setTasks,
}: {
  name: string;
  user: string;
  description?: string;
  priority: string;
  startedAt?: Date;
  deadline?: Date;
  finishedAt?: Date;
  category?: string;
  metadata?: string;
  status: Statuses;
  setTasks: React.Dispatch<React.SetStateAction<Task[] | undefined>>;
  index: number;
}) {
  const PriorityStyles: Record<string, string> = {
    URGENT: `${styles.cardUP}`,
    HIGH: `${styles.cardHP}`,
    MEDIUM: `${styles.cardMP}`,
    LOW: `${styles.cardLP}`,
  };

  const items = [
    { label: "Personal" },
    { label: "Seat" },
    { label: "Payment" },
    { label: "Confirmation" },
  ];

  const taskColumnChange = (CurrentTask: Task, columnName: string) => {
    setTasks((prevState: Task[] | undefined) => {
      if (!prevState) return;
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

  type getPercentageDueType = {
    startedAt: Date | undefined;
    deadline: Date | undefined;
  };

  const getPercentageDue = ({ startedAt, deadline }: getPercentageDueType) => {
    if (!deadline) return 0;

    if (!startedAt) {
      if (deadline < new Date()) return 100;
      return 0;
    }

    const currentDate = new Date().getTime();
    const elapsedTime = currentDate - startedAt.getTime();
    const totalTime = deadline.getTime() - startedAt.getTime();
    return (elapsedTime / totalTime) * 100;
  };

  return (
    <div
      className={`
        ${PriorityStyles[priority]}
        ${styles.card}
      `}
      ref={drag}>
      <div className={styles.cardContent}>
        <div className={styles.cardHeader}>
          <Tooltip>
            <TooltipTrigger className={styles.cardTitleTooltip}>
              <h3 className={styles.cardTitle}>{name}</h3>
            </TooltipTrigger>
            <TooltipContent>
              <p>{name}</p>
            </TooltipContent>
          </Tooltip>

          {category && (
            <Tooltip>
              <TooltipTrigger className={styles.cardCategoryTooltip}>
                <Badge variant="secondary" className={styles.cardCategory}>
                  {category}
                </Badge>
              </TooltipTrigger>
              <TooltipContent>
                <p>{category}</p>
              </TooltipContent>
            </Tooltip>
          )}
          <CardDropDown
            name={name}
            user={user}
            description={description}
            priority={priority}
            startedAt={startedAt}
            deadline={deadline}
            finishedAt={finishedAt}
            category={category}
            metadata={metadata}
            status={status}
          />
        </div>
        <div className={styles.cardBody}>
          <p>{description}</p>
        </div>
        <div className={styles.cardFooter}>
          <Tooltip>
            <TooltipTrigger className={styles.cardProgressTooltip}>
              <Progress
                value={getPercentageDue({
                  startedAt,
                  deadline,
                })}
              />
            </TooltipTrigger>
            <TooltipContent>
              {startedAt && (
                <p>Started: {DateTime.fromJSDate(startedAt).toRelative()}</p>
              )}
              {finishedAt && (
                <p>Finished: {DateTime.fromJSDate(finishedAt).toRelative()}</p>
              )}
              {deadline && (
                <p>
                  {finishedAt
                    ? finishedAt < deadline
                      ? `Finished on time ${DateTime.fromJSDate(
                          deadline,
                        ).toRelative()}`
                      : `Finished late ${DateTime.fromJSDate(
                          deadline,
                        ).toRelative()}`
                    : deadline < new Date()
                    ? `You failed to finish this ${DateTime.fromJSDate(
                        deadline,
                      ).toRelative()}`
                    : `Due ${DateTime.fromJSDate(deadline).toRelative()}`}
                </p>
              )}
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
    </div>
  );
}

export default Cards;

// StartDate -- new Date() -- Deadline

// - Card - 100% Height
// --> CardContent
// ----> CardHeader
// ----> CardBody
// ----> CardFooter
