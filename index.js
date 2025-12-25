const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello World');
});

app.get('/task', async (req, res) => {
  // Simulate heavy processing that takes around 500ms
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Randomly decide success or failure (75% success, 25% failure)
  const success = Math.random() < 0.75;
  
  if (success) {
    res.status(200).json({ status: 'success', message: 'Task completed successfully' });
  } else {
    res.status(500).json({ status: 'failure', message: 'Task failed to complete' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

