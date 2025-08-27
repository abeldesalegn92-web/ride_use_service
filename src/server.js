const express = require('express');
const path = require('path');
const helmet = require('helmet');
const morgan = require('morgan');
const dotenv = require('dotenv');
const { logInfo } = require('./utils/logger');

// Load environment variables
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

// Import config
const { loadConfig } = require('./config/config');
const config = loadConfig();

// Create app
const app = express();

// Core middleware
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Static assets
app.use(express.static(path.join(process.cwd(), 'public')));

// Health route
const { healthRouter } = require('./routes/health.routes');
app.use('/health', healthRouter);

// API routes
const { apiRouter } = require('./routes');
app.use('/api', apiRouter);

// Global error handler
const { errorHandler } = require('./middleware/errorHandler');
app.use(errorHandler);

// Start server when run directly (not when imported)
const PORT = config.port;
if (require.main === module) {
  app.listen(PORT, () => {
    logInfo(`Server listening on port ${PORT}`);
  });
}

module.exports = app;
