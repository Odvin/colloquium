class PusSub {
    #handles = {};

    /**
     * Subscribe to the event with the callback function
     * @param {string} event Event name
     * @param {function} callback Function to be triggered on the event
     * @returns {function} Function to cancel subscription
     */
    subscribe(event, callback) {
        this.#handles[event]
            ? this.#handles[event].push(callback)
            : (this.#handles[event] = [callback]);

        return () => {
            this.unsubscribe(event, callback);
        };
    }

    unsubscribe(event, callback) {
        if (this.#handles[event]) {
            this.#handles[event].filter((c) => c !== callback);
        }
    }

    /**
     * Publish event action with data payload
     * @param {string} event Event name
     * @param {object} data payload for the callback
     */
    publish(event, data) {
        const callbacks = this.#handles[event] || [];
        callbacks.forEach((callback) => callback(data));
    }
}

export default new PusSub();
