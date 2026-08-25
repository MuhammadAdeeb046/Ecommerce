import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDB from "./config/mongodb.js";
import connectcloudinary from "./config/cloudinary.js"

//app config
const app = express();
const port=process.env.PORT || 4000;
connectDB();
connectcloudinary();


//middleware
app.use(cors());
app.use(express.json());

//api endpoints
app.get('/',(req,res)=>{
    res.send("api is working")
})

app.listen(port,()=>{console.log("server start")});