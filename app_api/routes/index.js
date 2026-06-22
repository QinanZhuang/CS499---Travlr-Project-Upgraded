const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');



const tripsController = require("../controllers/trips");
const authController = require("../controllers/authentication");


router.route('/register').post(authController.register);
router.route('/login').post(authController.login);



router.route('/trips').get(tripsController.tripsList).post(authController.authenticateJWT, tripsController.tripsAddTrip);


router.route('/trips/:tripCode')

    .get(tripsController.tripsFindByCode)
    .put(authController.authenticateJWT,tripsController.tripsUpdateTrip);




const Booking = require("../models/booking");

router.post("/bookings", async function(req, res) {
    try {
        const booking = new Booking(req.body);
        await booking.save();
        res.status(201).json(booking);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.get("/bookings/:bookingNumber", async function(req, res) {
    try {
        const booking = await Booking.findOne({
            bookingNumber: req.params.bookingNumber
        });

        if (!booking) {
            return res.status(404).json({ message: "Booking not found" });
        }

        res.json(booking);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;

