import { APIGatewayProxyHandler } from "aws-lambda";

export const main: APIGatewayProxyHandler = async event => {
  console.log("Function main was called with event...");
  console.log(event);

  return {
    statusCode: 418,
    body: JSON.stringify({
      error: "I'm a teapot!",
    }),
    headers: {
      "Content-Type": "application/json",
    },
  };
};
