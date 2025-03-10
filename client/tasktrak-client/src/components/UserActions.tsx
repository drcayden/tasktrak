import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./shadcn/ui/avatar";

import styles from "./styles/userActions.module.css";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./shadcn/ui/dropdown-menu";
import { redirect, useNavigate } from "react-router";

type Props = {};

const UserActions = (props: Props) => {
  let navigate = useNavigate();

  return (
    <div className={styles.uaContainer}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Avatar className="float-right">
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          <DropdownMenuLabel>Dr Cayden</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => {
              navigate("/auth");
            }}>
            Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default UserActions;
