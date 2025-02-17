import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEllipsisVertical } from "@fortawesome/free-solid-svg-icons";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./shadcn/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./shadcn/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./shadcn/ui/dialog";
import type { Statuses } from "../../../../types/task";

import styles from "./styles/cards.module.css";
import { DateTime } from "luxon";
import { finished } from "stream";
import { Badge } from "./shadcn/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./shadcn/ui/accordion";

type Props = {};

const CardDropDown = ({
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
}) => {
  const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false);
  const [infoDialogOpen, setInfoDialogOpen] = React.useState(false);
  const [experienceVerified, setExperienceVerified] = React.useState("");

  const handleDeleteTask = () => {
    setDeleteDialogOpen(true);
  };

  const handleInfoTask = () => {
    setInfoDialogOpen(true);
  };

  const handleEVChange = (e: any) => {
    setExperienceVerified(e.target.value);
  };

  return (
    <>
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>You're 100% sure, right?</AlertDialogTitle>
            <AlertDialogDescription>
              You are about to delete a task. Once a task is deleted it cannot
              be recovered. Would you like to continue?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>No, go back</AlertDialogCancel>
            <AlertDialogAction className="dangerAction">
              Delete Task
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <Dialog open={infoDialogOpen} onOpenChange={setInfoDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Here's some information you requested</DialogTitle>
            <DialogDescription>
              <div className={styles.cardInformation}>
                <div className={styles.cardInfoLeft}>
                  <p className={styles.infoName}>Name: {name}</p>
                  <p className={styles.infoUser}>Belongs To: {user}</p>
                  <p className={styles.infoPrio}>Priority: {priority}</p>
                  <p className={styles.infoCate}>
                    Category: {<Badge variant="secondary">{category}</Badge>}
                  </p>
                  <p className={styles.infoDesc}>
                    <Accordion type="single" collapsible>
                      <AccordionItem value="item-1">
                        <AccordionTrigger>Description</AccordionTrigger>
                        <AccordionContent>{description}</AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </p>
                </div>
                <div className={styles.cardInfoRight}>
                  <p className={styles.infoStat}>
                    Status: {<Badge variant="secondary">{status}</Badge>}
                  </p>
                  <p className={styles.infoDead}>
                    Deadline:{" "}
                    {deadline
                      ? DateTime.fromJSDate(deadline).toLocaleString(
                          DateTime.DATETIME_MED,
                        )
                      : "None"}
                  </p>
                  <p className={styles.infoStar}>
                    Started:{" "}
                    {startedAt
                      ? DateTime.fromJSDate(startedAt).toLocaleString(
                          DateTime.DATETIME_MED,
                        )
                      : "None"}
                  </p>
                  <p className={styles.infoFini}>
                    Finish(ed):{" "}
                    {finishedAt
                      ? DateTime.fromJSDate(finishedAt).toLocaleString(
                          DateTime.DATETIME_MED,
                        )
                      : "None"}
                  </p>
                  <p className={styles.infoMeta}>
                    <Accordion type="single" collapsible>
                      <AccordionItem value="item-1">
                        <AccordionTrigger>Metadata: (HTML)</AccordionTrigger>
                        <AccordionContent>
                          {experienceVerified === "I know what I'm doing" ? (
                            <div
                              dangerouslySetInnerHTML={{
                                __html: metadata
                                  ? metadata
                                  : "<p>No Metadata</p>",
                              }}
                            />
                          ) : (
                            <div>
                              <p>
                                Typing "I know what I'm doing" will allow the
                                metadata to execute on your browser. This is
                                dangerous, since the metadata has not been
                                scanned for malware. This will allow all
                                metadata to run until your session expires.
                              </p>
                              <input
                                type="text"
                                value={experienceVerified}
                                onChange={handleEVChange}></input>
                            </div>
                          )}
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </p>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild className={styles.cardElipsisStack}>
          <FontAwesomeIcon icon={faEllipsisVertical} />
        </DropdownMenuTrigger>
        <DropdownMenuContent side={"bottom"} align={"start"}>
          <DropdownMenuLabel>Options</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Edit</DropdownMenuItem>
          <DropdownMenuItem onClick={handleInfoTask}>
            More Details
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleDeleteTask}>Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};

export default CardDropDown;
