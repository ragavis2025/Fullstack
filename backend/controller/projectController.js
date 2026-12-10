
const Project = require("../models/project");
const User = require("../models/user");

// ADD PROJECT - ADMIN
const addProject = async (req, res) => {
    try {
        const { projectName, description, teamLeader, teamMembers } = req.body;

        if (!projectName || !description || !teamLeader || !teamMembers || teamMembers.length === 0) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const leader = await User.findById(teamLeader);

        if (!leader || leader.role !== "user") {
            return res.status(400).json({
                success: false,
                message: "Invalid team leader"
            });
        }

        const members = await User.find({
            _id: { $in: teamMembers },
            role: "user"
        });

        if (members.length !== teamMembers.length) {
            return res.status(400).json({
                success: false,
                message: "Invalid team members"
            });
        }

        if (!teamMembers.includes(teamLeader)) {
            return res.status(400).json({
                success: false,
                message: "Team leader must be included in team members"
            });
        }

        const project = await Project.create({
            projectName,
            description,
            teamLeader,
            teamMembers,
            createdBy: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Project created successfully",
            data: project
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { addProject };
