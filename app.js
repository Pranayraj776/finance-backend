const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('API is running...');
});

module.exports = app;

const userRoutes = require('./routes/userRoutes');

app.use('/api/users', userRoutes);

const recordRoutes = require('./routes/recordRoutes');

app.use('/api/records', recordRoutes);