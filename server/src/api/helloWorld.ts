import { APIGatewayProxyHandler } from "aws-lambda";
import { connect } from "../db/dbConnection";

export const main: APIGatewayProxyHandler = async event => {
  let docs;

  try {
    const db = await connect();

    if (!db) {
      throw new Error("No database connection");
    }

    docs = await db
      .collection("test")
      .find({}, { limit: 4, skip: 4 })
      .toArray();

    console.log("Connected to the database: ", db);
  } catch (error) {
    console.error("Error connecting to the database: ", error);
  }

  return {
    statusCode: 418,
    body: JSON.stringify({
      error: "I'm a teapot!",
      results: docs || "No results",
    }),
    headers: {
      "Content-Type": "application/json",
    },
  };
};
