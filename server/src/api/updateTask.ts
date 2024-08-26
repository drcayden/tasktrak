import {z} from "zod";
import { TaskModel } from "../models/TaskModel";
import { badRequest, internalServerError, success } from "../utils/responses";

class ParseError extends Error {
    constructor(message: string) {
        super(message);
    }
}

class NotFoundError extends Error {
    constructor(message: string) {
        super(message);
    }
}

export interface EventWithPathParam extends AWSLambda.APIGatewayProxyEvent {
    pathParameters: {
      id: string;
    };
}

const updateTaskZodSchema = z.object({
    priority: z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]).optional(),
    deadline: z.coerce.date().optional(),
    category: z.string().optional(),
    metadata: z.string().optional()
})

export const main = async (event: AWSLambda.APIGatewayProxyEvent) => {
    try {
        const body = await updateTaskZodSchema.safeParseAsync(
            JSON.parse(event.body || "{}"),
        )

        if (!body.success || !event.headers.user || !event.pathParameters?.id) {
            throw new ParseError("Invalid request parameters");
        }

        const foundTask = await TaskModel.getTask({
            id: event.pathParameters.id,
            user: event.headers.user
        })

        if (!foundTask) {
            throw new NotFoundError(`No task found with id: ${event.pathParameters.id}`);
        }


        const task = await TaskModel.updateTask({
            id: event.pathParameters.id,
            user: event.headers.user,
            priority: body.data.priority,
            deadline: body.data.deadline,
            category: body.data.category,
            metaData: body.data.metadata,
        });

        return success(task);
    }
    catch (error) {
        console.log(error);

        if (error instanceof ParseError) {
            return badRequest(error.message);
        }

        if (error instanceof NotFoundError) {
            return badRequest(error.message);
        }
    
        return internalServerError("Internal Server Error");
    }
}
