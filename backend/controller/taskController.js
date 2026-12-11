
const Task = require("../models/task");
const Team = require("../models/team");
const User = require("../models/user");
const Project = require("../models/project");


// 1. ADD TASK - ADMIN
const addTask = async (req, res) => {
    try {
        const {
            title,
            description,
            assignmentType,
            team,
            assignedTo,
            dueDate
        } = req.body;

        if (!title || !description || !assignmentType || !assignedTo || !dueDate) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (!["Individual", "Team"].includes(assignmentType)) {
            return res.status(400).json({
                message: "Invalid assignment type"
            });
        }

        const user = await User.findById(assignedTo);

        if (!user) {
            return res.status(404).json({
                message: "Assigned user not found"
            });
        }

        let teamId = null;
        let projectId = null;

        // TEAM TASK
        if (assignmentType === "Team") {

            if (!team) {
                return res.status(400).json({
                    message: "Please select a team"
                });
            }

            const teamData = await Team.findById(team);

            if (!teamData) {
                return res.status(404).json({
                    message: "Team not found"
                });
            }

            // CHECK TEAM MEMBER
            const memberExists = teamData.members.some(
                member => member.toString() === assignedTo
            );

            if (!memberExists) {
                return res.status(400).json({
                    message: "Selected user is not a member of this team"
                });
            }

            // FIND PROJECT ASSOCIATED WITH TEAM
            const projectData = await Project.findOne({
                team: team
            });

            if (!projectData) {
                return res.status(400).json({
                    message: "No project found for this team. Please create a project first."
                });
            }

            teamId = team;
            projectId = projectData._id;
        }

        // CREATE TASK
        const task = await Task.create({
            title,
            description,
            assignmentType,
            team: teamId,
            project: projectId,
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
        const {
            title,
            description,
            assignedTo,
            dueDate
        } = req.body;

        if (!title || !description || !assignedTo || !dueDate) {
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

        const user = await User.findById(assignedTo);

        if (!user) {
            return res.status(404).json({
                message: "Assigned user not found"
            });
        }

        // CHECK TEAM MEMBER
        if (existingTask.assignmentType === "Team") {

            const teamData = await Team.findById(existingTask.team);

            if (!teamData) {
                return res.status(404).json({
                    message: "Team not found"
                });
            }

            const memberExists = teamData.members.some(
                member => member.toString() === assignedTo
            );

            if (!memberExists) {
                return res.status(400).json({
                    message: "Selected user is not a member of this team"
                });
            }
        }

        existingTask.title = title;
        existingTask.description = description;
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


// 6. GET MY TASKS AND TEAM MEMBERS' TASKS - USER
const getMyTasks = async (req, res) => {
    try {

        // FIND TEAMS WHERE LOGGED-IN USER IS A MEMBER
        const teams = await Team.find({
            members: req.user.id
        }).select("_id");

        // GET TEAM IDS
        const teamIds = teams.map(team => team._id);

        // GET OWN TASKS AND ALL TASKS FROM MY TEAMS
        const tasks = await Task.find({
            $or: [
                {
                    assignedTo: req.user.id
                },
                {
                    team: { $in: teamIds },
                    assignmentType: "Team"
                }
            ]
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


// 7. UPDATE TASK STATUS - USER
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

        // UPDATE ONLY LOGGED-IN USER'S TASK
        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                assignedTo: req.user.id
            },
            {
                $set: {
                    status: status
                }
            },
            {
                returnDocument: "after",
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
