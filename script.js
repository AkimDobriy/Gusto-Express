const foods = [
    { id: 1, name: "Бургер Классик", price: 35000, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&auto=format&fit=crop" },
    { id: 2, name: "Пицца Маргарита", price: 65000, img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&auto=format&fit=crop" },
    { id: 3, name: "Чизкейк", price: 25000, img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&auto=format&fit=crop" },
    { id: 4, name: "Суши Сет", price: 120000, img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&auto=format&fit=crop" },
    { id: 5, name: "Салат Цезарь", price: 40000, img: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400&auto=format&fit=crop" },
    { id: 6, name: "Стейк Рибай", price: 150000, img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&auto=format&fit=crop" },
    { id: 7, name: "Паста Карбонара", price: 55000, img: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&auto=format&fit=crop" },
    { id: 8, name: "Мороженое", price: 15000, img: "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=400&auto=format&fit=crop" },
    { id: 9, name: "Хот-Дог", price: 18000, img: "https://images.unsplash.com/photo-1541214113241-21578d2d9b62?w=400&auto=format&fit=crop" },
    { id: 10, name: "Тирамису", price: 30000, img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&auto=format&fit=crop" },
    { id: 11, name: "Рамен", price: 45000, img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&auto=format&fit=crop" },

    // ✅ ПЛОВ (исправлено)
    { id: 12, name: "Плов", price: 35000, img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&auto=format&fit=crop" },

    { id: 13, name: "Круассан", price: 12000, img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&auto=format&fit=crop" },

    // ✅ НАГГЕТСЫ (исправлено)
    { id: 14, name: "Наггетсы", price: 22000, img: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=400&auto=format&fit=crop" },

    { id: 15, name: "Картофель Фри", price: 15000, img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&auto=format&fit=crop" },
    { id: 16, name: "Кола", price: 8000, img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&auto=format&fit=crop" }
];

const langData = {
    ru: { nav_home: "Главная", nav_menu: "Меню", nav_contacts: "Контакты", cart: "Корзина", add: "В корзину", currency: "сум", hero_title: "Вкусная еда с доставкой", hero_subtitle: "Закажите сейчас" },
    uz: { nav_home: "Asosiy", nav_menu: "Menyu", nav_contacts: "Kontaktlar", cart: "Savat", add: "Savatga", currency: "so'm", hero_title: "Mazali taomlar yetkazib berish", hero_subtitle: "Hoziroq buyurtma bering" },
    en: { nav_home: "Home", nav_menu: "Menu", nav_contacts: "Contacts", cart: "Cart", add: "To Cart", currency: "sum", hero_title: "Delicious Food Delivery", hero_subtitle: "Order now" }
};

let currentCartTotal = 0;

function renderMenu() {
    const grid = document.getElementById('foodGrid');
    grid.innerHTML = foods.map(food => `
        <div class="card">
            <img src="${food.img}" class="card-img"
                 onerror="this.src='https://via.placeholder.com/400x300?text=No+Image'">
            <div class="card-info">
                <h3>${food.name}</h3>
                <p class="price">${food.price.toLocaleString()} <span data-key="currency">сум</span></p>
            </div>
            <div class="quantity-controls">
                <button class="qty-btn" onclick="updateQty(${food.id}, -1)">-</button>
                <span class="qty-val" id="qty-${food.id}">1</span>
                <button class="qty-btn" onclick="updateQty(${food.id}, 1)">+</button>
            </div>
            <button class="btn-add" data-key="add" onclick="addToCart(${food.id})">В корзину</button>
        </div>
    `).join('');
}

function updateQty(id, delta) {
    const qtyEl = document.getElementById(`qty-${id}`);
    let val = parseInt(qtyEl.textContent) + delta;
    if (val < 1) val = 1;
    qtyEl.textContent = val;
}

function addToCart(id) {
    const qty = parseInt(document.getElementById(`qty-${id}`).textContent);
    currentCartTotal += qty;
    document.getElementById('cartCount').textContent = currentCartTotal;
    document.getElementById(`qty-${id}`).textContent = 1;
}

function toggleLang() {
    document.getElementById('langList').classList.toggle('active');
}

function changeLang(lang) {
    const data = langData[lang];
    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (data[key]) el.textContent = data[key];
    });
    const flags = { ru: 'ru.png', uz: 'uz.png', en: 'gb.png' };
    const names = { ru: 'Русский', uz: "O'zbekcha", en: 'English' };
    document.getElementById('cur-flag').src = `https://flagcdn.com/w20/${flags[lang]}`;
    document.getElementById('cur-lang').textContent = names[lang];
    toggleLang();
}

renderMenu();
changeLang('ru');