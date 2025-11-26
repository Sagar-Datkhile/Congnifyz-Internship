import express from "express";
const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true })); 
app.use(express.static("public")); 

// Render the form
app.get("/", (req, res) => {
  res.render("index");
});

// Handle form submission
app.post("/submit-form", (req, res) => {
  const { username, age } = req.body;

  // Passing data to result page
  res.render("result", { username, age });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
