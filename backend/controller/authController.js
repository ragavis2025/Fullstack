const User = require("../models/user")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const registerUser = async (req, res) =>{
    try{
        const { name, email, password, age} = req.body
        
       // if(!name || !email || !password || !age){
       //     message:"all fields must be filled"
       // }
        const existinguser = await User.findOne({email})
        if(existinguser){
            return res.status(409).json({
                success:false,
                message:"User Already Exist",
                data:email
            })
        }


        const hashedpassword = await bcrypt.hash(password,10)
        const data = new User({
            name,
            email,
            password : hashedpassword,
            age
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){

        if(error.message === "ValidationError"){
            return res.status(409).json({
                success:false,
                message:"Validation Error",
                data: error.message
            })
        }
        if(error.code === 11000){
            return res.status(409).json({
                success:false,
                message:"Email already exist error"
            })
        }


        res.status(500).json({
            success: false,
            message: "Registraiton failed",
            data: error
        })
    }
}
const loginUser = async(req,res)=>{
    try{
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if(!user){
            return res.status(404).json({
                success:false,
                message:"No email Exsit"
            });
        }

        
        const validpassword = await bcrypt.compare(
            password , user.password
        )
        if(!validpassword){
            return res.status(400).json({
                success:false,
                message:"Password is wrong"
            })
        }
        const token = jwt.sign({
            id: user._id,
            role:user.role
        },process.env.JWT_SECRET,{
            expiresIn : "1d"
        }
    )
        console.log(token)

        res.status(200).json({
            success:true,
            message:"Login Successfull",
            token : token, 
            user:({
                id:user._id,
                name:user.name,
                email:user.email,
                age:user.age
            })
        });

    }catch(error){
    res.status(500).json({
        success:false,
        message:error
    })
}
}

module.exports = {registerUser , loginUser }