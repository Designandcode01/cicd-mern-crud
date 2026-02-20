import express from 'express'
import { createNote, deleteNote, readNotes, readSingleNote, updateNote } from '../controllers/note-controller.js';

const router = express.Router();


router.post("/create", createNote);

router.get("/read", readNotes);

router.get("/read/:id", readSingleNote);

router.put("/update/:id", updateNote);

router.delete("/delete/:id", deleteNote);



export default router;