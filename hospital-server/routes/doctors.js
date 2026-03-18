const express = require('express');
const router = express.Router();
const Doctor = require('../models/Doctor');
const auth = require('../middleware/auth');

// Get all doctors
router.get('/', auth, async (req, res) => {
    try {
        const doctors = await Doctor.find().sort({ createdAt: -1 });
        res.json(doctors);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// Add new doctor
router.post('/', auth, async (req, res) => {
    try {
        const newDoctor = new Doctor(req.body);
        const doctor = await newDoctor.save();
        res.json(doctor);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// Update doctor
router.put('/:id', auth, async (req, res) => {
    try {
        let doctor = await Doctor.findById(req.params.id);
        if (!doctor) return res.status(404).json({ msg: 'Doctor not found' });

        doctor = await Doctor.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
        res.json(doctor);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// Delete doctor
router.delete('/:id', auth, async (req, res) => {
    try {
        await Doctor.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Doctor removed' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;
