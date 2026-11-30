import mongoose from "mongoose";

// create data base connection function 
const connectDB = async() => {
    try{
        // connect to MongoDB
        const conn=await mongoose.connect(process.env.MONGO_URL);

        console.log(`MongoDB connected : ${conn.connection.host}`);


    }catch (error){
        console.log("database connection failed:",error.message);
        process.exit(1);
    }

};

export default connectDB; 