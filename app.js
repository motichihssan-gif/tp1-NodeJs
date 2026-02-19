const { success } = require("./functions");
const bodyParser = require("body-parser");
const express = require("express");
const morgan = require("morgan");
const config = require("./config.json");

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

function somme(n1, n2) {
  return Number(n1) + Number(n2);
}

function produit(n1, n2) {
  return Number(n1) * Number(n2);
}

CalculRouter.route("/somme").post((req, res) => {
  let r = somme(req.body.n1, req.body.n2);
  res.json(success("la somme est: " + r));
});

CalculRouter.route("/produit").post((req, res) => {
  let r = produit(req.body.n1, req.body.n2);
  res.json(success("le produit est: " + r));
});

app.use(config.rootAPI + "calculs", CalculRouter);

app.listen(config.port, () =>
  console.log("Started on port " + config.port)
);