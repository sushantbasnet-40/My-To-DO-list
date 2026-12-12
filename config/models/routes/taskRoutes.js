
const express = require("express");
const router = express.Router();

const Task = require("../models/Task");

// CREATE TASK
router.post("/", async (req, res, next) => {
    try {
        const { title, description, isCompleted, dueDate } = req.body;

        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Task title is required"
            });
        }

        const task = await Task.create({
            title,
            description,
            isCompleted,
            dueDate
        });

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task
        });
    } catch (error) {
        next(error);
    }
});

// GET ALL TASKS
router.get("/", async (req, res, next) => {
    try {
        const filter = {};

        if (req.query.completed !== undefined) {
            if (!["true", "false"].includes(req.query.completed)) {
                return res.status(400).json({
                    success: false,
                    message: "completed must be true or false"
                });
            }

            filter.isCompleted = req.query.completed === "true";
        }

        const tasks = await Task.find(filter).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });
    } catch (error) {
        next(error);
    }
});

// GET SINGLE TASK
router.get("/:id", async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });
    } catch (error) {
        next(error);
    }
});

// UPDATE TASK
router.put("/:id", async (req, res, next) => {
    try {
        const updates = {};

        const allowedFields = [
            "title",
            "description",
            "isCompleted",
            "dueDate"
        ];

        for (const field of Object.keys(req.body)) {
            if (!allowedFields.includes(field)) {
                return res.status(400).json({
                    success: false,
                    message: `Invalid field: ${field}`
                });
            }

            updates[field] = req.body[field];
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "At least one valid field is required"
            });
        }

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        });
    } catch (error) {
        next(error);
    }
});

// DELETE TASK
router.delete("/:id", async (req, res, next) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
