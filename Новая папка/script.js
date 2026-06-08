// ========== ДАННЫЕ ГАЛЕРЕИ ==========
const imagesData = [
    { id: 1, title: "Эпичный прыжок", category: "action", likes: 12, date: "15 марта 2024", description: "Атакующий удар в прыжке — визитная карточка волейбола. Игрок взлетает выше сетки и мощно бьёт по мячу." },
    { id: 2, title: "Сборная России", category: "team", likes: 8, date: "20 марта 2024", description: "Сборная России по волейболу после победы на чемпионате мира. Командный дух и профессионализм." },
    { id: 3, title: "Олимпийский стадион", category: "stadium", likes: 5, date: "5 апреля 2024", description: "Главная арена Олимпийских игр по волейболу. Тысячи зрителей приходят поддержать любимые команды." },
    { id: 4, title: "Блок в защите", category: "action", likes: 15, date: "10 апреля 2024", description: "Идеально поставленный блок останавливает любую атаку. Три игрока прыгают одновременно, создавая стену." },
    { id: 5, title: "Сборная Бразилии", category: "team", likes: 10, date: "12 апреля 2024", description: "Легендарная команда, трёхкратные чемпионки Олимпиады. Бразильский волейбол славится техникой и эмоциями." },
    { id: 6, title: "Стадион в Японии", category: "stadium", likes: 6, date: "18 апреля 2024", description: "Современная арена с самым большим количеством зрителей. Японские болельщики известны своей поддержкой." },
    { id: 7, title: "Подача в прыжке", category: "action", likes: 20, date: "22 апреля 2024", description: "Силовая подача может достигать скорости 130 км/ч! Это одно из самых зрелищных действий в волейболе." },
    { id: 8, title: "Сборная Польши", category: "team", likes: 7, date: "25 апреля 2024", description: "Чемпионы мира 2018 года — настоящие фанаты волейбола. В Польше волейбол — национальный вид спорта." }
];

let currentFilter = "all";
let currentPage = "home";

// ========== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ==========
function getCategoryName(category) {
    const names = { 
        action: "🏐 игровой момент", 
        team: "👥 команда", 
        stadium: "🏟️ стадион" 
    };
    return names[category] || category;
}

function getCategoryEmoji(category) {
    const emojis = { 
        action: "🏐🔥", 
        team: "👥🏆", 
        stadium: "🏟️⚡" 
    };
    return emojis[category] || "🏐";
}

function updateStats() {
    const imageCounter = document.getElementById("image-counter");
    const totalLikesSpan = document.getElementById("total-likes");
    
    if (imageCounter) {
        const visibleImages = currentFilter === "all" ? imagesData : imagesData.filter(img => img.category === currentFilter);
        imageCounter.textContent = visibleImages.length;
    }
    
    if (totalLikesSpan) {
        const totalLikes = imagesData.reduce((sum, img) => sum + img.likes, 0);
        totalLikesSpan.textContent = totalLikes;
    }
}

function handleLike(e) {
    e.stopPropagation();
    const btn = e.currentTarget;
    const imageId = parseInt(btn.dataset.id);
    const image = imagesData.find(img => img.id === imageId);
    
    if (image) {
        image.likes++;
        const likeSpan = btn.querySelector(".like-count");
        if (likeSpan) likeSpan.textContent = image.likes;
        updateStats();
        
        btn.style.transform = "scale(1.2)";
        setTimeout(() => { btn.style.transform = "scale(1)"; }, 200);
    }
}

function attachLikeEvents() {
    document.querySelectorAll(".like-btn").forEach(btn => {
        btn.removeEventListener("click", handleLike);
        btn.addEventListener("click", handleLike);
    });
}

function renderGalleryContent() {
    const filteredImages = currentFilter === "all" ? imagesData : imagesData.filter(img => img.category === currentFilter);
    
    if (filteredImages.length === 0) {
        return '<div style="text-align:center; padding:60px; color:#7ab3c8;">😢 Нет изображений в этой категории</div>';
    }
    
    return filteredImages.map(img => `
        <article class="image-card" data-category="${img.category}">
            <div class="card-image">
                <div class="placeholder-img">
                    ${getCategoryEmoji(img.category)}<br>
                    ${img.title}
                </div>
                <div class="image-overlay">
                    <button class="like-btn" data-id="${img.id}">
                        ❤️ <span class="like-count">${img.likes}</span>
                    </button>
                </div>
            </div>
            <div class="card-content">
                <h3 class="image-title">${img.title}</h3>
                <p class="image-date">📅 ${img.date}</p>
                <p class="image-description">${img.description}</p>
                <div class="image-tags">
                    <span class="tag">🏷️ ${getCategoryName(img.category)}</span>
                </div>
            </div>
        </article>
    `).join("");
}


function renderHomePage() {
    return `
        <div class="container">
            <section class="hero">
                <h2>🏐 Игра, скорость и команда</h2>
                <p>Волейбол — это не просто спорт, это образ жизни</p>
            </section>
            <section class="content-section">
                <h2>🏐 О чём этот сайт?</h2>
                <p>Этот сайт посвящён одному из самых динамичных и зрелищных видов спорта — <strong style="color:#2a7ab5">волейболу</strong>. Здесь вы найдёте интересные материалы о правилах, тактике и великих игроках, изменивших игру.</p>
                <p>Волейбол был придуман в 1895 году Уильямом Морганом и с тех пор завоевал миллионы сердец по всему миру. Это спорт, где важны не только сила, но и командная работа, реакция и стратегическое мышление.</p>

                <h2>⭐ Почему волейбол — это интересно?</h2>
                <ul class="reasons-list">
                    <li>🚀 Развивает скорость реакции и координацию движений</li>
                    <li>🤝 Учит работать в команде и доверять партнёрам</li>
                    <li>🏆 Доступен всем: от любителей до Олимпийских игр</li>
                    <li>🎯 Зрелищные розыгрыши и невероятные спасения</li>
                    <li>💪 Укрепляет физическую форму и выносливость</li>
                    <li>🌍 Объединяет людей по всему миру</li>
                </ul>
            </section>
        </div>
    `;
}

function renderGalleryPage() {
    return `
        <div class="container gallery-container">
            <div class="controls-panel">
                <div class="stats">
                    <div class="stat-item">
                        <span>📷 Всего фото</span>
                        <strong id="image-counter">0</strong>
                    </div>
                    <div class="stat-item">
                        <span>❤️ Всего лайков</span>
                        <strong id="total-likes">0</strong>
                    </div>
                </div>
            </div>

            <div class="filters">
                <h3>🏷️ Фильтры:</h3>
                <div class="filter-buttons">
                    <button class="filter-btn active" data-filter="all">📋 Все</button>
                    <button class="filter-btn" data-filter="action">🤾 Игровые моменты</button>
                    <button class="filter-btn" data-filter="team">👥 Команды</button>
                    <button class="filter-btn" data-filter="stadium">🏟️ Стадионы</button>
                </div>
            </div>

            <div class="gallery-grid" id="image-gallery"></div>

            <aside class="gallery-info">
                <h3>🏐 Интересный факт</h3>
                <p>Самая длинная волейбольная партия в истории продолжалась <strong>3 часа 46 минут</strong>! Это произошло в 2012 году на Олимпийских играх между сборными Италии и Японии. За это время мяч пересекал сетку более 2000 раз!</p>
            </aside>
        </div>
    `;
}

function renderContactsPage() {
    return `
        <div class="container contacts-main">
            <div class="contacts-flex">
                <section class="info-card">
                    <h2>📇 Разработчик</h2>
                    <div class="developer-info">
                        <div class="dev-avatar">🏐</div>
                        <div class="dev-details">
                            <h3>Глеб Матросов</h3>
                            <p class="dev-specialization">🎯 Тематика: Волейбол — спорт, тактика, команда</p>
                            <p class="dev-email">📧 <a href="mailto: glebmatrosov633@gmail.com" style="color:#2a7ab5">glebmatrosov633@gmail.com</a></p>
                            <div class="social-links">
                                <a href="#" class="social-link">📘 Telegram</a>
                                <a href="#" class="social-link">📸 ВКонтакте</a>
                                <a href="#" class="social-link">💬 Discord</a>
                            </div>
                            <p class="dev-location">📍 Москва, Россия — Волейбольный центр</p>
                        </div>
                    </div>
                </section>

                <section class="feedback-form">
                    <h2>✉️ Напишите нам</h2>
                    <form id="contactForm">
                        <div class="form-group">
                            <label for="name">Ваше имя <span class="required-star">*</span></label>
                            <input type="text" id="name" name="name" required placeholder="Иван Иванов">
                        </div>

                        <div class="form-group">
                            <label for="email">Email <span class="required-star">*</span></label>
                            <input type="email" id="email" name="email" required placeholder="ivan@example.com">
                        </div>

                        <div class="form-group">
                            <label for="subject">Тема сообщения</label>
                            <select id="subject" name="subject">
                                <option value="question">❓ Вопрос о волейболе</option>
                                <option value="cooperation">🤝 Сотрудничество</option>
                                <option value="feedback">💬 Отзыв о сайте</option>
                            </select>
                        </div>

                        <div class="form-group">
                            <label for="message">Сообщение <span class="required-star">*</span></label>
                            <textarea id="message" name="message" rows="4" required placeholder="Ваше сообщение..."></textarea>
                        </div>

                        <div class="form-group checkbox-group">
                            <input type="checkbox" id="consent" name="consent" required>
                            <label for="consent">Я согласен(на) на обработку персональных данных <span class="required-star">*</span></label>
                        </div>

                        <button type="submit" class="submit-btn">📨 Отправить сообщение</button>
                    </form>
                    <div id="form-message" class="form-message"></div>
                </section>
            </div>

            <div class="info-flex">
                <div class="schedule">
                    <h3>🕐 График доступности</h3>
                    <ul>
                        <li>📅 Пн-Пт: 10:00 – 18:00</li>
                        <li>📅 Сб: 12:00 – 16:00</li>
                        <li>📅 Вс: Выходной</li>
                    </ul>
                </div>

                <div class="faq">
                    <h3>❓ Часто задаваемые вопросы</h3>
                    <div class="faq-item">
                        <p class="faq-question">Как часто обновляется галерея?</p>
                        <p class="faq-answer">Новые фото добавляются каждую неделю. Следите за обновлениями!</p>
                    </div>
                    <div class="faq-item">
                        <p class="faq-question">Можно ли использовать фото с сайта?</p>
                        <p class="faq-answer">Да, с указанием источника. Пожалуйста, ставьте ссылку на наш сайт.</p>
                    </div>
                    <div class="faq-item">
                        <p class="faq-question">Как предложить свою тему для статьи?</p>
                        <p class="faq-answer">Напишите через форму обратной связи! Мы рассмотрим все предложения.</p>
                    </div>
                    <div class="faq-item">
                        <p class="faq-question">Есть ли мобильное приложение?</p>
                        <p class="faq-answer">Пока нет, но сайт полностью адаптирован для мобильных устройств.</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}


function loadPage(page) {
    currentPage = page;
    const main = document.getElementById('main-content');
    
    if (page === 'home') {
        main.innerHTML = renderHomePage();
    } else if (page === 'gallery') {
        main.innerHTML = renderGalleryPage();
        setTimeout(() => {
            const galleryContainer = document.getElementById('image-gallery');
            if (galleryContainer) {
                galleryContainer.innerHTML = renderGalleryContent();
                updateStats();
                attachLikeEvents();
            }
            
            const filterBtns = document.querySelectorAll(".filter-btn");
            filterBtns.forEach(btn => {
                btn.addEventListener("click", () => {
                    filterBtns.forEach(b => b.classList.remove("active"));
                    btn.classList.add("active");
                    currentFilter = btn.dataset.filter;
                    const gallery = document.getElementById('image-gallery');
                    if (gallery) {
                        gallery.innerHTML = renderGalleryContent();
                        updateStats();
                        attachLikeEvents();
                    }
                });
            });
        }, 10);
    } else if (page === 'contacts') {
        main.innerHTML = renderContactsPage();
        setTimeout(() => {
            const form = document.getElementById('contactForm');
            const formMessage = document.getElementById('form-message');
            
            if (form) {
                form.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    const name = document.getElementById('name')?.value.trim();
                    const email = document.getElementById('email')?.value.trim();
                    const message = document.getElementById('message')?.value.trim();
                    const consent = document.getElementById('consent')?.checked;

                    if (!name || !email || !message || !consent) {
                        if (formMessage) {
                            formMessage.style.color = '#e74c3c';
                            formMessage.innerHTML = '❌ Пожалуйста, заполните все обязательные поля!';
                        }
                        return;
                    }

                    if (!email.includes('@') || !email.includes('.')) {
                        if (formMessage) {
                            formMessage.style.color = '#e74c3c';
                            formMessage.innerHTML = '❌ Введите корректный email!';
                        }
                        return;
                    }

                    if (formMessage) {
                        formMessage.style.color = '#27ae60';
                        formMessage.innerHTML = '✅ Сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время.';
                    }
                    form.reset();
                });
            }
        }, 10);
    }
    
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.dataset.page === page) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
    }
}

// ========== НАВИГАЦИЯ ==========
function initNavigation() {
    document.querySelectorAll('.nav-link, [data-page]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            if (page) {
                loadPage(page);
            }
        });
    });
    
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
}

// ========== ИНИЦИАЛИЗАЦИЯ ==========
document.addEventListener('DOMContentLoaded', () => {
    loadPage('home');
    initNavigation();
});