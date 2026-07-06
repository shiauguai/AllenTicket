/**
 * ==========================================
 * Allen Ticket Professional
 * Storage Engine v1.0
 * ==========================================
 */

const Storage = {

    prefix: "AllenTicket_",

    buildKey(key) {
        return this.prefix + key;
    },

    save(key, value) {

        try {

            localStorage.setItem(
                this.buildKey(key),
                JSON.stringify(value)
            );

            return true;

        } catch (error) {

            console.error("[Storage] Save Failed", error);

            return false;

        }

    },

    load(key) {

        try {

            const data = localStorage.getItem(
                this.buildKey(key)
            );

            if (data === null) {

                return null;

            }

            return JSON.parse(data);

        } catch (error) {

            console.error("[Storage] Load Failed", error);

            return null;

        }

    },

    remove(key) {

        localStorage.removeItem(
            this.buildKey(key)
        );

    },

    has(key) {

        return localStorage.getItem(
            this.buildKey(key)
        ) !== null;

    },

    clear() {

        Object.keys(localStorage).forEach(key => {

            if (key.startsWith(this.prefix)) {

                localStorage.removeItem(key);

            }

        });

    }

};