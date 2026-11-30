
import mongoose from "mongoose";

//1. create note schema

const noteSchema = new mongoose.Schema(
    {
        // Note title
        title: {
            type:String,
            required:true,
            trim:true,
        },

        //Notes discription /context
        content:{
            type:String,
            required:true,
            trim:true,
        },

    },

    {
        // automatically create createAt and updateAt
        timestamps:true,

    }
);

//2.Create Note Model
const Note= mongoose.model("Note",noteSchema);

//Export Model  
export default Note;
