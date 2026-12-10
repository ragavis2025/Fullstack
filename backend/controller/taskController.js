
const Task = require("../models/task");
const User = require("../models/user");

// 1. ADD TASK - ADMIN
const addTask = async (req, res) => {
    try {
        const { title, description, project, assignedTo, dueDate } = req.body;

        if (!title || !description || !project || !assignedTo || !dueDate) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const user = await User.findById(assignedTo);

        if (!user || user.role === "admin") {
            return res.status(400).json({
                message: "Invalid user"
            });
        }

        const task = new Task({
            title,
            description,
            project,
            assignedTo,
            createdBy: req.user.id,
            dueDate
        });

        await task.save();

        res.status(201).json({
            message: "Task created successfully",
            task
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 2. GET ALL TASKS - ADMIN
const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find()
            .populate("assignedTo", "name email")
            .populate("createdBy", "name email");

        res.status(200).json(tasks);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 3. GET MY TASKS - USER
const getMyTasks = async (req, res) => {
    try {
        const tasks = await Task.find({
            assignedTo: req.user.id
        })
        .populate("assignedTo", "name email")
        .populate("createdBy", "name email");

        res.status(200).json(tasks);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 4. UPDATE TASK - ADMIN
const updateTask = async (req, res) => {
    try {
        const { title, description, project, assignedTo, dueDate } = req.body;

        if (!title || !description || !project || !assignedTo || !dueDate) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const user = await User.findById(assignedTo);

        if (!user || user.role === "admin") {
            return res.status(400).json({
                message: "Invalid user"
            });
        }

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            {
                title,
                description,
                project,
                assignedTo,
                dueDate
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 5. UPDATE TASK STATUS - USER
const updateTaskStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!["Pending", "In Progress", "Completed"].includes(status)) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                assignedTo: req.user.id
            },
            {
                status
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found or not assigned to you"
            });
        }

        res.status(200).json({
            message: "Task status updated successfully",
            task
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 6. DELETE TASK - ADMIN
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    addTask,
    getTasks,
    getMyTasks,
    updateTask,
    updateTaskStatus,
    deleteTask
};
