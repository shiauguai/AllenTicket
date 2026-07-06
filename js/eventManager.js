/**
 * ==========================================
 * Allen Ticket Professional
 * Module : Event Manager
 * Version : v0.5.4
 * ==========================================
 */

const EventManager = {

    storageKey: "events",

    currentKey: "currentEvent",

    /**
     * 取得所有活動
     */
    getAll() {

        return Storage.load(this.storageKey) || [];

    },

    /**
     * 儲存全部活動
     */
    saveAll(events) {

        return Storage.save(this.storageKey, events);

    },

    /**
     * 建立活動
     */
    create(data) {

        const events = this.getAll();

        const event = Utils.createEvent(data);

        events.push(event);

        this.saveAll(events);

        if (!this.getCurrent()) {

            this.setCurrent(event.id);

        }

        return event;

    },

    /**
     * 取得指定活動
     */
    get(id) {

        return this.getAll().find(
            event => event.id === id
        ) || null;

    },

    /**
     * 是否存在
     */
    exists(id) {

        return this.get(id) !== null;

    },

    /**
     * 更新活動
     */
    update(id, newData) {

        const events = this.getAll();

        const index = events.findIndex(
            event => event.id === id
        );

        if (index === -1) {

            return false;

        }

        events[index] = {

            ...events[index],

            ...newData

        };

        this.saveAll(events);

        return true;

    },

    /**
     * 刪除活動
     */
    delete(id) {

        const events = this.getAll().filter(
            event => event.id !== id
        );

        this.saveAll(events);

        if (Storage.load(this.currentKey) === id) {

            if (events.length > 0) {

                this.setCurrent(events[0].id);

            } else {

                Storage.remove(this.currentKey);

            }

        }

    },

    /**
     * 收藏切換
     */
    toggleFavorite(id) {

        const event = this.get(id);

        if (!event) {

            return false;

        }

        return this.update(id, {

            favorite: !event.favorite

        });

    },

    /**
     * 設定目前活動
     */
    setCurrent(id) {

        Storage.save(this.currentKey, id);

    },

    /**
     * 取得目前活動
     */
    getCurrent() {

        const id = Storage.load(this.currentKey);

        if (!id) {

            return null;

        }

        return this.get(id);

    }

};