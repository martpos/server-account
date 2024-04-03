import { connect } from "mongoose";
import * as dotenv from "dotenv";

dotenv.config();
const URL_DATABASE = process.env.URL_MONGO_DB_ATLAS;

export const ConnectionDB = async () => {
  try {
    await connect(URL_DATABASE as string);
    console.log("● DB is connected");
  } catch (error) {
    console.log("● Disconnected to db", error);
  }
};
