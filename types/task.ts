export type Task = {
  id: String;
  name: String;
  user: String;
  createdAt: Date;
  updatedAt: Date;
  description?: String;
  priority: "Low" | "Medium" | "High" | "Urgent";
  deadline?: Date;
  startedAt?: Date;
  finishedAt?: Date;
  category?: String;
  metaData?: String;
  status: "New" | "In_Progress" | "Completed" | "Cancelled";
};

export type CreateTaskParams = {
  name: String;
  user: String;
  description?: String;
  priority: "Low" | "Medium" | "High" | "Urgent";
  deadline?: Date;
  category?: String;
  metaData?: String;
};

export type UpdateTaskParams = {
  id: String;
  user: String;
  priority?: "Low" | "Medium" | "High" | "Urgent";
  deadline?: Date;
  startedAt?: Date;
  finishedAt?: Date;
  category?: String;
  metaData?: String;
  status?: "New" | "In_Progress" | "Completed" | "Cancelled";
};

export type CancelTaskParams = {
  id: String;
};
