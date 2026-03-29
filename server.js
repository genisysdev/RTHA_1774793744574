require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectMongo, sqlDB } = require('./db');
const { logEvent } = require('./eventLogger');
const consultationRoutes = require('./consultationRoutes');
const swaggerUi = require('swagger-ui-express');
const swaggerSpecs = require('./swaggerConfig');

const app = express();

app.use(cors());
app.use(express.json()); 
app.use(logEvent);

connectMongo();

// Verify MySQL Connection (SQL)
sqlDB.getConnection()
    .then(conn => {
        console.log("SQL Database: Connected (Multi-modal Storage Active)");
        conn.release();
    })
    .catch(err => console.error("SQL Connection Error:", err));

// Example: Only allow authorized users to even SEE the documentation
app.use('/api/v1/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

console.log(`Swagger Docs: http://localhost:5000/api/v1/docs`);

// Protected routes (Requires JWT)
app.use('/api/v1/consultation', consultationRoutes);

// 4. ERROR HANDLING (Global)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        success: false, 
        message: "Internal Server Error",
        error: process.env.NODE_ENV === 'development' ? err.message : {}
    });
});

// 5. SERVER START
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`-----------------------------------------------`);
    console.log(`MediSync AI Backend running on port: ${PORT}`);
    console.log(`API Docs: http://localhost:${PORT}/api/v1/docs`); // Placeholder for Swagger
    console.log(`-----------------------------------------------`);
});