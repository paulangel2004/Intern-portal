// server.js
// A simple Express.js server to provide dummy data for the intern portal.

const express = require('express');
const cors = require('cors'); // Required for frontend to make API calls
const app = express();
const port = 5000;

// Middleware to allow cross-origin requests from the frontend
app.use(cors());
app.use(express.json());

// Dummy data for the intern dashboard
const internData = {
    name: 'Jane Doe',
    referralCode: 'janedoe2025',
    donationsRaised: 1250.75,
    rewards: [
        { id: 1, name: 'Bronze Certificate', unlocked: true },
        { id: 2, name: 'Silver Certificate', unlocked: false },
        { id: 3, name: 'Exclusive T-Shirt', unlocked: false }
    ]
};

// Dummy data for the leaderboard
const leaderboardData = [
    { rank: 1, name: 'Alice Smith', donationsRaised: 2500.50 },
    { rank: 2, name: 'Bob Johnson', donationsRaised: 1800.20 },
    { rank: 3, name: 'Jane Doe', donationsRaised: 1250.75 },
    { rank: 4, name: 'Charlie Brown', donationsRaised: 950.00 },
    { rank: 5, name: 'Diana Prince', donationsRaised: 750.00 }
];

// A simple route for the root URL to confirm the server is running.
app.get('/', (req, res) => {
    res.send('Backend is running! Visit /api/intern-data or /api/leaderboard to see the data.');
});

// API endpoint to get intern dashboard data
app.get('/api/intern-data', (req, res) => {
    console.log('Received request for intern data.');
    res.json(internData);
});

// API endpoint to get leaderboard data
app.get('/api/leaderboard', (req, res) => {
    console.log('Received request for leaderboard data.');
    res.json(leaderboardData);
});

app.listen(port, () => {
    console.log(`Backend server listening at http://localhost:${port}`);
});