
const Registration = require("../models/Registration");
const Event = require("../models/Event");

// Register a student for an event
const createRegistration = async (req, res) => {
    try {
        const {
            studentName,
            rollNumber,
            email,
            department,
            eventId
        } = req.body;

        // Check required fields
        if (!studentName || !rollNumber || !email || !department || !eventId) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // Check whether event exists
        const event = await Event.findById(eventId);

        if (!event) {
            return res.status(404).json({
                message: "Selected event not found"
            });
        }

        // Check duplicate registration
        const existingRegistration = await Registration.findOne({
            rollNumber: rollNumber.trim(),
            eventId
        });

        if (existingRegistration) {
            return res.status(400).json({
                message: "Student is already registered for this event"
            });
        }

        // Check event capacity
        const registrationCount = await Registration.countDocuments({ eventId });

        if (registrationCount >= event.maxParticipants) {
            return res.status(400).json({
                message: "Event has reached maximum capacity"
            });
        }

        // Create registration
        const registration = await Registration.create({
            studentName,
            rollNumber: rollNumber.trim(),
            email,
            department,
            eventId
        });

        res.status(201).json({
            message: "Student registered successfully",
            registration
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                message: "Student is already registered for this event"
            });
        }

        res.status(400).json({
            message: error.message
        });
    }
};

// Get all registrations with event details
const getRegistrations = async (req, res) => {
    try {
        const registrations = await Registration.find()
            .populate("eventId")
            .sort({ createdAt: -1 });

        res.status(200).json(registrations);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createRegistration,
    getRegistrations
};
