const express = require("express");
const router = express.Router();

const purchaseController = require("../controllers/purchaseController");

router.post("/purchase", purchaseController.purchase);

router.get("/purchase", purchaseController.history);

router.post("/purchase/cancel/:id", purchaseController.cancel);

module.exports = router;