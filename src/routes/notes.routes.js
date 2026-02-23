import { Router } from "express";
import { createNote, deleteNote, getNote, updateNote } from "../controllers/notes.controller.js";

export const notesRouter = Router()

notesRouter.post("/createNotes", createNote)
notesRouter.get("/getNotes", getNote)
notesRouter.patch("/updateNotes/:id", updateNote)
notesRouter.delete("/deleteNotes/:id", deleteNote)