const User = require("../models/user")

const registerUser = async(req, res) =>{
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



        const data = new User({
            name,
            email,
            password,
            age
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){

        if(error.message === "validationError"){
            res.status(409).json({
                success:false,
                message:"Validation Error",
                data: error.message
            })
        }
        if(error.code === 11000){
            res.status(409).json({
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

        if(user.password !== password){
            return res.status(401).json({
                success:false,
                message:"Password Incorrect"
            });
        }
        res.status(200).json({
            success:true,
            message:"Login Successfull",
            user:({
                id:user._id,
                name:user.name,
                email:user.email,
                age:user.age
            })
        });

    }catch(error){
        console.log(response.data.user)
    }
}
module.exports = {registerUser , loginUser }