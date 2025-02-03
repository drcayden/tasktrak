export type Priorities = "LOW" | "MEDIUM" | "HIGH" | "URGENT";
export type Statuses = "NEW" | "IN_PROGRESS" | "FINISHED" | "CANCELLED";
export type Sorts = "asc" | "desc";

export type Task = {
  id: string; // Internal
  name: string;
  user: string;
  createdAt: Date; // Internal
  updatedAt: Date; // Internal
  description?: string;
  priority: Priorities;
  deadline?: Date;
  startedAt?: Date;
  finishedAt?: Date;
  category?: string;
  metaData?: string;
  status: Statuses;
};

export type GetTaskParams = {
  id: string;
  user: string;
};

export type CreateTaskParams = {
  name: string;
  user: string;
  description?: string;
  priority: Priorities;
  deadline?: Date;
  category?: string;
  metaData?: string;
};

export type UpdateTaskParams = {
  id: string;
  user: string;
  priority?: Priorities;
  deadline?: Date;
  category?: string;
  metaData?: string;
};

export type ListTasksParams = {
  user: string;
  page: number;
  limit: number;
  sort: Sorts;
};
