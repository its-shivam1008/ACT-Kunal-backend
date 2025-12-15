require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// Middleware
app.use(cors({
    origin: [
        'http://localhost:5173',
        'http://localhost:5174',
        'https://act-kundal-frontend.vercel.app',
        'https://act-kundal-frontend-git-main-ankit404errors-projects.vercel.app'
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to DB (works for both serverless and traditional environments)
connectDB();

// Routes
app.get('/', (req, res) => {
    res.send('API is running...');
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api/homepage', require('./routes/homepage'));
app.use('/api/aboutpage', require('./routes/aboutPage'));
app.use('/api/missionpage', require('./routes/missionPage'));
app.use('/api/managementpage', require('./routes/managementPage'));
app.use('/api/gallerypage', require('./routes/galleryPage'));
app.use('/api/servicepage', require('./routes/servicePage'));
app.use('/api/projectpage', require('./routes/projectPage'));
app.use('/api/resourcespage', require('./routes/resourcesPage'));
app.use('/api/workforcepage', require('./routes/workforcePage'));
app.use('/api/ehspage', require('./routes/ehspage'));
app.use('/api/certificatepage', require('./routes/certificatepage'));
app.use('/api/layout', require('./routes/layout'));
app.use('/api/upload', require('./routes/upload'));
app.use('/api/contactpage', require('./routes/contactPage'));
app.use('/api/careerpage', require('./routes/careerPage'));

// Health check route
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Server is running',
        database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something went wrong!',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`✓ Server is running on port ${PORT}`);
    console.log(`✓ Health check: http://localhost:${PORT}/api/health`);
});

module.exports = app;
