const bcrypt = require("bcryptjs");

module.exports = (db) => {
  const router = require("express").Router();

  // Signup
  router.post("/signup", async (req, res) => {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    db.run(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, hashedPassword],
      function (err) {
        if (err) {
          return res.status(400).json({ error: err.message });
        }
        res.json({ message: "User registered successfully" });
      }
    );
  });

  // Login
  router.post("/login", (req, res) => {
    const { email, password } = req.body;

    db.get(
      "SELECT * FROM users WHERE email = ?",
      [email],
      async (err, user) => {
        if (!user) {
          return res.status(401).json({ error: "Invalid email" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
          return res.status(401).json({ error: "Invalid password" });
        }

        res.json({ message: "Login successful" });
      }
    );
  });

  return router;
};
