const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const authRouter = require("./Routes/auth.route");
const noteRouter = require("./Routes/note.route");
const app = express();

const allowedOrigins = ["http://localhost:5173", "http://localhost:3000"];

app.use(express.json());
app.use(
  cors({
    credentials: true,
    origin: allowedOrigins,
  }),
);
app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use("/api/note", noteRouter);

module.exports = app;
