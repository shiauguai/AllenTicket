/**
 * ==========================================
 * Allen Ticket Professional
 * Version : v0.6 DP1
 * Sprint : Event List Engine
 * File : app.js
 * ==========================================
 */

const App = {

    /**
     * 初始化
     */
    init() {

        console.log("Allen Ticket Professional v0.6 DP1");

        this.bindEvents();

        UI.init();

        UI.renderStatus("System Ready");

    },

    /**
     * 綁定所有事件
     */
    bindEvents() {

        // 新增活動
        const addButton = document.getElementById("addEventButton");

        if (addButton) {

            addButton.addEventListener("click", () => {

                UI.openModal();

            });

        }

        // 取消
        const cancelButton = document.getElementById("cancelEventButton");

        if (cancelButton) {

            cancelButton.addEventListener("click", () => {

                UI.closeModal();

                UI.clearForm();

            });

        }

        // 建立活動
        const saveButton = document.getElementById("saveEventButton");

        if (saveButton) {

            saveButton.addEventListener("click", () => {

                this.createEvent();

            });

        }

    },

    /**
     * 建立活動
     */
    createEvent() {

        const event = {

            id: Date.now(),

            name: document.getElementById("eventName").value.trim(),

            site: document.getElementById("ticketSite").value,

            date: document.getElementById("eventDate").value,

            time: document.getElementById("eventTime").value

        };

        if (event.name === "") {

            alert("請輸入活動名稱");

            return;

        }

        EventManager.create(event);

        UI.renderEventList();

        UI.renderSummary();

        UI.renderStatus("✅ 已建立活動：" + event.name);

        UI.closeModal();

        UI.clearForm();

    }

};

/**
 * 啟動
 */
document.addEventListener("DOMContentLoaded", () => {

    App.init();

});