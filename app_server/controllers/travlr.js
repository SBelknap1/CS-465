const fs = require('fs');
const path = require('path');

// Path to trips.json in the project root
const tripsFile = path.join(__dirname, '..', '..', 'trips.json');

const travel = (req, res) => {
  // Read and parse JSON data
  const tripsData = JSON.parse(fs.readFileSync(tripsFile));

  // Render travel.hbs with dynamic data
  res.render('travel', {
    title: 'Travlr Getaways',
    trips: tripsData
  });
};

module.exports = {
  travel
};
