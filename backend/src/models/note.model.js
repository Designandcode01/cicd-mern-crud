import mongoose  from "mongoose";


const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    }

},
{timestamps: true})

const Note = mongoose.model("User", noteSchema);

export default Note;