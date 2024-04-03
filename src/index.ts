import { ConnectionDB } from "./mongodb";

import * as dotenv from "dotenv";
import app from "./app";

ConnectionDB();
dotenv.config();

const PORT = process.env.PORT || 3014;

app.listen(PORT, () => {
  console.log(`Server on port ${PORT}`);
  console.log("http://localhost:3014");
});
