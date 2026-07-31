const express = require("express");
const app = express();

app.use(express.json());

const notes = [];

app.post("/notes", (req, res) => {
  notes.push(req.body);
  res.status(201).json({
    message: "Note created successfully",
  });
});

app.get("/notes", (req, res) => {
  res.status(200).json({
    notes: notes,
    message: "Notes fetched successfully",
  });
});

app.patch("/notes/:idx", (req, res) => {
  const idx = req.params.idx;
  const {title ,description} = req.body;
  notes[idx] = {title, description};
  res.status(200).json({
    message: "Note updated successfully",
  });
});

/** 
 * delete /notes/1
 * const idx = req.param.idx 
 * delete notes[idx]
 * res.status(200) for successfull
 */


app.delete("/notes/:idx", (req, res) => {
  const idx = req.params.idx;

  delete notes[idx];
  res.status(200).json({
    message: "Note deleted successfully",
  })
});

module.exports = app;
