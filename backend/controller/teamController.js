
const Task = require("../models/task");
const Team = require("../models/team");
const User = require("../models/user");
const Project = require("../models/project");

// ADD TEAM - ADMIN
const addTeam = async (req, res) => {
    try {
        const { teamName, description, teamLeader, members } = req.body;

        if (!teamName || !description || !teamLeader || !Array.isArray(members) || members.length === 0) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const uniqueMembers = [...new Set(members.map(String))];

        if (!uniqueMembers.includes(String(teamLeader))) {
            return res.status(400).json({
                message: "Team leader must be included in members"
            });
        }

        const users = await User.find({
            _id: { $in: uniqueMembers }
        });

        if (users.length !== uniqueMembers.length) {
            return res.status(400).json({
                message: "Some selected students do not exist"
            });
        }

        const team = await Team.create({
            teamName,
            description,
            teamLeader,
            members: uniqueMembers,
            createdBy: req.user.id
        });

        res.status(201).json({
            message: "Team created successfully",
            team
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid user ID"
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
};


// GET ALL TEAMS
const getAllTeams = async (req, res) => {
    try {
        const teams = await Team.find()
            .populate("teamLeader", "name email")
            .populate("members", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            teams
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// GET SINGLE TEAM
const getTeamById = async (req, res) => {
    try {
        const team = await Team.findById(req.params.id)
            .populate("teamLeader", "name email")
            .populate("members", "name email");

        if (!team) {
            return res.status(404).json({
                message: "Team not found"
            });
        }

        res.status(200).json({
            team
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid team ID"
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
};


// UPDATE TEAM - ADMIN
const updateTeam = async (req, res) => {
    try {
        const { teamName, description, teamLeader, members } = req.body;

        if (!teamName || !description || !teamLeader || !Array.isArray(members) || members.length === 0) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const uniqueMembers = [...new Set(members.map(String))];

        if (!uniqueMembers.includes(String(teamLeader))) {
            return res.status(400).json({
                message: "Team leader must be included in members"
            });
        }

        const users = await User.find({
            _id: { $in: uniqueMembers }
        });

        if (users.length !== uniqueMembers.length) {
            return res.status(400).json({
                message: "Some selected students do not exist"
            });
        }

        const team = await Team.findByIdAndUpdate(
            req.params.id,
            {
                teamName,
                description,
                teamLeader,
                members: uniqueMembers
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!team) {
            return res.status(404).json({
                message: "Team not found"
            });
        }

        res.status(200).json({
            message: "Team updated successfully",
            team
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


// DELETE TEAM - ADMIN
const deleteTeam = async (req, res) => {
    try {
        const teamId = req.params.id;

        const project = await Project.findOne({
            team: teamId
        });

        if (project) {
            return res.status(400).json({
                message: "Cannot delete team because it is assigned to a project"
            });
        }

        const task = await Task.findOne({
            team: teamId
        });

        if (task) {
            return res.status(400).json({
                message: "Cannot delete team because tasks are assigned to it"
            });
        }

        const team = await Team.findByIdAndDelete(teamId);

        if (!team) {
            return res.status(404).json({
                message: "Team not found"
            });
        }

        res.status(200).json({
            message: "Team deleted successfully"
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid team ID"
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    addTeam,
    getAllTeams,
    getTeamById,
    updateTeam,
    deleteTeam
};
