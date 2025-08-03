const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());

app.get('/api/user', (req, res) => {
  res.json({
    name: "Angel Paul",
    referralCode: "angelpaul2025",
    totalDonations: 1200
  });
});

app.get('/api/leaderboard', (req, res) => {
  res.json([
    { name: "Angel Paul", donations: 1200 },
    { name: "Riya Sharma", donations: 950 },
    { name: "Kiran Raj", donations: 870 }
  ]);
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
