const express = require('express');
const router = express.Router();
const controller = require("../controllers/product.controller");

router.post("/create", controller.addProduct)

router.get("/all",  controller.fetchProducts);



module.exports = router;