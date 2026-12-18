
const express = require("express");
const router = express.Router();

const Customer = require("./models/Customer");

// 1. POST - Register Customer
router.post("/", async (req, res) => {
    try {
        const customer = await Customer.create(req.body);

        res.status(201).json({
            message: "Customer registered successfully",
            data: customer
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


// 2. GET - Retrieve All Customers
router.get("/", async (req, res) => {
    try {
        const customers = await Customer.find();

        res.status(200).json({
            message: "Customers retrieved successfully",
            data: customers
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// 3. GET - Retrieve Customer By ID
router.get("/:id", async (req, res) => {
    try {
        const customer = await Customer.findById(req.params.id);

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(200).json(customer);

    } catch (error) {
        res.status(400).json({
            message: "Invalid customer ID"
        });
    }
});


// 4. PUT - Update Customer
router.put("/:id", async (req, res) => {
    try {
        const customer = await Customer.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(200).json({
            message: "Customer updated successfully",
            data: customer
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


// 5. DELETE - Delete Customer
router.delete("/:id", async (req, res) => {
    try {
        const customer = await Customer.findByIdAndDelete(req.params.id);

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(200).json({
            message: "Customer deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: "Invalid customer ID"
        });
    }
});

module.exports = router;
