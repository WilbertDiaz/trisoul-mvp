require('dotenv').config();
const express = require('express');
const cors = require('cors');
const formController = require('./controllers/formController');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend static files
app.use(express.static('public'));

// API Routes
app.post('/api/form/submit', formController.submitForm);

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
