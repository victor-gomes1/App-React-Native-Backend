const express = require("express");
const router = express.Router();
const db = require("../database");

// CREATE
router.post("/", (req, res) => {
  const { name, description } = req.body;

  db.run(
    "INSERT INTO items (name, description) VALUES (?, ?)",
    [name, description],
    function (err) {
      if (err) return res.status(500).json(err);
      res.status(201).json({ id: this.lastID });
    }
  );
});

// READ
router.get("/", (req, res) => {
  db.all("SELECT * FROM items", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

// UPDATE
router.put("/:id", (req, res) => {
  const { name, description } = req.body;

  db.run(
    "UPDATE items SET name = ?, description = ? WHERE id = ?",
    [name, description, req.params.id],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ updated: this.changes });
    }
  );
});

// DELETE
router.delete("/:id", (req, res) => {
  db.run(
    "DELETE FROM items WHERE id = ?",
    [req.params.id],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ deleted: this.changes });
    }
  );
});

module.exports = router;
