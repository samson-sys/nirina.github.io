const express = require("express");
const app = express();

app.set("view engine", "ejs");

app.use(express.static("public"));

app.get("/", (req, res) => {
    res.render("index");
});

app.get("/apropos", (req, res) => {
    res.render("apropos");
});

app.get("/project", (req, res) => {
    res.render("project");
});

app.get("/contact", (req, res) => {
    res.render("contact");
});
app.listen(3000, () => {
    console.log("Serveur lancé sur http://localhost:3000");
});