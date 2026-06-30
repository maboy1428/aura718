// script.js
(function() {
    // --- Меню товаров ---
    const menuItems = [
        { id:1, name:"Батон нарезной", desc:"Пшеничный, воздушный", price:"65 ₽", category:"bread", img:"https://images.unsplash.com/photo-1549931319-a545799f7b1a?w=400&h=300&fit=crop" },
        { id:2, name:"Ржаной хлеб", desc:"Плотный, ароматный", price:"70 ₽", category:"bread", img:"https://images.unsplash.com/photo-1509440159596-0249088872e4?w=400&h=300&fit=crop" },
        { id:3, name:"Круассан с шоколадом", desc:"Слоёное тесто, тёмный шоколад", price:"120 ₽", category:"sweet", img:"https://images.unsplash.com/photo-1623334044303-1e4f7e3c5a6c?w=400&h=300&fit=crop" },
        { id:4, name:"Булочка с корицей", desc:"Мягкая, с глазурью", price:"95 ₽", category:"sweet", img:"https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=400&h=300&fit=crop" },
        { id:5, name:"Пирог с мясом", desc:"Сочная начинка, дрожжевое тесто", price:"210 ₽", category:"pie", img:"https://images.unsplash.com/photo-1603073163308-9654c3fb70b5?w=400&h=300&fit=crop" },
        { id:6, name:"Пирог с яблоком", desc:"Корица, песочное тесто", price:"180 ₽", category:"pie", img:"https://images.unsplash.com/photo-1568571780765-9276ac8a0b6a?w=400&h=300&fit=crop" },
        { id:7, name:"Капучино", desc:"Классический зерновой", price:"150 ₽", category:"coffee", img:"https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop" },
        { id:8, name:"Латте", desc:"Молоко, эспрессо", price:"160 ₽", category:"coffee", img:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop" },
        { id:9, name:"Чай облепиховый", desc:"С мёдом и пряностями", price:"130 ₽", category:"coffee", img:"https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&h=300&fit=crop" }
    ];

    const menuGrid = document.getElementById('menuGrid');
    const filterButtons = document.querySelectorAll('.filter-btn');

    function renderMenu(category = 'all') {
        if (!menuGrid) return;
        const filtered = category === 'all' ? menuItems : menuItems.filter(item => item.category === category);
        menuGrid.innerHTML = filtered.map(item => `
            <div class="menu-card">
                <img src="${item.img}" alt="${item.name}">
                <div class="menu-info">
                    <h3>${item.name}</h3>
                    <p class="desc">${item.desc}</p>
                    <div class="price">${item.price}</div>
                    <button class="order-btn" onclick="document.getElementById('contacts').scrollIntoView({behavior:'smooth'})">Заказать</button>
                </div>
            </div>
        `).join('');
    }

    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            renderMenu(this.dataset.category);
        });
    });

    renderMenu('all');

    // --- Форма обратной связи ---
    const form = document.getElementById('contactForm');
    if(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const contact = document.getElementById('phoneEmail').value.trim();
            const msg = document.getElementById('message').value.trim();
            const statusDiv = document.getElementById('formStatus');
            if(!name || !contact) {
                statusDiv.innerHTML = '<span style="color:red;">Пожалуйста, заполните обязательные поля</span>';
                return;
            }
            statusDiv.innerHTML = '<span style="color:green;">Сообщение отправлено! Мы свяжемся с вами.</span>';
            form.reset();
            setTimeout(() => { statusDiv.innerHTML = ''; }, 4000);
        });
    }

    // --- Яндекс.Карта с меткой по координатам ---
    function initMap() {
        if (typeof ymaps === 'undefined') {
            console.warn('API Яндекс.Карт не загружен. Проверьте ключ.');
            return;
        }
        ymaps.ready(() => {
            const mapContainer = document.getElementById('map');
            if (!mapContainer) return;

            const map = new ymaps.Map(mapContainer, {
                center: [54.742524, 55.956949], // ваши координаты (Уфа)
                zoom: 15,
                controls: ['zoomControl', 'fullscreenControl']
            });

            // Добавление метки
            const placemark = new ymaps.Placemark(
                [54.742524, 55.956949],
                {
                    hintContent: 'Хлебико',
                    balloonContent: 'ул. Ленина, 124а, Уфа<br>Ежедневно 07:00–21:00'
                },
                {
                    preset: 'islands#orangeIcon',
                    iconColor: '#d38b5d'
                }
            );

            map.geoObjects.add(placemark);
        });
    }

    // Запуск инициализации карты после загрузки страницы
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMap);
    } else {
        initMap();
    }
})();