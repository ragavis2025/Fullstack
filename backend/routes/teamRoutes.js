
const express = require("express");
const router = express.Router();

const {
    addTeam,
    getAllTeams,
    getTeamById,
    updateTeam,
    deleteTeam
} = require("../controller/teamController");

const authMiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/add", authMiddleware, authorizedrole("admin"), addTeam);

router.get("/getall", authMiddleware, getAllTeams);

router.get("/:id", authMiddleware, getTeamById);

router.put("/update/:id", authMiddleware, authorizedrole("admin"), updateTeam);

router.delete("/delete/:id", authMiddleware, authorizedrole("admin"), deleteTeam);

module.exports = router;
