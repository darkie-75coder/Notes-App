const express = require("express");
const noteController = require("../Controllers/note.controller");
const authMiddleware = require("../Middlewares/auth.middleware");
const router = express.Router();

router.post("/create-note", authMiddleware, noteController.createNote);
router.get("/notes", authMiddleware, noteController.getNotes);

module.exports = router;
