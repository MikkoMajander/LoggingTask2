/**
 * In‑memory integer counter with read, increase, and reset operations.
 * Logs all operations using the shared logger.
 *
 * @module counter
 */

const logger = require('./logger');

class Counter {
    /**
     * Create a new counter with initial value 0.
     */
    constructor() {
        /**
         * Current counter value.
         * @type {number}
         */
        this.count = 0;
    }

    /**
     * Read the current counter value.
     *
     * @returns {number} Current count.
     */
    read() {
        logger.info(`[COUNTER] read ${this.count}`);
        return this.count;
    }

    /**
     * Increase the counter by one.
     *
     * @returns {number} Updated count after increment.
     */
    increase() {
        this.count += 1;
        logger.info(`[COUNTER] increase ${this.count}`);
        return this.count;
    }

    /**
     * Reset the counter to zero.
     *
     * @returns {number} The reset value (always 0).
     */
    reset() {
        this.count = 0;
        logger.info(`[COUNTER] zeroed ${this.count}`);
        return this.count;
    }
}

module.exports = new Counter();
