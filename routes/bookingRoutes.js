
const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

const Booking = require("../models/Booking");
const Room = require("../models/Room");
const Customer = require("../models/customer");

// 1. Create Booking
router.post("/", async (req, res) => {
    try {
        const {
            roomId,
            customerId,
            checkInDate,
            checkOutDate,
            numberOfGuests,
            totalAmount
        } = req.body;

        if (
            !mongoose.isValidObjectId(roomId) ||
            !mongoose.isValidObjectId(customerId)
        ) {
            return res.status(400).json({
                message: "Invalid roomId or customerId"
            });
        }

        if (
            !checkInDate ||
            !checkOutDate ||
            new Date(checkOutDate) <= new Date(checkInDate)
        ) {
            return res.status(400).json({
                message: "Invalid check-in or check-out date"
            });
        }

        const room = await Room.findById(roomId);
        const customer = await Customer.findById(customerId);

        if (!room || !customer) {
            return res.status(404).json({
                message: "Room or Customer not found"
            });
        }

        const booking = await Booking.create({
            roomId,
            customerId,
            checkInDate,
            checkOutDate,
            numberOfGuests,
            totalAmount
        });

        res.status(201).json({
            message: "Booking created successfully",
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// 2. Get All Bookings
router.get("/", async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("roomId")
            .populate("customerId");

        res.status(200).json(bookings);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// 3. Get Booking By ID
router.get("/:id", async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid booking ID"
            });
        }

        const booking = await Booking.findById(req.params.id)
            .populate("roomId")
            .populate("customerId");

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        res.status(200).json(booking);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// 4. Get Bookings By Customer ID
router.get("/customer/:customerId", async (req, res) => {
    try {
        const { customerId } = req.params;

        if (!mongoose.isValidObjectId(customerId)) {
            return res.status(400).json({
                message: "Invalid customer ID"
            });
        }

        const bookings = await Booking.find({ customerId })
            .populate("roomId")
            .populate("customerId");

        res.status(200).json(bookings);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// 5. Cancel Booking
router.put("/:id/cancel", async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid booking ID"
            });
        }

        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        if (booking.bookingStatus === "Cancelled") {
            return res.status(400).json({
                message: "Booking is already cancelled"
            });
        }

        booking.bookingStatus = "Cancelled";
        await booking.save();

        res.status(200).json({
            message: "Booking cancelled successfully",
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
