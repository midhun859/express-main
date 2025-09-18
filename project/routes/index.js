var express = require('express');
var router = express.Router();
const  Item= require("../models/Item");

/* GET home page. */

router.get("/add", (req, res) => {
  res.render("index", { form: true, items: null });
});

// 👉 Handle form submit
router.post("/add", async (req, res) => {
  const { name, quantity, price } = req.body;
  await new Item({ name, quantity, price }).save();
  res.redirect("/items");
});

// 👉 Show 5 cheapest items
router.get("/items", async (req, res) => {
  const items = await Item.find({}, { name: 1, price: 1, _id: 0 })
    .sort({ price: 1 })
    .limit(5);
  res.render("index", { form: false, items });
});

// 👉 Default home
router.get("/", (req, res) => {
  res.redirect("/add");
});

module.exports = router;