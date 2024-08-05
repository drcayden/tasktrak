import { APIGatewayProxyHandler } from "aws-lambda";
import { connect } from "../db/dbConnection";
import { TaskModel } from "../models/TaskModel";
import { z } from "zod";
import { Task, CreateTaskParams } from "../../../types/task";
import { badRequest, internalServerError, notFound, success } from "../utils/responses";

class ParseError extends Error {
  constructor(message: string) {
    super(message);
  }
}

class TaskNotFoundError extends Error {
  constructor(message: string) {
    super(message);
  }
}

export interface EventWithPathParam extends AWSLambda.APIGatewayProxyEvent {
  pathParameters: {
    id: string;
  };
}

export const main = async (event: EventWithPathParam) => {
  try {
    if (!event.pathParameters.id || !event.headers.user) 
      throw new ParseError("Invalid request parameters");

    const task = await TaskModel.cancelTask({id: event.pathParameters.id, user: event.headers.user});

    if (!task) {
      throw new TaskNotFoundError(`Task with id ${event.pathParameters.id} not found`);
    }

    return success(task);
  } catch (error) {
    if (error instanceof ParseError) {
      return badRequest(error.message);
    }

    if (error instanceof TaskNotFoundError) {
      return notFound(error.message);
    }
    
    console.log(error);

    return internalServerError("Internal Server Error");
  }
};
