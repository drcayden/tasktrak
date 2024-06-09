import { connect } from "../db/dbConnection";
import {
  Task,
  CreateTaskParams,
  UpdateTaskParams,
  CancelTaskParams,
} from "../../../types/task";
import { v4 as uuidv4 } from "uuid";

export const TaskModel = {
  async createTask(params: CreateTaskParams): Promise<Task> {
    const db = await connect();
    const task: Task = {
      id: `task_${uuidv4()}`,
      name: params.name,
      user: params.user,
      createdAt: new Date(),
      updatedAt: new Date(),
      description: params.description,
      priority: params.priority,
      deadline: params.deadline,
      category: params.category,
      metaData: params.metaData,
      status: "New",
    };

    await db?.collection("tasks").insertOne(task);
    return task;
  },

  async cancelTask(params: CancelTaskParams): Promise<any> {
    const db = await connect();
    await db
      ?.collection("tasks")
      .findOneAndUpdate(
        { $eq: { id: params.id } },
        { $set: { status: "Cancelled" } },
      );
    return db;
  },
};
