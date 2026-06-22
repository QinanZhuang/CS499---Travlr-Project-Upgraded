const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    bookingNumber: { type: String, required: true, unique: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    room: { type: String, required: true },
    checkin: { type: String, required: true },
    checkout: { type: String, required: true },
    days: Number,
    total: Number,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Booking", bookingSchema);