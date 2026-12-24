
const Event = require("../models/Event");

// Add a new event
const createEvent = async (req, res) => {
    try {
        const event = await Event.create(req.body);

        res.status(201).json({
            message: "Event created successfully",
            event
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Get all events
const getEvents = async (req, res) => {
    try {
        const events = await Event.find().sort({ createdAt: -1 });

        res.status(200).json(events);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Delete an event
const deleteEvent = async (req, res) => {
    try {
        const event = await Event.findByIdAndDelete(req.params.id);

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        res.status(200).json({
            message: "Event deleted successfully"
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

module.exports = {
    createEvent,
    getEvents,
    deleteEvent
};
