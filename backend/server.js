const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Database Connection
const dbUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/recipe-app';
console.log('Attempting to connect to:', dbUri);

mongoose.connect(dbUri)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => {
        console.error('MongoDB Connection Error:', err.message);
        console.error(err);
    });

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/recipes', require('./routes/recipes'));
app.use('/api/users', require('./routes/users'));

app.get('/', (req, res) => {
    res.send('Recipe App API is running');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
