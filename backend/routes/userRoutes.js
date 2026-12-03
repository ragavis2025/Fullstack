const express = require("express")
const router = express.Router();

const {getusers , getuserbyId } = require("../controller/userController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
router.get("/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
)
router.get("/getuserbyid",
    authmiddleware,
    getuserbyId
)
module.exports = router;