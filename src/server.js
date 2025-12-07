require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./db');
const courseRoutes = require('./routes/courses');

const app = express();

// Allow React and HTML dec servers
app.use(cors({
    origin: [
        'http://localhost:3000',
        'https://127.0.0.1:5500',
        'https://localhost:5500'
    ]
}));

// Parse JSON bodies
app.use(express.json());

// Health check
app.get('/',(req, res) => res.json({ status: 'ok'}));

// Course routes
app.use('/api/courses', courseRoutes);

const PORT = process.env.PORT || 4000;

(async () => {
    try {
        await connectDB();
        app.listen(PORT, () => console.log(`API listen on port ${PORT}`));
    } catch (err) {
        console.error('Failed to start server:', err.message);
        process.exit(1);
    }
})();
