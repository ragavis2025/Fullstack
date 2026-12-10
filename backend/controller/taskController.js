
const Task = require("../models/task");
const Project = require("../models/project");
const Team = require("../models/team");


// 1. ADD TASK - ADMIN
const addTask = async (req, res) => {
    try {
        const { title, description, project, assignedTo, dueDate } = req.body;

        if (!title || !description || !project || !assignedTo || !dueDate) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const projectData = await Project.findById(project);

        if (!projectData) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        const teamData = await Team.findById(projectData.team);

        if (!teamData) {
            return res.status(404).json({
                message: "Project team not found"
            });
        }

        // CHECK WHETHER ASSIGNED USER BELONGS TO PROJECT TEAM
        const memberExists = teamData.members.some(
            member => member.toString() === assignedTo
        );

        if (!memberExists) {
            return res.status(400).json({
                message: "Selected user is not a member of this team"
            });
        }

        const task = await Task.create({
            title,
            description,
            project,
            team: projectData.team,
            assignedTo,
            dueDate,
            createdBy: req.user.id,
            status: "Pending"
        });

        res.status(201).json({
            message: "Task created successfully",
            task
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid ID"
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
};


// 2. GET ALL TASKS - ADMIN
const getAllTasks = async (req, res) => {
    try {
        const tasks = await Task.find()
            .populate("project", "projectName")
            .populate("team", "teamName")
            .populate("assignedTo", "name email")
            .populate("createdBy", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            tasks
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 3. GET SINGLE TASK
const getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id)
            .populate("project", "projectName")
            .populate("team", "teamName")
            .populate("assignedTo", "name email")
            .populate("createdBy", "name email");

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            task
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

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

        const existingTask = await Task.findById(req.params.id);

        if (!existingTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        const projectData = await Project.findById(project);

        if (!projectData) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        const teamData = await Team.findById(projectData.team);

        if (!teamData) {
            return res.status(404).json({
                message: "Project team not found"
            });
        }

        // CHECK WHETHER ASSIGNED USER BELONGS TO PROJECT TEAM
        const memberExists = teamData.members.some(
            member => member.toString() === assignedTo
        );

        if (!memberExists) {
            return res.status(400).json({
                message: "Selected user is not a member of this team"
            });
        }

        existingTask.title = title;
        existingTask.description = description;
        existingTask.project = project;
        existingTask.team = projectData.team;
        existingTask.assignedTo = assignedTo;
        existingTask.dueDate = dueDate;

        await existingTask.save();

        res.status(200).json({
            message: "Task updated successfully",
            task: existingTask
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid ID"
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
};


// 5. DELETE TASK - ADMIN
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
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
};


// 6. GET MY TEAM TASKS - STUDENT
const getMyTasks = async (req, res) => {
    try {
        const teams = await Team.find({
            members: req.user.id
        });

        const teamIds = teams.map(team => team._id);

        const tasks = await Task.find({
            team: { $in: teamIds }
        })
            .populate("project", "projectName description")
            .populate("team", "teamName")
            .populate("assignedTo", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            tasks
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 7. UPDATE TASK STATUS - TEAM MEMBER
const updateTaskStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatus = [
            "Pending",
            "In Progress",
            "Completed"
        ];

        if (!allowedStatus.includes(status)) {
            return res.status(400).json({
                message: "Invalid task status"
            });
        }

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        const team = await Team.findOne({
            _id: task.team,
            members: req.user.id
        });

        if (!team) {
            return res.status(403).json({
                message: "You are not a member of this team"
            });
        }

        task.status = status;

        await task.save();

        res.status(200).json({
            message: "Task status updated successfully",
            task
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    addTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getMyTasks,
    updateTaskStatus
};
