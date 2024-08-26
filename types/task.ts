type Priorities = "LOW" | "MEDIUM" | "HIGH" | "URGENT";
type Statuses = "NEW" | "IN_PROGRESS" | "FINISHED" | "CANCELLED";
type Sorts = "asc" | "desc";

export type Task = {
  id: String;
  name: String;
  user: String;
  createdAt: Date;
  updatedAt: Date;
  description?: String;
  priority: Priorities;
  deadline?: Date;
  startedAt?: Date;
  finishedAt?: Date;
  category?: String;
  metaData?: String;
  status: Statuses;
};

export type GetTaskParams = {
  id: String;
  user: String;
};

export type CreateTaskParams = {
  name: String;
  user: String;
  description?: String;
  priority: Priorities;
  deadline?: Date;
  category?: String;
  metaData?: String;
};

export type UpdateTaskParams = {
  id: String;
  user: String;
  priority?: Priorities;
  deadline?: Date;
  category?: String;
  metaData?: String;
};

export type ListTasksParams = {
  user: String;
  page: number;
  limit: number;
  sort: Sorts;
}