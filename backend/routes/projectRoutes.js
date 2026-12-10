
const express = require("express");
const router = express.Router();

const { addProject } = require("../controller/projectController");

const authMiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/add", authMiddleware, authorizedrole("admin"), addProject);

module.exports = router;
