const express = require("express");
const path = require("path");
require("../database/db");

const app = express();

app.use(express.json());

// frontend serve
app.use(express.static(path.join(__dirname, "../frontend")));

// home page
app.get("/", (req, res) => {
    res.sendFile("TEST 12345");
});

// contact API (optional)
app.post("/api/contact", (req, res) => {
    console.log(req.body);
    res.json({ message: "Backend working 👍" });
});

// start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});