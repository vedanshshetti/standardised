import express from "express";
import ejs from "ejs";
const app = express();

app.set("view engine", ejs);
app.set("views", "./views");

app.get("/", (_, res) => {
  res.render("home.ejs");
});


app.listen(3000);
