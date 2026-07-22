// ==========================================================================
// script.js
// Два независимых блока:
//   1. Бургер-меню — работает на всех страницах.
//   2. Каталог и фильтр — работают, только если на странице есть #carsGrid
//      (то есть только на catalog.php). Остальные страницы просто
//      пропускают этот код, потому что document.getElementById вернёт null.
// ==========================================================================


// ---------- 0. ГОД В ФУТЕРЕ ----------
// В версии на PHP год подставлялся на сервере через date('Y').
// Без PHP делаем то же самое в браузере через объект Date.
const currentYearEl = document.getElementById('currentYear');
if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
}


// ---------- 1. БУРГЕР-МЕНЮ ----------

const burgerButton = document.getElementById('burgerButton');
const mainNav = document.getElementById('mainNav');

if (burgerButton && mainNav) {
    burgerButton.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('is-open');
        burgerButton.classList.toggle('is-open', isOpen);

        // aria-expanded нужен для скринридеров: сообщает, что меню открыто
        burgerButton.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
}


// ---------- 2. ДАННЫЕ КАТАЛОГА ----------

// Массив объектов — это и есть наша "база данных" без backend.
// Каждый объект — одна карточка автомобиля.
const cars = [
    {
        id: 1,
        brand: 'Kia',
        model: 'Rio',
        year: 2022,
        price: 989000,
        image: 'https://placehold.co/600x400/ecEEF1/2b2f36?text=Kia+Rio',
    },
    {
        id: 2,
        brand: 'Hyundai',
        model: 'Creta',
        year: 2023,
        price: 1650000,
        image: 'https://placehold.co/600x400/ecEEF1/2b2f36?text=Hyundai+Creta',
    },
    {
        id: 3,
        brand: 'Lada',
        model: 'Vesta',
        year: 2021,
        price: 720000,
        image: 'https://placehold.co/600x400/ecEEF1/2b2f36?text=Lada+Vesta',
    },
    {
        id: 4,
        brand: 'Lada',
        model: 'Granta',
        year: 2023,
        price: 650000,
        image: 'https://placehold.co/600x400/ecEEF1/2b2f36?text=Lada+Granta',
    },
    {
        id: 5,
        brand: 'Chery',
        model: 'Tiggo 4',
        year: 2023,
        price: 1890000,
        image: 'https://placehold.co/600x400/ecEEF1/2b2f36?text=Chery+Tiggo+4',
    },
    {
        id: 6,
        brand: 'Geely',
        model: 'Coolray',
        year: 2022,
        price: 1790000,
        image: 'https://placehold.co/600x400/ecEEF1/2b2f36?text=Geely+Coolray',
    },
    {
        id: 7,
        brand: 'Toyota',
        model: 'Camry',
        year: 2020,
        price: 2450000,
        image: 'https://placehold.co/600x400/ecEEF1/2b2f36?text=Toyota+Camry',
    },
    {
        id: 8,
        brand: 'Hyundai',
        model: 'Solaris',
        year: 2021,
        price: 990000,
        image: 'https://placehold.co/600x400/ecEEF1/2b2f36?text=Hyundai+Solaris',
    },
];
// TODO: заменить изображения-заглушки (placehold.co) на реальные фото автомобилей
// из папки images/cars/, когда они появятся.


// ---------- 3. РЕНДЕР И ФИЛЬТР (только для catalog.php) ----------

const carsGrid = document.getElementById('carsGrid');

if (carsGrid) {
    const filterBrand = document.getElementById('filterBrand');
    const filterPrice = document.getElementById('filterPrice');
    const catalogCount = document.getElementById('catalogCount');

    // Заполняем список марок автоматически из данных, а не руками в HTML —
    // если завтра добавится новая марка в массив cars, в фильтре она появится сама.
    const brands = [...new Set(cars.map((car) => car.brand))].sort();

    brands.forEach((brand) => {
        const option = document.createElement('option');
        option.value = brand;
        option.textContent = brand;
        filterBrand.appendChild(option);
    });

    // Рисует переданный список машин в виде карточек
    function renderCars(list) {
        carsGrid.innerHTML = '';

        list.forEach((car) => {
            const card = document.createElement('article');
            card.className = 'car-card';

            // Числа с разделителем разрядов: 1650000 -> "1 650 000"
            const formattedPrice = car.price.toLocaleString('ru-RU');

            card.innerHTML = `
                <img src="${car.image}" alt="${car.brand} ${car.model}, ${car.year} год" class="car-card__image">
                <div class="car-card__body">
                    <h3 class="car-card__title">${car.brand} ${car.model}, ${car.year}</h3>
                    <p class="car-card__price">${formattedPrice} ₽</p>
                    <a href="#" class="btn btn--outline">Подробнее</a>
                </div>
            `;

            carsGrid.appendChild(card);
        });

        catalogCount.textContent = `Найдено автомобилей: ${list.length}`;
    }

    // Берёт текущие значения фильтров и заново отрисовывает список
    function applyFilters() {
        const selectedBrand = filterBrand.value;
        const maxPrice = filterPrice.value;

        const filtered = cars.filter((car) => {
            const matchesBrand = selectedBrand === 'all' || car.brand === selectedBrand;
            const matchesPrice = maxPrice === 'all' || car.price <= Number(maxPrice);
            return matchesBrand && matchesPrice;
        });

        renderCars(filtered);
    }

    filterBrand.addEventListener('change', applyFilters);
    filterPrice.addEventListener('change', applyFilters);

    // Первая отрисовка — сразу все автомобили
    renderCars(cars);
}
