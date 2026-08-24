import express from "express";
import "dotenv/config";
import cors from "cors";

//app config
const app = express();
const port=process.env.PORT || 4000;

//middleware
app.use(cors());
app.use(express.json());

//api endpoints
app.get('/',(req,res)=>{
    res.send("api is working")
})

app.listen(port,()=>{console.log("server start")})