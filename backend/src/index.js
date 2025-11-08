// Load env
const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const { connectDB, sequelize } = require('./config/db');
const bookRoutes = require('./routes/bookRoutes');
const authRoutes = require('./routes/authRoutes');

// Init Express
const app = express();
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);

// Start server
const port = process.env.PORT || 4000;
const startServer = async () => {
  await connectDB();
  await sequelize.sync({ alter: true }); // Sync models to DB
  app.listen(port, () => console.log(`${process.env.APP_NAME} running on http://localhost:${port}`));
};

startServer();