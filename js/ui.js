/**
 * ==========================================
 * Allen Ticket Professional
 * Version : v0.6 DP1
 * Sprint : Event List Engine
 * File : ui.js
 * ==========================================
 */

const UI = {

    /**
     * 初始化
     */
    init() {

        this.renderEventList();
        this.renderSummary();

    },

    /**
     * 渲染活動列表
     */
    renderEventList() {

        const container = document.getElementById("eventList");

        if (!container) return;

        const events = EventManager.getAll();

        if (events.length === 0) {

            container.innerHTML = `
                <p class="empty">
                    尚未建立任何活動
                </p>
            `;

            return;

        }

        container.innerHTML = "";

        events.forEach(event => {

            const item = document.createElement("div");

            item.className = "eventItem";

            item.dataset.id = event.id;

            item.innerHTML = `
                <strong>${event.name}</strong><br>
                <small>${event.site}</small><br>
                <small>${event.date} ${event.time}</small>
            `;

            item.addEventListener("click", () => {

                EventManager.setCurrent(event.id);

                this.renderSummary();

            });

            container.appendChild(item);

        });

    },

    /**
     * 更新活動摘要
     */
    renderSummary() {

        const event = EventManager.getCurrent();

        document.getElementById("summaryName").textContent =
            event ? event.name : "-";

        document.getElementById("summarySite").textContent =
            event ? event.site : "-";

        document.getElementById("summaryDate").textContent =
            event ? event.date : "-";

        document.getElementById("summaryTime").textContent =
            event ? event.time : "-";

    },

    /**
     * 更新狀態
     */
    renderStatus(message) {

        const status = document.getElementById("status");

        if (!status) return;

        status.textContent = message;

    },

    /**
     * 顯示 Modal
     */
    openModal() {

        const modal = document.getElementById("eventModal");

        if (!modal) return;

        modal.classList.remove("hidden");

    },

    /**
     * 關閉 Modal
     */
    closeModal() {

        const modal = document.getElementById("eventModal");

        if (!modal) return;

        modal.classList.add("hidden");

    },

    /**
     * 清空表單
     */
    clearForm() {

        document.getElementById("eventName").value = "";

        document.getElementById("ticketSite").selectedIndex = 0;

        document.getElementById("eventDate").value = "";

        document.getElementById("eventTime").value = "";

    }

};