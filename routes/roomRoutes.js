
const express = require("express");
const router = express.Router();

const Room = require("../models/Room");

// 1. POST - Add New Room
router.post("/", async (req, res) => {
    try {
        const room = await Room.create(req.body);

        res.status(201).json({
            message: "Room added successfully",
            data: room
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


// 2. GET - Retrieve All Rooms
router.get("/", async (req, res) => {
    try {
        const rooms = await Room.find();

        res.status(200).json({
            message: "Rooms retrieved successfully",
            data: rooms
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// 3. GET - Retrieve Room By ID
router.get("/:id", async (req, res) => {
    try {
        const room = await Room.findById(req.params.id);

        if (!room) {
            return res.status(404).json({
                message: "Room not found"
            });
        }

        res.status(200).json(room);

    } catch (error) {
        res.status(400).json({
            message: "Invalid room ID"
        });
    }
});


// 4. PUT - Update Room
router.put("/:id", async (req, res) => {
    try {
        const room = await Room.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!room) {
            return res.status(404).json({
                message: "Room not found"
            });
        }

        res.status(200).json({
            message: "Room updated successfully",
            data: room
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


// 5. DELETE - Delete Room
router.delete("/:id", async (req, res) => {
    try {
        const room = await Room.findByIdAndDelete(req.params.id);

        if (!room) {
            return res.status(404).json({
                message: "Room not found"
            });
        }

        res.status(200).json({
            message: "Room deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: "Invalid room ID"
        });
    }
});

module.exports = router;
