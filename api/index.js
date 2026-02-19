const { success } = require("../functions");
const bodyParser = require("body-parser");
const express = require("express");
const morgan = require("morgan");

const app = express();
let CalculRouter = express.Router();

app.use(morgan("dev"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept"
  );
  next();
});

CalculRouter.route("/somme").post((req, res) => {
  let r = Number(req.body.n1) + Number(req.body.n2);
  res.json(success("la somme est: " + r));
});

CalculRouter.route("/produit").post((req, res) => {
  let r = Number(req.body.n1) * Number(req.body.n2);
  res.json(success("le produit est: " + r));
});

app.use("/api/v1/calculs", CalculRouter);

// ⭐ route accueil (option mais conseillé)
app.get("/", (req, res) => {
  res.json({
    message: "API TP1 NodeJs fonctionne 🚀",
  });
});

// ⚠️ obligatoire pour Vercel
module.exports = app;