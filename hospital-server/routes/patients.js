const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient');
const auth = require('../middleware/auth');

// Get all patients
router.get('/', auth, async (req, res) => {
    try {
        const patients = await Patient.find().sort({ createdAt: -1 });
        res.json(patients);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// Add new patient
router.post('/', auth, async (req, res) => {
    try {
        const newPatient = new Patient(req.body);
        const patient = await newPatient.save();
        res.json(patient);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// Update patient
router.put('/:id', auth, async (req, res) => {
    try {
        let patient = await Patient.findById(req.params.id);
        if (!patient) return res.status(404).json({ msg: 'Patient not found' });

        patient = await Patient.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
        res.json(patient);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// Delete patient
router.delete('/:id', auth, async (req, res) => {
    try {
        await Patient.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Patient removed' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;
