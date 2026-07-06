/**
 * ==========================================
 * Allen Ticket Professional
 * Module : Utils
 * Version : v0.5.3
 * Author : Allen
 * ==========================================
 */

const Utils = {

    /**
     * 產生唯一 ID
     */
    generateId(prefix = "evt") {

        const random = Math.random()
            .toString(36)
            .substring(2, 8);

        return `${prefix}_${Date.now()}_${random}`;

    },

    /**
     * 取得目前時間 (ISO 格式)
     */
    now() {

        return new Date().toISOString();

    },

    /**
     * 格式化日期
     */
    formatDate(dateString) {

        if (!dateString) return "";

        const date = new Date(dateString);

        return date.toLocaleDateString("zh-TW");

    },

    /**
     * 格式化日期時間
     */
    formatDateTime(dateString) {

        if (!dateString) return "";

        const date = new Date(dateString);

        return date.toLocaleString("zh-TW");

    },

    /**
     * 判斷是否為空值
     */
    isEmpty(value) {

        return value === null ||
               value === undefined ||
               value === "";

    },

    /**
     * 數字補零
     */
    pad(value) {

        return String(value).padStart(2, "0");

    },

    /**
     * 延遲 (Promise)
     */
    sleep(ms) {

        return new Promise(resolve => {

            setTimeout(resolve, ms);

        });

    },

    /**
     * 建立 Event 物件
     */
    createEvent({

        name,

        site,

        date,

        time

    }) {

        return {

            id: this.generateId(),

            name,

            site,

            date,

            time,

            favorite: false,

            status: "waiting",

            createdAt: this.now()

        };

    }

};