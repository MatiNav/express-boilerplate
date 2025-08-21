import "dotenv/config";
import express from "express";

const app = express();
const router = express.Router();

// routes

app.use("api/", router);

const { PORT } = process.env;

app.listen(PORT, () => {
  console.log(`App is running on Port: ${PORT}`);
});
