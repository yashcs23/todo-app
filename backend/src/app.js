const express = require("express");

const app = express();

app.use(express.json());

const todoRoutes = require("./routes/todo.routes");
app.use("/api/todos", todoRoutes);

module.exports = app;