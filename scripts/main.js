        // =========================================================================
        // Main JS
        // =========================================================================

        (function () {
            "use strict";

            // ============== UNIFIED DATA MODEL ==============
            const dishes = [
                {
                    id: 1,
                    name: "Winter Black Truffle",
                    tag: "Signature",
                    pairing: "Château-Chalon Vin Jaune",
                    desc: "• Périgord • celery root •",
                    price: 68,
                    img: "./assets/images/photo-1592924357228-91a4daadcfea-w700.jpg",
                    rating: 4.9,
                    old: 75,
                },
                {
                    id: 2,
                    name: "Wild Scallop",
                    tag: "Marine",
                    pairing: "Mosel Riesling Auslese",
                    desc: "• crisp sea beans • yuzu splash •",
                    price: 52,
                    img: "./assets/images/photo-1598170845058-32b9d6a5da37-w700.jpg",
                    rating: 4.8,
                },
                {
                    id: 3,
                    name: "Aged Bresse Chicken",
                    tag: "Heritage",
                    pairing: "Arbois Pupillin Chardonnay",
                    desc: "• fresh wild morel • aged vin •",
                    price: 64,
                    img: "./assets/images/photo-1506084868230-bb9d95c24759-w700.jpg",
                    rating: 4.9,
                    old: 70,
                },
                {
                    id: 4,
                    name: "42-Month Comté",
                    tag: "Dairy",
                    pairing: "Vin Jaune d'Arbois",
                    desc: "• buckwheat honey • black winter •",
                    price: 38,
                    img: "./assets/images/photo-1587049352846-4a222e784d38-w700.jpg",
                    rating: 4.7,
                },
                {
                    id: 5,
                    name: "Line-Caught Turbot",
                    tag: "Marine",
                    pairing: "Grand Cru Chablis",
                    desc: "Brittany ports • tarragon oil •",
                    price: 72,
                    img: "./assets/images/photo-1467003909585-2f8a72700288-w700.jpg",
                    rating: 4.9,
                },
                {
                    id: 6,
                    name: "Venison Loin",
                    tag: "Game",
                    pairing: "Gevrey-Chambertin Burgundy",
                    desc: "• cracked juniper wood • roasted beet •",
                    price: 58,
                    img: "./assets/images/photo-1544025162-d76694265947-w700.jpg",
                    rating: 4.8,
                },
                {
                    id: 7,
                    name: "Chocolate & Black Garlic",
                    tag: "Dessert",
                    pairing: "Maury Vintage Rouge",
                    desc: "• organic Araguani • sea salt flakes •",
                    price: 26,
                    img: "./assets/images/photo-1551024601-bec78aea704b-w700.jpg",
                    rating: 4.6,
                },
                {
                    id: 8,
                    name: "Citrus & Bergamot Tart",
                    tag: "Dessert",
                    pairing: "Sauternes Premier Cru",
                    desc: "• Italian meringue • charred brûlée •",
                    price: 24,
                    img: "./assets/images/photo-1488477181946-6428a0291777-w700.jpg",
                    rating: 4.7,
                },
            ];

            const experiences = [
                {
                    name: "Classic Tasting",
                    price: 295,
                    desc: "14 courses + non-alcoholic pairing",
                },
                {
                    name: "Extended Tasting",
                    price: 365,
                    desc: "17 courses + wine flight",
                },
                {
                    name: "Chef’s Table",
                    price: 475,
                    desc: "19 courses + full experience",
                },
            ];

            const menuItems = {
                first: [
                    {
                        id: 201,
                        name: "Oyster & Apple",
                        price: 28,
                        desc: "Gillardeau oysters • green apple granite • lovage oil splash",
                        img: "./assets/images/photo-1553621042-f6e147245754-w300.jpg",
                    },
                    {
                        id: 202,
                        name: "Scallop Crudo",
                        price: 52,
                        desc: "Hand-dived deep scallops • wild sea beans • citrus yuzu kosho",
                        img: "./assets/images/photo-1599084993091-1cb5c0721cc6-w300.jpg",
                    },
                    {
                        id: 203,
                        name: "Foie Gras Torchon",
                        price: 46,
                        desc: "Sauternes cured • organic quince mostarda • brioche slice",
                        img: "./assets/images/photo-1546069901-ba9599a7e63c-w300.jpg",
                    },
                ],
                second: [
                    {
                        id: 204,
                        name: "Turbot & Artichoke",
                        price: 72,
                        desc: "Rich barigoule sauce • organic saffron threads • wild lemon thyme",
                        img: "./assets/images/photo-1467003909585-2f8a72700288-w300.jpg",
                    },
                    {
                        id: 205,
                        name: "Venison Loin",
                        price: 58,
                        desc: "Smoked juniper wood finish • red beets • celeriac reduction",
                        img: "./assets/images/photo-1544025162-d76694265947-w300.jpg",
                    },
                    {
                        id: 206,
                        name: "Bresse Chicken",
                        price: 64,
                        desc: "Fontainebleau morels • aged vin jaune broth • sweet tarragon",
                        img: "./assets/images/photo-1506084868230-bb9d95c24759-w300.jpg",
                    },
                ],
                dessert: [
                    {
                        id: 207,
                        name: "Chocolate Noir",
                        price: 26,
                        desc: "Araguani 72% chocolate mousse • black garlic hints • coarse sea salt",
                        img: "./assets/images/photo-1551024601-bec78aea704b-w300.jpg",
                    },
                    {
                        id: 208,
                        name: "Citrus Tart",
                        price: 24,
                        desc: "Delicate bergamot cream • yuzu zest • brûléed Italian meringue",
                        img: "./assets/images/photo-1488477181946-6428a0291777-w300.jpg",
                    },
                    {
                        id: 209,
                        name: "Cheese Course",
                        price: 32,
                        desc: "Comté aged 42 months • raw Roquefort • seasonal pear compote",
                        img: "./assets/images/photo-1587049352846-4a222e784d38-w300.jpg",
                    },
                ],
                wine: [
                    {
                        id: 210,
                        name: "Classic Pairing",
                        price: 165,
                        desc: "6 premium glasses curated from the Jura to Burgundy regions",
                        img: "./assets/images/photo-1510812431401-41d2bd2722f3-w300.jpg",
                    },
                    {
                        id: 211,
                        name: "Rare Pairing",
                        price: 245,
                        desc: "8 highly unique reserve labels hand-plucked from our historical cellar",
                        img: "./assets/images/photo-1506368083636-6defb67639a7-w300.jpg",
                    },
                    {
                        id: 212,
                        name: "Non-Alcoholic Flow",
                        price: 95,
                        desc: "Tasting flow of 6 delicate home-brewed herbal infusions & ferments",
                        img: "./assets/images/photo-1551024709-8f23befc6f87-w300.jpg",
                    },
                ],
            };

            const faqs = [
                {
                    q: "Do you accommodate dietary restrictions?",
                    a: "Yes. With 48 hours notice we can adapt the menu for vegetarian, pescatarian, gluten-free, and most common allergies.",
                },
                {
                    q: "Is there a dress code?",
                    a: "Smart casual. We welcome you comfortable but respectful of the dining space.",
                },
                {
                    q: "Can I bring my own wine?",
                    a: "We do not allow outside wine. Our private list is carefully curated and shifts weekly.",
                },
                {
                    q: "What is the cancellation policy?",
                    a: "Cancellations within 48 hours are charged €150 per person. No-shows are charged the full menu price.",
                },
                {
                    q: "Is the restaurant accessible?",
                    a: "Yes - step-free entrance, an accessible restroom, and lift access to the Salon Privé. Mention it when booking and we will prepare the table.",
                },
                {
                    q: "Can I buy a gift card?",
                    a: "Gift cards are available in several amounts through our experiences page and can be redeemed for menus, wine pairings, or private dining.",
                },
            ];

            // ============== CART STORAGE (SHARED ACROSS PAGES) ==============
            // One cart for the whole site so a selection made on the menu page
            // is still there when the guest reaches the reservation page.
            const cartStorageKey = "sorelle24_cart_v1";

            // ============== SECURE HTML SANITIZATION LAYER (XSS SHIELD) ==============
            const escapeHTML = (str) => {
                if (typeof str !== 'string') return str;
                const unescaped = str
                    .replace(/&/g, '&')
                    .replace(/&lt;/g, '<')
                    .replace(/&gt;/g, '>')
                    .replace(/&quot;/g, '"')
                    .replace(/&#39;/g, "'");
                return unescaped.replace(/[&<>'"]/g, (tag) => {
                    const escapeMap = {
                        '&': '&',
                        '<': '&lt;',
                        '>': '&gt;',
                        "'": '&#39;',
                        '"': '&quot;'
                    };
                    return escapeMap[tag] || tag;
                });
            };

            // ============== CENTRALIZED SYSTEM DATA REGISTRY ==============
            const Registry = {
                store: new Map(),
                initialize() {
                    dishes.forEach(item => this.store.set(item.id, { ...item }));
                    experiences.forEach((item, index) => {
                        const calculatedId = 100 + index;
                        this.store.set(calculatedId, {
                            id: calculatedId,
                            name: item.name,
                            price: item.price,
                            desc: item.desc,
                            img: "./assets/images/photo-1559339352-11d035aa65de-w150.jpg"
                        });
                    });
                    Object.values(menuItems).flat().forEach(item => this.store.set(item.id, { ...item }));
                },
                get(id) {
                    return this.store.get(id) || null;
                }
            };

            // ============== TRANSACTIONAL STATE MANAGEMENT ==============
            const StateManager = {
                state: {
                    cart: {},
                    selectedTable: "window"
                },
                initialize() {
                    try {
                        const storedData = localStorage.getItem(cartStorageKey);
                        const parsed = storedData ? JSON.parse(storedData) : {};
                        this.state.cart = parsed && typeof parsed === "object" ? parsed : {};
                    } catch (err) {
                        console.warn("Storage integration restricted. Safe fallback state in memory activated.", err);
                        this.state.cart = {};
                    }
                },
                getCart() {
                    return this.state.cart;
                },
                getSelectedTable() {
                    return this.state.selectedTable;
                },
                setSelectedTable(tableType) {
                    this.state.selectedTable = tableType;
                    this.commit();
                },
                setCartQuantity(id, qty) {
                    if (qty <= 0) {
                        delete this.state.cart[id];
                    } else {
                        this.state.cart[id] = qty;
                    }
                    this.commit();
                },
                addToCart(id) {
                    this.state.cart[id] = (this.state.cart[id] || 0) + 1;
                    this.commit();
                },
                removeFromCart(id) {
                    delete this.state.cart[id];
                    this.commit();
                },
                clearCart() {
                    this.state.cart = {};
                    this.commit();
                },
                commit() {
                    try {
                        localStorage.setItem(cartStorageKey, JSON.stringify(this.state.cart));
                    } catch (err) {
                        console.error("Critical state serialization failure:", err);
                    }
                    Atelier.updateAllUI();
                }
            };

            // ============== BASE DATA PROVIDER INTERFACE ==============
            function getItemData(id) {
                return Registry.get(id);
            }

            // ============== CORE SYSTEM COORDINATOR (Atelier Namespace) ==============
            const Atelier = {
                // Render Signature Dishes Grid
                renderDishes() {
                    const container = document.getElementById("dishesGrid");
                    if (!container) return;

                    container.innerHTML = dishes
                        .slice(0, 4)
                        .map(
                            (dish) => `
                        <div class="col-12 col-sm-6 col-lg-3 mb-4">
                            <div class="editorial-dish-card reveal">
                                <div class="editorial-img-container">
                                    <span class="editorial-tag">${escapeHTML(dish.tag)}</span>
                                    <img src="${dish.img}" class="editorial-dish-img" alt="${escapeHTML(dish.name)}" loading="lazy" decoding="async">
                                </div>
                                <div class="editorial-body">
                                    <h3 class="editorial-title">${escapeHTML(dish.name)}</h3>
                                    <p class="editorial-desc">${escapeHTML(dish.desc)}</p>
                                    <div class="editorial-meta">
                                        <i class="bi bi-compass" aria-hidden="true"></i>• ${escapeHTML(dish.pairing)}
                                    </div>
                                    <div class="editorial-action-bar">
                                        <span class="editorial-price">€${dish.price}</span>
                                        <button class="editorial-add-btn add-to-bag" type="button" data-id="${dish.id}" aria-label="Add ${escapeHTML(dish.name)} to your reservation">
                                            <i class="bi bi-bag-plus" aria-hidden="true"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `
                        )
                        .join("");
                },

                // Event-Delegated Cart Addition Handler
                handleItemAddition(id, element) {
                    StateManager.addToCart(id);
                    const item = getItemData(id);
                    const name = item ? item.name : "Item";
                    showToast(`${name} added`);

                    if (element) {
                        let targetButton = element;
                        if (element.tagName === "I") {
                            targetButton = element.parentElement;
                        }
                        const icon = targetButton.querySelector("i");
                        if (icon) {
                            icon.className = "bi bi-check-lg";
                            targetButton.classList.add("added");
                            targetButton.style.pointerEvents = "none";

                            setTimeout(() => {
                                icon.className = "bi bi-bag-plus";
                                targetButton.classList.remove("added");
                                targetButton.style.pointerEvents = "auto";
                            }, 1000);
                        }
                    }
                },

                // Render Current Menu Panel Category
                renderMenu(category) {
                    const container = document.getElementById("menuContent");
                    if (!container) return;
                    const items = menuItems[category] || [];

                    container.innerHTML = items
                        .map(
                            (item) => `
                        <div class="menu-item-row">
                            <div class="menu-item-img-wrapper">
                                <img src="${item.img}" alt="${escapeHTML(item.name)}" loading="lazy" decoding="async">
                            </div>
                            <div class="menu-item-details">
                                <div class="menu-item-head">
                                    <div class="menu-item-name">${escapeHTML(item.name)}</div>
                                    <div class="menu-item-price">€${item.price}</div>
                                </div>
                                <div class="menu-item-desc">${escapeHTML(item.desc)}</div>
                            </div>
                            <div class="menu-item-action">
                                <button class="menu-add-btn btn-menu-add" type="button" data-id="${item.id}" aria-label="Add ${escapeHTML(item.name)} to your reservation bag">
                                    <i class="bi bi-bag-plus" aria-hidden="true"></i>
                                </button>
                            </div>
                        </div>
                    `
                        )
                        .join("");
                },

                // Render Cart Details inside Offcanvas Body
                updateCartOffcanvas() {
                    const body = document.getElementById("cartOffcanvasBody");
                    const footer = document.getElementById("cartOffcanvasFooter");
                    const totalEl = document.getElementById("cartTotal");
                    if (!body || !footer || !totalEl) return;

                    const cart = StateManager.getCart();
                    const entries = Object.entries(cart);

                    if (entries.length === 0) {
                        body.innerHTML = `
                    <div class="text-center py-5 text-muted">
                        <i class="bi bi-bag fs-1 d-block mb-3"></i>Your selections are empty
                    </div>
                `;
                        footer.style.display = "none";
                        return;
                    }

                    let html = "";
                    let total = 0;

                    entries.forEach(([idString, qty]) => {
                        const id = parseInt(idString, 10);
                        const item = getItemData(id);

                        if (item) {
                            const itemCost = item.price * qty;
                            total += itemCost;
                            html += `
                        <div class="d-flex gap-3 py-3 border-bottom">
                            <img src="${item.img || "./assets/images/photo-1559339352-11d035aa65de-w150.jpg"}" width="68" height="68" style="border-radius:10px;object-fit:cover" alt="${escapeHTML(item.name)}" loading="lazy" decoding="async">
                            <div class="flex-grow-1">
                                <div class="fw-semibold">${escapeHTML(item.name)}</div>
                                <div class="small text-muted">€${item.price} × ${qty}</div>
                                <div class="mt-2 d-flex align-items-center gap-1">
                                    <button class="btn btn-sm btn-light border py-0 px-2 btn-qty-decrement" data-id="${id}">−</button>
                                    <span class="px-2 small">${qty}</span>
                                    <button class="btn btn-sm btn-light border py-0 px-2 btn-qty-increment" data-id="${id}">+</button>
                                    <button class="btn btn-sm text-danger ms-3 btn-item-remove" data-id="${id}"><i class="bi bi-trash"></i></button>
                                </div>
                            </div>
                            <div class="text-end">
                                <div class="text-sage fw-semibold">€${itemCost}</div>
                            </div>
                        </div>
                    `;
                        }
                    });

                    body.innerHTML = html;
                    totalEl.textContent = `€${total}`;
                    footer.style.display = "block";
                },

                // Update Live Reservation Ticket Preview (Receipt Layout)
                updateReservePreview() {
                    const empty = document.getElementById("reserveCartEmpty");
                    const content = document.getElementById("reserveCartContent");
                    if (!empty || !content) return;

                    const cart = StateManager.getCart();
                    const entries = Object.entries(cart);

                    if (entries.length === 0) {
                        empty.style.display = "block";
                        content.style.display = "none";
                        return;
                    }

                    empty.style.display = "none";
                    content.style.display = "block";

                    let html = "";
                    let total = 0;

                    entries.forEach(([idString, qty]) => {
                        const id = parseInt(idString, 10);
                        const item = getItemData(id);

                        if (item) {
                            const lineCost = item.price * qty;
                            total += lineCost;
                            html += `
                        <div class="receipt-item-line">
                            <div>
                                <span class="qty">${qty}x</span>
                                <span>${escapeHTML(item.name)}</span>
                                <button class="remove-inline btn-receipt-remove" data-id="${id}" title="Remove item">Remove</button>
                            </div>
                            <span class="fw-semibold">€${lineCost}</span>
                        </div>
                    `;
                        }
                    });

                    content.innerHTML = `
                ${html}
                <div class="receipt-total-line">
                    <span>Grand Total</span>
                    <span>€${total}</span>
                </div>
                <div class="text-muted text-center mt-3" style="font-size:0.72rem;">
                    <i class="bi bi-shield-check me-1 text-sage"></i> Connected to reservation checkout
                </div>
            `;
                },

                // Master UI Synchronization Function
                updateAllUI() {
                    const cart = StateManager.getCart();
                    const totalQuantity = Object.values(cart).reduce((accum, val) => accum + val, 0);
                    const badge = document.getElementById("cartBadge");

                    if (badge) {
                        badge.textContent = totalQuantity;
                        badge.style.display = totalQuantity > 0 ? "flex" : "none";
                        const cartButton = badge.closest(".cart-btn");
                        if (cartButton) {
                            cartButton.setAttribute(
                                "aria-label",
                                totalQuantity > 0
                                    ? `Open your selections, ${totalQuantity} item${totalQuantity === 1 ? "" : "s"}`
                                    : "Open your selections"
                            );
                        }
                    }

                    this.updateCartOffcanvas();
                    this.updateReservePreview();
                }
            };

            // ============== ACTION FLOW DELEGATOR (Event Listeners Setup) ==============
            const ActionDelegator = {
                initialize() {
                    // General Event Delegation for Interactive Components
                    document.addEventListener("click", (e) => {
                        // 1. Signature Dish - Add Button
                        const btnAddDish = e.target.closest(".add-to-bag");
                        if (btnAddDish) {
                            const id = parseInt(btnAddDish.dataset.id, 10);
                            Atelier.handleItemAddition(id, btnAddDish);
                            return;
                        }

                        // 2. Menu Explorer Card - Add Button
                        const btnAddMenu = e.target.closest(".btn-menu-add");
                        if (btnAddMenu) {
                            const id = parseInt(btnAddMenu.dataset.id, 10);
                            Atelier.handleItemAddition(id, btnAddMenu);
                            return;
                        }

                        // 3. Carousel Special Item - Add Button
                        const btnAddSpec = e.target.closest(".btn-spec-add");
                        if (btnAddSpec) {
                            const id = parseInt(btnAddSpec.dataset.id, 10);
                            Atelier.handleItemAddition(id, btnAddSpec);
                            return;
                        }

                        // 4. Offcanvas Decr Qty Button
                        const btnDecr = e.target.closest(".btn-qty-decrement");
                        if (btnDecr) {
                            const id = parseInt(btnDecr.dataset.id, 10);
                            const currentQty = StateManager.getCart()[id] || 0;
                            StateManager.setCartQuantity(id, currentQty - 1);
                            return;
                        }

                        // 5. Offcanvas Incr Qty Button
                        const btnIncr = e.target.closest(".btn-qty-increment");
                        if (btnIncr) {
                            const id = parseInt(btnIncr.dataset.id, 10);
                            const currentQty = StateManager.getCart()[id] || 0;
                            StateManager.setCartQuantity(id, currentQty + 1);
                            return;
                        }

                        // 6. Offcanvas Row Trash Button
                        const btnTrash = e.target.closest(".btn-item-remove");
                        if (btnTrash) {
                            const id = parseInt(btnTrash.dataset.id, 10);
                            StateManager.removeFromCart(id);
                            return;
                        }

                        // 7. Live Preview (Receipt) Inline Remove Button
                        const btnReceiptRemove = e.target.closest(".btn-receipt-remove");
                        if (btnReceiptRemove) {
                            const id = parseInt(btnReceiptRemove.dataset.id, 10);
                            StateManager.removeFromCart(id);
                        }
                    });
                }
            };

            // ============== USER INTERACTIONS & WIDGET SETUP ==============

            function addExperience(index) {
                const exp = experiences[index];
                if (!exp) return;
                const calculatedId = 100 + index;
                StateManager.addToCart(calculatedId);
                showToast(`${exp.name} added`);

                const reservationSection = document.getElementById("reserve");
                if (reservationSection) {
                    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
                    reservationSection.scrollIntoView({ behavior });
                }
            }

            function setupMenuTabs() {
                const tabs = document.getElementById("menuTabs");
                if (!tabs) return;

                const tabEls = Array.from(tabs.querySelectorAll(".menu-tab"));
                const panel = document.getElementById("menuContent");

                const activate = (tab) => {
                    tabEls.forEach((t) => {
                        t.classList.remove("active");
                        t.setAttribute("aria-selected", "false");
                        t.tabIndex = -1;
                    });
                    tab.classList.add("active");
                    tab.setAttribute("aria-selected", "true");
                    tab.tabIndex = 0;
                    if (panel && tab.id) panel.setAttribute("aria-labelledby", tab.id);
                    Atelier.renderMenu(tab.dataset.category);
                };

                tabEls.forEach((tab, index) => {
                    tab.addEventListener("click", () => activate(tab));
                    tab.addEventListener("keydown", (event) => {
                        let next = null;
                        if (event.key === "ArrowRight") next = tabEls[(index + 1) % tabEls.length];
                        if (event.key === "ArrowLeft") next = tabEls[(index - 1 + tabEls.length) % tabEls.length];
                        if (event.key === "Home") next = tabEls[0];
                        if (event.key === "End") next = tabEls[tabEls.length - 1];
                        if (next) {
                            event.preventDefault();
                            next.focus();
                            activate(next);
                        }
                    });
                });

                Atelier.renderMenu("first");
            }

            function setupCategorySpotlight() {
                document.querySelectorAll(".cat-card").forEach((card) => {
                    card.addEventListener("click", () => {
                        const filter = card.dataset.filter;
                        let category = "first";

                        if (filter === "starters") category = "first";
                        else if (filter === "mains") category = "second";
                        else if (filter === "desserts") category = "dessert";
                        else if (filter === "drinks") category = "wine";

                        const tab = document.querySelector(`.menu-tab[data-category="${category}"]`);
                        if (tab) {
                            document.querySelectorAll(".menu-tab").forEach((t) => t.classList.remove("active"));
                            tab.classList.add("active");
                            Atelier.renderMenu(category);
                        }
                    });
                });
            }

            function setupTableSelector() {
                const selector = document.getElementById("tableSelector");
                if (!selector) return;

                selector.querySelectorAll(".table-option").forEach((opt) => {
                    opt.addEventListener("click", () => {
                        selector.querySelectorAll(".table-option").forEach((o) => {
                            o.classList.remove("active");
                            o.setAttribute("aria-pressed", "false");
                        });
                        opt.classList.add("active");
                        opt.setAttribute("aria-pressed", "true");
                        StateManager.setSelectedTable(opt.dataset.table);
                    });
                });
            }

            function renderFAQ() {
                const container = document.getElementById("faqContainer");
                if (!container) return;

                container.innerHTML = faqs
                    .map(
                        (faq) => `
                    <details class="faq-item">
                        <summary class="faq-btn">
                            ${escapeHTML(faq.q)}
                            <i class="bi bi-plus-lg" aria-hidden="true"></i>
                        </summary>
                        <div class="faq-body">
                            <p class="p-3 pt-0 text-muted mb-0">${escapeHTML(faq.a)}</p>
                        </div>
                    </details>
                `
                    )
                    .join("");
            }

            function showToast(message) {
                const container = document.createElement("div");
                container.className = "position-fixed bottom-0 end-0 p-3";
                container.style.zIndex = "1090";
                container.innerHTML = `
            <div class="toast-custom" role="status">
                <i class="bi bi-check-circle-fill" aria-hidden="true"></i>
                <span>${escapeHTML(message)}</span>
            </div>
        `;
                document.body.appendChild(container);

                setTimeout(() => {
                    container.style.transition = "opacity 0.3s ease, transform 0.3s ease";
                    container.style.opacity = "0";
                    setTimeout(() => container.remove(), 300);
                }, 2200);
            }

            function playSound() {
                const buttons = document.querySelectorAll(".sound-card");
                buttons.forEach((b) => (b.style.borderColor = "var(--sage)"));
                showToast("Playing current atmospheric soundscape (demo)");

                setTimeout(() => {
                    buttons.forEach((b) => (b.style.borderColor = "var(--line)"));
                }, 4200);
            }

            function setupSearch() {
                const input = document.getElementById("searchInput");
                const results = document.getElementById("searchResults");
                const hint = document.getElementById("searchHint");
                if (!input || !results) return;

                const offcanvasEl = document.getElementById("searchOffcanvas");

                // Pages first, then every dish and menu item in the registry.
                const pageIndex = [
                    { title: "Home", type: "Page", url: "index.html", keywords: "restaurant paris tasting house michelin" },
                    { title: "About the house", type: "Page", url: "about.html", keywords: "story chef team philosophy garden producers press careers" },
                    { title: "Menu", type: "Page", url: "menu.html", keywords: "menu dishes courses wine pairing cellar drinks" },
                    { title: "Experiences", type: "Page", url: "experiences.html", keywords: "tasting journeys private dining masterclass gift cards" },
                    { title: "Gallery", type: "Page", url: "gallery.html", keywords: "space interior photos room architecture" },
                    { title: "Journal", type: "Page", url: "journal.html", keywords: "stories technique producers wine" },
                    { title: "Reserve", type: "Page", url: "reserve.html", keywords: "booking reservation table seats" },
                    { title: "Contact", type: "Page", url: "contact.html", keywords: "address phone email map hours faq" },
                ];

                const itemIndex = [];
                dishes.forEach((dish) => itemIndex.push({
                    title: dish.name,
                    type: "Dish",
                    url: "menu.html",
                    keywords: `${dish.tag} ${dish.pairing} ${dish.desc}`,
                }));
                Object.values(menuItems).flat().forEach((item) => itemIndex.push({
                    title: item.name,
                    type: "Menu",
                    url: "menu.html",
                    keywords: item.desc,
                }));

                const index = pageIndex.concat(itemIndex);

                const closeSearch = () => {
                    if (offcanvasEl && typeof bootstrap !== "undefined") {
                        const instance = bootstrap.Offcanvas.getInstance(offcanvasEl) || new bootstrap.Offcanvas(offcanvasEl);
                        instance.hide();
                    }
                };

                const render = () => {
                    const term = input.value.toLowerCase().trim();
                    results.innerHTML = "";
                    if (hint) hint.hidden = Boolean(term);
                    if (!term) return;

                    const matches = index
                        .filter((entry) => `${entry.title} ${entry.keywords}`.toLowerCase().includes(term))
                        .slice(0, 8);

                    if (matches.length === 0) {
                        const empty = document.createElement("div");
                        empty.className = "search-empty";
                        empty.textContent = `No results for “${input.value}”. Try “truffle”, “wine” or “reserve”.`;
                        results.appendChild(empty);
                        return;
                    }

                    matches.forEach((match) => {
                        const link = document.createElement("a");
                        link.className = "search-result";
                        link.href = match.url;
                        link.innerHTML = `<span>${escapeHTML(match.title)}</span><span class="type">${escapeHTML(match.type)}</span>`;
                        link.addEventListener("click", closeSearch);
                        results.appendChild(link);
                    });
                };

                let searchTimer;
                input.addEventListener("input", () => {
                    clearTimeout(searchTimer);
                    searchTimer = setTimeout(render, 140);
                });

                input.addEventListener("keydown", (event) => {
                    if (event.key === "Enter") {
                        event.preventDefault();
                        const first = results.querySelector(".search-result");
                        if (first) first.click();
                    }
                    if (event.key === "ArrowDown") {
                        event.preventDefault();
                        const first = results.querySelector(".search-result");
                        if (first) first.focus();
                    }
                });

                if (offcanvasEl) {
                    offcanvasEl.addEventListener("shown.bs.offcanvas", () => {
                        input.focus();
                        input.select();
                    });
                    offcanvasEl.addEventListener("hidden.bs.offcanvas", () => {
                        input.value = "";
                        render();
                    });
                }
            }

            function setupNavbar() {
                const navbar = document.getElementById("navbar");
                const toTop = document.getElementById("toTop");
                const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

                window.addEventListener("scroll", () => {
                    if (navbar) {
                        navbar.classList.toggle("scrolled", window.scrollY > 40);
                    }
                    if (toTop) {
                        toTop.classList.toggle("show", window.scrollY > 400);
                    }
                }, { passive: true });

                if (toTop) {
                    toTop.addEventListener("click", () => {
                        window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
                    });
                }
            }

            function setupReveal() {
                const observer = new IntersectionObserver(
                    (entries) => {
                        entries.forEach((entry) => {
                            if (entry.isIntersecting) {
                                entry.target.classList.add("in");
                                observer.unobserve(entry.target);
                            }
                        });
                    },
                    { threshold: 0.12 }
                );

                document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
            }

            function setupCounters() {
                const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                const observer = new IntersectionObserver(
                    (entries) => {
                        entries.forEach((entry) => {
                            if (!entry.isIntersecting) return;
                            const element = entry.target;
                            const finalVal = parseInt(element.dataset.target, 10);
                            const formatFinal = finalVal.toLocaleString() + (finalVal >= 1000 ? "+" : "");

                            if (reducedMotion) {
                                element.textContent = formatFinal;
                                observer.unobserve(element);
                                return;
                            }

                            let currentVal = 0;
                            const stepValue = finalVal / 80;

                            const animationFrame = () => {
                                currentVal += stepValue;
                                if (currentVal < finalVal) {
                                    element.textContent = Math.floor(currentVal).toLocaleString();
                                    requestAnimationFrame(animationFrame);
                                } else {
                                    element.textContent = formatFinal;
                                }
                            };

                            animationFrame();
                            observer.unobserve(element);
                        });
                    },
                    { threshold: 0.5 }
                );

                document.querySelectorAll(".counter").forEach((c) => observer.observe(c));
            }

            function setupSpecialsSlider() {
                const inner = document.getElementById("specInner");
                if (!inner) return;
                const selections = dishes.slice(0, 8);

                const slidesCount = () => {
                    if (window.innerWidth < 576) return 1;
                    if (window.innerWidth < 992) return 2;
                    return 3;
                };

                let lastSlidesCount = 0;

                function rebuildSlider() {
                    const currentCount = slidesCount();
                    if (currentCount === lastSlidesCount) return;
                    lastSlidesCount = currentCount;

                    let markup = "";
                    for (let i = 0; i < selections.length; i += currentCount) {
                        const chunk = selections.slice(i, i + currentCount);
                        const activeClass = i === 0 ? "active" : "";

                        markup += `<div class="carousel-item ${activeClass}"><div class="row">`;

                        chunk.forEach((item) => {
                            const originalPriceMarkup = item.old
                                ? `<s class="text-muted small me-2">€${item.old}</s>`
                                : "";
                            markup += `
                        <div class="col-12 col-sm-${12 / currentCount}">
                            <div class="spec-mini">
                                <img src="${item.img}" alt="${escapeHTML(item.name)}" loading="lazy" decoding="async">
                                <div class="flex-grow-1">
                                    <div class="rate"><i class="bi bi-star-fill"></i> ${item.rating.toFixed(1)}</div>
                                    <h3>${escapeHTML(item.name)}</h3>
                                    <div class="d-flex align-items-center justify-content-between mt-1">
                                        <span class="price">${originalPriceMarkup}<strong>€${item.price}</strong></span>
                                        <button class="add-btn btn-spec-add" type="button" data-id="${item.id}" aria-label="Add ${escapeHTML(item.name)} to your reservation"><i class="bi bi-bag-plus" aria-hidden="true"></i></button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `;
                        });

                        markup += `</div></div>`;
                    }
                    inner.innerHTML = markup;
                }

                rebuildSlider();
                let resizeDebounce;
                window.addEventListener("resize", () => {
                    clearTimeout(resizeDebounce);
                    resizeDebounce = setTimeout(rebuildSlider, 150);
                });
            }

            // ============== NEWSLETTER SIGNUP ==============
            const newsForm = document.getElementById("newsForm");
            const newsMsg = document.getElementById("newsMsg");
            if (newsForm && newsMsg) {
                newsForm.addEventListener("submit", (event) => {
                    event.preventDefault();
                    if (!newsForm.checkValidity()) {
                        newsForm.reportValidity();
                        return;
                    }
                    newsMsg.classList.remove("d-none");
                    newsForm.reset();
                    setTimeout(() => newsMsg.classList.add("d-none"), 6000);
                });
            }

            // ============== DYNAMIC COLLAPSER ON NAVIGATION LINKS CLICK ==============
            document.querySelectorAll("#navMenu .nav-link").forEach((link) => {
                link.addEventListener("click", () => {
                    const collapser = document.getElementById("navMenu");
                    if (collapser && typeof bootstrap !== 'undefined') {
                        const instance = bootstrap.Collapse.getInstance(collapser);
                        if (instance) instance.hide();
                    }
                });
            });

            // ============== REACTION TO SHORTCUT KEYBOARD TRIGGERS ==============
            document.addEventListener("keydown", (e) => {
                if (e.key === "/" && document.activeElement.tagName === "BODY") {
                    e.preventDefault();
                    const searchElement = document.getElementById("searchOffcanvas");
                    if (searchElement && typeof bootstrap !== 'undefined') {
                        const instance = new bootstrap.Offcanvas(searchElement);
                        instance.show();
                    }
                }
            });

            // ============== RESERVATION REQUEST (DEMO FLOW) ==============
            // Front-end only: connect this handler to your booking engine or
            // form service before going live.
            const reservationForm = document.getElementById("reserveForm");
            if (reservationForm) {
                const status = document.getElementById("reserveStatus");
                const submitButton = reservationForm.querySelector('button[type="submit"]');

                reservationForm.addEventListener("submit", async (event) => {
                    event.preventDefault();
                    if (!reservationForm.checkValidity()) {
                        reservationForm.reportValidity();
                        return;
                    }

                    const originalLabel = submitButton ? submitButton.innerHTML : "";
                    if (submitButton) {
                        submitButton.disabled = true;
                        submitButton.innerHTML =
                            '<span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>Sending request…';
                    }
                    if (status) status.className = "form-status";

                    // Simulated network latency - replace with your API call.
                    await new Promise((resolve) => setTimeout(resolve, 900));

                    if (submitButton) {
                        submitButton.disabled = false;
                        submitButton.innerHTML = originalLabel;
                    }
                    if (status) {
                        status.className = "form-status show ok";
                        status.textContent =
                            "Thank you - your request is with our booking desk. We reply within 90 minutes during opening hours.";
                    } else {
                        showToast("Reservation request sent. We will confirm shortly.");
                    }

                    StateManager.clearCart();
                    reservationForm.reset();
                    document.querySelectorAll("#tableSelector .table-option").forEach((option, index) => {
                        option.classList.toggle("active", index === 0);
                        option.setAttribute("aria-pressed", index === 0 ? "true" : "false");
                    });
                });
            }

            // ============== ATELIER INITIALIZATION GATEWAY ==============
            function init() {
                Registry.initialize();
                StateManager.initialize();

                Atelier.renderDishes();
                setupMenuTabs();
                setupCategorySpotlight();
                setupTableSelector();
                renderFAQ();
                setupSearch();
                setupNavbar();
                setupReveal();
                setupCounters();
                setupSpecialsSlider();
                ActionDelegator.initialize();

                Atelier.updateAllUI();

                // Keep the copyright year current without editing every page.
                document.querySelectorAll("[data-year]").forEach((el) => {
                    el.textContent = new Date().getFullYear();
                });

                // Preloader out - only on pages that use one.
                setTimeout(() => {
                    const preloader = document.getElementById("preloader");
                    if (preloader) preloader.classList.add("done");
                }, 450);
            }

            // Expose the two functions used by inline markup on the home page.
            window.addExperience = addExperience;
            window.playSound = playSound;

            if (document.readyState === "loading") {
                document.addEventListener("DOMContentLoaded", init);
            } else {
                init();
            }
        })();