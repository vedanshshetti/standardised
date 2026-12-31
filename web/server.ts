import express from "express";
import ejs from "ejs";
import path from "node:path";
const app = express();

app.set("view engine", ejs);
app.set("views", path.join(__dirname, "views"));

app.get("/", (_, res) => {
  res.render("home.ejs");
});

app.listen(3000);
