module.exports = (db) => {
  const router = require("express").Router();

  // Create invoice
  router.post("/", (req, res) => {
    const { invoice_number, client_name, date, amount, status } = req.body;

    db.run(
      "INSERT INTO invoices VALUES (NULL, ?, ?, ?, ?, ?)",
      [invoice_number, client_name, date, amount, status],
      function (err) {
        if (err) {
          return res.status(400).json({ error: err.message });
        }
        res.json({ id: this.lastID });
      }
    );
  });

  // Get all invoices
  router.get("/", (req, res) => {
    db.all("SELECT * FROM invoices", [], (err, rows) => {
      res.json(rows);
    });
  });

  // Update invoice
  router.put("/:id", (req, res) => {
    const { client_name, date, amount, status } = req.body;

    db.run(
      "UPDATE invoices SET client_name=?, date=?, amount=?, status=? WHERE id=?",
      [client_name, date, amount, status, req.params.id],
      () => res.json({ message: "Invoice updated" })
    );
  });

  // Delete invoice
  router.delete("/:id", (req, res) => {
    db.run(
      "DELETE FROM invoices WHERE id=?",
      req.params.id,
      () => res.json({ message: "Invoice deleted" })
    );
  });

  return router;
};
