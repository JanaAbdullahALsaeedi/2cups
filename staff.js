// =====================================
// 2CUPS - STAFF DASHBOARD
// BILINGUAL VERSION (AR / EN)
// =====================================

const SUPABASE_URL = "https://dwtqlzzlibluosuuywcd.supabase.co";
const SUPABASE_KEY = "sb_publishable_m4wYXrsJPGAev-SXga61Fg_EJGs8-jB";

const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// =====================================
// PAGE ELEMENTS
// =====================================

const loginSection = document.getElementById("loginSection");
const dashboardSection = document.getElementById("dashboardSection");

const loginForm = document.getElementById("loginForm");
const loginBtn = document.getElementById("loginBtn");
const loginMessage = document.getElementById("loginMessage");

const logoutBtn = document.getElementById("logoutBtn");
const connectionStatus = document.getElementById("connectionStatus");

const ordersContainer = document.getElementById("ordersContainer");
const dashboardMessage = document.getElementById("dashboardMessage");

const refreshBtn = document.getElementById("refreshBtn");
const lastUpdated = document.getElementById("lastUpdated");

const languageToggle = document.getElementById("languageToggle");

let refreshTimer = null;
let realtimeChannel = null;
let pendingAlertOrderIds = new Set();

let audioUnlocked = false;
let isLoadingOrders = false;
let isFirstLoad = true;


// =====================================
// LANGUAGE SYSTEM
// =====================================

let currentLanguage = localStorage.getItem("2cups_staff_language") || "ar";

const translations = {

    ar: {
        welcomeBack: "مرحباً بعودتك",
        loginDescription: "سجّل الدخول لمتابعة طلبات العملاء",

        emailLabel: "البريد الإلكتروني",
        passwordLabel: "كلمة المرور",
        login: "تسجيل الدخول",
        loggingIn: "جاري تسجيل الدخول...",

        dashboardTitle: "لوحة متابعة الطلبات",
        dashboardDescription: "تابعي الطلبات وحدّثي حالتها أولاً بأول",

        refresh: "تحديث الطلبات",

        totalOrders: "كل الطلبات",
        newOrders: "طلبات جديدة",
        preparingOrders: "قيد التحضير",
        readyOrders: "جاهزة للاستلام",

        incomingOrders: "الطلبات الواردة",

        loadingOrders: "جاري تحميل الطلبات...",
        noOrders: "ما فيه طلبات حتى الآن ☕",

        logout: "تسجيل الخروج",

        loggedOut: "غير مسجل الدخول",
        connected: "متصل ✓",
        connectionError: "الاتصال المباشر غير متاح",

        lastUpdated: "آخر تحديث: ",

        startPreparing: "بدء التحضير",
        markReady: "الطلب جاهز",
        delivered: "تم التسليم",
        deliveredLabel: "تم تسليم الطلب ✓",

        newStatus: "طلب جديد",
        preparingStatus: "قيد التحضير",
        readyStatus: "جاهز للاستلام",
        deliveredStatus: "تم التسليم",

        customer: "العميل:",
        phone: "رقم الجوال:",
        orderDetails: "تفاصيل الطلب",
        noDetails: "لا توجد تفاصيل",
        note: "ملاحظة:",
        total: "الإجمالي:",

        confirmStatus: "هل تريدين تغيير حالة الطلب إلى: ",
        statusChanged: "تم تحديث حالة الطلب بنجاح ✓",
        updateError: "تعذر تحديث حالة الطلب.",

        loginError: "تعذر تسجيل الدخول. تأكدي من البريد وكلمة المرور.",
        unauthorized: "هذا الحساب غير مصرح له بدخول لوحة الموظفين.",

        loadError: "تعذر تحميل الطلبات.",
        itemsError: "تعذر تحميل تفاصيل الطلبات.",
        generalError: "حدث خطأ أثناء تحميل الطلبات.",

        footer: "2CUPS © 2026 — جميع الحقوق محفوظة",

        currency: "ر.س",
        languageButton: "English"
    },

    en: {
        welcomeBack: "Welcome Back",
        loginDescription: "Sign in to manage customer orders",

        emailLabel: "Email Address",
        passwordLabel: "Password",
        login: "Login",
        loggingIn: "Logging in...",

        dashboardTitle: "Orders Dashboard",
        dashboardDescription: "Monitor orders and update their status",

        refresh: "Refresh Orders",

        totalOrders: "Total Orders",
        newOrders: "New Orders",
        preparingOrders: "Preparing",
        readyOrders: "Ready for Pickup",

        incomingOrders: "Incoming Orders",

        loadingOrders: "Loading orders...",
        noOrders: "No orders yet ☕",

        logout: "Logout",

        loggedOut: "Not logged in",
        connected: "Connected ✓",
        connectionError: "Live connection unavailable",

        lastUpdated: "Last updated: ",

        startPreparing: "Start Preparing",
        markReady: "Mark as Ready",
        delivered: "Delivered",
        deliveredLabel: "Order Delivered ✓",

        newStatus: "New Order",
        preparingStatus: "Preparing",
        readyStatus: "Ready for Pickup",
        deliveredStatus: "Delivered",

        customer: "Customer:",
        phone: "Phone:",
        orderDetails: "Order Details",
        noDetails: "No details available",
        note: "Note:",
        total: "Total:",

        confirmStatus: "Change order status to: ",
        statusChanged: "Order status updated successfully ✓",
        updateError: "Unable to update order status.",

        loginError: "Login failed. Check your email and password.",
        unauthorized: "This account is not authorized to access the staff dashboard.",

        loadError: "Unable to load orders.",
        itemsError: "Unable to load order details.",
        generalError: "An error occurred while loading orders.",

        footer: "2CUPS © 2026 — All Rights Reserved",

        currency: "SAR",
        languageButton: "العربية"
    }

};
const productTranslations = {
    "قهوة سوداء ساخنة": "Hot Black Coffee",
    "أمريكانو ساخن": "Hot Americano",
    "قهوة سوداء مثلجة": "Iced Black Coffee",
    "إسبريسو": "Espresso",
    "فريدو": "Freddo",
    "كابتشينو": "Cappuccino",
    "فلات وايت": "Flat White",
    "ماتشا لاتيه": "Matcha Latte",
    "موكا": "Mocha",
    "لاتيه": "Latte",
    "كراميل لاتيه": "Caramel Latte",
    "قهوة فرنسية": "French Coffee",
    "هوت شوكلت": "Hot Chocolate",
    "سحلب": "Sahlab",
    "آيس سبانش لاتيه": "Iced Spanish Latte",
    "آيس موكا": "Iced Mocha",
    "آيس ماتشا": "Iced Matcha",
    "آيس وايت موكا": "Iced White Mocha",
    "آيس تي خوخ": "Peach Iced Tea",
    "آيس كركديه": "Iced Hibiscus",
    "ليمون نعناع": "Lemon Mint",
    "أوريو فرابيه": "Oreo Frappe",
    "آيس كراميل لاتيه": "Iced Caramel Latte",
    "آيس كوفي لاتيه": "Iced Coffee Latte",
    "آيس شوكلت": "Iced Chocolate",
    "شاي": "Tea",
    "شاي أخضر": "Green Tea",
    "شاي كرك": "Karak Tea",
    "كينزا": "Kinza",
    "ربيع": "Rabee",
    "ريد بول": "Red Bull",
    "تشيز بانكيك": "Cheese Pancake",
    "شوكولاتة بايتس": "Chocolate Bites",
    "كريسبي كوكي مع آيسكريم": "Crispy Cookie with Ice Cream",
    "كوكيز": "Cookies",
    "كرانشي بايتس": "Crunchy Bites",
    "ميني وافل": "Mini Waffles",
    "بانكيك كندر وبيكان": "Kinder & Pecan Pancakes",
    "بانكيك كندر": "Kinder Pancakes",
    "بانكيك ميكس فستق وشوكولاتة": "Pistachio & Chocolate Pancakes",
    "بانكيك بيكان": "Pecan Pancakes",
    "سان سيباستيان": "San Sebastian",
    "ساندويتش جبن": "Cheese Sandwich",
    "ساندويتش شكشوكة": "Shakshuka Sandwich",
    "صامولي بيض": "Egg Sandwich",
    "صامولي تونة": "Tuna Sandwich",
    "صامولي دجاج": "Chicken Sandwich"
};

function translateProductName(name) {
    if (currentLanguage === "ar") return name;

    return productTranslations[name] || name;
}

function translateSize(size) {
    if (currentLanguage === "ar") return size;

    const sizes = {
        "وسط": "Medium",
        "كبير": "Large",
        "صغير": "Small"
    };

    return sizes[size] || size;
}

function t(key) {
    return translations[currentLanguage][key] || key;
}


// =====================================
// APPLY LANGUAGE
// =====================================

function applyLanguage() {

    document.documentElement.lang = currentLanguage;

    document.documentElement.dir =
        currentLanguage === "ar" ? "rtl" : "ltr";

    document.title =
        currentLanguage === "ar"
            ? "2CUPS | لوحة الموظفين"
            : "2CUPS | Staff Dashboard";

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (translations[currentLanguage][key]) {
            element.textContent = t(key);
        }

    });

    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");

    if (emailInput) {
        emailInput.placeholder = "staff@example.com";
    }

    if (passwordInput) {
        passwordInput.placeholder =
            currentLanguage === "ar"
                ? "أدخل كلمة المرور"
                : "Enter your password";
    }

    languageToggle.textContent = t("languageButton");

    if (connectionStatus) {
        connectionStatus.textContent =
            dashboardSection.hidden
                ? t("loggedOut")
                : t("connected");
    }

    if (ordersContainer && dashboardSection.hidden === false) {
        loadOrders();
    }
}


// =====================================
// LANGUAGE BUTTON
// =====================================

languageToggle.addEventListener("click", function () {

    currentLanguage =
        currentLanguage === "ar" ? "en" : "ar";

    localStorage.setItem(
        "2cups_staff_language",
        currentLanguage
    );

    applyLanguage();

});


// =====================================
// ORDER NOTIFICATION SOUND
// =====================================

const orderAlertAudio = new Audio(
    new URL("sounds/new-order.wav", window.location.href).href
);

orderAlertAudio.loop = true;
orderAlertAudio.volume = 1;
orderAlertAudio.preload = "auto";


async function unlockOrderSound() {

    if (audioUnlocked) return;

    try {

        orderAlertAudio.muted = true;
        orderAlertAudio.currentTime = 0;

        await orderAlertAudio.play();

        orderAlertAudio.pause();
        orderAlertAudio.currentTime = 0;

        orderAlertAudio.muted = false;

        audioUnlocked = true;

        console.log("Order notification sound enabled");

        if (pendingAlertOrderIds.size > 0) {
            playOrderSound();
        }

    } catch (error) {

        orderAlertAudio.muted = false;

        console.error("Unable to unlock audio:", error);
    }
}


document.addEventListener("pointerdown", unlockOrderSound);
document.addEventListener("keydown", unlockOrderSound);


async function playOrderSound() {

    if (!audioUnlocked) {
        console.warn("User interaction is required to play sound.");
        return;
    }

    if (pendingAlertOrderIds.size === 0) return;

    if (!orderAlertAudio.paused) return;

    try {

        orderAlertAudio.currentTime = 0;

        await orderAlertAudio.play();

    } catch (error) {

        console.error("Unable to play order sound:", error);
    }
}


function stopOrderSound() {

    orderAlertAudio.pause();
    orderAlertAudio.currentTime = 0;
}


// =====================================
// STATUS TRANSLATIONS
// =====================================

function getStatusName(status) {

    const statusKeys = {
        new: "newStatus",
        preparing: "preparingStatus",
        ready: "readyStatus",
        delivered: "deliveredStatus"
    };

    return t(statusKeys[status] || status);
}


// =====================================
// LOGIN
// =====================================

loginForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    unlockOrderSound();

    loginMessage.textContent = "";

    loginBtn.disabled = true;
    loginBtn.textContent = t("loggingIn");

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const { error } = await db.auth.signInWithPassword({
        email,
        password
    });

    if (error) {

        loginMessage.textContent = t("loginError");

        loginBtn.disabled = false;
        loginBtn.textContent = t("login");

        return;
    }

    await checkStaffAccess();

});


// =====================================
// CHECK STAFF PERMISSION
// =====================================

async function checkStaffAccess() {

    const { data: userData, error: userError } =
        await db.auth.getUser();

    if (userError || !userData.user) {

        showLogin();

        return;
    }

    const { data: staff, error } = await db
        .from("staff_users")
        .select("user_id")
        .eq("user_id", userData.user.id)
        .maybeSingle();

    if (error || !staff) {

        await db.auth.signOut();

        loginMessage.textContent = t("unauthorized");

        showLogin();

        return;
    }

    showDashboard();

    pendingAlertOrderIds.clear();

    isFirstLoad = true;

    await loadOrders();

    startRealtimeNotifications();

}


// =====================================
// SHOW / HIDE SECTIONS
// =====================================

function showLogin() {

    loginSection.hidden = false;
    dashboardSection.hidden = true;

    logoutBtn.hidden = true;

    connectionStatus.textContent = t("loggedOut");

    clearInterval(refreshTimer);

    if (realtimeChannel) {

        db.removeChannel(realtimeChannel);

        realtimeChannel = null;
    }

    pendingAlertOrderIds.clear();

    stopOrderSound();

}


function showDashboard() {

    loginSection.hidden = true;
    dashboardSection.hidden = false;

    logoutBtn.hidden = false;

    logoutBtn.textContent = t("logout");

    connectionStatus.textContent = t("connected");

    loginBtn.disabled = false;

    loginBtn.textContent = t("login");

}


// =====================================
// LOAD ORDERS
// =====================================

async function loadOrders() {

    if (isLoadingOrders) return;

    isLoadingOrders = true;

    try {

        const { data: orders, error } = await db
            .from("orders")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {

            console.error(error);

            dashboardMessage.textContent = t("loadError");

            return;
        }

        const orderIds = orders.map(order => order.id);

        let items = [];

        if (orderIds.length > 0) {

            const { data: itemsData, error: itemsError } = await db
                .from("order_items")
                .select("*")
                .in("order_id", orderIds);

            if (itemsError) {

                console.error(itemsError);

                dashboardMessage.textContent = t("itemsError");

                return;
            }

            items = itemsData || [];
        }

        // إزالة الطلبات التي تغيرت حالتها
        const currentNewOrders = new Set(
            orders
                .filter(order => order.status === "new")
                .map(order => String(order.id))
        );

        for (const id of pendingAlertOrderIds) {

            if (!currentNewOrders.has(id)) {
                pendingAlertOrderIds.delete(id);
            }
        }

        if (pendingAlertOrderIds.size > 0) {

            playOrderSound();

        } else {

            stopOrderSound();
        }

        updateStatistics(orders);

        displayOrders(orders, items);

        lastUpdated.textContent =
            t("lastUpdated") +
            new Date().toLocaleTimeString(
                currentLanguage === "ar" ? "ar-SA" : "en-US"
            );

        dashboardMessage.textContent = "";

        isFirstLoad = false;

    } catch (error) {

        console.error(error);

        dashboardMessage.textContent = t("generalError");

    } finally {

        isLoadingOrders = false;
    }
}


// =====================================
// REALTIME NOTIFICATIONS
// =====================================

function startRealtimeNotifications() {

    if (realtimeChannel) {

        db.removeChannel(realtimeChannel);
    }

    realtimeChannel = db
        .channel("2cups-staff-orders")

        // طلب جديد
        .on(
            "postgres_changes",
            {
                event: "INSERT",
                schema: "public",
                table: "orders"
            },
            payload => {

                const order = payload.new;

                if (order.status === "new") {

                    pendingAlertOrderIds.add(String(order.id));

                    playOrderSound();
                }

                loadOrders();
            }
        )

        // تحديث حالة الطلب
        .on(
            "postgres_changes",
            {
                event: "UPDATE",
                schema: "public",
                table: "orders"
            },
            payload => {

                const order = payload.new;

                if (order.status !== "new") {

                    pendingAlertOrderIds.delete(String(order.id));
                }

                if (pendingAlertOrderIds.size === 0) {

                    stopOrderSound();
                }

                loadOrders();
            }
        )

        .subscribe(status => {

            if (status === "SUBSCRIBED") {

                connectionStatus.textContent = t("connected");

                clearInterval(refreshTimer);

                refreshTimer = null;

            } else if (
                status === "CHANNEL_ERROR" ||
                status === "TIMED_OUT"
            ) {

                connectionStatus.textContent =
                    t("connectionError");

                if (!refreshTimer) {

                    refreshTimer = setInterval(loadOrders, 10000);
                }
            }
        });

}


// =====================================
// STATISTICS
// =====================================

function updateStatistics(orders) {

    document.getElementById("totalOrders").textContent =
        orders.length;

    document.getElementById("newOrders").textContent =
        orders.filter(order => order.status === "new").length;

    document.getElementById("preparingOrders").textContent =
        orders.filter(order => order.status === "preparing").length;

    document.getElementById("readyOrders").textContent =
        orders.filter(order => order.status === "ready").length;

}


// =====================================
// DISPLAY ORDERS
// =====================================

function displayOrders(orders, items) {

    if (orders.length === 0) {

        ordersContainer.innerHTML = `
            <div class="empty-state">
                ${t("noOrders")}
            </div>
        `;

        return;
    }

    ordersContainer.innerHTML = "";

    orders.forEach(order => {

        const orderItems = items.filter(
            item => item.order_id === order.id
        );

        const card = document.createElement("div");

        card.className = "order-card";

        const itemElements = orderItems.map(item => `

            <div class="order-item">

                <span>${escapeHTML(translateProductName(item.product_name))}</span>
                <span>
                    ${item.quantity} ×
                    ${Number(item.unit_price).toFixed(2)}
                    ${t("currency")}
                </span>

               ${item.size ? `<small>${escapeHTML(translateSize(item.size))}</small>` : ""}

                ${item.note
                    ? `<small>${t("note")} ${escapeHTML(item.note)}</small>`
                    : ""
                }

            </div>

        `).join("");

        const status = order.status || "new";

        let buttons = "";

        if (status === "new") {

            buttons = `
                <button class="status-btn preparing-btn"
                    data-id="${order.id}"
                    data-status="preparing">

                    ${t("startPreparing")}

                </button>
            `;
        }

        if (status === "preparing") {

            buttons = `
                <button class="status-btn ready-btn"
                    data-id="${order.id}"
                    data-status="ready">

                    ${t("markReady")}

                </button>
            `;
        }

        if (status === "ready") {

            buttons = `
                <button class="status-btn delivered-btn"
                    data-id="${order.id}"
                    data-status="delivered">

                    ${t("delivered")}

                </button>
            `;
        }

        if (status === "delivered") {

            buttons = `
                <span class="delivered-label">
                    ${t("deliveredLabel")}
                </span>
            `;
        }

        const date = new Date(order.created_at).toLocaleString(
            currentLanguage === "ar" ? "ar-SA" : "en-US"
        );

        card.innerHTML = `

            <div class="order-top">

                <div>

                    <h3>
                        ${currentLanguage === "ar" ? "طلب رقم #" : "Order #"}
                        ${order.id}
                    </h3>

                    <span class="order-date">
                        ${date}
                    </span>

                </div>

                <span class="status-badge status-${status}">
                    ${getStatusName(status)}
                </span>

            </div>

            <div class="customer-info">

                <p>
                    <strong>${t("customer")}</strong>
                    ${escapeHTML(order.customer_name || "—")}
                </p>

                <p>
                    <strong>${t("phone")}</strong>
                    ${escapeHTML(order.customer_phone || "—")}
                </p>

            </div>

            <div class="order-items">

                <h4>${t("orderDetails")}</h4>

                ${itemElements || `<p>${t("noDetails")}</p>`}

            </div>

            <div class="order-bottom">

                <strong>
                    ${t("total")}
                    ${Number(order.total_amount).toFixed(2)}
                    ${t("currency")}
                </strong>

                ${buttons}

            </div>

        `;

        ordersContainer.appendChild(card);

    });


    // أزرار تحديث حالة الطلب
    document.querySelectorAll(".status-btn").forEach(button => {

        button.addEventListener("click", async function () {

            const orderId = this.dataset.id;

            const newStatus = this.dataset.status;

            await updateOrderStatus(orderId, newStatus);

        });

    });

}


// =====================================
// UPDATE ORDER STATUS
// =====================================

async function updateOrderStatus(orderId, newStatus) {

    const confirmed = confirm(
        t("confirmStatus") + getStatusName(newStatus) + "?"
    );

    if (!confirmed) return;

    const { error } = await db
        .from("orders")
        .update({ status: newStatus })
        .eq("id", orderId);

    if (error) {

        dashboardMessage.textContent = t("updateError");

        console.error(error);

        return;
    }

    if (newStatus === "preparing") {

        pendingAlertOrderIds.delete(String(orderId));

        if (pendingAlertOrderIds.size === 0) {

            stopOrderSound();
        }
    }

    dashboardMessage.style.color = "#194b3e";

    dashboardMessage.textContent = t("statusChanged");

    await loadOrders();

}


// =====================================
// SAFE HTML TEXT
// =====================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function (character) {

        const entities = {

            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"

        };

        return entities[character];

    });
}


// =====================================
// REFRESH BUTTON
// =====================================

refreshBtn.addEventListener("click", loadOrders);


// =====================================
// LOGOUT
// =====================================

logoutBtn.addEventListener("click", async function () {

    clearInterval(refreshTimer);

    if (realtimeChannel) {

        await db.removeChannel(realtimeChannel);

        realtimeChannel = null;
    }

    pendingAlertOrderIds.clear();

    stopOrderSound();

    await db.auth.signOut();

    loginForm.reset();

    loginMessage.textContent = "";

    showLogin();

});


// =====================================
// CHECK EXISTING SESSION
// =====================================

async function initializeDashboard() {

    const { data } = await db.auth.getSession();

    if (data.session) {

        await checkStaffAccess();

    } else {

        showLogin();
    }
}


// =====================================
// INITIALIZE
// =====================================

applyLanguage();

initializeDashboard();