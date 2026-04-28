// Simple test to verify the server starts
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Quiz App API is running!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Test server running on port ${PORT}`);
});