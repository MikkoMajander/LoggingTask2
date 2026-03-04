/**
 * Express router defining counter endpoints.
 * Each endpoint logs its invocation and delegates logic to the counter module.
 *
 * Routes:
 *  GET /counter-increase — increments counter
 *  GET /counter-read — reads current counter
 *  GET /counter-reset — resets counter to zero
 *
 * @module routes
 */

const express = require('express');
const router = express.Router();
const counter = require('./counter');
const logger = require('./logger');

/**
 * Increase counter endpoint.
 *
 * @name GET /counter-increase
 * @function
 */
router.get('/counter-increase', (req, res) => {
    logger.info(`[ENDPOINT] GET '/counter-increase'`);
    const value = counter.increase();
    res.json({ count: value });
});

/**
 * Read counter endpoint.
 *
 * @name GET /counter-read
 * @function
 */
router.get('/counter-read', (req, res) => {
    logger.info(`[ENDPOINT] GET '/counter-read'`);
    const value = counter.read();
    res.json({ count: value });
});

/**
 * Reset counter endpoint.
 *
 * @name GET /counter-reset
 * @function
 */
router.get('/counter-reset', (req, res) => {
    logger.info(`[ENDPOINT] GET '/counter-reset'`);
    const value = counter.reset();
    res.json({ count: value });
});

module.exports = router;
