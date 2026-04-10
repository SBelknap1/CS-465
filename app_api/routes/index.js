const express = require('express');
const router = express.Router();
const tripsController = require('../controllers/trips');

// GET all trips
router.get('/trips', tripsController.tripsList);

// GET one trip by code
router.get('/trips/:tripCode', tripsController.tripsFindByCode);

// ADD a trip
router.post('/trips', tripsController.tripsAddTrip);

// UPDATE a trip
router.put('/trips/:tripCode', tripsController.tripsUpdateTrip);

// DELETE a trip
router.delete('/trips/:tripCode', tripsController.tripsDeleteTrip);

module.exports = router;
