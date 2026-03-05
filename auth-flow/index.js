require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { initDB } = require("./config/db");
const authRouter = require("./router/auth");
const profileRouter = require("./router/profile");
const authenticateToken = require("./middleware");

const app = express();
const port = process.env.PORT || 3000;

initDB();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/json", (req, res) => {
  res.status(200).json({ message: "Hello World!" });
});

app.use("/auth", authRouter);
app.use("/profile", authenticateToken, profileRouter);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
