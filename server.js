import express from "express";
import routes from "./src/routes/index.js";
import dotenv from "dotenv";
import cors from "cors";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";

dotenv.config({ path: "./.env" });

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

// Mount API routes
app.use("/v1/hoca-a", routes);

const databaseUrl = process.env.DATABASE_URL;

mongoose
  .connect(databaseUrl, {})
  .then(() => console.log("Connected to successfully..."))
  .catch((err) => console.error("Could not connect ...", err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;
