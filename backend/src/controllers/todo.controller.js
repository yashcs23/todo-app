const Todo = require("../models/todo.model");

const createTodo = async (req, res) => {
    try {
        const todo = await Todo.create(req.body);
        res.status(201).json(todo);   
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getTodo = async (req, res) => {
    try {
        const todo = await Todo.find();
        res.status(200).json(todo);   
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { createTodo, getTodo };