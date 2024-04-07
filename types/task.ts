export type Task = {
  id: String;
  user: String;
  createdAt: Date;
  updatedAt: Date;
  name: String;
  description?: String;
  priority: "Low" | "Medium" | "High" | "Urgent";
  deadline?: Date;
  startedAt?: Date;
  finishedAt?: Date;
  category?: String;
  tags?: Array<String>;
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
  tags?: Array<String>;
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
  tags?: Array<String>;
  metaData?: String;
  status?: "New" | "In_Progress" | "Completed" | "Cancelled";
};
