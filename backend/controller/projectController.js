
const Project = require("../models/project");
const Team = require("../models/team");

// ADD PROJECT - ADMIN
const addProject = async (req, res) => {
    try {
        const { projectName, description, team } = req.body;

        if (!projectName || !description || !team) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const teamExists = await Team.findById(team);

        if (!teamExists) {
            return res.status(404).json({
                message: "Selected team not found"
            });
        }

        const project = await Project.create({
            projectName,
            description,
            team,
            createdBy: req.user.id
        });

        res.status(201).json({
            message: "Project created successfully",
            project
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// GET ALL PROJECTS
const getAllProjects = async (req, res) => {
    try {
        const projects = await Project.find()
            .populate({
                path: "team",
                populate: [
                    { path: "teamLeader", select: "name email" },
                    { path: "members", select: "name email" }
                ]
            })
            .sort({ createdAt: -1 });

        res.status(200).json({
            projects
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// GET SINGLE PROJECT
const getProjectById = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id)
            .populate({
                path: "team",
                populate: [
                    { path: "teamLeader", select: "name email" },
                    { path: "members", select: "name email" }
                ]
            });

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.status(200).json({ project });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// DELETE PROJECT - ADMIN
const deleteProject = async (req, res) => {
    try {
        const project = await Project.findByIdAndDelete(req.params.id);

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.status(200).json({
            message: "Project deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const updateProject = async (req, res) => {
    try {
        const { projectName, description, team } = req.body;

        if (!projectName || !description || !team) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const teamData = await Team.findById(team);

        if (!teamData) {
            return res.status(404).json({
                message: "Team not found"
            });
        }

        const project = await Project.findByIdAndUpdate(
            req.params.id,
            {
                projectName,
                description,
                team
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.status(200).json({
            message: "Project updated successfully",
            project
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
module.exports = {
    addProject,
    getAllProjects,
    getProjectById,
    deleteProject,
    updateProject
};
