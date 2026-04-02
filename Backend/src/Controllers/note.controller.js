const noteModel = require("../Models/note.model");

async function createNote(req, res) {
  const { title, text } = req.body;

  const userId = req.userId;

  const Note = await noteModel.create({
    title,
    text,
    user: userId,
  });

  res.json({
    success: true,
    message: "Note created successfully! 🎉",
    Note,
  });
}

async function getNotes(req, res) {
  const id = req.userId;
  const notes = await noteModel.find({
    user: id,
  });

  res.json({
    success: true,
    Note: notes.map((note) => {
      return {
        Title: note.title,
        text: note.text,
      };
    }),
  });
}

module.exports = { createNote, getNotes };
