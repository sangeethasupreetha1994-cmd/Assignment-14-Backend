const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");

const validateCustomer =
    require("../middleware/validation.middleware");

const customerController =
    require("../controllers/customer.controller");


router.post(
    "/create",
    authMiddleware,
    validateCustomer,
    customerController.createCustomer
);

router.get(
    "/",
    authMiddleware,
    customerController.getCustomers
);

router.put(
    "/:id",
    authMiddleware,
    customerController.updateCustomer
);

router.delete(
    "/:id",
    authMiddleware,
    customerController.deleteCustomer
);

module.exports = router;