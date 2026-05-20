const customerModel = require("../models/customer.model");


// CREATE CUSTOMER
const createCustomer = async (req, res) => {
    try {
        const customer = await customerModel.create({
            ...req.body,
            user: req.userId,
        });

        res.status(201).json(customer);
    } catch (err) {
        res.status(500).json({
            message: "Internal Server Error",
        });
    }
};


// GET ALL CUSTOMERS
const getCustomers = async (req, res) => {
    try {
        const customers = await customerModel
            .find({ user: req.userId })
            .sort({ createdAt: -1 });

        res.status(200).json(customers);
    } catch (err) {
        res.status(500).json({
            message: "Internal Server Error",
        });
    }
};


// UPDATE CUSTOMER
const updateCustomer = async (req, res) => {
    try {
        const customer = await customerModel.findOne({
            _id: req.params.id,
            user: req.userId,
        });

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found",
            });
        }

        const updatedCustomer =
            await customerModel.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            );

        res.status(200).json(updatedCustomer);
    } catch (err) {
        res.status(500).json({
            message: "Internal Server Error",
        });
    }
};


// DELETE CUSTOMER
const deleteCustomer = async (req, res) => {
    try {
        const customer = await customerModel.findOne({
            _id: req.params.id,
            user: req.userId,
        });

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found",
            });
        }

        await customerModel.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Customer Deleted Successfully",
        });
    } catch (err) {
        res.status(500).json({
            message: "Internal Server Error",
        });
    }
};

module.exports = {
    createCustomer,
    getCustomers,
    updateCustomer,
    deleteCustomer,
};