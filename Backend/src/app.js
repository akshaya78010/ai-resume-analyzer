import express from "express";
import cors from "cors";

import routes from "../routes/resumeAnalyzer.routes.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api", routes);

// app.get("/", (req, res) => {
//   res.send("Server is working");
// });

export default app;