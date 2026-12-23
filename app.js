
const express = require('express');

const app = express();
const PORT = 3000;

// Import routes
const profileRoutes = require('./routes/profileRoutes');

// Import middleware
const requestLogger = require('./middleware/requestLogger');
const { notFound, errorHandler } = require('./middleware/errorHandler');

// Request logging middleware
app.use(requestLogger);

// JSON parsing middleware
app.use(express.json());

// Main route
app.get('/', (req, res) => {
    res.json({
        message: 'Personal Portfolio Management API',
        status: 'Running'
    });
});

// Profile routes
app.use('/api/profiles', profileRoutes);

// Handle unknown routes
app.use(notFound);

// Centralized error handling
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
