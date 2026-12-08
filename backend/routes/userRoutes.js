const express = require("express")
const router = express.Router();

const {getusers , getuserbyId, updateuserprofile , uploadProfilePhoto } = require("../controller/userController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const upload = require("../middleware/uploadmiddleware");
router.get("/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
)
router.get("/getuserbyid",
    authmiddleware,
    getuserbyId
)

router.patch("/updateuser",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile 
)

router.post(
  "/upload-profile-photo",
  authmiddleware,
  upload.single("profilePhoto"),
  uploadProfilePhoto
);
module.exports = router;