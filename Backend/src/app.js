const express = require("express");
const noteModel = require("./models/note.model");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

/**
 * CRUD OPERATIONS
 * POST "/notes" to create a note
 * GET "/notes" to fetch the notes
 * PATCH "/notes/:idx" to update a note
 * DELETE "/notes/:idx" to delete a note */

app.post("/notes", async (req, res) => {
  const data = req.body;
  const note = await noteModel.create({
    title: data.title,
    description: data.description,
  });
  res.status(201).json({
    message: "Note created successfully",
    note,
  });
});

app.get("/notes", async (req, res) => {
  const notes = await noteModel.find();
  res.status(200).json({
    notes: notes,
    message: "Notes fetched successfully",
  });
});

app.patch("/notes/:id", async (req, res) => {
  const id = req.params.id;
  const { title, description } = req.body;
  const updatedNote = await noteModel.findOneAndUpdate(
    { _id: id },
    { title, description },
    {new: true},
  );
  res.status(200).json({
    updatedNote,
    message: "Note updated successfully",
  });
});

/**
 * delete /notes/1
 * const idx = req.param.idx
 * delete notes[idx]
 * res.status(200) for successfull
 */

app.delete("/notes/:id", async (req, res) => {
  const id = req.params.id;

  await noteModel.findOneAndDelete({
    _id: id,
  });

  res.status(200).json({
    message: "Note deleted successfully",
  });
});

module.exports = app;
