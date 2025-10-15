const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5050;

app.use(cors());

app.get('/', (req, res) => {
  res.send('Backend is running!');
});

app.get('/api/hello', (req, res) => {
	res.json({message: 'Hello World from the backend!'});
});

app.listen(PORT, () => {
	console.log(`Backend server is running on 
http://localhost:${PORT}`);
});
