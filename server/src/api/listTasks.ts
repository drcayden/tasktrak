import { TaskModel } from "../models/TaskModel";
import { badRequest, internalServerError, notFound, success } from "../utils/responses";
import { z } from "zod";

const listTasksZodSchema =  z.object({
	page: z.string().regex(/^\d+$/).optional(),
	limit: z.string().regex(/^\d+$/).optional(),
	sort: z.enum(['asc', 'desc']).optional()
}).optional().default({ page: '1', limit: '10', sort: 'asc' });


export interface EventWithQSParam extends AWSLambda.APIGatewayProxyEvent {
	queryStringParameters: {
		page: string;
		limit: string;
		sort: 'asc' | 'desc';
	},
}

class ParseError extends Error {
	constructor(message: string) {
		super(message);
	}
}

export const main = async (event: EventWithQSParam) => {
	try {
		const query = await listTasksZodSchema.safeParseAsync(event.queryStringParameters);
		
		if (!query.success || !event.headers.user) {
			throw new ParseError("Invalid request parameters");
		}

		const result = await TaskModel.listTasks({
				page: parseInt(event.queryStringParameters.page),
				limit: parseInt(event.queryStringParameters.limit),
				sort: event.queryStringParameters.sort, 
				user: event.headers.user
		});
		
		return success(result);
	}
	catch (error) {
		if (error instanceof ParseError) {
				return badRequest(error.message);
		}
			
		console.log(error);
	
		return internalServerError("Internal Server Error");
	}
}