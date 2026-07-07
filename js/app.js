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

        // 關閉 Modal
        const closeModalButton = document.getElementById("closeModalButton");

        if (closeModalButton) {

            closeModalButton.addEventListener("click", () => {

                UI.closeModal();

                UI.clearForm();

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

        const name = document.getElementById("eventName").value.trim();

        const site = document.getElementById("ticketSite").value;

        const date = document.getElementById("eventDate").value;

        const time = document.getElementById("eventTime").value;

        if (!name || !site || !date || !time) {

            alert("請填寫完整活動資訊");

            return;

        }

        const event = {

            name,

            site,

            date,

            time

        };

        EventManager.create(event);

        UI.renderEventList();

        UI.renderSummary();

        UI.renderStatus("✅ 已建立活動：" + name);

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