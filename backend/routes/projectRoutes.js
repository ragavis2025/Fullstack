
const express = require("express");
const router = express.Router();

const {
    addProject,
    getAllProjects,
    getProjectById,
    updateProject,
    deleteProject
} = require("../controller/projectController");

const authMiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

// ADD PROJECT - ADMIN
router.post(
    "/add",
    authMiddleware,
    authorizedrole("admin"),
    addProject
);

// GET ALL PROJECTS
router.get(
    "/getall",
    authMiddleware,
    getAllProjects
);

// GET SINGLE PROJECT
router.get(
    "/:id",
    authMiddleware,
    getProjectById
);

// UPDATE PROJECT - ADMIN
router.put(
    "/update/:id",
    authMiddleware,
    authorizedrole("admin"),
    updateProject
);

// DELETE PROJECT - ADMIN
router.delete(
    "/delete/:id",
    authMiddleware,
    authorizedrole("admin"),
    deleteProject
);

module.exports = router;
