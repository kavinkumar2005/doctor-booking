const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');

// Book Appointment
router.post('/', async (req, res) => {
  try {
    const { username, name, doctor, date } = req.body;
    const appointment = new Appointment({ username, name, doctor, date });
    await appointment.save();
    res.json({ message: `✅ Appointment booked with ${doctor} on ${date}` });
  } catch (err) {
    res.status(500).json({ message: 'Error booking appointment' });
  }
});

module.exports = router;
