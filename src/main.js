import './style.css'

const asset = (file) => `${import.meta.env.BASE_URL}${file}`

const halls = {
  loft: {
    name: 'Лофт',
    image: asset('loft.jpg'),
    tags: ['городской', 'уютный', 'для встреч'],
    capacity: 'до 30 гостей',
    description: 'Атмосферный зал с барной зоной для камерных встреч и ужинов.',
  },
  orangery: {
    name: 'Оранжерея',
    image: asset('orangery.jpg'),
    tags: ['до 35 гостей', 'много зелени', 'полное закрытие зала', 'предзаказ меню'],
    capacity: 'до 35 гостей',
    description: 'Просторный зал под стеклянной крышей с живыми растениями и мягким светом.',
  },
  roof: {
    name: 'Крыша',
    image: asset('roof.jpg'),
    tags: ['до 50 гостей', 'летняя терраса', 'панорамный вид', 'предзаказ меню'],
    capacity: 'до 50 гостей',
    description: 'Открытая терраса на крыше для ужинов с видом и лёгкой атмосферой.',
  },
}

const scenarios = {
  breakfast: 'Завтрак',
  date: 'Свидание на крыше',
  birthday: 'День рождения',
}

let selectedHall = 'orangery'
let selectedScenario = 'date'

const app = document.querySelector('#app')

app.innerHTML = `
  <header class="header">
    <a class="logo" href="#top" aria-label="Jungle Restaurant">
      <span class="logo-leaf">❧</span>
      <span>
        <strong>JUNGLE</strong>
        <small>РЕСТОРАН</small>
      </span>
    </a>

    <nav aria-label="Основная навигация">
      <a href="#tour">Тур</a>
      <a href="#halls">Залы</a>
      <a href="#scenarios">Сценарии</a>
      <a href="#banquet">Банкеты</a>
      <a href="#booking">Бронирование</a>
    </nav>

    <a class="header-btn" href="#booking">Забронировать стол</a>
  </header>

  <main id="top">
    <section class="hero">
      <div class="hero-content reveal">
        <span class="eyebrow">цифровой продукт ресторана</span>
        <h1>Путешествие по Джангл</h1>
        <p>
          Интерактивный тур по ресторану с выбором зала, сценария визита,
          бронированием стола, банкетными предложениями и бонусом для гостя.
        </p>
        <div class="hero-actions">
          <a href="#tour" class="primary-btn">Начать путешествие</a>
          <a href="#banquet" class="secondary-btn">Банкетные предложения</a>
        </div>
      </div>

      <div class="hero-card reveal">
        <img src="${halls.orangery.image}" alt="Зал Оранжерея Jungle">
        <div class="hero-card-info">
          <span>интерактивный тур</span>
          <strong>Найди 3 зоны и получи бонус</strong>
        </div>
      </div>
    </section>

    <section class="section" id="tour">
      <div class="section-title">
        <span class="eyebrow muted">терраса</span>
        <h2>Интерактивный тур по залу</h2>
        <p>Нажимайте на точки на фото, чтобы узнать больше о пространстве и забронировать стол.</p>
      </div>

      <div class="interactive-photo">
        <img src="${halls.roof.image}" alt="Интерактивный тур по террасе">

        <button class="hotspot hs-1" aria-label="Интерактивная точка 1"></button>
        <button class="hotspot hs-2" aria-label="Интерактивная точка 2"></button>
        <button class="hotspot hs-3" aria-label="Интерактивная точка 3"></button>
        <button class="hotspot hs-4" aria-label="Интерактивная точка 4"></button>
        <button class="hotspot hs-5" aria-label="Интерактивная точка 5"></button>

        <button class="floating-booking" id="openPromoFromTour">
          <span class="calendar-icon">▦</span>
          <span>
            <strong>Забронировать стол</strong>
            <small>2 гостя · 19:00</small>
          </span>
          <b>›</b>
        </button>
      </div>

      <div class="benefits-row">
        <div>🌿 Панорамный вид</div>
        <div>🪴 Зелёное окружение</div>
        <div>☀️ Открыта в тёплое время года</div>
        <div>🍽️ Идеально для любого повода</div>
      </div>
    </section>

    <section class="section cream" id="halls">
      <div class="section-title center">
        <h2>Выберите зал</h2>
        <p>
          Переключайтесь между залами, смотрите фото и выбирайте лучшее место
          для вашего визита в Jungle.
        </p>
      </div>

      <div class="tabs" role="tablist" aria-label="Выбор зала">
        <button data-hall-tab="loft">Лофт</button>
        <button data-hall-tab="orangery">Оранжерея</button>
        <button data-hall-tab="roof">Крыша</button>
      </div>

      <div class="halls-layout">
        <div class="hall-cards">
          ${Object.entries(halls)
            .map(
              ([id, hall]) => `
                <article class="hall-card" data-hall-card="${id}" tabindex="0">
                  <div class="hall-image">
                    <img src="${hall.image}" alt="${hall.name}">
                    <span class="selected-mark">✓</span>
                  </div>
                  <div class="hall-body">
                    <h3>${hall.name}</h3>
                    <div class="tags">
                      ${hall.tags.map((tag) => `<span>${tag}</span>`).join('')}
                    </div>
                    <p>${hall.description}</p>
                  </div>
                </article>
              `,
            )
            .join('')}
        </div>

        <aside class="booking-panel" id="booking">
          <span class="panel-icon">🌿</span>
          <h3>Забронируйте столик</h3>

          <label>
            Зал
            <div class="fake-input" id="bookingHall">Оранжерея</div>
          </label>

          <label>
            Сценарий визита
            <div class="fake-input" id="bookingScenario">Свидание на крыше</div>
          </label>

          <label>
            Дата
            <div class="fake-input">24 мая 2025</div>
          </label>

          <label>
            Время
            <div class="fake-input">19:00</div>
          </label>

          <label>
            Количество гостей
            <div class="fake-input">2 гостя</div>
          </label>

          <label>
            Пожелания
            <textarea placeholder="Например: столик у окна"></textarea>
          </label>

          <button class="primary-btn full" id="openPromo">Забронировать столик</button>
          <small class="trust">🛡 Быстрое подтверждение • без предоплаты</small>
        </aside>
      </div>
    </section>

    <section class="section" id="scenarios">
      <div class="section-title">
        <h2>Выберите сценарий визита</h2>
        <p>Сайт подсказывает подходящий формат посещения и помогает быстро перейти к бронированию.</p>
      </div>

      <div class="scenario-grid">
        <button class="scenario-card" data-scenario="breakfast">
          <img src="${halls.orangery.image}" alt="Завтрак">
          <span>☀️</span>
          <h3>Завтрак</h3>
          <p>Начните день в зелёном оазисе. Завтраки ежедневно.</p>
        </button>

        <button class="scenario-card" data-scenario="date">
          <img src="${halls.roof.image}" alt="Свидание на крыше">
          <span>✨</span>
          <h3>Свидание на крыше</h3>
          <p>Романтический ужин с видом на город и мягким светом гирлянд.</p>
        </button>

        <button class="scenario-card" data-scenario="birthday">
          <img src="${halls.orangery.image}" alt="День рождения">
          <span>🎉</span>
          <h3>День рождения</h3>
          <p>Праздничный банкет для компании друзей и семьи.</p>
        </button>
      </div>
    </section>

    <section class="section cream" id="banquet">
      <div class="section-title center">
        <h2>Банкетные предложения</h2>
        <p>
          Выберите пространство для особого события, узнайте вместимость,
          условия закрытия зала и варианты банкетной рассадки.
        </p>
      </div>

      <div class="banquet-layout">
        <div class="banquet-card">
          <img src="${halls.orangery.image}" alt="Оранжерея">
          <h3>Оранжерея</h3>
          <div class="tags">
            <span>до 35 гостей</span>
            <span>полное закрытие зала</span>
            <span>предзаказ меню</span>
          </div>
          <p>Просторный зал под стеклянной крышей для банкетов, камерных торжеств и семейных событий.</p>
        </div>

        <div class="banquet-card">
          <img src="${halls.roof.image}" alt="Крыша">
          <h3>Крыша</h3>
          <div class="tags">
            <span>до 50 гостей</span>
            <span>летняя терраса</span>
            <span>предзаказ меню</span>
          </div>
          <p>Открытая терраса для ярких событий с панорамной атмосферой и лёгким летним настроением.</p>
        </div>

        <div class="banquet-window">
          <button class="close-btn" aria-label="Закрыть">×</button>
          <span class="panel-icon">🌿</span>
          <h3>Банкетные предложения</h3>

          <div class="info-box">
            <strong>Количество гостей</strong>
            <p>👥 Оранжерея — до 35 гостей</p>
            <p>👥 Крыша — до 50 гостей</p>
          </div>

          <div class="info-box">
            <strong>Дополнительные возможности</strong>
            <p>✓ Полное закрытие зала</p>
            <p>✓ Предзаказ меню</p>
            <p>✓ Помощь в подборе формата мероприятия</p>
          </div>

          <strong class="arr-title">Варианты расстановки</strong>

          <div class="arrangements">
            <div class="arr-card">
              <div class="scheme vertical"></div>
              <span>Вертикально</span>
            </div>
            <div class="arr-card">
              <div class="scheme horizontal"></div>
              <span>Горизонтально</span>
            </div>
            <div class="arr-card">
              <div class="scheme buffet"></div>
              <span>Фуршет</span>
            </div>
          </div>

          <button class="primary-btn full">Оставить заявку на банкет</button>
          <button class="outline-btn full">Запросить меню</button>
        </div>
      </div>
    </section>

    <section class="final-benefits">
      <div>🔒 Полное закрытие зала</div>
      <div>🪑 Гибкая рассадка</div>
      <div>📖 Предзаказ меню</div>
      <div>⏱ Быстрое согласование</div>
    </section>

    <footer class="footer">
      <div>
        <strong>JUNGLE</strong>
        <p>Зелёный оазис в центре города.</p>
      </div>
      <div>📍 наб. Канала Грибоедова, 18–20</div>
      <div>⏰ пн–вс 8:00–23:00</div>
    </footer>
  </main>

  <div class="promo-modal" id="promoModal" aria-hidden="true">
    <div class="promo-window" role="dialog" aria-modal="true" aria-label="Промокод на десерт">
      <button class="close-btn" id="closePromo">×</button>
      <div class="gift-icon">🎁</div>
      <h3>Ваш подарок</h3>
      <h2>Промокод на бесплатный десерт</h2>
      <p>
        Спасибо за бронирование зала «Оранжерея».
        Покажите промокод официанту и получите десерт в подарок.
      </p>
      <div class="promo-code">JUNGLE SWEET</div>
      <small>Действует в день визита</small>
      <button class="primary-btn full" id="copyPromo">Скопировать промокод</button>
      <button class="text-btn" id="okPromo">Отлично</button>
    </div>
  </div>
`

function updateHall() {
  document.querySelectorAll('[data-hall-tab]').forEach((button) => {
    button.classList.toggle('active', button.dataset.hallTab === selectedHall)
  })

  document.querySelectorAll('[data-hall-card]').forEach((card) => {
    card.classList.toggle('active', card.dataset.hallCard === selectedHall)
  })

  document.querySelector('#bookingHall').textContent = halls[selectedHall].name
}

function updateScenario() {
  document.querySelectorAll('[data-scenario]').forEach((button) => {
    button.classList.toggle('active', button.dataset.scenario === selectedScenario)
  })

  document.querySelector('#bookingScenario').textContent = scenarios[selectedScenario]
}

document.querySelectorAll('[data-hall-tab]').forEach((button) => {
  button.addEventListener('click', () => {
    selectedHall = button.dataset.hallTab
    updateHall()
  })
})

document.querySelectorAll('[data-hall-card]').forEach((card) => {
  const select = () => {
    selectedHall = card.dataset.hallCard
    updateHall()
  }
  card.addEventListener('click', select)
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') select()
  })
})

document.querySelectorAll('[data-scenario]').forEach((button) => {
  button.addEventListener('click', () => {
    selectedScenario = button.dataset.scenario
    updateScenario()
  })
})

const promoModal = document.querySelector('#promoModal')
const showPromo = () => {
  promoModal.classList.add('visible')
  promoModal.setAttribute('aria-hidden', 'false')
}
const hidePromo = () => {
  promoModal.classList.remove('visible')
  promoModal.setAttribute('aria-hidden', 'true')
}

document.querySelector('#openPromo').addEventListener('click', showPromo)
document.querySelector('#openPromoFromTour').addEventListener('click', showPromo)
document.querySelector('#closePromo').addEventListener('click', hidePromo)
document.querySelector('#okPromo').addEventListener('click', hidePromo)
document.querySelector('#copyPromo').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('JUNGLE SWEET')
    document.querySelector('#copyPromo').textContent = 'Промокод скопирован'
  } catch {
    document.querySelector('#copyPromo').textContent = 'JUNGLE SWEET'
  }
})

promoModal.addEventListener('click', (event) => {
  if (event.target === promoModal) hidePromo()
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') hidePromo()
})

updateHall()
updateScenario()
