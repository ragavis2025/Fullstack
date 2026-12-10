
const express = require("express");
const router = express.Router();

const {
    addTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getMyTasks,
    updateTaskStatus
} = require("../controller/taskController");

const authMiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/add", authMiddleware, authorizedrole("admin"), addTask);

router.get("/getall", authMiddleware, authorizedrole("admin"), getAllTasks);

router.get("/mytasks", authMiddleware, authorizedrole("user"), getMyTasks);

router.put("/status/:id", authMiddleware, authorizedrole("user"), updateTaskStatus);

router.put("/update/:id", authMiddleware, authorizedrole("admin"), updateTask);

router.delete("/delete/:id", authMiddleware, authorizedrole("admin"), deleteTask);

router.get("/:id", authMiddleware, getTaskById);

module.exports = router;
