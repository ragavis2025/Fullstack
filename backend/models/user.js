const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: [3, "Name must contain atleast 3 characters"]

    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        unique: true

    },
    password: {
        type: String,
        required: true,
        minlength: [8, "Password must contain atleast 8 chars or digits"]

    },
    age: {
        type: Number,
        required: true,
        min: [18, "Age should be minimum 18"]
    },
    role: {
        type : String,
        default:"user"
    },
    profilePhotoKey:{
        type:String,
        default:null
    }
})

module.exports = mongoose.model("User", userSchema);