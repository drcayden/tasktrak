import { connect } from "../db/dbConnection";
import {
  Task,
  CreateTaskParams,
  UpdateTaskParams,
  GetTaskParams,
  ListTasksParams
} from "../../../types/task";
import { v4 as uuidv4 } from "uuid";

export const TaskModel = {
  async getTask(params: GetTaskParams): Promise<Task | null | undefined> {
    const db = await connect();
    const task = db?.collection("tasks").findOne<Task>(
      { id: params.id, user: params.user }, 
      { projection: {_id: 0} }
    );
    return task;
  },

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
      status: "NEW",
    };

    const result = await db?.collection("tasks").insertOne(task);

    if (!result || !result.acknowledged) {
      throw new Error("Failed to create task");
    }

    return task;
  },

  async updateTask(params: UpdateTaskParams): Promise<Task | null | undefined> {
    const db = await connect();
    const result = await db?.collection<Task>("tasks").findOneAndUpdate(
      {
        id: params.id, user: params.user
      }, {
        $set: {
          priority: params.priority,
          deadline: params.deadline,
          category: params.category,
          metaData: params.metaData,
        }
      },
      {
        returnDocument: "after"
      }
    );
    return result;
  },


  async cancelTask(params: UpdateTaskParams): Promise<Task | null | undefined> {
    const db = await connect();

    const result = await db?.collection<Task>("tasks").findOneAndUpdate(
      {
        id: params.id, user: params.user
      }, {
        $set: {
          status: "CANCELLED",
          updatedAt: new Date(),
        }
      }, 
      { 
        returnDocument: "after" 
      });

    return result;
  },
  
  async startTask(params: UpdateTaskParams): Promise<Task | null | undefined> {
    const db = await connect();

    const result = await db?.collection<Task>("tasks").findOneAndUpdate(
      {
        id: params.id, user: params.user
      }, {
        $set: {
          status: "IN_PROGRESS",
          startedAt: new Date(),
          updatedAt: new Date(),
          finishedAt: new Date(1970, 1),
        }
      }, 
      { 
        returnDocument: "after" 
      });

    return result;
  },

  async finishTask(params: UpdateTaskParams): Promise<Task | null | undefined> {
    const db = await connect();

    const result = await db?.collection<Task>("tasks").findOneAndUpdate(
      {
        id: params.id, user: params.user
      }, {
        $set: {
          status: "FINISHED",
          finishedAt: new Date(),
          updatedAt: new Date()
        }
      }, 
      { 
        returnDocument: "after" 
      });

    return result;
  },
  
  async listTasks(params: ListTasksParams): Promise<{tasks: Task[] | undefined, hasNext: boolean}> { 
    console.log(`params: ${JSON.stringify(params)}`);
    const db = await connect();
    console.log("connected");

    const tasks = await db?.collection<Task>("tasks").find({
      user: params.user
    }, {
      skip: params.limit * (params.page - 1),
      limit: params.limit,
      sort: params.sort
    }).toArray();
    console.log(`mongodb return value: ${tasks}`);
    return {tasks, hasNext: tasks?.length === params.limit };
  }
};