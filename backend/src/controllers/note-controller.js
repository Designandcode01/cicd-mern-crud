import Note from "../models/note.model.js";


export async function createNote(req, res) {

    const {title, description} = req.body;
    try {

        const note = await Note.create({
            title,
            description
        })
        res.status(201).json({
            success: true,
            message: "Note is created successfully",
            note
        })
        
        
    } catch (error) {
        res.json({
            success: false,
            message: "Failed to create note",
            error
        })
    }
}

export async function readNotes(req, res) {

    try {

        const notes = await Note.find()
        res.json({
            success: true,
            message: "Read notes successfully",
            notes
        })
        
        
    } catch (error) {
        res.json({
            success: false,
            message: "Failed to read note",
            error
        })
    }
}

export async function readSingleNote(req, res) {

        const {id} = req.params
        
    try {
        const note = await Note.findById(id)
        res.json({
            success: true,
            message: "Read this note only successfully",
            note
        })
        
        
    } catch (error) {
        res.json({
            success: false,
            message: "Failed to read note",
            error
        })
    }
}

export async function updateNote(req, res) {

        const {id} = req.params;
        const {title, description} = req.body;

    try {
        const note = await Note.findByIdAndUpdate(id, {title, description}, {returnDocument: 'after'});
        res.json({
            success: true,
            message: "Update this note only successfully",
            note
        })
        
        
    } catch (error) {
        res.json({
            success: false,
            message: "Failed to update note",
            error
        })
    }
}

export async function deleteNote(req, res) {

        const {id} = req.params;
        // const {title, description} = req.body;

    try {
        const note = await Note.findByIdAndDelete(id);
        // , {title, description}, {returnDocument: 'after'}
        res.json({
            success: true,
            message: "Deleted this note only successfully",
            // note
        })
        
        
    } catch (error) {
        res.json({
            success: false,
            message: "Failed to delete note",
            error
        })
    }
}


