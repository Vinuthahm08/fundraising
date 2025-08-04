// backend/server.js
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

app.get('/api/user', (req, res) => {
  res.json({
    name: "Vinutha",
    referralCode: "VIN1234",
    amountRaised: 3500
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
