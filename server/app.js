// write starter code for a simple express server

import express from 'express';

const app = express();

// CORS middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

// middleware to parse JSON
app.use(express.json());

const fruits = ['apple', 'banana', 'cherry'];

// get all fruits
app.get('/fruits', (req, res) => {
  res.json(fruits);
});

// create a new fruit
app.post('/fruits', (req, res) => {
  const newFruit = req.body.fruit;
  fruits.push(newFruit);
  res.status(201).json(newFruit);
});

app.listen(8000, () => {
  console.log('Server is running on port 8000');
});