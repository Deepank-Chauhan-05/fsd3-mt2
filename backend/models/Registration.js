
const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema(
    {
        studentName: {
            type: String,
            required: true
        },
        rollNumber: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true
        },
        department: {
            type: String,
            required: true
        },
        eventId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Event",
            required: true
        }
    },
    { timestamps: true }
);

// Prevent the same student from registering
// for the same event more than once.
registrationSchema.index(
    { rollNumber: 1, eventId: 1 },
    { unique: true }
);

module.exports = mongoose.model("Registration", registrationSchema);
