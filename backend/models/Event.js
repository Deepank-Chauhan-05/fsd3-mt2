
const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true
        },
        description: {
            type: String,
            required: true
        },
        category: {
            type: String,
            required: true,
            enum: ["Workshop", "Seminar", "Hackathon", "Competition"]
        },
        venue: {
            type: String,
            required: true
        },
        eventDate: {
            type: Date,
            required: true
        },
        maxParticipants: {
            type: Number,
            required: true,
            min: 1
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);
