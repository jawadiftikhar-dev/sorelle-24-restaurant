// =========================================================================
// Page-level interactions
// Loaded only on the pages that need it. Every block is guarded by the
// presence of its root element, so the file stays safe everywhere.
// =========================================================================

(function () {
    "use strict";

    // ---------------------------------------------------------------------
    // Menu page - filter the acts of the menu
    // ---------------------------------------------------------------------
    const menuFilters = document.querySelectorAll(".js-menu-filter");
    if (menuFilters.length) {
        const menuSections = document.querySelectorAll("[data-menu-category]");
        const emptyState = document.getElementById("menuEmpty");

        menuFilters.forEach((button) => {
            button.addEventListener("click", () => {
                const filter = button.dataset.filter;

                menuFilters.forEach((b) => b.setAttribute("aria-pressed", "false"));
                button.setAttribute("aria-pressed", "true");

                let visible = 0;
                menuSections.forEach((section) => {
                    const show = filter === "all" || section.dataset.menuCategory === filter;
                    section.hidden = !show;
                    if (show) visible += 1;
                });

                if (emptyState) emptyState.classList.toggle("show", visible === 0);
            });
        });
    }

    // ---------------------------------------------------------------------
    // Journal page - filter stories
    // ---------------------------------------------------------------------
    const journalFilters = document.querySelectorAll(".js-journal-filter");
    if (journalFilters.length) {
        const entries = document.querySelectorAll("[data-journal-category]");
        const emptyState = document.getElementById("journalEmpty");

        journalFilters.forEach((button) => {
            button.addEventListener("click", () => {
                const filter = button.dataset.filter;

                journalFilters.forEach((b) => b.setAttribute("aria-pressed", "false"));
                button.setAttribute("aria-pressed", "true");

                let visible = 0;
                entries.forEach((entry) => {
                    const show = filter === "all" || entry.dataset.journalCategory === filter;
                    entry.hidden = !show;
                    if (show) visible += 1;
                });

                if (emptyState) emptyState.classList.toggle("show", visible === 0);
            });
        });
    }

    // ---------------------------------------------------------------------
    // Gallery page - lightbox
    // ---------------------------------------------------------------------
    const lightboxEl = document.getElementById("lightbox");
    if (lightboxEl && typeof bootstrap !== "undefined") {
        const lightbox = new bootstrap.Modal(lightboxEl);
        const lightboxImg = document.getElementById("lightboxImg");
        const lightboxCaption = document.getElementById("lightboxCaption");

        document.querySelectorAll(".gallery-tile").forEach((tile) => {
            tile.setAttribute("aria-label", `Open larger: ${tile.dataset.caption || "photo"}`);
            tile.addEventListener("keydown", (event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    tile.click();
                }
            });
            tile.addEventListener("click", () => {
                const img = tile.querySelector("img");
                if (!img) return;
                lightboxImg.src = img.currentSrc || img.src;
                lightboxImg.alt = img.alt || "";
                lightboxCaption.textContent = tile.dataset.caption || img.alt || "";
                lightbox.show();
            });
        });
    }

    // ---------------------------------------------------------------------
    // Gift card amounts - single choice
    // ---------------------------------------------------------------------
    const giftAmounts = document.querySelectorAll(".gift-amount");
    if (giftAmounts.length) {
        const giftSummary = document.getElementById("giftSummary");
        giftAmounts.forEach((amount) => {
            amount.addEventListener("click", () => {
                giftAmounts.forEach((a) => a.setAttribute("aria-pressed", "false"));
                amount.setAttribute("aria-pressed", "true");
                if (giftSummary) giftSummary.textContent = amount.dataset.amount;
            });
        });
    }

    // ---------------------------------------------------------------------
    // Reservation page - sensible date limits
    // ---------------------------------------------------------------------
    const reservationDate = document.getElementById("reserveDate");
    if (reservationDate) {
        const today = new Date();
        const iso = today.toISOString().split("T")[0];
        const max = new Date(today.getTime() + 90 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];
        reservationDate.min = iso;
        reservationDate.max = max;
        if (!reservationDate.value) reservationDate.value = iso;
    }

    // ---------------------------------------------------------------------
    // Contact page - front-end validation only
    // ---------------------------------------------------------------------
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        const contactStatus = document.getElementById("contactStatus");
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();
            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }
            if (contactStatus) {
                contactStatus.className = "form-status show ok";
                contactStatus.textContent =
                    "Thank you - your message is on its way to the house. We reply within one working day.";
            }
            contactForm.reset();
        });
    }
})();
