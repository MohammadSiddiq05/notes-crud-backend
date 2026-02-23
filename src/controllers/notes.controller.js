import { notesModel } from "../models/notes.model.js";

export const createNote = async (req, res) => {

    try {

        const { title, description } = req.body

        const newNote = await notesModel.create({
            title,
            description
        })

        res.status(201).json({
            message: "New note created successfully",
            newNote
        })

    } catch (err) {
        res.status(500).json({ message: "Error creating note" })
    }
}

export const getNote = async (req, res) => {
    try {


        const allNotes = await notesModel.find()

        res.status(200).json({
            message: "All notes received succesfully",
            allNotes
        })

    } catch (err) {
        res.status(500).json({ message: "Error getting note" })

    }
}

export const updateNote = async (req, res) => {

    try {


        const { id } = req.params
        const { title, description } = req.body

        const updatedNote = await notesModel.findByIdAndUpdate(
            id,
            { title, description },
            { new: true }
        )

        if (!updatedNote) {
            return res.status(404).json({ message: "Note not found" })
        }
        res.status(200).json({
            message: "Note updated Successfully",
            updatedNote
        })

    } catch (err) {
        res.status(500).json({ message: "Error updating note" })

    }
}

export const deleteNote = async (req, res) => {

    try {
        const { id } = req.params

        const deletedNote = await notesModel.findByIdAndDelete(id)

        if (!deletedNote) {
            return res.status(404).json({ message: "Note not found" })
        }

        res.status(200).json({
            message: "Notes deleted successfully",
            deletedNote
        })


    } catch (err) {
        res.status(500).json({
            message: "Error deleting note"
        })
    }

}