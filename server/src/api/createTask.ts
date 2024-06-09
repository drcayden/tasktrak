import { APIGatewayProxyHandler } from "aws-lambda";
import { connect } from "../db/dbConnection";
import { TaskModel } from "../models/TaskModel";
import { z } from "zod";
import { Task, CreateTaskParams } from "../../../types/task";
import { badRequest, internalServerError, success } from "../utils/responses";

const taskZodSchema = z.object({
  name: z.string(),
  user: z.string(),
  description: z.string().optional(),
  priority: z.enum(["Low", "Medium", "High", "Urgent"]),
  deadline: z.coerce.date().optional(),
  category: z.string().optional(),
  metadata: z.string().optional(),
});

class ParseError extends Error {
  constructor(message: string) {
    super(message);
  }
}

export const main: APIGatewayProxyHandler = async (
  event: AWSLambda.APIGatewayProxyEvent,
) => {
  try {
    const body = await taskZodSchema.safeParseAsync(
      JSON.parse(event.body || "{}"),
    );

    if (!body.success) {
      throw new ParseError("Invalid request body");
    }

    const task = await TaskModel.createTask(body.data);

    return success(task);
  } catch (error) {
    if (error instanceof ParseError) {
      return badRequest(error.message);
    }

    return internalServerError("Internal Server Error");
  }
};
