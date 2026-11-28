// =====================================
// 2CUPS - LANGUAGE SWITCH
// =====================================

const languageButton = document.getElementById("languageButton");
let currentLanguage = "ar";

// SUPABASE CONNECTION
const SUPABASE_URL = "https://dwtqlzzlibluosuuywcd.supabase.co";
const SUPABASE_KEY = "sb_publishable_m4wYXrsJPGAev-SXga61Fg_EJGs8-jB";

const SUPABASE_HEADERS = {
    "apikey": SUPABASE_KEY,
    "Content-Type": "application/json"
};

// =====================================
// PRODUCT TRANSLATIONS
// =====================================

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

// =====================================
// CATEGORY TRANSLATIONS
// =====================================

const categoryTranslations = {
    "all": { ar: "الكل", en: "All" },
    "black-coffee": { ar: "القهوة السوداء", en: "Black Coffee" },
    "hot-coffee": { ar: "القهوة الساخنة", en: "Hot Coffee" },
    "iced-drinks": { ar: "القهوة الباردة", en: "Cold Drinks" },
    "tea": { ar: "الشاي", en: "Tea" },
    "otherdrinks": { ar: "مشروبات أخرى", en: "Other Drinks" },
    "desserts": { ar: "الحلويات", en: "Desserts" },
    "sandwiches": { ar: "الساندويتشات", en: "Sandwiches" }
};

// =====================================
// MENU PRODUCTS
// =====================================

const menuProducts = [

    // BLACK COFFEE

    {
        name: "قهوة سوداء ساخنة",
        category: "black-coffee",
        image: "black-coffee-hot.jpg",
        price: 8,
        sizes: { "وسط": 6, "كبير": 8 },
        calories: "0.18"
    },
    {
        name: "أمريكانو ساخن",
        category: "black-coffee",
        image: "americano-hot.jpg",
        price: 12,
        sizes: { "وسط": 9, "كبير": 12 },
        calories: "0.18"
    },
    {
        name: "قهوة سوداء مثلجة",
        category: "black-coffee",
        image: "iced-black-coffee.jpg",
        price: 8,
        calories: "0.07"
    },
    {
        name: "إسبريسو",
        category: "black-coffee",
        image: "espresso-small-cup.jpg",
        price: 12,
        sizes: { "وسط": 10, "كبير": 12 },
        calories: "0.09"
    },
    {
        name: "فريدو",
        category: "black-coffee",
        image: "freddo-foam.jpg",
        price: 12,
        calories: "—"
    },

    // HOT COFFEE

    {
        name: "كابتشينو",
        category: "hot-coffee",
        image: "cappuccino-hot.jpg",
        price: 15,
        sizes: { "وسط": 12, "كبير": 15 },
        calories: "157"
    },
    {
        name: "فلات وايت",
        category: "hot-coffee",
        image: "flat-white-hot.jpg",
        price: 12,
        calories: "94.6"
    },
    {
        name: "ماتشا لاتيه",
        category: "hot-coffee",
        image: "matcha-latte-hot.jpg",
        price: 16,
        calories: "241"
    },
    {
        name: "موكا",
        category: "hot-coffee",
        image: "mocha-whipped-cream-hot.jpg",
        price: 14,
        calories: "188"
    },
    {
        name: "لاتيه",
        category: "hot-coffee",
        image: "latte-art-hot.jpg",
        price: 15,
        sizes: { "وسط": 12, "كبير": 15 },
        calories: "176"
    },
    {
        name: "كراميل لاتيه",
        category: "hot-coffee",
        image: "caramel-drizzle-hot.jpg",
        price: 15,
        calories: "225"
    },
    {
        name: "قهوة فرنسية",
        category: "hot-coffee",
        image: "cinnamon-coffee-hot.jpg",
        price: 9,
        calories: "—"
    },
    {
        name: "هوت شوكلت",
        category: "hot-coffee",
        image: "cocoa-dusted-hot.jpg",
        price: 15,
        calories: "—"
    },
    {
        name: "سحلب",
        category: "hot-coffee",
        image: "Shlap.jpg",
        price: 12,
        calories: "—"
    },

    // ICED DRINKS

    {
        name: "آيس سبانش لاتيه",
        category: "iced-drinks",
        image: "iced-spanish.jpg",
        price: 17,
        calories: "230"
    },
    {
        name: "آيس موكا",
        category: "iced-drinks",
        image: "iced-mocha.jpg",
        price: 14,
        calories: "303"
    },
    {
        name: "آيس ماتشا",
        category: "iced-drinks",
        image: "iceMatcha.jpg",
        price: 17,
        calories: "317"
    },
    {
        name: "آيس وايت موكا",
        category: "iced-drinks",
        image: "icewhaitmoca.jpg",
        price: 17,
        calories: "421"
    },
    {
        name: "آيس تي خوخ",
        category: "iced-drinks",
        image: "peach-iced-tea.jpg",
        price: 14,
        calories: "164"
    },
    {
        name: "آيس كركديه",
        category: "iced-drinks",
        image: "hibiscus-iced-drink.jpg",
        price: 13,
        calories: "166"
    },
    {
        name: "ليمون نعناع",
        category: "iced-drinks",
        image: "lemon-mint-mojito.jpg",
        price: 15,
        calories: "134"
    },
    {
        name: "أوريو فرابيه",
        category: "iced-drinks",
        image: "oreoF.jpg",
        price: 14,
        calories: "250"
    },
    {
        name: "آيس كراميل لاتيه",
        category: "iced-drinks",
        image: "iced-caramel-latte.jpg",
        price: 17,
        calories: "249"
    },
    {
        name: "آيس كوفي لاتيه",
        category: "iced-drinks",
        image: "iced-coffee-cream.jpg",
        price: 15,
        calories: "173"
    },
    {
        name: "آيس شوكلت",
        category: "iced-drinks",
        image: "icedChocelet.jpg",
        price: 14,
        calories: "—"
    },

    // TEA

    {
        name: "شاي",
        category: "tea",
        image: "oregenaltea.png",
        price: 5,
        calories: "0"
    },
    {
        name: "شاي أخضر",
        category: "tea",
        image: "greentea.png",
        price: 5,
        calories: "0"
    },
    {
        name: "شاي كرك",
        category: "tea",
        image: "kark.png",
        price: 7,
        calories: "229"
    },

    // OTHER DRINKS

    {
        name: "كينزا",
        category: "otherdrinks",
        image: "kinza.png",
        price: 2,
        calories: "—"
    },
    {
        name: "ربيع",
        category: "otherdrinks",
        image: "rabeea.png",
        price: 3,
        calories: "—"
    },
    {
        name: "ريد بول",
        category: "otherdrinks",
        image: "redbull.png",
        price: 20,
        calories: "—"
    },

    // DESSERTS

    {
        name: "تشيز بانكيك",
        category: "desserts",
        folder: "desserts - Copy",
        image: "cheesespancake.png",
        price: 16,
        calories: "383"
    },
    {
        name: "شوكولاتة بايتس",
        category: "desserts",
        folder: "desserts - Copy",
        image: "chocolate-bites.jpg",
        price: 11,
        calories: "310"
    },
    {
        name: "كريسبي كوكي مع آيسكريم",
        category: "desserts",
        folder: "desserts - Copy",
        image: "cookie-crispy-icecream.jpg",
        price: 18,
        calories: "866"
    },
    {
        name: "كوكيز",
        category: "desserts",
        folder: "desserts - Copy",
        image: "cookies.jpg",
        price: 9,
        calories: "372"
    },
    {
        name: "كرانشي بايتس",
        category: "desserts",
        folder: "desserts - Copy",
        image: "crunchy-bites.jpg",
        price: 11,
        calories: "311"
    },
    {
        name: "ميني وافل",
        category: "desserts",
        folder: "desserts - Copy",
        image: "mini-waffles.jpg",
        price: 15,
        calories: "403"
    },
    {
        name: "بانكيك كندر وبيكان",
        category: "desserts",
        folder: "desserts - Copy",
        image: "mixkenderpecan.png",
        price: 15,
        calories: "580"
    },
    {
        name: "بانكيك كندر",
        category: "desserts",
        folder: "desserts - Copy",
        image: "pancakes-kinder.jpg",
        price: 15,
        calories: "580"
    },
    {
        name: "بانكيك ميكس فستق وشوكولاتة",
        category: "desserts",
        folder: "desserts - Copy",
        image: "pancakes-mixed-pistachio-chocolate.jpg",
        price: 15,
        calories: "580"
    },
    {
        name: "بانكيك بيكان",
        category: "desserts",
        folder: "desserts - Copy",
        image: "pancakes-pecan.jpg",
        price: 15,
        calories: "580"
    },
    {
        name: "سان سيباستيان",
        category: "desserts",
        folder: "desserts - Copy",
        image: "san-sebastian-chocolate-sauce.jpg",
        price: 18,
        calories: "664"
    },

    // SANDWICHES

    {
        name: "صامولي بيض",
        category: "sandwiches",
        image: "egg.png",
        price: 4,
        calories: "—"
    },
    {
        name: "صامولي تونة",
        category: "sandwiches",
        image: "toona.png",
        price: 4,
        calories: "—"
    },
    {
        name: "صامولي دجاج",
        category: "sandwiches",
        image: "chicen.png",
        price: 5,
        calories: "—"
    },
    {
        name: "ساندويتش جبن",
        category: "sandwiches",
        image: "chees.png",
        price: 3,
        calories: "—"
    },
    {
        name: "ساندويتش شكشوكة",
        category: "sandwiches",
        image: "shakshoka.png",
        price: 4,
        calories: "—"
    }

];

// =====================================
// DISPLAY PRODUCTS
// =====================================

const productsGrid = document.getElementById("productsGrid");
const categoryButtons = document.querySelectorAll(".category-btn");

// =====================================
// UPDATE CATEGORY LANGUAGE
// =====================================

function updateCategoryLanguage() {
    categoryButtons.forEach(button => {
        const category = button.dataset.category;

        if (categoryTranslations[category]) {
            button.textContent =
                categoryTranslations[category][currentLanguage];
        }
    });
}

// =====================================
// DISPLAY PRODUCTS
// =====================================

function displayProducts(category = "all") {

    if (!productsGrid) return;

    const filteredProducts = category === "all"
        ? menuProducts
        : menuProducts.filter(product => product.category === category);

    productsGrid.innerHTML = filteredProducts.map(product => {

        const productIndex = menuProducts.indexOf(product);
        const folder = product.folder || product.category;
        const imagePath = `2cups_menu_images/${folder}/${product.image}`;

        const productName = currentLanguage === "en"
            ? (productTranslations[product.name] || product.name)
            : product.name;

        const caloriesText = product.calories === "—"
            ? ""
            : currentLanguage === "en"
                ? `${product.calories} calories`
                : `${product.calories} سعرة حرارية`;

        const currency = currentLanguage === "en" ? "SAR" : "ريال";
        const hasSizes = Boolean(product.sizes);

        const initialPrice = hasSizes
            ? product.sizes["وسط"]
            : product.price;

        const priceSummary = hasSizes
            ? `${product.sizes["وسط"]}–${product.sizes["كبير"]} ${currency}`
            : `${product.price} ${currency}`;

        const sizeControl = hasSizes ? `
            <label class="order-label" for="size-${productIndex}">
                ${currentLanguage === "en" ? "Size" : "الحجم"}
            </label>

            <select class="order-size" id="size-${productIndex}" data-size-select>
                <option value="وسط" data-price="${product.sizes["وسط"]}">
                    ${currentLanguage === "en" ? "Medium" : "وسط"}
                    — ${product.sizes["وسط"]} ${currency}
                </option>

                <option value="كبير" data-price="${product.sizes["كبير"]}">
                    ${currentLanguage === "en" ? "Large" : "كبير"}
                    — ${product.sizes["كبير"]} ${currency}
                </option>
            </select>
        ` : "";

        const addButton = product.price != null || hasSizes
            ? `
                <button class="order-add" type="button"
                    data-add-product="${productIndex}">
                    ${currentLanguage === "en" ? "Add to cart" : "إضافة للسلة"}
                </button>
            `
            : `
                <button class="order-add" type="button" disabled>
                    ${currentLanguage === "en" ? "Price unavailable" : "السعر غير محدد"}
                </button>
            `;

        return `
            <article class="product-card"
                data-product-card
                tabindex="0"
                aria-expanded="false">

                <img src="${imagePath}"
                    alt="${productName}"
                    class="product-image"
                    loading="lazy"
                    onerror="this.onerror=null; this.alt='الصورة غير متوفرة'; this.classList.add('image-missing');">

                <div class="product-info">

                    <h3>${productName}</h3>
                    <p>${caloriesText}</p>

                    <strong class="product-price-summary">
                        ${priceSummary}
                    </strong>

                    <button class="product-details-toggle"
                        type="button"
                        aria-expanded="false">

                        ${currentLanguage === "en"
                            ? "Choose options"
                            : "اضغط للاختيار والتفاصيل"}

                        <span class="details-chevron">⌄</span>
                    </button>

                    <div class="product-details" hidden>

                        ${sizeControl}

                        <strong class="order-price" data-price-label>
                            ${initialPrice} ${currency}
                        </strong>

                        <label class="order-label" for="note-${productIndex}">
                            ${currentLanguage === "en"
                                ? "Notes (optional)"
                                : "ملاحظات (اختياري)"}
                        </label>

                        <textarea class="order-note"
                            id="note-${productIndex}"
                            rows="2"
                            placeholder="${currentLanguage === "en"
                                ? "Add your requests or changes"
                                : "أي إضافات أو تعديلات؟"}">
                        </textarea>

                        ${addButton}

                    </div>
                </div>
            </article>
        `;

    }).join("");
}

// =====================================
// ORDER AND CART DESIGN
// =====================================

const orderStyle = document.createElement("style");

orderStyle.textContent = `

.product-card {
    cursor: pointer;
    transition: transform .18s ease, box-shadow .18s ease;
}

.product-card:focus-visible {
    outline: 2px solid #194b3e;
    outline-offset: 3px;
}

.product-info .product-price-summary {
    display: block;
    color: #b96d4b;
    margin: 8px 0;
    font-size: 17px;
}

.product-details-toggle {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    width: 100%;
    margin-top: 8px;
    padding: 9px 11px;
    border: 1px solid #dce5dc;
    border-radius: 10px;
    background: #f8f3e9;
    color: #194b3e;
    font: inherit;
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
}

.product-details {
    padding-top: 8px;
    animation: detailsReveal .18s ease;
}

.product-details[hidden] {
    display: none !important;
}

.details-chevron {
    font-size: 18px;
    transition: transform .18s ease;
}

.product-card.details-open .details-chevron {
    transform: rotate(180deg);
}

@keyframes detailsReveal {
    from {
        opacity: 0;
        transform: translateY(-4px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.product-info .order-label {
    display: block;
    margin: 9px 0 4px;
    font-size: 13px;
    color: #194b3e;
    font-weight: 700;
}

.product-info .order-size,
.product-info .order-note {
    width: 100%;
    box-sizing: border-box;
    border: 1px solid #d8dfd6;
    border-radius: 9px;
    padding: 8px;
    background: #fff;
    font: inherit;
    font-size: 13px;
    color: #194b3e;
}

.product-info .order-note {
    resize: vertical;
    min-height: 48px;
}

.product-info .order-add,
.cart-toggle,
.cart-checkout,
.cart-close {
    border: 0;
    border-radius: 10px;
    background: #194b3e;
    color: #fff;
    padding: 10px 14px;
    font: inherit;
    font-weight: 700;
    cursor: pointer;
}

.product-info .order-add {
    width: 100%;
    margin-top: 10px;
}

.product-info .order-add:disabled {
    opacity: .45;
    cursor: not-allowed;
}

.cart-toggle {
    position: fixed;
    z-index: 9998;
    bottom: 18px;
    left: 18px;
    box-shadow: 0 4px 18px #0002;
}

.cart-panel {
    position: fixed;
    z-index: 9999;
    inset: 0 0 0 auto;
    width: min(420px, 100%);
    background: #fff8ed;
    box-shadow: -8px 0 28px #0002;
    padding: 18px;
    box-sizing: border-box;
    overflow: auto;
    transform: translateX(110%);
    transition: transform .25s;
    color: #194b3e;
}

.cart-panel.open {
    transform: translateX(0);
}

.cart-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #ddd;
    padding-bottom: 12px;
}

.cart-item {
    padding: 12px 0;
    border-bottom: 1px solid #e5dfd5;
}

.cart-item strong,
.cart-item small {
    display: block;
}

.cart-item small {
    margin: 5px 0;
    white-space: pre-wrap;
}

.cart-actions {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    margin-top: 8px;
}

.cart-actions button {
    border: 1px solid #194b3e;
    background: white;
    color: #194b3e;
    border-radius: 7px;
    padding: 4px 10px;
    cursor: pointer;
}

.cart-total {
    font-size: 19px;
    font-weight: 800;
    margin: 18px 0;
}

.cart-empty {
    padding: 24px 0;
    color: #777;
}

.cart-checkout {
    width: 100%;
    background: #ed792c;
}

@media(max-width:480px) {
    .cart-panel {
        width: 100%;
    }
}

/* Checkout modal */

.checkout-modal {
    position: fixed;
    inset: 0;
    z-index: 10001;
    display: none;
    align-items: center;
    justify-content: center;
    padding: 18px;
    box-sizing: border-box;
}

.checkout-modal.is-open {
    display: flex;
}

.checkout-backdrop {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, .55);
}

.checkout-dialog {
    position: relative;
    z-index: 1;
    width: min(440px, 100%);
    max-height: 90vh;
    overflow-y: auto;
    box-sizing: border-box;
    padding: 28px 24px 24px;
    border-radius: 20px;
    background: #f8f3e9;
    color: #194b3e;
    box-shadow: 0 16px 50px #0003;
    font-family: inherit;
}

.checkout-x {
    position: absolute;
    top: 10px;
    left: 14px;
    border: 0;
    background: transparent;
    color: #194b3e;
    font-size: 28px;
    cursor: pointer;
}

.checkout-brand {
    text-align: center;
    color: #194b3e;
    font-size: 25px;
    font-weight: 900;
    letter-spacing: 1px;
}

.checkout-brand span {
    color: #ed792c;
}

.checkout-eyebrow {
    margin: 8px 0 3px;
    text-align: center;
    color: #777;
    font-size: 13px;
}

.checkout-dialog h2 {
    margin: 4px 0 22px;
    text-align: center;
    color: #194b3e;
}

.checkout-form label {
    display: block;
    margin: 12px 0 6px;
    font-size: 14px;
    font-weight: 700;
}

.checkout-form input {
    display: block;
    width: 100%;
    box-sizing: border-box;
    padding: 12px;
    border: 1px solid #d8dfd6;
    border-radius: 10px;
    background: #fff;
    color: #194b3e;
    font: inherit;
}

.checkout-info {
    margin-top: 13px;
    padding: 12px;
    border: 1px solid #dce5dc;
    border-radius: 11px;
    background: #fff;
}

.checkout-info small,
.checkout-info strong,
.checkout-info span {
    display: block;
}

.checkout-info small {
    margin-bottom: 5px;
    color: #777;
}

.checkout-info strong {
    font-size: 14px;
}

.checkout-info span {
    margin-top: 4px;
    font-size: 13px;
}

.checkout-total {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 18px 0 12px;
    padding-top: 14px;
    border-top: 1px solid #d8dfd6;
    font-size: 17px;
    font-weight: 800;
}

.checkout-submit {
    width: 100%;
    padding: 13px;
    border: 0;
    border-radius: 11px;
    background: #ed792c;
    color: #fff;
    font: inherit;
    font-weight: 800;
    cursor: pointer;
}

.checkout-submit:disabled {
    opacity: .65;
    cursor: wait;
}

.checkout-message {
    min-height: 18px;
    margin: 8px 0 12px;
    font-size: 13px;
    line-height: 1.6;
}

.checkout-message.is-success {
    color: #194b3e;
    font-weight: 700;
}

.checkout-message.is-error {
    color: #b42318;
}

body.checkout-no-scroll {
    overflow: hidden;
}

@media (max-width: 480px) {
    .checkout-dialog {
        padding: 26px 18px 20px;
    }
}

`;

document.head.appendChild(orderStyle);

// =====================================
// CART SYSTEM
// =====================================

let orderCart = [];

const cartPanel = document.createElement("aside");

cartPanel.className = "cart-panel";

cartPanel.innerHTML = `
    <div class="cart-head">
        <h2>سلة الطلبات</h2>
        <button class="cart-close" type="button">إغلاق</button>
    </div>

    <div class="cart-content"></div>
`;

document.body.appendChild(cartPanel);

// =====================================
// CHECKOUT MODAL
// =====================================

const checkoutModal = document.createElement("div");
checkoutModal.className = "checkout-modal";
checkoutModal.setAttribute("aria-hidden", "true");

checkoutModal.innerHTML = `
    <div class="checkout-backdrop" data-checkout-close></div>

    <section class="checkout-dialog" role="dialog" aria-modal="true" dir="rtl">
        <button class="checkout-x" type="button" data-checkout-close aria-label="إغلاق">×</button>

        <div class="checkout-brand">2<span>CUPS</span></div>
        <p class="checkout-eyebrow">باقي خطوة ونجهز طلبك</p>
        <h2>إتمام الطلب ☕</h2>

        <form class="checkout-form" novalidate>
            <label for="checkoutName">اسمك</label>
            <input id="checkoutName" name="customerName" type="text"
                placeholder="اسمك" autocomplete="name" required>

            <label for="checkoutPhone">رقم جوالك</label>
            <input id="checkoutPhone" name="customerPhone" type="tel"
                placeholder="05xxxxxxxx" inputmode="tel" autocomplete="tel" required>

            <div class="checkout-info">
                <small>طريقة الاستلام</small>
                <strong>استلام من الفرع</strong>
                <span>طريق السودة – محطة بترولات</span>
            </div>

            <div class="checkout-info">
                <small>طريقة الدفع</small>
                <strong>عند الاستلام</strong>
            </div>

            <div class="checkout-total">
                <span>الإجمالي</span>
                <strong data-checkout-total>0 ريال</strong>
            </div>

            <p class="checkout-message" aria-live="polite"></p>

            <button class="checkout-submit" type="submit">تأكيد الطلب</button>
        </form>
    </section>
`;

document.body.appendChild(checkoutModal);

const checkoutForm = checkoutModal.querySelector(".checkout-form");
const checkoutMessage = checkoutModal.querySelector(".checkout-message");
const checkoutSubmit = checkoutModal.querySelector(".checkout-submit");

function openCheckoutModal() {
    const total = orderCart.reduce(
        (sum, item) => sum + item.price * item.qty, 0
    );

    checkoutModal.querySelector("[data-checkout-total]").textContent =
        `${total} ريال`;

    checkoutMessage.textContent = "";
    checkoutMessage.className = "checkout-message";
    checkoutForm.reset();

    checkoutModal.classList.add("is-open");
    checkoutModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("checkout-no-scroll");
}

function closeCheckoutModal() {
    checkoutModal.classList.remove("is-open");
    checkoutModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("checkout-no-scroll");
}

checkoutModal.addEventListener("click", event => {
    if (event.target.matches("[data-checkout-close]")) {
        closeCheckoutModal();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && checkoutModal.classList.contains("is-open")) {
        closeCheckoutModal();
    }
});

const cartToggle = document.createElement("button");

cartToggle.className = "cart-toggle";
cartToggle.type = "button";
cartToggle.textContent = "السلة (0)";

document.body.appendChild(cartToggle);

// =====================================
// RENDER CART
// =====================================

function renderCart() {

    cartToggle.textContent =
        `السلة (${orderCart.reduce((sum, item) => sum + item.qty, 0)})`;

    const content = cartPanel.querySelector(".cart-content");

    if (!orderCart.length) {
        content.innerHTML = `
            <p class="cart-empty">السلة فارغة حاليًا</p>
        `;
        return;
    }

    content.innerHTML = orderCart.map((item, i) => `
        <div class="cart-item">

            <strong>
                ${item.name}${item.size ? ` — ${item.size}` : ""}
            </strong>

            <small>
                ${item.note ? `ملاحظات: ${item.note}` : "بدون ملاحظات"}
            </small>

            <div class="cart-actions">

                <button data-cart-action="minus"
                    data-cart-index="${i}">−</button>

                <span>${item.qty}</span>

                <button data-cart-action="plus"
                    data-cart-index="${i}">+</button>

                <button data-cart-action="remove"
                    data-cart-index="${i}">حذف</button>

                <span>${item.price * item.qty} ريال</span>

            </div>
        </div>
    `).join("") +

    `
        <div class="cart-total">
            الإجمالي:
            ${orderCart.reduce((sum, item) => sum + item.price * item.qty, 0)}
            ريال
        </div>

        <button class="cart-checkout" type="button">
            تأكيد الطلب
        </button>
    `;
}

// =====================================
// OPEN AND CLOSE PRODUCT DETAILS
// =====================================

function toggleProductDetails(card) {

    const details = card.querySelector(".product-details");
    const toggle = card.querySelector(".product-details-toggle");

    if (!details || !toggle) return;

    const willOpen = details.hidden;

    details.hidden = !willOpen;

    card.classList.toggle("details-open", willOpen);

    card.setAttribute("aria-expanded", String(willOpen));

    toggle.setAttribute("aria-expanded", String(willOpen));
}

productsGrid?.addEventListener("click", event => {

    const card = event.target.closest("[data-product-card]");

    if (!card) return;

    if (event.target.closest("button, select, textarea, input, label, a")) {

        const toggle = event.target.closest(".product-details-toggle");

        if (!toggle) return;
    }

    toggleProductDetails(card);
});

productsGrid?.addEventListener("keydown", event => {

    if (
        (event.key === "Enter" || event.key === " ") &&
        event.target.matches("[data-product-card]")
    ) {
        event.preventDefault();
        toggleProductDetails(event.target);
    }
});

// =====================================
// CHANGE PRODUCT SIZE
// =====================================

productsGrid?.addEventListener("change", event => {

    if (!event.target.matches("[data-size-select]")) return;

    const card = event.target.closest(".product-card");

    card.querySelector("[data-price-label]").textContent =
        `${event.target.selectedOptions[0].dataset.price} ريال`;
});

// =====================================
// ADD PRODUCT TO CART
// =====================================

productsGrid?.addEventListener("click", event => {

    const button = event.target.closest("[data-add-product]");

    if (!button) return;

    const product =
        menuProducts[Number(button.dataset.addProduct)];

    const card = button.closest(".product-card");

    const selected =
        card.querySelector("[data-size-select]")?.selectedOptions[0];

    const size = selected?.value || "";

    const price = selected
        ? Number(selected.dataset.price)
        : product.price;

    const note =
        card.querySelector(".order-note")?.value.trim() || "";

    const existing = orderCart.find(item =>
        item.name === product.name &&
        item.size === size &&
        item.note === note
    );

    if (existing) {
        existing.qty++;
    } else {
        orderCart.push({
            name: product.name,
            size,
            price,
            note,
            qty: 1
        });
    }

    renderCart();

    cartPanel.classList.add("open");
});

// =====================================
// CART BUTTONS
// =====================================

cartToggle.addEventListener("click", () => {
    cartPanel.classList.add("open");
});

cartPanel.querySelector(".cart-close").addEventListener("click", () => {
    cartPanel.classList.remove("open");
});

cartPanel.addEventListener("click", event => {

    const action = event.target.dataset.cartAction;

    if (action) {

        const i = Number(event.target.dataset.cartIndex);

        if (action === "plus") {
            orderCart[i].qty++;
        }

        if (action === "minus") {
            orderCart[i].qty--;
        }

        if (action === "remove" || orderCart[i]?.qty <= 0) {
            orderCart.splice(i, 1);
        }

        renderCart();
        return;
    }

    if (!event.target.matches(".cart-checkout")) return;

    if (!orderCart.length) {
        alert("السلة فارغة!");
        return;
    }

    openCheckoutModal();
});

// =====================================
// ORDER TRACKING
// =====================================

let orderTrackingTimer = null;

const trackingStyle = document.createElement("style");

trackingStyle.textContent = `

.order-tracking {
    position: fixed;
    inset: 0;
    z-index: 10002;
    display: none;
    align-items: center;
    justify-content: center;
    padding: 18px;
    background: rgba(0, 0, 0, .55);
    box-sizing: border-box;
}

.order-tracking.is-open {
    display: flex;
}

.tracking-card {
    width: min(440px, 100%);
    max-height: 90vh;
    overflow-y: auto;
    box-sizing: border-box;
    padding: 26px 22px;
    border-radius: 20px;
    background: #f8f3e9;
    color: #194b3e;
    text-align: center;
    font-family: inherit;
}

.tracking-card h2 {
    margin: 8px 0;
}

.tracking-order-number {
    color: #ed792c;
    font-weight: 800;
    margin: 12px 0 20px;
}

.tracking-steps {
    text-align: right;
    margin: 20px 0;
}

.tracking-step {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 0;
    color: #999;
}

.tracking-step.active {
    color: #194b3e;
    font-weight: 800;
}

.tracking-step.done {
    color: #194b3e;
}

.tracking-dot {
    width: 15px;
    height: 15px;
    flex: 0 0 15px;
    border-radius: 50%;
    background: #d8dfd6;
}

.tracking-step.active .tracking-dot,
.tracking-step.done .tracking-dot {
    background: #ed792c;
}

.tracking-thanks {
    color: #194b3e;
    font-weight: 800;
    line-height: 1.8;
}

.tracking-close {
    width: 100%;
    margin-top: 14px;
    padding: 12px;
    border: 0;
    border-radius: 10px;
    background: #194b3e;
    color: white;
    font: inherit;
    font-weight: 700;
    cursor: pointer;
}

`;

document.head.appendChild(trackingStyle);

const trackingModal = document.createElement("div");
trackingModal.className = "order-tracking";
trackingModal.setAttribute("aria-hidden", "true");

trackingModal.innerHTML = `
    <section class="tracking-card" dir="rtl">
        <div class="checkout-brand">2<span>CUPS</span></div>
        <h2>حالة طلبك 
        <p class="tracking-order-number"></p>

        <div class="tracking-steps">
            <div class="tracking-step" data-status-step="new">
                <span class="tracking-dot"></span>
                <span>تم استلام طلبك</span>
            </div>

            <div class="tracking-step" data-status-step="preparing">
                <span class="tracking-dot"></span>
                <span>طلبك قيد التحضير</span>
            </div>

            <div class="tracking-step" data-status-step="ready">
                <span class="tracking-dot"></span>
                <span>طلبك جاهز للاستلام</span>
            </div>
        </div>

        <p class="tracking-thanks" hidden>
            شكرًا لطلبك من 2CUPS ❤️
            <br>
            نتشرف بخدمتك دائمًا.
        </p>

        <button class="tracking-close" type="button">إغلاق</button>
    </section>
`;

document.body.appendChild(trackingModal);

const trackingOrderNumber =
    trackingModal.querySelector(".tracking-order-number");

const trackingThanks =
    trackingModal.querySelector(".tracking-thanks");

const trackingSteps =
    trackingModal.querySelectorAll("[data-status-step]");

function showTrackingModal(orderId) {
    trackingOrderNumber.textContent = `رقم الطلب: ${orderId}`;
    trackingModal.classList.add("is-open");
    trackingModal.setAttribute("aria-hidden", "false");
}

function closeTrackingModal() {
    trackingModal.classList.remove("is-open");
    trackingModal.setAttribute("aria-hidden", "true");
}

trackingModal.querySelector(".tracking-close").addEventListener("click", () => {
    closeTrackingModal();
});

function updateTrackingDisplay(status) {

    const statuses = ["new", "preparing", "ready"];

    trackingSteps.forEach(step => {
        const stepStatus = step.dataset.statusStep;
        const currentIndex = statuses.indexOf(status);
        const stepIndex = statuses.indexOf(stepStatus);

        step.classList.toggle("done", stepIndex < currentIndex);
        step.classList.toggle("active", stepIndex === currentIndex);
    });

    if (status === "delivered") {
        trackingSteps.forEach(step => {
            step.classList.remove("active", "done");
        });

        trackingThanks.hidden = false;

        setTimeout(() => {
            closeTrackingModal();
            trackingThanks.hidden = true;
            localStorage.removeItem("2cups_current_order");
            clearInterval(orderTrackingTimer);
        }, 3500);

        return;
    }

    trackingThanks.hidden = true;
}

async function checkOrderStatus(orderId, customerPhone) {

    try {
        const response = await fetch(
            `${SUPABASE_URL}/rest/v1/rpc/get_order_status`,
            {
                method: "POST",
                headers: SUPABASE_HEADERS,
                body: JSON.stringify({
                    p_order_id: orderId,
                    p_customer_phone: customerPhone
                })
            }
        );

        if (!response.ok) {
            throw new Error(await response.text());
        }

        const status = await response.json();

        if (!status) return;

        updateTrackingDisplay(status);

    } catch (error) {
        console.error("Tracking error:", error);
    }
}

function startOrderTracking(orderId, customerPhone) {

    clearInterval(orderTrackingTimer);

    localStorage.setItem("2cups_current_order", JSON.stringify({
        orderId,
        customerPhone
    }));

    showTrackingModal(orderId);

    checkOrderStatus(orderId, customerPhone);

    orderTrackingTimer = setInterval(() => {
        checkOrderStatus(orderId, customerPhone);
    }, 5000);
}

// استرجاع الطلب الجاري بعد تحديث الصفحة
(function restoreOrderTracking() {

    const savedOrder = localStorage.getItem("2cups_current_order");

    if (!savedOrder) return;

    try {
        const order = JSON.parse(savedOrder);

        if (order.orderId && order.customerPhone) {
            startOrderTracking(order.orderId, order.customerPhone);
        }
    } catch (error) {
        localStorage.removeItem("2cups_current_order");
    }

})();

// =====================================
// SEND ORDER TO SUPABASE
// =====================================

checkoutForm.addEventListener("submit", async event => {

    event.preventDefault();

    const customerName = checkoutForm.elements.customerName.value.trim();
    const customerPhone = checkoutForm.elements.customerPhone.value.trim();
    const phoneDigits = customerPhone.replace(/[\s-]/g, "");

    if (!customerName) {
        checkoutMessage.textContent = "فضلاً أدخلي اسمك.";
        checkoutMessage.className = "checkout-message is-error";
        return;
    }

    if (!/^(05\d{8}|\+?9665\d{8})$/.test(phoneDigits)) {
        checkoutMessage.textContent =
            "أدخلي رقم جوال سعودي صحيح، مثل 05xxxxxxxx.";
        checkoutMessage.className = "checkout-message is-error";
        return;
    }

    const totalAmount = orderCart.reduce(
        (sum, item) => sum + item.price * item.qty, 0
    );

    const items = orderCart.map(item => ({
        product_name: item.name,
        size: item.size || "",
        quantity: item.qty,
        unit_price: item.price,
        note: item.note || ""
    }));

    checkoutSubmit.disabled = true;
    checkoutSubmit.textContent = "جارٍ إرسال الطلب...";
    checkoutMessage.textContent = "";
    checkoutMessage.className = "checkout-message";

    try {

        const response = await fetch(
            `${SUPABASE_URL}/rest/v1/rpc/submit_order`,
            {
                method: "POST",
                headers: SUPABASE_HEADERS,
                body: JSON.stringify({
                    p_customer_name: customerName,
                    p_customer_phone: customerPhone,
                    p_items: items
                })
            }
        );

        if (!response.ok) {
            throw new Error(await response.text());
        }

        const orderId = await response.json();

        checkoutMessage.textContent =
            `تم استلام طلبك بنجاح! رقم الطلب: ${orderId} — الإجمالي: ${totalAmount} ريال`;

        checkoutMessage.className = "checkout-message is-success";

        orderCart = [];
        renderCart();

        startOrderTracking(orderId, customerPhone);

        setTimeout(() => {
            closeCheckoutModal();
            cartPanel.classList.remove("open");
        }, 2600);

    } catch (error) {

        console.error("Order error:", error);

        checkoutMessage.textContent =
            "تعذر إرسال الطلب. تأكدي من الاتصال وحاولي مرة أخرى.";

        checkoutMessage.className = "checkout-message is-error";

    } finally {

        checkoutSubmit.disabled = false;
        checkoutSubmit.textContent = "تأكيد الطلب";
    }
});

renderCart();

// =====================================
// CATEGORY FILTER
// =====================================

categoryButtons.forEach(button => {

    button.addEventListener("click", function () {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        displayProducts(this.dataset.category);

    });

});

// =====================================
// LANGUAGE BUTTON
// =====================================

if (languageButton) {

    languageButton.addEventListener("click", function () {

        currentLanguage = currentLanguage === "ar" ? "en" : "ar";

        document.documentElement.lang = currentLanguage;

        document.documentElement.dir =
            currentLanguage === "ar" ? "rtl" : "ltr";

        document.querySelectorAll("[data-ar][data-en]").forEach(element => {

            element.textContent =
                element.getAttribute("data-" + currentLanguage);

        });

        languageButton.textContent =
            currentLanguage === "ar" ? "EN" : "AR";

        updateCategoryLanguage();

        const activeCategory =
            document.querySelector(".category-btn.active")?.dataset.category || "all";

        displayProducts(activeCategory);

    });

}

// =====================================
// ORDER CONFIRMATION
// =====================================

function showOrderConfirmation() {

    const confirmation =
        document.getElementById("order-confirmation");

    if (!confirmation) return;

    confirmation.hidden = false;

    confirmation.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// =====================================
// SHOW ALL PRODUCTS INITIALLY
// =====================================

updateCategoryLanguage();
displayProducts("all");
// =====================================
// 2cupI - CUSTOMER AI ASSISTANT
// =====================================

(function init2cupIAssistant() {
    if (document.getElementById("cupi-widget")) return;

    const cupiStyle = document.createElement("style");

    cupiStyle.textContent = `
        #cupi-widget {
            position: fixed;
            right: 18px;
            bottom: 18px;
            z-index: 10000;
            direction: rtl;
            font-family: inherit;
            color: #194b3e;
        }

#cupi-launcher {
    width: 115px;
    height: 115px;
    padding: 0;
    border: 4px solid #ed792c;
    border-radius: 50%;
    background: #ed792c;
    overflow: hidden;
    cursor: pointer;
    box-shadow: 0 5px 20px rgba(237, 121, 44, 0.4);
    transition: transform .25s ease;
}

#cupi-launcher img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: center;
    border-radius: 50%;
    background: #ed792c;
}

#cupi-launcher:hover {
    transform: scale(1.08);
}

#cupi-launcher:active {
    transform: scale(.94);
}

        #cupi-panel {
            position: absolute;
            right: 0;
            bottom: 70px;
            display: none;
            flex-direction: column;
            width: min(360px, calc(100vw - 36px));
            height: min(500px, calc(100vh - 120px));
            overflow: hidden;
            border: 1px solid #e5dfd5;
            border-radius: 18px;
            background: #fffaf2;
            box-shadow: 0 12px 38px #0003;
        }

        #cupi-panel.is-open {
            display: flex;
        }

        .cupi-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            padding: 14px 16px;
            background: #194b3e;
            color: #fff;
        }

        .cupi-header-title {
            font-weight: 800;
            font-size: 16px;
        }

        .cupi-header-subtitle {
            margin-top: 3px;
            font-size: 11px;
            opacity: .85;
        }

        #cupi-close {
            border: 0;
            background: transparent;
            color: #fff;
            font-size: 25px;
            cursor: pointer;
        }

        #cupi-messages {
            display: flex;
            flex: 1;
            flex-direction: column;
            gap: 10px;
            overflow-y: auto;
            padding: 14px;
            background: #fffaf2;
        }

        .cupi-message {
            max-width: 85%;
            padding: 10px 12px;
            border-radius: 13px;
            font-size: 13px;
            line-height: 1.7;
            white-space: pre-wrap;
            overflow-wrap: anywhere;
        }

        .cupi-message.assistant {
            align-self: flex-start;
            border: 1px solid #e8e1d6;
            border-bottom-right-radius: 4px;
            background: #fff;
        }

        .cupi-message.user {
            align-self: flex-end;
            border-bottom-left-radius: 4px;
            background: #e8efe8;
        }

        .cupi-message.error {
            color: #a12622;
        }

        .cupi-composer {
            display: flex;
            align-items: flex-end;
            gap: 8px;
            padding: 10px;
            border-top: 1px solid #e8e1d6;
            background: #fff;
        }

        #cupi-input {
            flex: 1;
            min-width: 0;
            max-height: 90px;
            resize: none;
            border: 1px solid #d8dfd6;
            border-radius: 11px;
            padding: 10px;
            font: inherit;
            font-size: 13px;
            outline-color: #194b3e;
        }

        #cupi-send {
            min-width: 44px;
            height: 42px;
            border: 0;
            border-radius: 10px;
            background: #ed792c;
            color: #fff;
            font-size: 18px;
            cursor: pointer;
        }

        #cupi-send:disabled {
            opacity: .55;
            cursor: wait;
        }

        @media (max-width: 480px) {
            #cupi-widget {
                right: 12px;
                bottom: 12px;
            }

            #cupi-panel {
                right: 0;
                width: calc(100vw - 24px);
                height: min(520px, calc(100vh - 100px));
            }
        }
    `;

    document.head.appendChild(cupiStyle);

    const widget = document.createElement("div");
    widget.id = "cupi-widget";

    widget.innerHTML = `
        <section id="cupi-panel"
            aria-label="2cupI assistant"
            aria-hidden="true">

            <header class="cupi-header">
                <div>
                    <div class="cupi-header-title">2cupI ☕</div>

                    <div class="cupi-header-subtitle"
                        data-cupi-subtitle>
                        مساعدك الذكي في 2CUPS
                    </div>
                </div>

                <button id="cupi-close"
                    type="button"
                    aria-label="Close">
                    ×
                </button>
            </header>

            <div id="cupi-messages" aria-live="polite"></div>

            <form class="cupi-composer" id="cupi-form">

                <textarea id="cupi-input"
                    rows="1"
                    maxlength="1000"
                    placeholder="اكتب رسالتك هنا..."
                    aria-label="Message">
                </textarea>

                <button id="cupi-send"
                    type="submit"
                    aria-label="Send">
                    ➤
                </button>

            </form>
        </section>

    <button id="cupi-launcher"
    type="button"
    aria-label="Open 2cupI">

   <img src="./imges/2cupI-robot.png"
     alt="2cupI AI Assistant">
</button>
    `;

    document.body.appendChild(widget);

    const panel = widget.querySelector("#cupi-panel");
    const launcher = widget.querySelector("#cupi-launcher");
    const closeButton = widget.querySelector("#cupi-close");
    const messagesBox = widget.querySelector("#cupi-messages");
    const form = widget.querySelector("#cupi-form");
    const input = widget.querySelector("#cupi-input");
    const sendButton = widget.querySelector("#cupi-send");
    const subtitle = widget.querySelector("[data-cupi-subtitle]");

    const conversationHistory = [];
    let isSending = false;

    function addCupiMessage(text, sender, isError = false) {
        const bubble = document.createElement("div");

        bubble.className =
            `cupi-message ${sender}${isError ? " error" : ""}`;

        bubble.textContent = text;

        messagesBox.appendChild(bubble);
        messagesBox.scrollTop = messagesBox.scrollHeight;

        return bubble;
    }

    function updateCupiLanguage() {
        const english = currentLanguage === "en";

        widget.style.direction = english ? "ltr" : "rtl";

        subtitle.textContent = english
            ? "Your smart 2CUPS assistant"
            : "مساعدك الذكي في 2CUPS";

        input.placeholder = english
            ? "Type your message..."
            : "اكتب رسالتك هنا...";

        launcher.setAttribute(
            "aria-label",
            english ? "Open 2cupI" : "افتح 2cupI"
        );

        closeButton.setAttribute(
            "aria-label",
            english ? "Close" : "إغلاق"
        );

        sendButton.setAttribute(
            "aria-label",
            english ? "Send" : "إرسال"
        );
    }

    function openCupi() {
        panel.classList.add("is-open");
        panel.setAttribute("aria-hidden", "false");
        launcher.setAttribute("aria-expanded", "true");
        input.focus();
    }

    function closeCupi() {
        panel.classList.remove("is-open");
        panel.setAttribute("aria-hidden", "true");
        launcher.setAttribute("aria-expanded", "false");
    }

    launcher.addEventListener("click", openCupi);
    closeButton.addEventListener("click", closeCupi);

    addCupiMessage(
        currentLanguage === "en"
            ? "Welcome to 2CUPS! How can I help you choose today?"
            : "ياهلا في 2CUPS! ☕ كيف نقدر نساعدك في اختيار طلبك اليوم؟",
        "assistant"
    );

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const message = input.value.trim();

        if (!message || isSending) return;

        addCupiMessage(message, "user");

        conversationHistory.push({
            role: "user",
            text: message
        });

        input.value = "";

        isSending = true;
        sendButton.disabled = true;
        sendButton.textContent = "…";

        const loadingBubble = addCupiMessage(
            currentLanguage === "en"
                ? "Thinking…"
                : "لحظة، أفكر لك...",
            "assistant"
        );

        try {
            const response = await fetch(
                `${SUPABASE_URL}/functions/v1/cupi-chat`,
                {
                    method: "POST",

                    headers: SUPABASE_HEADERS,

                    body: JSON.stringify({
                        message,
                        history: conversationHistory.slice(-8, -1)
                    })
                }
            );

            const result = await response.json();

            loadingBubble.remove();

            if (!response.ok || typeof result.reply !== "string") {
                throw new Error(
                    result.error || "Assistant request failed"
                );
            }

            addCupiMessage(result.reply, "assistant");

            conversationHistory.push({
                role: "model",
                text: result.reply
            });

            if (conversationHistory.length > 8) {
                conversationHistory.splice(
                    0,
                    conversationHistory.length - 8
                );
            }

        } catch (error) {
            console.error("2cupI chat error:", error);

            loadingBubble.remove();

            addCupiMessage(
                currentLanguage === "en"
                    ? "Sorry, the assistant is temporarily unavailable. Please try again."
                    : "عذرًا، المساعد غير متاح حاليًا. حاول مرة أخرى بعد قليل.",
                "assistant",
                true
            );

        } finally {
            isSending = false;
            sendButton.disabled = false;
            sendButton.textContent = "➤";
            input.focus();
        }
    });

    input.addEventListener("keydown", (event) => {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            form.requestSubmit();
        }
    });

    if (languageButton) {
        languageButton.addEventListener(
            "click",
            updateCupiLanguage
        );
    }

    updateCupiLanguage();

})();