const dbProducts = [];

const brandsList = ["Koch Chemie", "CarPro", "Soft99", "Sonax", "Meguiar's", "Intertool"];
const categoriesList = ["koch", "carpro", "soft99", "detailing", "interior", "tools", "consumables"];

// НОВІ РЕАЛІСТИЧНІ ФОТОГРАФІЇ ТОВАРІВ ЗА КАТЕГОРІЯМИ
const imageCollections = {
    koch: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=400&q=80", // Каністри професійні
    carpro: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=400&q=80", // Хімія детайлінг фін
    soft99: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=400&q=80", // Преміум банки захисту
    detailing: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=400&q=80", // Рукавиці та мийка кузова
    interior: "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=400&q=80", // Хімчистка салони
    tools: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=400&q=80", // Слюсарні ключі та кейси
    consumables: "https://images.unsplash.com/photo-1617469167446-80e3a4465558?auto=format&fit=crop&w=400&q=80" // Дрібні витратні матеріали СТО
};

const productNamesPool = {
    koch: ["H9.02 Heavy Cut Паста", "M3.02 Micro Cut Антиголограм", "P6.01 Очисник-поліроль", "F6.01 Тонка абразивна суміш", "MultiInteriorCleaner Салон", "Teerwasche ТЖ Видалення бітуму", "ReactiveWheelCleaner Диски", "SpeedGlassCleaner Скло", "RefreshCockpitCare Пластик", "GentleSnowFoam Активна піна", "Motorplast Консервант двигуна"],
    carpro: ["CQuartz UK 3.0 Кераміка", "IronX Очисник залізистих вкраплень", "Eraser Знежирювач лаку", "Reload Кварцовий силант", "Reset Інтенсивний автошампунь", "Perl Концентрат для пластику/гуми", "Ech2O Безводна мийка & лубрикант", "Fog Fight Антитуман", "Inside Очисник шкіри та вінілу", "Clarify Преміальний спрей для скла", "Elixir Швидкий деталінг блиск"],
    soft99: ["Fusso Coat 12 Months Твердий віск", "Glaco Roll On Антидощ тривалий", "New Pitch Ton Спрей від смоли", "Micro Liquid Compound Очисник", "Luxury Gloss Рідкий преміум віск", "Water Block Захист від водных плям", "King of Gloss Яскравий глянець", "Kiwi Silk Шампунь з воском", "Tire Black Гель для чорніння"],
    detailing: ["Преміум рушник для сушіння XL", "Набір пензликів для стиків", "Рукавиця з вовни мериноса", "Круг поролоновий полірувальний", "Аплікатор мікрофібровий", "Відро з сепаратором бруду", "Турбосушка ручна електрична", "Скребок силіконовий для води"],
    interior: ["Очисник тканинної оббивки Foam", "Кондиціонер преміум шкіри Aloe", "APC Універсальний концентрат", "Нейтралізатор стійких запахів", "Плямовивідник масляних плям", "Матовий захисного спрей вінілу", "Захисний засіб текстилю Guard", "Антибактеріальна піна повітроводів"],
    tools: ["Набір професійних ключів 82 од.", "Динамометричний ключ 1/2 PRO", "Гідравлічний підкатний домкрат 3т", "Сканер OBD2 універсальний Мульти", "Набір ударних викруток CR-V", "Пневматичний гайковерт 1200 Нм", "Ліхтар інспекційний магнітний"],
    consumables: ["Хомути нейлонові набір 100 шт", "Мідне мастило-спрей термостійке", "Кліпси автомобільні мікс 50 шт", "Стрічка ізоляційна тканинна СТО", "Змазка силіконова водовідштовхуюча", "Анаеробний фіксатор різьби", "Очисник гальмівних дисків швидкий"]
};

// Згенерувати 154 товари
let idCounter = 1;
categoriesList.forEach(cat => {
    const pool = productNamesPool[cat] || productNamesPool["detailing"];
    for(let i=0; i<22; i++) {
        const nameTemplate = pool[i % pool.length];
        const brand = cat === "koch" ? "Koch Chemie" : (cat === "carpro" ? "CarPro" : (cat === "soft99" ? "Soft99" : brandsList[i % brandsList.length]));
        
        dbProducts.push({
            id: idCounter,
            category: cat,
            brand: brand,
            name: `${brand} ${nameTemplate} (Код #${i+100})`,
            price: Math.floor(Math.random() * (1200 - 180 + 1)) + 180 + (cat === "tools" ? 2200 : 0),
            desc: `Високоякісний продукт сертифікованого походження. Призначений для тривалого професійного догляду за автомобілем. Забезпечує стабільну стійкість та ідеальний результат обслуговування кузова або агрегатів СТО.`,
            usage: `Спосіб застосування: 1. Повністю очистіть та підготуйте поверхню. 2. Нанесіть невелику кількість складу. 3. Зачекайте 2-3 хвилини для активації формули. 4. Рівномірно розполіруйте сухою чистой мікрофіброю.`,
            img: imageCollections[cat]
        });
        idCounter++;
    }
});

// Стан
let selectedCategory = 'all';
let cart = JSON.parse(localStorage.getItem('cartData')) || [];
let compareList = JSON.parse(localStorage.getItem('compareData')) || [];
let discountRate = 1;
let maxPriceFilter = 4000;

function initApp() {
    renderCatalog();
    renderSingleProduct();
    updateCartBadge();
    updateCompareBadge();
    showUserWelcome();

    document.getElementById('search-input')?.addEventListener('input', renderCatalog);
    document.getElementById('sort-select')?.addEventListener('change', renderCatalog);
    
    // Фільтр ціни в реальному часі
    const prRange = document.getElementById('price-range');
    if(prRange) {
        prRange.addEventListener('input', (e) => {
            maxPriceFilter = parseInt(e.target.value);
            document.getElementById('price-range-val').innerText = maxPriceFilter + " ₴";
            renderCatalog();
        });
    }

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            selectedCategory = e.target.getAttribute('data-category');
            renderCatalog();
        });
    });
}

function showUserWelcome() {
    const session = localStorage.getItem('userSession');
    const badge = document.getElementById('welcome-user');
    if(badge && session) {
        badge.innerText = `👨‍🔧 ${session.split('@')[0]}`;
    }
}

function renderCatalog() {
    const container = document.getElementById('products-container');
    if (!container) return;

    const query = document.getElementById('search-input')?.value.toLowerCase().trim() || "";
    const sort = document.getElementById('sort-select')?.value || "default";

    let items = dbProducts;
    if (selectedCategory !== 'all') items = items.filter(p => p.category === selectedCategory);
    if (query !== "") items = items.filter(p => p.name.toLowerCase().includes(query) || p.brand.toLowerCase().includes(query));
    
    // Фільтрація за ціною
    items = items.filter(p => p.price <= maxPriceFilter);

    let sorted = [...items];
    if (sort === 'price-asc') sorted.sort((a,b) => a.price - b.price);
    else if (sort === 'price-desc') sorted.sort((a,b) => b.price - a.price);
    else if (sort === 'name-asc') sorted.sort((a,b) => a.name.localeCompare(b.name));

    container.innerHTML = '';
    sorted.forEach(p => {
        const isComp = compareList.includes(p.id);
        container.innerHTML += `
            <div class="product-card">
                <div class="product-img" style="background-image: url('${p.img}')" onclick="window.location.href='product.html?id=${p.id}'"></div>
                <div class="product-info">
                    <small style="color:var(--accent-color); font-weight:800; text-transform:uppercase;">${p.brand}</small>
                    <div class="product-title" onclick="window.location.href='product.html?id=${p.id}'">${p.name}</div>
                    <div class="product-desc">${p.desc}</div>
                    <div class="product-price">${p.price} ₴</div>
                    <div class="btn-group">
                        <button class="compare-btn ${isComp ? 'active' : ''}" onclick="toggleCompare(${p.id}, this)">📊</button>
                        <button class="buy-btn" onclick="addToCart(${p.id})">Купити</button>
                    </div>
                </div>
            </div>
        `;
    });
}

// Рендер product.html + СИСТЕМА ВІДГУКІВ
function renderSingleProduct() {
    const wrapper = document.getElementById('product-single-wrapper');
    if(!wrapper) return;

    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const prod = dbProducts.find(item => item.id === id);

    if(prod) {
        wrapper.innerHTML = `
            <div><img src="${prod.img}" style="width:100%; border-radius:10px; border:1px solid var(--glass-border);"></div>
            <div>
                <small style="color:var(--accent-color); font-weight:900; text-transform:uppercase;">${prod.brand}</small>
                <h1 style="margin: 10px 0; font-size:2rem;">${prod.name}</h1>
                <div style="background:rgba(0,0,0,0.3); padding:15px; border-radius:8px; margin-bottom:20px;">
                    <span style="font-size:1.8rem; font-weight:900;">${prod.price} ₴</span>
                </div>
                <h3 style="margin-bottom:8px; color:var(--accent-color);">📋 Технічний опис:</h3>
                <p style="color:var(--text-muted); margin-bottom:20px; line-height:1.5;">${prod.desc}</p>
                <h3 style="margin-bottom:8px; color:var(--success);">🛑 Спосіб застосування:</h3>
                <p style="color:var(--text-main); margin-bottom:25px; line-height:1.5; background:rgba(56,176,0,0.1); padding:12px; border-left:4px solid var(--success); border-radius:4px;">${prod.usage}</p>
                <button class="buy-btn" onclick="addToCart(${prod.id}); alert('Додано в кошик!');" style="padding:12px; font-size:1.1rem;">Додати до кошика 🛒</button>
            </div>
        `;
        renderReviewsList(prod.id);
    }
}

function renderReviewsList(prodId) {
    const rBox = document.getElementById('reviews-box');
    if(!rBox) return;
    
    let allReviews = JSON.parse(localStorage.getItem('prod_reviews_' + prodId)) || [
        {user: "Максим СТО", text: "Чудовий засіб, хімія працює ідеально, замовляємо на сервіс постійно.", stars: "⭐⭐⭐⭐⭐"}
    ];

    rBox.innerHTML = '';
    allReviews.forEach(r => {
        rBox.innerHTML += `
            <div style="background:rgba(255,255,255,0.02); padding:10px; border-radius:6px; margin-bottom:10px; border:1px solid var(--glass-border);">
                <div style="display:flex; justify-content:space-between; margin-bottom:5px;">
                    <b>👤 ${r.user}</b> <span style="color:var(--accent-color);">${r.stars}</span>
                </div>
                <p style="color:var(--text-muted); font-size:0.9rem;">${r.text}</p>
            </div>
        `;
    });
}

function addNewReview() {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const text = document.getElementById('review-text').value.trim();
    const rating = parseInt(document.getElementById('review-rating').value);

    if(!text) return alert('Напишіть текст відгуку!');
    
    const user = localStorage.getItem('userSession') ? localStorage.getItem('userSession').split('@')[0] : "Анонімний майстер";
    let stars = "⭐".repeat(rating);

    let allReviews = JSON.parse(localStorage.getItem('prod_reviews_' + id)) || [
        {user: "Максим СТО", text: "Чудовий засіб, хімія працює ідеально, замовляємо на сервіс постійно.", stars: "⭐⭐⭐⭐⭐"}
    ];

    allReviews.push({user, text, stars});
    localStorage.setItem('prod_reviews_' + id, JSON.stringify(allReviews));
    document.getElementById('review-text').value = '';
    renderReviewsList(id);
}

// Логіка Кошика
function addToCart(id) {
    const prod = dbProducts.find(p => p.id === id);
    const exist = cart.find(i => i.id === id);
    if(exist) exist.qty++; else cart.push({...prod, qty: 1});
    saveCart();
}

function saveCart() {
    localStorage.setItem('cartData', JSON.stringify(cart));
    updateCartBadge();
    updateCartModalList();
}

function updateCartBadge() {
    const el = document.getElementById('cart-count');
    if(el) el.innerText = cart.reduce((acc, i) => acc + i.qty, 0);
}

function toggleCart(show) {
    const m = document.getElementById('cart-modal');
    if(m) m.style.display = show ? 'flex' : 'none';
    if(show) updateCartModalList();
}

function updateCartModalList() {
    const list = document.getElementById('cart-items-list');
    if(!list) return;
    let total = 0;
    list.innerHTML = '';
    cart.forEach(item => {
        total += item.price * item.qty;
        list.innerHTML += `
            <div style="display:flex; justify-content:space-between; margin-bottom:8px; border-bottom:1px solid var(--glass-border); padding-bottom:4px;">
                <div><span style="font-size:0.85rem;">${item.name}</span><br><small>${item.price} ₴ x ${item.qty}</small></div>
                <button onclick="removeCartItem(${item.id})" style="background:none; border:none; color:var(--danger); cursor:pointer;">❌</button>
            </div>
        `;
    });
    document.getElementById('cart-total').innerText = Math.round(total * discountRate);
}

function removeCartItem(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
}

function applyPromo() {
    if(document.getElementById('promo-input').value === 'CARBON10') {
        discountRate = 0.9; alert('Промокод діє: Знижка 10% активована!'); updateCartModalList();
    } else alert('Невірний код');
}

function handleOrder(e) {
    e.preventDefault(); alert('Замовлення успішно передано на пакування в логістичний вузол СТО!'); cart = []; saveCart(); toggleCart(false);
}

// Порівняння
function toggleCompare(id, btn) {
    const idx = compareList.indexOf(id);
    if(idx > -1) { compareList.splice(idx, 1); btn.classList.remove('active'); }
    else { if(compareList.length >= 3) return alert('Дозволено порівнювати максимум 3 позиції!'); compareList.push(id); btn.classList.add('active'); }
    localStorage.setItem('compareData', JSON.stringify(compareList));
    updateCompareBadge();
}

function updateCompareBadge() {
    const el = document.getElementById('compare-count');
    if(el) el.innerText = compareList.length;
}

function toggleCompareModal(show) {
    const m = document.getElementById('compare-modal');
    if(m) m.style.display = show ? 'flex' : 'none';
    if(show) {
        const wr = document.getElementById('compare-table-wrapper');
        if(compareList.length === 0) { wr.innerHTML = '<p style="color:var(--text-muted); text-align:center; padding:15px;">Немає засобів для порівняння параметрів.</p>'; return; }
        const items = dbProducts.filter(p => compareList.includes(p.id));
        wr.innerHTML = `
            <table class="compare-table">
                <tr><th>Параметр</th>${items.map(i => `<th>${i.name}</th>`).join('')}</tr>
                <tr><td>Виробник</td>${items.map(i => `<td>${i.brand}</td>`).join('')}</tr>
                <tr><td>Ціна (роздріб)</td>${items.map(i => `<td style="color:var(--accent-color); font-weight:bold;">${i.price} ₴</td>`).join('')}</tr>
            </table>
        `;
    }
}

window.addEventListener('DOMContentLoaded', initApp);