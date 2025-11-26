import express from "express";
import { users } from "./data/storage.js";

const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// Render form
app.get("/", (req, res) => {
    res.render("form");
});

// Handle form submission
app.post("/submit", (req, res) => {
    const { name, email, age } = req.body;

    // ===== Server-side validation =====
    const errors = [];

    if (!name || name.length < 3) errors.push("Name must be at least 3 characters.");
    // Lowercase only, must contain @ and a domain
    const emailPattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

    if (!emailPattern.test(email)) {
        errors.push("Email must be lowercase and valid.");
    }

    if (isNaN(age) || age < 18) errors.push("Age must be 18 or above.");

    if (errors.length) {
        return res.render("error", { errors });
    }

    // Store valid data
    users.push({ name, email, age });

    res.render("success", { name, email, age });
});

// To display stored users (optional)
app.get("/users", (req, res) => {
    res.send(users);
});


app.listen(3000, () => console.log("Server running on http://localhost:3000"));
