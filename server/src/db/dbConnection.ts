import { MongoClient } from "mongodb";

let mongoClient: MongoClient;

export const connect = async () => {
  if (mongoClient) {
    return mongoClient.db("mainDbX");
  }

  try {
    mongoClient = new MongoClient(process.env.mDbId as any, {
      ignoreUndefined: true,
    });
    const connection = await mongoClient.connect();
    return connection.db("mainDbX");
  } catch (error) {
    console.error(
      "Your database failed you. Here's the error in case it helps (which it probally won't): ",
      error,
    );
  }
};
