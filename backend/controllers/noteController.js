import Note from "../models/note.js";

// POST : create NOTE API
export const createNote =async (req,res)=>{
    try{
        //get data from request body
        const {title,content}=req.body;

        //check required fields
        if (!title || !content ){
            return res.status(400).json({
                success:false,
                message:"title and content are requied",

            });
        
        }
        // save Notes in MongoDB
        const newNote = await Note.create({
            title,
            content,
        });

        // send responce
        res.status(201).json({
            success:true,
            message:"Notes create successfully",
            data:newNote,

        });

    }catch(error){
        res.status(500).json(   {
            success:false,
            message: error.message,
        });
    }

};

// GET : get all notes API
export const getAllNotes =async (req,res)=>{
    try{
        // fetch all data from MongoDB
        const notes =await Note.find();

        // send responce 
        res.status(200).json({
            success:true,
            message : "Notes Fetch Successfully",
            data:notes,
        });
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message,
        });
    }
};

// PUT : Update Notes API 
export const updateNotes=async(req,res)=>{
    try{
        //get note id from URL
        const{id}=req.params;

        //Get updated data from request body
        const {title ,content}=req.body;

        // check riquired fields 
        if(!title || !content){
            return res.status(400).json({
                status:false,
                message:"Title and Content are required ",

            });

        }

        //find notes and update it 
        const updateNotes = await Note.findByIdAndUpdate(
            id,{
                title,
                content,
            },
            {
                new:true,
                runValidators: true,
            }
        );

        // check whether note exists
        if(!updateNotes){
            return res.status(404).json({
                success:false,
                message:"NOte note found",

            });

        } 

        // send response
        res.status(200).json({
            success:true,
            message:"Notes fetch successfully",
            data :updateNotes,


        }) ;


    }catch(error){
        res.status(500).json({
            success:false,
            message: error.message,
        });
    }
};

// DELETE : delete notes API
export const deleteNotes=async(req,res)=>{
    try{
        //get notes id from URL
        const { id } =req.params;

        //find notes and delete it 
        const deleteNotes=await Note.findByIdAndDelete(id);

        //check it if note exists
        if(!deleteNotes){
            return res.status(404).json({
                success:false,
                message:"Note not found",

            });

        }
        // send response
        res.status(200).json({
            success:true,
            message:"Note deleted successfully",
            data:deleteNotes,
        });

    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message,

        });

    }
};