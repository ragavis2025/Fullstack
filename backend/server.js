const express=require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()

const allowedorigins = ["http://localhost:5173",
    "https://fullstack-eight-xi.vercel.app"
]

const corsOptions ={
    origin:function(origin,callback){
        if(!origin){
            return callback(null,true)
        }
        if(allowedorigins.includes(origin)){
            callback(null,true)
        }
        else{
            callback(new Error("Not allowed by cors"))
        }
    },
    METHOD : ["GET","PUT","POST","PATCH","DELETE"],
    allowedHeader : ["content-type","authorization"]
}


const app=express()
app.use(cors(corsOptions))
app.use(express.json())

const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")
const taskRoutes = require("./routes/taskRoutes")
const projectRoutes = require("./routes/projectRoutes");
const errormiddleware = require("./middleware/errorhandlingmiddleware")
const limiter = require("./middleware/ratemiddleware")
app.use(limiter);
app.use("/api/users",limiter, userRoutes);
app.use("/api/auth",limiter, authRoutes);
app.use("/api/tasks",limiter, taskRoutes);
app.use("/api/projects", limiter, projectRoutes);
app.use(errormiddleware)

app.listen(5001,()=>{
    console.log("Server is running on 5001!!")
    console.log("success")
})