// for non signed in users
import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/shadcn/ui/dialog";
import { Button } from "../components/shadcn/ui/button";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "../components/shadcn/ui/context-menu";
import { Toaster } from "../components/shadcn/ui/sonner";
import { toast } from "sonner";

type Props = {};

const LandingPage = (props: Props) => {
  return (
    <div>
      {/* <Dialog>
        <ContextMenu>
          <ContextMenuTrigger>Right click</ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem>Open</ContextMenuItem>
            <ContextMenuItem>Download</ContextMenuItem>
            <DialogTrigger asChild>
              <ContextMenuItem>
                <span>Delete</span>
              </ContextMenuItem>
            </DialogTrigger>
          </ContextMenuContent>
        </ContextMenu>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you absolutely sure?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. Are you sure you want to permanently
              delete this file from our servers?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button type="submit">Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <br></br>
      <Button
        onClick={() => {
          toast("ooHHOHHHOOOOHHHHHh");
        }}>
        yigujhygghjhgkjghkjhgk
      </Button>
      <Toaster></Toaster>
      <h1 className="text-3xl font-bold underline">Hello world!</h1> */}
    </div>
  );
};

export default LandingPage;
