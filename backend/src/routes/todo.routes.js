const express = require("express");
const router = express.Router();

const { createTodo, getTodo } = require("../controllers/todo.controller");

router.post("/", createTodo);
router.get("/", getTodo);

module.exports = router;