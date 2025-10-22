const express = require('express');
const mongoose = require('mongoose');

require('dotenv').config();

const app = express(); // Initialize express app

const PORT = process.env.PORT || 3000; //Define PORT

// Middleware to parse JSON bodies
// This allows our app to accept JSON data in request bodies
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Successfully connected to MongoDB!'))
    .catch(err => console.error('Connection error:', err));

app.get('/', (req, res) => {
    res.send('Task Manager API is running!');
});


const taskRoutes = require('./routes/taskRoutes');
app.use('/tasks', taskRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});