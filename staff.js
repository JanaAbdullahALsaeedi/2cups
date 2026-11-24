// =====================================
// 2CUPS - STAFF DASHBOARD
// =====================================

const SUPABASE_URL = "https://dwtqlzzlibluosuuywcd.supabase.co";
const SUPABASE_KEY = "sb_publishable_m4wYXrsJPGAev-SXga61Fg_EJGs8-jB";

const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// عناصر الصفحة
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

let refreshTimer = null;
let knownOrderIds = new Set();
let hasLoadedOrdersOnce = false;
let audioContext = null;
let soundEnabled = false;

// =====================================
// ORDER NOTIFICATION SOUND
// =====================================

const enableSoundBtn = document.getElementById("enableSoundBtn");

enableSoundBtn.addEventListener("click", async function () {
    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {
        alert("المتصفح لا يدعم تشغيل الصوت.");
        return;
    }

    if (!audioContext) {
        audioContext = new AudioContextClass();
    }

    if (audioContext.state === "suspended") {
        await audioContext.resume();
    }

    soundEnabled = true;
    playOrderSound();

    enableSoundBtn.textContent = "🔔 صوت التنبيه مفعّل";
    enableSoundBtn.disabled = true;
});

function playOrderSound() {
    if (!soundEnabled || !audioContext) return;

    const now = audioContext.currentTime;

    [880, 1174].forEach((frequency, index) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.type = "sine";
        oscillator.frequency.value = frequency;

        gain.gain.setValueAtTime(0.0001, now + index * 0.18);
        gain.gain.exponentialRampToValueAtTime(
            0.18, now + index * 0.18 + 0.03
        );
        gain.gain.exponentialRampToValueAtTime(
            0.0001, now + index * 0.18 + 0.35
        );

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.start(now + index * 0.18);
        oscillator.stop(now + index * 0.18 + 0.36);
    });
}

// =====================================
// STATUS TRANSLATIONS
// =====================================

const statusNames = {
    new: "طلب جديد",
    preparing: "قيد التحضير",
    ready: "جاهز للاستلام",
    delivered: "تم التسليم"
};

// =====================================
// LOGIN
// =====================================

loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    loginMessage.textContent = "";
    loginBtn.disabled = true;
    loginBtn.textContent = "جاري تسجيل الدخول...";

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const { data, error } = await db.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        loginMessage.textContent = "تعذر تسجيل الدخول. تأكدي من البريد وكلمة المرور.";
        loginBtn.disabled = false;
        loginBtn.textContent = "تسجيل الدخول";
        return;
    }

    await checkStaffAccess();
});

// =====================================
// CHECK STAFF PERMISSION
// =====================================

async function checkStaffAccess() {

    const { data: userData, error: userError } = await db.auth.getUser();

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

        loginMessage.textContent =
            "هذا الحساب غير مصرح له بدخول لوحة الموظفين.";

        showLogin();
        return;
    }

    showDashboard();
    await loadOrders();

    clearInterval(refreshTimer);

    refreshTimer = setInterval(loadOrders, 10000);
}

// =====================================
// SHOW / HIDE SECTIONS
// =====================================

function showLogin() {

    loginSection.hidden = false;
    dashboardSection.hidden = true;

    logoutBtn.hidden = true;
    connectionStatus.textContent = "غير مسجل الدخول";

    clearInterval(refreshTimer);
}

function showDashboard() {

    loginSection.hidden = true;
    dashboardSection.hidden = false;

    logoutBtn.hidden = false;
    connectionStatus.textContent = "متصل ✓";

    loginBtn.disabled = false;
    loginBtn.textContent = "تسجيل الدخول";
}

// =====================================
// LOAD ORDERS
// =====================================

async function loadOrders() {

    ordersContainer.innerHTML =
        '<div class="empty-state">جاري تحميل الطلبات...</div>';

    dashboardMessage.textContent = "";

    const { data: orders, error } = await db
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        ordersContainer.innerHTML =
            '<div class="empty-state">تعذر تحميل الطلبات. تحققي من الاتصال والصلاحيات.</div>';

        console.error(error);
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
            ordersContainer.innerHTML =
                '<div class="empty-state">تعذر تحميل تفاصيل الطلبات.</div>';

            console.error(itemsError);
            return;
        }

        items = itemsData || [];
    }

    const currentIds = new Set(
    orders.map(order => String(order.id))
);

if (hasLoadedOrdersOnce) {
    const newOrders = orders.filter(
        order => !knownOrderIds.has(String(order.id))
    );

    if (newOrders.length > 0) {
        playOrderSound();
    }
}

knownOrderIds = currentIds;
hasLoadedOrdersOnce = true;

updateStatistics(orders);
displayOrders(orders, items);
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
        ordersContainer.innerHTML =
            '<div class="empty-state">ما فيه طلبات حتى الآن ☕</div>';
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
                <span>${escapeHTML(item.product_name)}</span>
                <span>
                    ${item.quantity} × ${Number(item.unit_price).toFixed(2)} ر.س
                </span>
                ${item.size ? `<small>${escapeHTML(item.size)}</small>` : ""}
                ${item.note ? `<small>ملاحظة: ${escapeHTML(item.note)}</small>` : ""}
            </div>
        `).join("");

        const status = order.status || "new";

        let buttons = "";

        if (status === "new") {
            buttons = `
                <button class="status-btn preparing-btn"
                    data-id="${order.id}" data-status="preparing">
                    بدء التحضير
                </button>
            `;
        }

        if (status === "preparing") {
            buttons = `
                <button class="status-btn ready-btn"
                    data-id="${order.id}" data-status="ready">
                    الطلب جاهز
                </button>
            `;
        }

        if (status === "ready") {
            buttons = `
                <button class="status-btn delivered-btn"
                    data-id="${order.id}" data-status="delivered">
                    تم التسليم
                </button>
            `;
        }

        if (status === "delivered") {
            buttons = `
                <span class="delivered-label">تم تسليم الطلب ✓</span>
            `;
        }

        const date = new Date(order.created_at).toLocaleString("ar-SA");

        card.innerHTML = `
            <div class="order-top">
                <div>
                    <h3>طلب رقم #${order.id}</h3>
                    <span class="order-date">${date}</span>
                </div>

                <span class="status-badge status-${status}">
                    ${statusNames[status] || status}
                </span>
            </div>

            <div class="customer-info">
                <p><strong>العميل:</strong> ${escapeHTML(order.customer_name || "غير محدد")}</p>
                <p><strong>رقم الجوال:</strong> ${escapeHTML(order.customer_phone || "غير محدد")}</p>
            </div>

            <div class="order-items">
                <h4>تفاصيل الطلب</h4>
                ${itemElements || "<p>لا توجد تفاصيل</p>"}
            </div>

            <div class="order-bottom">
                <strong>الإجمالي: ${Number(order.total_amount).toFixed(2)} ر.س</strong>
                ${buttons}
            </div>
        `;

        ordersContainer.appendChild(card);
    });

    // ربط أزرار تحديث الحالة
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
        `هل تريدين تغيير حالة الطلب إلى: ${statusNames[newStatus]}؟`
    );

    if (!confirmed) return;

    const { error } = await db
        .from("orders")
        .update({ status: newStatus })
        .eq("id", orderId);

    if (error) {

        dashboardMessage.textContent =
            "تعذر تحديث حالة الطلب.";

        console.error(error);
        return;
    }

    dashboardMessage.style.color = "#194b3e";
    dashboardMessage.textContent = "تم تحديث حالة الطلب بنجاح ✓";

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

initializeDashboard();