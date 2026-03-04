/**
 * Application entry point.
 * Initializes Express, registers routes, and starts the HTTP server.
 *
 * Logs:
 *  [MAIN] Starting
 *  [MAIN] Listening on port X
 *  [MAIN] Stopping
 *
 * @module main
 */

const express = require('express');
const routes = require('./routes');
const logger = require('./logger');

const app = express();

/**
 * Port number where the server listens.
 * @type {number}
 */
const PORT = 3000;

logger.info('[MAIN] Starting');

// Register routes
app.use('/', routes);

// Start server
app.listen(PORT, () => {
    logger.info(`[MAIN] Listening on port ${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    logger.info('[MAIN] Stopping');
    process.exit();
});
