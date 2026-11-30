import express from "express";
import {
    createNote,
    getAllNotes,
    updateNotes,
    deleteNotes} from "../controllers/noteController.js";

const router=express.Router();

//POST :create New Notes
router.post("/", createNote);

// GET :get all Notes
router.get("/",getAllNotes);

// PUT : update Notes
router.put("/:id",updateNotes);

// DELETE : delete Notes
router.delete("/:id",deleteNotes);

export default router;

