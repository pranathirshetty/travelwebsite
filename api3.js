const express = require('express');
const cors = require('cors'); 
const app = express();
const port = 3000; 

app.use(cors()); 

let events = [
  { id: 1, name: "Yakshagana Festival", date: "2025-09-10", location: "Udupi", description: "Traditional dance drama." },
  { id: 2, name: "Kambala", date: "2025-12-01", location: "Mangalore", description: "Buffalo race event." },
  { id: 3, name: "Krishna Janmashtami", date: "2025-08-06", location: "Udupi", description: "Celebration of Lord Krishna's birth." },
  { id: 4, name: "Diwali", date: "2025-11-12", location: "Pan India", description: "Festival of Lights." },
  { id: 5, name: "Dussehra", date: "2025-10-22", location: "Pan India", description: "Victory of Lord Rama over Ravana." }
];

app.get('/events', (req, res) => {
  res.json(events);
});


app.listen(port, () => {
  console.log(`Backend server running at http://localhost:${port}`);
});