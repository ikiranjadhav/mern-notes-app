import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js"
import noteRoutes from "./routes/noteRoutes.js"


dotenv.config();

const app=express();

// middleware

app.use(cors());
app.use(express.json());

// API routes
app.use("/api/notes",noteRoutes);



// test API

app.get("/",(req,res)=>{
    res.sent("mini Notes API is running!");
});


// start server after database connects
const startServer = async()=>{
    try{
        await connectDB();

        const PORT =process.env.POST || 5000; 

        app.listen(PORT,()=>{
        console.log(`server is running on port ${PORT}`);
        });

    }catch (error){
        console.log("server startup failed :",error.message);
        process.exit(1);
    }
};

startServer();