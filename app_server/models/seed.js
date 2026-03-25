const mongoose = require('./db');
const Trip = require('./travlr');
const tripsData = require('../../trips.json');

const seed = async () => {
  try {
    await Trip.deleteMany({});
    console.log('Old trips removed');

    await Trip.insertMany(tripsData);
    console.log('New trips inserted');

    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seed();
