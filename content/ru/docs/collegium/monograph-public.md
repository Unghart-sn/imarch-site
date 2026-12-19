---
title: "MONOGRAPH-0001"
date: 2026-08-10
draft: false
tags: ["monograph", "typesetting", "bonus-boutique", "imarch", "tfm"]
translationKey: "monograph-typesetting-public"
description: "Загрузите рукопись монографии, выберите вид вёрстки и получите готовый PDF за 48 часов. Бонус-бутик IMARCH LTD."
---

{{< square-image 
     src="/images/butick/0006.png" 
     alt="IMARCH Bonus Boutique"
     class="fade-in-up" >}}

#### ВЁРСТКА МОНОГРАФИИ В IMARCH TFM ENGINE { .fade-in-up }

<!-- КОРОТКИЙ ТИЗЕР -->
<div style="background: #fdfaf5; border-left: 4px solid #b18b56; padding: clamp(0.8rem, 3vw, 1.2rem) clamp(1rem, 4vw, 1.5rem); margin: 1.5rem auto; border-radius: 0 12px 12px 0; max-width: 100%; box-sizing: border-box; width: 100%;">
  <p style="margin: 0 0 0.6rem 0; font-size: clamp(0.85rem, 2.5vw, 0.95rem); color: #4a3a2a; line-height: 1.4;">
    📚 <strong>Проблема:</strong> Вёрстка научной монографии занимает недели и стоит сотни фунтов. Формулы, таблицы, схемы — постоянная головная боль.
  </p>
  <p style="margin: 0; font-size: clamp(0.85rem, 2.5vw, 0.95rem); color: #2c2416; line-height: 1.4;">
    ⚡ <strong>Решение:</strong> TFM Engine от IMARCH LTD — премиальная вёрстка монографий с криптографической фиксацией приоритета. Готовый PDF в течение 24-48 часов.
  </p>
</div>

<div style="width: 100%; text-align: center; margin: 3rem 0;" class="fade-in-up">
  <hr style="border: none; height: 1px; background: linear-gradient(to right, transparent, #4b2e2e, transparent);" />
</div>

&nbsp;

#### 📦 ФОРМАТЫ ИЗДАНИЯ { .fade-in-up }

<p style="font-size: clamp(0.9rem, 2vw, 1rem); color: #4a3a2a; text-align: center; max-width: 700px; margin: 0 auto 2rem auto; line-height: 1.6;">
  Выберите формат вашей монографии — от цифрового PDF до печатной книги с доставкой по всему миру.
</p>

<!-- ===== СЕТКА КАРТОЧЕК ФОРМАТОВ ===== -->
<style>
  .format-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
    gap: 1.2rem;
    margin: 1.5rem 0;
  }
  .format-card {
    background: #fdfaf5;
    border: 1.5px solid #e0d6c8;
    border-radius: 16px;
    padding: 1.5rem 1.2rem 1rem;
    transition: all 0.25s ease;
    box-shadow: 0 2px 8px rgba(0,0,0,0.02);
    display: flex;
    flex-direction: column;
    text-align: center;
  }
  .format-card:hover {
    border-color: #b18b56;
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0,0,0,0.06);
  }
  .format-card .format-emoji {
    font-size: 2.8rem;
    display: block;
    margin-bottom: 0.5rem;
    animation: floatEmoji 3.5s ease-in-out infinite;
  }
  .format-card:hover .format-emoji {
    animation: floatEmoji 1.5s ease-in-out infinite;
  }
  .format-card .format-name {
    font-size: 1.05rem;
    font-weight: 800;
    color: #2c2416;
    margin-bottom: 0.2rem;
    line-height: 1.2;
  }
  .format-card .format-desc {
    font-size: 0.82rem;
    color: #6a5a4a;
    line-height: 1.5;
    margin-bottom: 0.6rem;
    flex: 1;
  }
  .format-card .format-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.3rem;
    justify-content: center;
    margin-bottom: 0.6rem;
  }
  .format-card .format-tag {
    font-size: 0.55rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.3px;
    padding: 0.15rem 0.6rem;
    border-radius: 30px;
    background: #f5f0e8;
    color: #6a5a4a;
    border: 1px solid #e8ddd0;
  }
  .format-card .format-tag.blue { background: #f0f5f8; color: #4a6b82; border-color: #d0dce4; }
  .format-card .format-tag.gold { background: #f5f0e8; color: #b18b56; border-color: #e8ddd0; }
  .format-card .format-tag.green { background: #f0f8f0; color: #2c7a3a; border-color: #d0e8d0; }
  .format-card .format-btn {
    display: inline-block;
    padding: 0.3rem 1.2rem;
    border: 1.5px solid #b18b56;
    border-radius: 40px;
    font-size: 0.7rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: #b18b56;
    background: transparent;
    text-decoration: none;
    transition: all 0.2s ease;
    align-self: center;
    margin-top: 0.2rem;
  }
  .format-card .format-btn:hover {
    background: #b18b56;
    color: #fff;
  }

  @keyframes floatEmoji {
    0%, 100% { transform: translateY(0) scale(1); }
    50% { transform: translateY(-8px) scale(1.05); }
  }

  @media (max-width: 600px) {
    .format-grid { grid-template-columns: 1fr; }
    .format-card { padding: 1.2rem 1rem; }
    .format-card .format-emoji { font-size: 2.4rem; }
  }
</style>

<div class="format-grid">

  <!-- 1. PDF без иллюстраций -->
  <div class="format-card">
    <span class="format-emoji">📄</span>
    <div class="format-name">PDF Базовый</div>
    <div class="format-desc">Цифровой PDF-файл. Только текст и таблицы. Без иллюстраций и схем. Идеально для черновиков и рецензирования.</div>
    <div class="format-tags">
      <span class="format-tag blue">Для рецензентов</span>
      <span class="format-tag">Черновик</span>
    </div>
    <a href="#monographForm" class="format-btn">Заказать →</a>
  </div>

  <!-- 2. PDF с иллюстрациями -->
  <div class="format-card">
    <span class="format-emoji">📊</span>
    <div class="format-name">PDF Полный</div>
    <div class="format-desc">Цифровой PDF-файл с текстом, таблицами, иллюстрациями и схемами в выбранном стиле. Готов к публикации.</div>
    <div class="format-tags">
      <span class="format-tag gold">Для публикации</span>
      <span class="format-tag">Схемы</span>
    </div>
    <a href="#monographForm" class="format-btn">Заказать →</a>
  </div>

  <!-- 3. Печатная книга (мягкая обложка) -->
  <div class="format-card">
    <span class="format-emoji">📖</span>
    <div class="format-name">Печатная книга</div>
    <div class="format-desc">Физический экземпляр монографии. Мягкая обложка, профессиональная печать, доставка по всему миру. От 1 экземпляра.</div>
    <div class="format-tags">
      <span class="format-tag green">Печать</span>
      <span class="format-tag">Доставка</span>
      <span class="format-tag">От 1 шт.</span>
    </div>
    <a href="#monographForm" class="format-btn">Заказать →</a>
  </div>

</div>

<!-- ===== БЛОК О ПРЕДПЕЧАТНОЙ ПОДГОТОВКЕ ===== -->
<div style="background: #fdfaf5; border-left: 4px solid #b18b56; border-radius: 0 14px 14px 0; padding: 1.2rem 1.5rem; margin: 1.5rem 0;">
  <p style="margin: 0; font-size: clamp(0.85rem, 1.6vw, 0.95rem); color: #4a3a2a; line-height: 1.6;">
    <strong style="color: #2c2416;">🖨️ Предпечатная подготовка и печать</strong><br />
    Мы предоставляем полный цикл подготовки макета для печати в типографии. Вы можете заказать печать в нашем издательстве — от 1 экземпляра с мягкой обложкой, с доставкой по всему миру. <br />
    <span style="display: inline-block; margin-top: 0.3rem; font-size: 0.85rem; color: #6a5a4a;">
      <span style="font-weight: 600;">📦 Доставка:</span> Global shipping — DHL, UPS, FedEx.
    </span>
  </p>
</div>

<!-- ===== ШПАРГАЛКА ДЛЯ КЛИЕНТА ===== -->
<div style="background: #f8f5f0; border: 1.5px solid #e0d6c8; border-radius: 14px; padding: 1rem 1.5rem; margin: 1.5rem 0;">
  <p style="margin: 0; font-size: clamp(0.8rem, 1.6vw, 0.9rem); color: #4a3a2a; line-height: 1.6;">
    <strong style="color: #2c2416;">💡 Как выбрать формат:</strong><br />
    <span style="display: inline-block; margin-right: 1rem;">📄 <strong>PDF Базовый</strong> — для рецензирования, черновиков, быстрого обмена</span>
    <span style="display: inline-block; margin-right: 1rem;">📊 <strong>PDF Полный</strong> — для публикации, депозитария, грантов</span>
    <span style="display: inline-block;">📖 <strong>Печатная книга</strong> — для библиотек, подарков, презентаций, продажи</span>
  </p>
</div>

&nbsp;

## Дополнительная информация

**👥 Для кого**

Исследователи, университеты, институты, частные авторы, корпорации — любой, кто хочет зафиксировать знание в профессиональном виде.

---

**⚙️ Особенности**

Фиксация SHA-256, DOI, институциональный дизайн, право на публикацию в реестре Verdictum, возможность печати в IMARCH Publishing.

&nbsp;

<div style="width: 100%; text-align: center; margin: 3rem 0;" class="fade-in-up">
  <hr style="border: none; height: 1px; background: linear-gradient(to right, transparent, #4b2e2e, transparent);" />
</div>

&nbsp;

#### 🎨 БИБЛИОТЕКА СТИЛЕЙ ВЁРСТКИ (без иллюстраций) { .fade-in-up }

<p style="font-size: clamp(0.9rem, 2vw, 1rem); color: #4a3a2a; text-align: center; max-width: 700px; margin: 0 auto 2rem auto; line-height: 1.6;">
  Выберите стиль оформления вашей монографии — от строгого юридического до премиального издательского. Каждый стиль разработан для конкретной аудитории и задачи.
</p>

<!-- ===== СЕТКА КАРТОЧЕК С ЭМОДЗИ ===== -->
<style>
  .style-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 1.2rem;
    margin: 1.5rem 0;
  }
  .style-card {
    background: #fdfaf5;
    border: 1.5px solid #e0d6c8;
    border-radius: 16px;
    padding: 1.5rem 1.2rem 1rem;
    transition: all 0.25s ease;
    box-shadow: 0 2px 8px rgba(0,0,0,0.02);
    display: flex;
    flex-direction: column;
    text-align: center;
  }
  .style-card:hover {
    border-color: #b18b56;
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0,0,0,0.06);
  }
  .style-card .style-emoji {
    font-size: 3.2rem;
    display: block;
    margin-bottom: 0.5rem;
    animation: floatEmoji 3.5s ease-in-out infinite;
    transition: transform 0.3s ease;
  }
  .style-card:hover .style-emoji {
    animation: floatEmoji 1.5s ease-in-out infinite;
  }
  .style-card .style-badge {
    display: inline-block;
    font-size: 0.6rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    padding: 0.2rem 0.8rem;
    border-radius: 30px;
    background: #e8e0d5;
    color: #4a3a2a;
    margin-bottom: 0.4rem;
    align-self: center;
  }
  .style-card .style-name {
    font-size: 1.05rem;
    font-weight: 800;
    color: #2c2416;
    margin-bottom: 0.2rem;
    line-height: 1.2;
  }
  .style-card .style-desc {
    font-size: 0.82rem;
    color: #6a5a4a;
    line-height: 1.5;
    margin-bottom: 0.6rem;
    flex: 1;
  }
  .style-card .style-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.3rem;
    justify-content: center;
    margin-bottom: 0.6rem;
  }
  .style-card .style-tag {
    font-size: 0.55rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.3px;
    padding: 0.15rem 0.6rem;
    border-radius: 30px;
    background: #f5f0e8;
    color: #6a5a4a;
    border: 1px solid #e8ddd0;
  }
  .style-card .style-tag.primary { background: #f0f5f8; color: #4a6b82; border-color: #d0dce4; }
  .style-card .style-tag.gold { background: #f5f0e8; color: #b18b56; border-color: #e8ddd0; }
  .style-card .style-tag.dark { background: #e8e0d5; color: #2c2416; border-color: #d5cbbf; }
  .style-card .style-tag.green { background: #f0f8f0; color: #2c7a3a; border-color: #d0e8d0; }
  .style-card .style-tag.blue { background: #f0f5f8; color: #4a6b82; border-color: #d0dce4; }
  .style-card .style-tag.cream { background: #f8f5f0; color: #8b7355; border-color: #e8ddd0; }
  .style-card .style-btn {
    display: inline-block;
    padding: 0.3rem 1.2rem;
    border: 1.5px solid #b18b56;
    border-radius: 40px;
    font-size: 0.7rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: #b18b56;
    background: transparent;
    text-decoration: none;
    transition: all 0.2s ease;
    align-self: center;
    margin-top: 0.2rem;
  }
  .style-card .style-btn:hover {
    background: #b18b56;
    color: #fff;
  }

  @keyframes floatEmoji {
    0%, 100% { transform: translateY(0) scale(1); }
    50% { transform: translateY(-8px) scale(1.05); }
  }

  @media (max-width: 600px) {
    .style-grid { grid-template-columns: 1fr; }
    .style-card { padding: 1.2rem 1rem; }
    .style-card .style-emoji { font-size: 2.8rem; }
  }
</style>

<div class="style-grid">

  <!-- STYLE A -->
  <div class="style-card">
    <span class="style-emoji">⚖️</span>
    <span class="style-badge">Style A</span>
    <div class="style-name">Monochrome Executive</div>
    <div class="style-desc">Строгий монохром. Чёрно-белая классическая типографика, чёткая контрастная вёрстка.</div>
    <div class="style-tags">
      <span class="style-tag">Юридические документы</span>
      <span class="style-tag primary">Регуляторы</span>
      <span class="style-tag dark">Инвесторы</span>
    </div>
    <a href="/documents/0001-Monograf-Documents_System-a.pdf" class="style-btn">Демо PDF →</a>
  </div>

  <!-- STYLE B -->
  <div class="style-card">
    <span class="style-emoji">🏛️</span>
    <span class="style-badge">Style B</span>
    <div class="style-name">Institutional Blue</div>
    <div class="style-desc">Корпоративный академический. Глубокий морской синий на тёплом кремовом фоне.</div>
    <div class="style-tags">
      <span class="style-tag">Корпоративные отчёты</span>
      <span class="style-tag blue">C-Level</span>
      <span class="style-tag gold">Фонды</span>
    </div>
    <a href="/documents/0001-Monograf-Documents_System-b.pdf" class="style-btn">Демо PDF →</a>
  </div>

  <!-- STYLE C -->
  <div class="style-card">
    <span class="style-emoji">📜</span>
    <span class="style-badge">Style C</span>
    <div class="style-name">Oat-Olive Intelligence</div>
    <div class="style-desc">Оливковый шик. Приглушённые песочные и оливковые тона, дух шифровок и закрытых докладов.</div>
    <div class="style-tags">
      <span class="style-tag">Геополитика</span>
      <span class="style-tag dark">Аналитика</span>
      <span class="style-tag">Закрытые доклады</span>
    </div>
    <a href="/documents/0001-Monograf-Documents_System-c.pdf" class="style-btn">Демо PDF →</a>
  </div>

  <!-- STYLE D -->
  <div class="style-card">
    <span class="style-emoji">📐</span>
    <span class="style-badge">Style D</span>
    <div class="style-name">Canonical Minimalist</div>
    <div class="style-desc">Минималистичный канон. Светлая строгая гамма, сбалансированная типографика, фокус на структуру.</div>
    <div class="style-tags">
      <span class="style-tag">Формалогия</span>
      <span class="style-tag primary">Академия</span>
      <span class="style-tag">Разработчики</span>
    </div>
    <a href="/documents/0001-Monograf-Documents_System-d.pdf" class="style-btn">Демо PDF →</a>
  </div>

  <!-- STYLE E -->
  <div class="style-card">
    <span class="style-emoji">🎨</span>
    <span class="style-badge">Style E</span>
    <div class="style-name">Vibrant Color-Coded</div>
    <div class="style-desc">Институциональный цветной. Активное цветовое кодирование для визуальной навигации.</div>
    <div class="style-tags">
      <span class="style-tag">Инфографика</span>
      <span class="style-tag green">Практики</span>
      <span class="style-tag">Инженеры</span>
    </div>
    <a href="/documents/0001-Monograf-Documents_System-e.pdf" class="style-btn">Демо PDF →</a>
  </div>

  <!-- STYLE F -->
  <div class="style-card">
    <span class="style-emoji">📰</span>
    <span class="style-badge">Style F</span>
    <div class="style-name">Dark-Cream Editorial</div>
    <div class="style-desc">Издательский контрастный. Глубокие тёмные тона с кремовым акцентом, эстетика премиальной прессы.</div>
    <div class="style-tags">
      <span class="style-tag">Манифесты</span>
      <span class="style-tag cream">СМИ</span>
      <span class="style-tag gold">Партнёры</span>
    </div>
    <a href="/documents/0001-Monograf-Documents_System-f.pdf" class="style-btn">Демо PDF →</a>
  </div>

</div>

<!-- ===== ШПАРГАЛКА ДЛЯ КЛИЕНТА ===== -->
<div style="background: #f8f5f0; border: 1.5px solid #e0d6c8; border-radius: 14px; padding: 1.2rem 1.5rem; margin: 1.5rem 0;">
  <p style="margin: 0; font-size: clamp(0.8rem, 1.6vw, 0.9rem); color: #4a3a2a; line-height: 1.6;">
    <strong style="color: #2c2416;">💡 Как выбрать стиль за 3 секунды:</strong><br />
    <span style="display: inline-block; margin-right: 1rem;">⚖️ <strong>Style A</strong> — строгий официальный документ</span>
    <span style="display: inline-block; margin-right: 1rem;">🏛️ <strong>Style B</strong> — отчёт для совета директоров</span>
    <span style="display: inline-block; margin-right: 1rem;">📜 <strong>Style C</strong> — аналитический / стратегический доклад</span>
    <span style="display: inline-block; margin-right: 1rem;">📐 <strong>Style D</strong> — фундаментальная наука</span>
    <span style="display: inline-block; margin-right: 1rem;">🎨 <strong>Style E</strong> — гайды, инструкции, схемы</span>
    <span style="display: inline-block;">📰 <strong>Style F</strong> — манифест, презентация, СМИ</span>
  </p>
</div>

<div style="width: 100%; text-align: center; margin: 3rem 0;" class="fade-in-up">
  <hr style="border: none; height: 1px; background: linear-gradient(to right, transparent, #4b2e2e, transparent);" />
</div>

<!-- ===== КАРТОЧКА УСЛУГИ ===== -->
<div style="background: linear-gradient(145deg, #f5f0e8, #e8e0d6); border: 1.5px solid #b8a892; border-radius: 20px; padding: clamp(0.8rem, 3vw, 2rem); margin: 1.5rem auto; text-align: center; box-shadow: 0 4px 15px rgba(0,0,0,0.04); max-width: 100%; box-sizing: border-box; overflow: hidden; width: 100%;">
  
  <span style="font-size: clamp(1.8rem, 5vw, 3rem); display: block; margin-bottom: 0.3rem; text-align: center;">📚</span>
  
  <div style="font-size: clamp(1rem, 3.5vw, 1.6rem); font-weight: 800; color: #2c2416; margin-bottom: 0.2rem; word-wrap: break-word; line-height: 1.2;">
    БОНУС-БУТИК IMARCH
  </div>
  
  <div style="font-size: clamp(0.7rem, 2vw, 1rem); color: #6a5a4a; margin-bottom: 0.6rem; font-family: monospace; letter-spacing: 1px; word-wrap: break-word;">
    TFM ENGINE · MONOGRAPH TYPESETTING
  </div>

  <p style="font-size: clamp(0.8rem, 2.2vw, 1rem); color: #4a3a2a; margin-bottom: 1rem; line-height: 1.5; text-align: center;">
    <strong>Статус:</strong> <span style="color: #2c7a3a; font-weight: 600;">ПРИНИМАЕМ ЗАКАЗЫ</span><br />
    <small style="font-size: 0.8em; opacity: 0.8;">Срок вёрстки: от 24 часов</small>
  </p>

  <!-- 👇 НОВАЯ КНОПКА С ЦЕНТРОВКОЙ -->
  <div style="display: flex; justify-content: center; margin-bottom: 0.8rem;">
    <a href="/ru/docs/consilium/print/" 
       style="display: inline-block; 
              background: #4b2e2e; 
              color: #fff; 
              font-weight: 700; 
              font-size: clamp(0.8rem, 1.6vw, 0.95rem); 
              padding: 0.6rem 2rem; 
              border-radius: 40px; 
              text-decoration: none; 
              transition: all 0.3s ease;
              box-shadow: 0 2px 8px rgba(75, 46, 46, 0.2);"
       onmouseover="this.style.background='#362121'; this.style.boxShadow='0 4px 16px rgba(75, 46, 46, 0.3)';"
       onmouseout="this.style.background='#4b2e2e'; this.style.boxShadow='0 2px 8px rgba(75, 46, 46, 0.2)';">
      📂 Перейти в каталог
    </a>
  </div>

  <p style="font-size: clamp(0.65rem, 1.6vw, 0.75rem); color: #7a6a5a; margin-top: 0.5rem; margin-bottom: 0; line-height: 1.35; text-align: center; padding: 0 0.3rem;">
    ⚖️ <strong>Статус услуги:</strong> Добровольный целевой взнос на развитие инфраструктуры IMARCH TFM Engine. В благодарность мы выполняем вёрстку вашей монографии.
  </p>

</div>

&nbsp;

<div style="width: 100%; text-align: center; margin: 3rem 0;" class="fade-in-up">
  <hr style="border: none; height: 1px; background: linear-gradient(to right, transparent, #4b2e2e, transparent);" />
</div>

#### КАК ЭТО РАБОТАЕТ { .fade-in-up }

**1. Загрузите рукопись.** Отправьте нам файл в любом формате (`.docx`, `.md`, `.txt`, `.pdf`). Мы вытянем текст.

**2. Выберите вид вёрстки.** Базовый — только текст. Стандарт — с вашими картинками. Премиум — с генерацией схем и премиум-дизайном.

**3. Зафиксируйте хеш.** Мы вычислим SHA-256 вашего файла — это ваше доказательство приоритета.

**4. Поддержите инфраструктуру.** Внесите добровольный взнос через WhyDonate. Это ускоряет процесс вёрстки.

**5. Получите готовый PDF.** Через 24-48 часов вы получите профессионально сверстанную монографию в нашем институциональном стиле.

&nbsp;

<div style="width: 100%; text-align: center; margin: 3rem 0;" class="fade-in-up">
  <hr style="border: none; height: 1px; background: linear-gradient(to right, transparent, #4b2e2e, transparent);" />
</div>

#### 📋 УСЛОВИЯ { .fade-in-up }

<!-- ===== КАРТОЧКИ ТАРИФОВ (вместо таблицы) ===== -->
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin: 2rem 0;">

  <!-- БАЗОВЫЙ -->
  <div style="background: #fdfaf5; border: 1px solid #e0d6c8; border-radius: 20px; padding: 1.5rem; transition: all 0.2s ease; box-shadow: 0 2px 8px rgba(0,0,0,0.02); display: flex; flex-direction: column; justify-content: space-between;">
    <div>
      <div style="font-size: 2rem; margin-bottom: 0.3rem;">📄</div>
      <div style="font-weight: 800; font-size: 1.1rem; color: #2c2416; margin-bottom: 0.5rem; border-left: 3px solid #8b7355; padding-left: 0.75rem;">Базовый</div>
      <p style="font-size: 0.85rem; color: #4a3a2a; line-height: 1.5; margin-bottom: 0.5rem;">Текст + таблицы. Без картинок и схем.</p>
    </div>
    <div>
      <div style="display: inline-block; font-size: 0.65rem; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; color: #8b7355; background: rgba(139,115,85,0.1); padding: 0.25rem 0.75rem; border-radius: 30px; margin-top: 0.5rem;">от £50</div>
    </div>
  </div>

  <!-- СТАНДАРТ -->
  <div style="background: #fdfaf5; border: 1px solid #e0d6c8; border-radius: 20px; padding: 1.5rem; transition: all 0.2s ease; box-shadow: 0 2px 8px rgba(0,0,0,0.02); display: flex; flex-direction: column; justify-content: space-between;">
    <div>
      <div style="font-size: 2rem; margin-bottom: 0.3rem;">📊</div>
      <div style="font-weight: 800; font-size: 1.1rem; color: #2c2416; margin-bottom: 0.5rem; border-left: 3px solid #8b7355; padding-left: 0.75rem;">Стандарт</div>
      <p style="font-size: 0.85rem; color: #4a3a2a; line-height: 1.5; margin-bottom: 0.5rem;">Текст + таблицы + ваши изображения (приводим к единому стилю).</p>
    </div>
    <div>
      <div style="display: inline-block; font-size: 0.65rem; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; color: #8b7355; background: rgba(139,115,85,0.1); padding: 0.25rem 0.75rem; border-radius: 30px; margin-top: 0.5rem;">£80</div>
    </div>
  </div>

  <!-- ПРЕМИУМ -->
  <div style="background: #fdfaf5; border: 1px solid #e0d6c8; border-radius: 20px; padding: 1.5rem; transition: all 0.2s ease; box-shadow: 0 2px 8px rgba(0,0,0,0.02); display: flex; flex-direction: column; justify-content: space-between;">
    <div>
      <div style="font-size: 2rem; margin-bottom: 0.3rem;">⭐</div>
      <div style="font-weight: 800; font-size: 1.1rem; color: #2c2416; margin-bottom: 0.5rem; border-left: 3px solid #8b7355; padding-left: 0.75rem;">Премиум</div>
      <p style="font-size: 0.85rem; color: #4a3a2a; line-height: 1.5; margin-bottom: 0.5rem;">Текст + таблицы + изображения + генерация схем (Mermaid). Премиум-дизайн.</p>
    </div>
    <div>
      <div style="display: inline-block; font-size: 0.65rem; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; color: #8b7355; background: rgba(139,115,85,0.1); padding: 0.25rem 0.75rem; border-radius: 30px; margin-top: 0.5rem;">от £100</div>
    </div>
  </div>

</div>

<div style="background: rgba(177, 139, 86, 0.06); border-left: 4px solid #b18b56; padding: 0.8rem 1.2rem; margin: 1rem 0 2rem 0; border-radius: 0 10px 10px 0;">
  <p style="margin: 0; font-size: 0.8rem; color: #5a4a3a; line-height: 1.5;">
    💡 <strong>О взносах:</strong> Средства направляются на поддержку разработки TFM Engine и инфраструктуры IMARCH LTD. Взнос является добровольным и не является платой за услугу.
  </p>
</div>

<div style="width: 100%; text-align: center; margin: 3rem 0;" class="fade-in-up">
  <hr style="border: none; height: 1px; background: linear-gradient(to right, transparent, #4b2e2e, transparent);" />
</div>

#### 📄 ЗАГРУЗИТЕ РУКОПИСЬ { .fade-in-up }

<!-- ===== ФОРМА ПОДАЧИ МОНОГРАФИИ ===== -->
<style>
  .mono-form-container {
    max-width: 650px;
    width: 100%;
    margin: 2rem auto;
    padding: 2.5rem;
    background: #fdfbf7;
    border: 1px solid #e6dfd3;
    border-radius: 24px;
    font-family: inherit;
    box-shadow: 0 4px 20px rgba(0,0,0,0.02);
    box-sizing: border-box;
    overflow: hidden;
  }
  .mono-form-title {
    margin-top: 0;
    font-size: 1.4rem;
    letter-spacing: 1px;
    color: #2b2b2b;
    text-align: center;
  }
  .mono-form-subtitle {
    font-size: 0.9rem;
    color: #7a7469;
    text-align: center;
    margin-bottom: 2rem;
  }
  .mono-form-group {
    margin-bottom: 1.5rem;
    width: 100%;
    box-sizing: border-box;
  }
  .mono-form-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-size: 0.9rem;
    font-weight: 600;
    color: #4a453e;
  }
  .mono-form-group input, .mono-form-group textarea, .mono-form-group select {
    width: 100%;
    max-width: 100%;
    padding: 0.8rem 1rem;
    border: 1px solid #d3c9b8;
    border-radius: 12px;
    background: #fff;
    font-size: 0.95rem;
    color: #333;
    transition: all 0.2s ease;
    box-sizing: border-box;
  }
  .mono-form-group input:focus, .mono-form-group textarea:focus, .mono-form-group select:focus {
    outline: none;
    border-color: #4b2e2e;
    box-shadow: 0 0 0 3px rgba(75, 46, 46, 0.1);
  }
  .mono-file-box {
    background: #efebe4;
    border-radius: 14px;
    padding: 1.25rem;
    margin-bottom: 1.5rem;
    border: 1px dashed #b18b56;
  }
  .mono-hash-display {
    font-family: monospace;
    font-size: 0.75rem;
    color: #8b7355;
    margin-top: 6px;
    word-break: break-all;
  }
  .mono-checkbox-group {
    display: flex;
    align-items: flex-start;
    gap: 0.8rem;
    margin: 2rem 0;
    width: 100%;
    box-sizing: border-box;
  }
  .mono-checkbox-group input {
    margin-top: 0.2rem;
    width: 18px;
    height: 18px;
    min-width: 18px;
    accent-color: #4b2e2e;
    flex-shrink: 0;
  }
  .mono-checkbox-group label {
    font-size: 0.85rem;
    line-height: 1.4;
    color: #5a5449;
  }
  .mono-submit-btn {
    width: 100%;
    max-width: 100%;
    padding: 1rem;
    background: #4b2e2e;
    color: #fff;
    border: none;
    border-radius: 12px;
    font-size: 1rem;
    font-weight: 600;
    letter-spacing: 1px;
    cursor: pointer;
    transition: background 0.2s ease;
    box-sizing: border-box;
  }
  .mono-submit-btn:hover {
    background: #362121;
  }
  @media (max-width: 600px) {
    .mono-form-container {
      padding: 1.2rem;
      margin: 1rem auto;
      border-radius: 16px;
    }
    .mono-form-title {
      font-size: 1.1rem;
    }
    .mono-form-group input, .mono-form-group textarea, .mono-form-group select {
      font-size: 0.9rem;
      padding: 0.7rem 0.8rem;
    }
    .mono-checkbox-group label {
      font-size: 0.8rem;
    }
    .mono-submit-btn {
      font-size: 0.9rem;
      padding: 0.8rem;
    }
  }
</style>

<form id="monographForm" class="mono-form-container fade-in-up">
  <input type="hidden" id="mono_lang" value="ru" />

  <h3 class="mono-form-title">📚 ПОДАЧА РУКОПИСИ МОНОГРАФИИ</h3>
  <p class="mono-form-subtitle">Заполните данные, выберите тариф и загрузите файл для расчёта SHA-256 хеша</p>

  <div class="mono-form-group">
    <label for="mono_name">ФИО Автора *</label>
    <input type="text" id="mono_name" required placeholder="Dr. Alexander Solex / Александр Соколов" />
  </div>

  <div class="mono-form-group">
    <label for="mono_email">Email *</label>
    <input type="email" id="mono_email" required placeholder="author@university.edu" />
  </div>

  <div class="mono-form-group">
    <label for="mono_affil">ВУЗ / Организация</label>
    <input type="text" id="mono_affil" placeholder="IMARCH Institute / КНУ им. Шевченко" />
  </div>

  <div class="mono-form-group">
    <label for="mono_title">Название монографии *</label>
    <input type="text" id="mono_title" required placeholder="Cryptographic Proof-of-Priority in Open Science Infrastructure..." />
  </div>

  <div class="mono-form-group">
    <label for="mono_abstract">Аннотация (краткое описание) *</label>
    <textarea id="mono_abstract" rows="3" required placeholder="Опишите кратко содержание монографии..."></textarea>
  </div>

  <!-- ВЫБОР ТАРИФА -->
  <div class="mono-form-group">
    <label for="mono_tariff">Выберите тариф вёрстки *</label>
    <select id="mono_tariff" required>
      <option value="basic">Базовый (£50) — только текст, без картинок</option>
      <option value="standard">Стандарт (£80) — текст + ваши изображения</option>
      <option value="premium">Премиум (£120) — текст + изображения + генерация схем</option>
    </select>
  </div>

  <!-- ЗАГРУЗКА ФАЙЛА -->
  <div class="mono-form-group">
    <label for="file_monograph">1. Загрузите рукопись * (.docx, .md, .txt, .pdf)</label>
    <input type="file" id="file_monograph" accept=".docx,.doc,.md,.txt,.pdf" />
    <div id="hash_monograph_display" class="mono-hash-display">SHA-256: ожидание файла...</div>
  </div>

  <!-- ДОПОЛНИТЕЛЬНЫЕ ФАЙЛЫ (опционально) -->
  <div class="mono-form-group">
    <label for="file_images">2. Дополнительные файлы (изображения, схемы) — опционально</label>
    <input type="file" id="file_images" accept=".zip,.rar,.png,.jpg,.jpeg,.svg" multiple />
    <div style="font-size: 0.7rem; color: #7a6a5a; margin-top: 4px;">Вы можете приложить архив с изображениями или отдельные файлы</div>
  </div>

  <div class="mono-checkbox-group">
    <input type="checkbox" id="mono_compliance" required />
    <label for="mono_compliance">
      Подтверждаю, что являюсь автором рукописи и согласен с условиями вёрстки. Понимаю, что взнос является добровольным и направлен на поддержку инфраструктуры TFM Engine.
    </label>
  </div>

  <button type="button" onclick="submitMonographApplication()" class="mono-submit-btn">📜 ЗАФИКСИРОВАТЬ SHA-256 И ПЕРЕЙТИ К ШАГУ 2</button>
</form>

<script>
document.addEventListener('DOMContentLoaded', function() {
  const fileInput = document.getElementById('file_monograph');
  if (fileInput) {
    fileInput.addEventListener('change', function() {
      generateMonographHash('file_monograph', 'hash_monograph_display');
    });
  }
});

async function generateMonographHash(inputId, displayId) {
  const input = document.getElementById(inputId);
  const display = document.getElementById(displayId);
  if (!input.files || input.files.length === 0) {
    display.innerText = "SHA-256: ожидание файла...";
    return;
  }
  const file = input.files[0];
  display.innerText = "Расчет SHA-256 хеша...";
  try {
    const arrayBuffer = await file.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest('SHA-256', arrayBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    display.innerText = "SHA-256: " + hashHex;
    sessionStorage.setItem('mono_hash', hashHex);
  } catch(e) {
    display.innerText = "SHA-256: Ошибка вычисления хеша";
  }
}

function submitMonographApplication() {
  const name = document.getElementById('mono_name').value.trim();
  const email = document.getElementById('mono_email').value.trim();
  const affil = document.getElementById('mono_affil').value.trim();
  const title = document.getElementById('mono_title').value.trim();
  const abstractText = document.getElementById('mono_abstract').value.trim();
  const tariff = document.getElementById('mono_tariff').value;
  const compliance = document.getElementById('mono_compliance').checked;

  if (!name || !email || !title || !abstractText) {
    alert('Пожалуйста, заполните все обязательные поля формы.');
    return;
  }
  if (!compliance) {
    alert('Необходимо подтвердить согласие с условиями вёрстки.');
    return;
  }

  const hash = sessionStorage.getItem('mono_hash') || 'NOT_CALCULATED';

  sessionStorage.setItem('mono_name', name);
  sessionStorage.setItem('mono_email', email);
  sessionStorage.setItem('mono_affil', affil);
  sessionStorage.setItem('mono_title', title);
  sessionStorage.setItem('mono_abstract', abstractText);
  sessionStorage.setItem('mono_tariff', tariff);
  sessionStorage.setItem('mono_hash', hash);

  const submitBtn = document.querySelector('.mono-submit-btn');
  submitBtn.disabled = true;
  submitBtn.innerText = 'ФИКСАЦИЯ ХЕША И ПЕРЕХОД К ШАГУ 2...';

  const formData = new FormData();
  formData.append('type', 'MONOGRAPH_SUBMISSION');
  formData.append('name', name);
  formData.append('_replyto', email);
  formData.append('affiliation', affil);
  formData.append('title', title);
  formData.append('abstract', abstractText);
  formData.append('tariff', tariff);
  formData.append('hash', hash);

  fetch('https://chronicle-gateway.chronosolexandr.workers.dev', {
    method: 'POST',
    body: formData
  })
  .then(() => {
    window.location.href = "/ru/profile/chronicle-os-journal/monograph-public-2/";
  })
  .catch(err => {
    console.error(err);
    window.location.href = "/ru/profile/chronicle-os-journal/monograph-public-2/";
  });
}
</script>

&nbsp;

<div style="text-align: center; margin: 2rem 0;">
  {{< steel_button link="/ru/" text="Главная CHRONICLE OS" margin="1rem 0" >}}

<style>
  /* ═══════════════════════════════════════
     КАСТОМНЫЙ КЛАСС ДЛЯ СТИЛЯ D (Десктоп)
     ═══════════════════════════════════════ */
  .md-table-d {
    width: 100%;
    min-width: 650px;
    background-color: #ffffff !important;
    border-collapse: separate;
    border-spacing: 0;
    border: 1px solid #e1e5ea;
    border-radius: 12px;
    overflow: hidden;
    font-size: 16px;
    line-height: 1.5;
    color: #333333;
  }
  
  .md-table-d th {
    background-color: #f7f9fc !important;
    color: #1f3a5f !important;
    font-family: 'Times New Roman', serif;
    font-size: 18px;
    font-weight: bold;
    text-align: left;
    padding: 20px 25px;
    border-bottom: 2px solid #d0dce4 !important;
  }
  
  .md-table-d td {
    background-color: #ffffff !important;
    color: #333333 !important;
    padding: 20px 25px;
    border-bottom: 1px solid #e1e5ea !important;
    vertical-align: top;
  }
  
  .md-table-d td:first-child {
    background-color: #f7f9fc !important;
    font-weight: bold;
  }
  
  /* ═══════════════════════════════════════
     МОБИЛЬНАЯ АДАПТАЦИЯ (Карточный вид)
     ═══════════════════════════════════════ */
  .md-table-wrapper {
    width: 100%;
    border-radius: 12px;
    margin-bottom: 2rem;
  }

  @media (max-width: 767px) {
    /* Убираем жесткую ширину, превращаем в список блоков */
    .md-table-wrapper,
    .md-table-d {
      min-width: 0 !important;
      width: 100% !important;
      border: none !important;
      border-radius: 0 !important;
      display: block !important;
    }
    
    /* Прячем заголовки таблицы */
    .md-table-d thead {
      display: none !important;
    }
    
    /* Строки превращаем в отдельные карточки */
    .md-table-d tbody,
    .md-table-d tr,
    .md-table-d td {
      display: block !important;
      width: 100% !important;
    }
    
    .md-table-d tr {
      background: #ffffff;
      border: 1px solid #e1e5ea !important;
      border-radius: 10px !important;
      margin-bottom: 1rem !important;
      padding: 0.5rem 0.8rem;
      box-shadow: 0 2px 6px rgba(0,0,0,0.03);
    }
    
    /* Каждая ячейка - отдельная строка с подписью */
    .md-table-d td {
      border: none !important;
      padding: 8px 12px !important;
      text-align: right !important;
      position: relative !important;
      display: flex !important;
      justify-content: space-between !important;
      align-items: flex-start !important;
      background-color: #ffffff !important;
    }
    
    /* Обязательное условие: подпись слева, содержимое справа */
    .md-table-d td::before {
      content: attr(data-label);
      font-weight: 700;
      color: #1f3a5f;
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      text-align: left;
      margin-right: 1rem;
      min-width: 100px;
      flex-shrink: 0;
    }
    
    /* Убираем светлый фон первой колонки */
    .md-table-d td:first-child {
      background-color: #ffffff !important;
    }
    .md-table-d td:first-child::before {
      font-size: 0.9rem;
    }
    
    /* Облегчаем текст на мобильном */
    .md-table-d td {
      font-size: 0.9rem;
    }
  }
</style>

<!-- ОБЕРТКА ДЛЯ МОБИЛЬНОЙ ПРОКРУТКИ (на десктопе) -->
<div class="md-table-wrapper">
  <table class="md-table-d">
    <thead>
      <tr>
        <th>Функция Git / GitHub</th>
        <th>Эквивалент в Суверенном контуре</th>
        <th>Механизм защиты и неизменяемости</th>
      </tr>
    </thead>
    <tbody>
      <!-- data-label - это то, что будет написано на мобильном слева -->
      <tr>
        <td data-label="Git / GitHub">Commit Hash</td>
        <td data-label="Суверенный контур">SHA-256 MIME-тела письма + Blockchain Anchor</td>
        <td data-label="Механизм защиты">Вычисление хэша от всего письма и его запись в блокчейн-транзакцию.</td>
      </tr>
      <tr>
        <td data-label="Git / GitHub">Git Timestamp</td>
        <td data-label="Суверенный контур">DKIM-подпись + Block Time</td>
        <td data-label="Механизм защиты">Серверная криптографическая подпись DKIM и номер блока в децентрализованной сети.</td>
      </tr>
      <tr>
        <td data-label="Git / GitHub">Pull Request</td>
        <td data-label="Суверенный контур">Родительский (D0) и Дочерний (D1) хэш-замок</td>
        <td data-label="Механизм защиты">Создание новой почтовой записи со ссылкой на Parent Message-ID и Parent Hash.</td>
      </tr>
      <tr>
        <td data-label="Git / GitHub">Public Audit Trail</td>
        <td data-label="Суверенный контур">Публичный карточный реестр на Hugo</td>
        <td data-label="Механизм защиты">Прозрачное отображение метаданных и хэшей на статическом веб-сайте.</td>
      </tr>
      <tr>
        <td data-label="Git / GitHub">Access Control</td>
        <td data-label="Суверенный контур">Inbound Email Routing & Forwarding</td>
        <td data-label="Механизм защиты">Автоматизированный ролевой допуск к телу файла по зашифрованному запросу.</td>
      </tr>
    </tbody>
  </table>
</div>

---

Справлюсь, конечно. Берём `monograph-public_2.md` (`MONOGRAPH-0001` / `IMARCH TFM Engine`), честно фиксируем, что интеграция картинок и иллюстраций пока требует доработки/решения (включать ли её прямо в этот контур или вынести в отдельный лот/опцию), и собираем рабочий черновик меморандума (~10 стр. А4 / 15–20 мин чтения) по нашему стандарту плюс сценарий презентации на 5–7 минут.

---

# Меморандум лота: `MONOGRAPH-0001` (Вёрстка монографии в IMARCH TFM Engine)

**Статус документа:** Рабочий черновик меморандума лота (контур `IMARCH LTD` / `Chronicle OS` / Бонус-бутик, `monograph-public_2.md`)

**Объект:** Вёрстка монографий, расчёт `SHA-256`, форматы издания (`PDF Базовый`, `PDF Полный`, `Печатная книга`), стили `Style A–F` и вопрос интеграции иллюстраций/схем

**Целевой объём:** Формат ~10 страниц А4 (около 15–20 минут чтения)

---

## 1. Прелюдия. Назначение и статус черновика

В контуре **IMARCH LTD** и **Chronicle OS** лот `MONOGRAPH-0001` описывает подготовку и вёрстку монографий через **IMARCH TFM Engine** с фиксацией `SHA-256` и выбором цифрового или печатного формата.

**Проблема:** Вёрстка научной монографии занимает недели, стоит сотни фунтов и создаёт постоянные сложности с формулами, таблицами, схемами и макетом; при этом в текущем контуре интеграция графики и иллюстраций требует отдельного решения — либо включения в этот вариант, либо выделения в отдельный лот/опцию.

**Решение:** **IMARCH TFM Engine** переводит рукопись в структурированный макет с фиксацией `SHA-256` и набором стилей (`Style A–F`), позволяя двигаться по понятному сценарию оформления, а вопрос полноценной интеграции картинок/схем фиксируется явно как развилка (встроенная опция или отдельный лот/этап).

**Цена вопроса:** В тарифах и карточках лота фигурируют уровни **Базовый** (от **£50** — текст и таблицы без картинок и схем), **Стандарт** (**£80** — текст, таблицы и изображения с приведением к единому стилю) и **Премиум** (от **£100** в карточках / **£120** в форме выбора тарифа — текст, таблицы, изображения и генерация схем), а также печатная книга с мягкой обложкой от 1 экземпляра с доставкой. Со стороны автора требуется рукопись (`.docx`, `.doc`, `.md`, `.txt`, `.pdf`), заполнение формы и подтверждение условий.

Документ является рабочим черновиком, носит информационно-архитектурный характер и не является публичной офертой или финансовой гарантией. Вопрос интеграции графики/иллюстраций в базовую сборку либо вынесения её в отдельный лот/опцию остаётся открытым до финальной доработки.

---

## 2. Завязка. Зачем нужен стандартизированный контур вёрстки монографии

Когда рукопись готова по смыслу, перевод текста, таблиц, формул и графики в аккуратный издательский или депозитарный вид часто отнимает непропорционально много сил.

**Проблема:** Автору, исследователю, вузу или организации нужен надёжный способ получить оформленную монографию и зафиксировать `SHA-256` исходника без долгих ручных правок и без иллюзии, что графический слой уже полностью закрыт по умолчанию.

**Решение:** Лот задаёт единую точку входа: выбор формата и стиля оформления, вычисление `SHA-256` рукописи, подача заявки и определение того, как обрабатывается визуальный/графический слой.

**Цена вопроса:** Выбранный уровень (`Базовый` от **£50**, `Стандарт` **£80**, `Премиум` от **£100** / **£120** в форме), потенциальные затраты на печать и доставку и дисциплина подготовки исходных материалов.

Лот рассчитан на исследователей, университеты, институты, частных авторов и корпорации, которым важно зафиксировать знание в профессиональном виде и при необходимости связать работу с реестром `Verdictum`, `DOI` или печатью в `IMARCH Publishing`.

---

## 3. Функция. Шаги подачи, расчёт SHA-256 и работа с графикой (`IMARCH-STE`)

Процесс подачи построен вокруг проверки авторства/условий, вычисления `SHA-256` рукописи и передачи данных.

**Проблема:** Без единого порядка загрузки файла, расчёта `SHA-256` и ясного понимания статуса картинок/схем легко получить несогласованные ожидания по срокам и составу готового пакета.

**Решение:** Пользователь проходит понятный порядок подачи рукописи с расчётом `SHA-256` в браузере, а работа с картинками и схемами рассматривается отдельно в зависимости от выбранного сценария (включение в версию или выделение в отдельный лот/опцию).

**Цена вопроса:** Заполнение обязательных полей, наличие файла рукописи, подтверждение согласия с условиями и выбранный тариф/взнос.

### 3.1. Порядок подачи рукописи и расчёта SHA-256 (`IMARCH-STE`)

1. Выберите формат издания и стиль оформления из библиотеки (`Style A` — `Style F`).


2. Заполните обязательные поля: ФИО автора, Email, название монографии и аннотацию (при необходимости укажите ВУЗ/организацию).


3. Выберите тариф вёрстки в форме (`Базовый` £50, `Стандарт` £80 или `Премиум` £120).


4. Загрузите файл рукописи (`.docx`, `.doc`, `.md`, `.txt`, `.pdf`) для расчёта `SHA-256` хеша.


5. При необходимости приложите дополнительные файлы (изображения, схемы) в отдельном поле формы.


6. Подтвердите согласие с условиями и отправьте заявку для перехода ко второму шагу оформления.



### 3.2. Развилка по картинкам и схемам (`IMARCH-STE`)

1. Зафиксируйте в черновике меморандума, что интеграция картинок и иллюстраций в текущем контуре требует отдельного решения.


2. Определите для конкретного лота или релиза: включать работу с картинками/схемами в эту версию или оформить их отдельным лотом/опцией.


3. Не выдавайте неинтегрированный графический контур за полностью готовый стандарт до завершения доработки.



---

## 4. Кульминация. Форматы издания, стили `A–F` и параметры лота

В лоте собраны три формата издания и шесть стилей оформления под разные задачи и аудитории.

**Проблема:** Разные сценарии — черновик для рецензентов, публикация/депозитарий/грант или печатный экземпляр — требуют разной глубины оформления и разной визуальной подачи.

**Решение:** Лот предлагает три формата (`PDF Базовый`, `PDF Полный`, `Печатная книга`) и шесть стилей (`Style A` — `Style F`) с опорой на `IMARCH TFM Engine` и фиксацию `SHA-256`.

**Цена вопроса:**

* **Базовый** — от **£50** (текст и таблицы без картинок и схем).


* **Стандарт** — **£80** (текст, таблицы и изображения с приведением к единому стилю).


* **Премиум** — от **£100** в карточке тарифов / **£120** в выпадающем списке формы (текст, таблицы, изображения и генерация схем).


* **Печатная книга** — мягкая обложка, от 1 экземпляра, с доставкой по миру (DHL, UPS, FedEx).



Форматы и стили лота:

* **PDF Базовый** — для рецензирования, черновиков и быстрого обмена.


* **PDF Полный** — для публикации, депозитария и грантов.


* **Печатная книга** — для библиотек, подарков, презентаций и продажи.


* **Style A (`Monochrome Executive`)** — строгий монохром для юридических документов, регуляторов и инвесторов.


* **Style B (`Institutional Blue`)** — корпоративный академический стиль для отчётов совета директоров, C-Level и фондов.


* **Style C (`Oat-Olive Intelligence`)** — приглушённые песочные и оливковые тона для геополитики, аналитики и закрытых докладов.


* **Style D (`Canonical Minimalist`)** — минималистичный канон для формалогии, академии и разработчиков.


* **Style E (`Vibrant Color-Coded`)** — цветовое кодирование для инфографики, практик и инженеров.


* **Style F (`Dark-Cream Editorial`)** — контрастный издательский стиль для манифестов, СМИ и партнёров.



---

## 5. Развязка. Сроки, взносы и открытые вопросы доработки

В описании лота встречаются ориентиры по срокам (24–48 часов в шапке и описании шагов, от 24 часов в карточке статуса) и разная подача суммы на уровне `Премиум` (£100 vs £120), а также открытый вопрос по картинкам.

**Проблема:** Расхождения в цифрах/сроках и незакрытая интеграция с картинками создают риск недопонимания при согласовании заказа и приёмке результата.

**Решение:** Использовать этот черновик как базовую рамку, сверить финальные тарифы, сроки и решение по картинкам (внутри версии, отдельной опцией или отдельным лотом) перед фиксацией чистовой редакции.

**Цена вопроса:** Время на доводку контура картинок/схем и согласование финальных параметров перед публикацией чистовика.

---

## 6. Финал (апофеоз). Точка входа и главный тезис

Черновик меморандума задаёт единый каркас для лота `MONOGRAPH-0001` в среде **IMARCH TFM Engine** с фиксацией `SHA-256` и развилкой по работе с графикой.

**Проблема:** Автору нужен понятный маршрут от рукописи с расчётом `SHA-256` до готового формата издания без потери контроля над версией.

**Решение:** Определить формат и стиль, зафиксировать `SHA-256` рукописи и довести решение по интеграции картинок/схем (в эту версию, отдельной опцией или отдельным лотом).

**Цена вопроса:** Выбранный уровень вёрстки (от **£50**), возможные печать/доставка и корректные исходные материалы.

**Главный тезис:** `MONOGRAPH-0001` объединяет подготовку рукописи, расчёт `SHA-256`, выбор стиля и форматов издания в едином контуре `IMARCH TFM Engine`, оставляя место для чёткого решения по графическому слою.

---

## Сценарий презентации (5–7 минут)

**Параметры:** ~720 слов устной речи (ориентир ~5,5 минут при темпе ~130 слов/мин), 7 слайдов по дуге сюжета.

### Слайд 1. Прелюдия · Вёрстка монографии в IMARCH TFM Engine (~45 сек · ~95 слов)

* **Тезис на экране:** `MONOGRAPH-0001` — вёрстка монографий в IMARCH TFM Engine и фиксация `SHA-256`.


* **Спитч:** В контуре IMARCH LTD и Chronicle OS лот MONOGRAPH-0001 посвящён вёрстке монографий в среде IMARCH TFM Engine. Это черновой меморандум, который фиксирует логику работы: от загрузки рукописи и расчёта SHA-256 хеша до выбора формата издания и стиля оформления, с честным обозначением того, что вопрос картинок требует отдельного решения.



### Слайд 2. Завязка · Что тормозит подготовку монографии (~45 сек · ~95 слов)

* **Тезис на экране:** Долгие сроки, ручные правки таблиц и схем и неясность по графическому слою.


* **Спитч:** Подготовка монографии часто буксует на этапе оформления: ручная вёрстка занимает недели, стоит сотни фунтов и усложняется таблицами, схемами и иллюстрациями. При этом в текущей версии нет готовой сквозной интеграции с картинками — нам ещё предстоит решить, встраивать ли их в эту версию, делать отдельной опцией или выносить отдельным лотом.



### Слайд 3. Функция · Как проходит подача и фиксация хеша (~50 сек · ~105 слов)

* **Тезис на экране:** Формат и стиль → Заполнение данных → Файл и `SHA-256` → Переход к шагу 2.


* **Спитч:** Сценарий подачи устроен пошагово. Автор выбирает формат издания и стиль, заполняет данные об авторе, организации, названии и аннотации и выбирает тариф. При загрузке файла рукописи рассчитывается SHA-256 хеш, который фиксирует цифровой отпечаток материала, после чего заявка уходит на следующий шаг.



### Слайд 4. Кульминация · Форматы издания и шесть стилей `A–F` (~50 сек · ~105 слов)

* **Тезис на экране:** PDF Базовый · PDF Полный · Печатная книга · Стили `Style A` — `Style F`.


* **Спитч:** В лоте заложены три формата: базовый PDF для рецензентов и черновиков, полный PDF для публикации, депозитария и грантов и печатная книга в мягкой обложке от одного экземпляра с доставкой. Под разные задачи предусмотрены шесть стилей — от строгого Style A и корпоративного Style B до аналитического Style C, минималистичного Style D, цветового Style E и издательского Style F.



### Слайд 5. Развязка · Тарифы и целевой контур (~45 сек · ~95 слов)

* **Тезис на экране:** Базовый от £50 · Стандарт £80 · Премиум от £100 / £120 · Печать и доставка.


* **Спитч:** По уровням вёрстки в материалах указаны ориентиры: базовый от 50 фунтов, стандарт 80 фунтов и премиум от 100 фунтов в карточках либо 120 фунтов в форме выбора тарифа, плюс возможность заказа печати и доставки. Средства направляются на развитие инфраструктуры TFM Engine и IMARCH LTD в рамках описанных условий.



### Слайд 6. Развязка · Развилка по картинкам и уточнение деталей (~45 сек · ~95 слов)

* **Тезис на экране:** Картинки и схемы — в эту версию, отдельной опцией или отдельным лотом.


* **Спитч:** Главный открытый вопрос этого черновика — как окончательно оформить работу с картинками и иллюстрациями. Мы прямо фиксируем эту развилку, чтобы не обещать лишнего раньше времени и довести контур графики либо внутри версии, либо отдельной опцией или лотом, параллельно сверив все цифры и сроки.



### Слайд 7. Финал · Точка входа по лоту (~40 сек · ~85 слов)

* **Тезис на экране:** Выберите формат и стиль, зафиксируйте `SHA-256` и оформите заявку.


* **Спитч:** Если вам нужно подготовить монографию в едином стиле и зафиксировать её SHA-256 в контуре IMARCH TFM Engine — начните с выбора формата, стиля и загрузки рукописи. Этот черновик даёт базовую рамку, которую мы доукомплектуем после решения по картинкам.



---

# МЕМОРАНДУМ ЛОТА
## MONOGRAPH-0001
### Вёрстка монографий в IMARCH TFM Engine

**Статус документа:** Рабочий рамочный меморандум.

**Инфраструктурный контур:** IMARCH LTD / Chronicle OS / Бонус-бутик.

**Рабочий файл:** `monograph-public_2.md`.

**Объект:** Подготовка и вёрстка монографий с использованием IMARCH TFM Engine, вычислением контрольного значения SHA-256 и выбором цифрового либо печатного формата издания.

**Предполагаемые форматы:** PDF Базовый, PDF Полный, печатная книга.

**Библиотека оформления:** Style A–F.

**Целевой объём документа:** Около 10 страниц A4, ориентировочно 15–20 минут чтения.

---

## 1. Назначение лота и статус документа

Лот `MONOGRAPH-0001` в инфраструктурном контуре **IMARCH LTD / Chronicle OS** предназначен для подготовки и издательской вёрстки монографий с использованием **IMARCH TFM Engine**. Процедура предусматривает формирование издательского макета, выбор визуального стиля, определение формата итогового издания и вычисление контрольного значения `SHA-256` для переданной рукописи.

Подготовка монографии к публикации предполагает не только оформление текста. Необходимо обеспечить согласованность заголовков, разделов, таблиц, формул, нумерации и других структурных элементов, а также соответствие макета предполагаемому способу использования: предварительному рецензированию, цифровой публикации, размещению в депозитарии или выпуску печатной книги.

При этом обработка иллюстраций, изображений и схем может требовать отдельного производственного решения. В текущем рабочем описании лота представлены разные варианты включения графических материалов в тарифные уровни, однако окончательная архитектура этого компонента ещё нуждается в согласовании.

**IMARCH TFM Engine** предназначен для перевода исходной рукописи в структурированный издательский макет с применением библиотеки стилей `Style A–F`. Вычисление `SHA-256` обеспечивает получение контрольного значения конкретного файла, позволяющего впоследствии проверить соответствие файла зафиксированной версии.

В зависимости от выбранного формата и согласованного состава работ результатом может стать цифровой PDF-документ либо печатная книга.

В рабочем описании лота представлены следующие ценовые ориентиры:

- **Базовый:** от £50. Предполагает работу с текстом и таблицами без включения изображений и схем.
- **Стандарт:** £80. Предполагает работу с текстом, таблицами и изображениями с приведением последних к единому стилю.
- **Премиум:** от £100 в карточке тарифов и £120 в форме выбора тарифа. Заявленный состав включает текст, таблицы, изображения и генерацию схем.

Указанные значения отражают состояние рабочих материалов и не должны рассматриваться как окончательно согласованная тарифная сетка до устранения расхождения по уровню «Премиум».

Печатное издание предусматривает книгу с мягкой обложкой, начиная от одного экземпляра, с заявленной возможностью международной доставки. Конкретные стоимость, сроки, доступность направления и условия доставки требуют отдельного подтверждения при оформлении заказа.

Настоящий документ является рабочим рамочным меморандумом информационно-архитектурного характера. Он не представляет собой публичную оферту, самостоятельный договор или финансовую гарантию. Окончательные условия конкретного заказа определяются применимой офертой Бонус-бутика и согласованными параметрами заказа.

## 2. Назначение стандартизированного контура вёрстки

После завершения содержательной работы над рукописью её перевод в издательский формат может потребовать значительных дополнительных усилий. Особого внимания требуют структура документа, таблицы, формулы, графические материалы, единообразие оформления и подготовка файла к цифровому либо печатному использованию.

Для автора, исследователя, университета или организации важно получить не просто визуально оформленный документ, а воспроизводимый издательский результат, соответствующий выбранному формату и позволяющий установить, с какой именно версией исходного файла велась работа.

`MONOGRAPH-0001` предлагает стандартизированный маршрут подготовки рукописи. Он объединяет выбор формата издания, выбор стиля оформления, передачу исходного файла, вычисление `SHA-256` и определение порядка обработки графических материалов.

При этом контрольное значение `SHA-256` следует рассматривать именно как технический идентификатор содержимого файла. Оно позволяет проверить, соответствует ли проверяемый файл ранее зафиксированной версии, но само по себе не подтверждает авторство, исключительные права, научную достоверность, оригинальность содержания или юридическую действительность документа.

Лот ориентирован на:

- исследователей и авторов научных монографий;
- университеты и научные институты;
- независимых авторов и экспертные организации;
- корпорации и институциональных заказчиков, которым требуется профессионально оформленная монографическая или аналитическая публикация.

В зависимости от задачи подготовленный материал может быть связан с издательским контуром `IMARCH Publishing`, реестром `Verdictum` или процедурой присвоения DOI, если соответствующие процедуры предусмотрены отдельными условиями и фактически доступны для конкретного издания.

Наличие такой возможности не означает автоматического присвоения DOI, включения в реестр или прохождения издательской экспертизы в рамках базового заказа на вёрстку.

## 3. Порядок подачи рукописи и вычисления SHA-256

Процедура подачи строится вокруг выбора параметров издания, предоставления исходной рукописи, вычисления контрольного значения `SHA-256` и определения состава работ по оформлению.

### 3.1. Последовательность подачи (`IMARCH-STE`)

**Шаг 01. Выбор формата и стиля**

Автор определяет предполагаемый формат издания: `PDF Базовый`, `PDF Полный` или `Печатная книга`.

Затем выбирается один из стилей оформления библиотеки `Style A–F`. Выбор должен учитывать назначение монографии, предполагаемую аудиторию и требования к визуальному представлению материала.

**Шаг 02. Заполнение сведений об издании**

В форме подачи указываются обязательные сведения:

- имя и фамилия автора;
- адрес электронной почты;
- название монографии;
- аннотация;
- сведения об университете или организации, если применимо.

Точность этих сведений необходима для корректного оформления заявки и идентификации издания в рамках соответствующей процедуры.

**Шаг 03. Выбор тарифного уровня**

В рабочей форме предусмотрены три уровня вёрстки:

- `Базовый` — £50;
- `Стандарт` — £80;
- `Премиум` — £120.

При этом в карточке тарифов для уровня `Премиум` указана сумма от £100. До устранения расхождения значение £120 следует рассматривать как отображаемое значение формы, а не как окончательно согласованную стоимость тарифа.

**Шаг 04. Передача рукописи и вычисление SHA-256**

Автор загружает файл рукописи в одном из заявленных форматов:

`.docx`, `.doc`, `.md`, `.txt`, `.pdf`.

Для переданного файла предусматривается вычисление контрольного значения `SHA-256`. В рабочем описании процедура обозначена как браузерный расчёт хеша.

Полученное значение относится к конкретному состоянию конкретного файла. Изменение содержимого файла, включая редакционные или технические изменения, может привести к изменению контрольного значения.

**Шаг 05. Передача дополнительных графических материалов**

При наличии отдельных изображений или схем автор может приложить дополнительные файлы через соответствующее поле формы.

Передача таких материалов сама по себе не означает, что все они автоматически включаются в макет. Объём их обработки определяется выбранным тарифным уровнем и согласованным производственным сценарием.

**Шаг 06. Подтверждение условий и отправка заявки**

Перед отправкой заявки автор подтверждает согласие с применимыми условиями и направляет сведения для перехода ко второму этапу оформления.

Подача заявки является началом процедуры рассмотрения заказа. Она не означает автоматического подтверждения его принятия, окончательной стоимости или сроков выполнения.

### 3.2. Контрольное значение SHA-256 и идентификация версии

`SHA-256` используется для вычисления контрольного значения переданного файла.

Практическое назначение процедуры состоит в возможности сопоставить последующий файл с конкретной зафиксированной версией рукописи. При совпадении контрольных значений можно установить, что проверяемые файлы имеют одинаковое содержимое в смысле криптографического хеширования.

При этом необходимо разграничивать следующие понятия:

1. контрольное значение файла;
2. авторство и происхождение содержания;
3. право собственности или исключительные права;
4. научная достоверность и редакционная оценка;
5. юридическое признание документа или его содержания.

Вычисление `SHA-256` непосредственно относится к первому пункту и не заменяет процедуры, необходимые для подтверждения остальных обстоятельств.

Настоящий меморандум не устанавливает дополнительных гарантий хранения исходной рукописи, режима конфиденциальности, резервного копирования или срока доступности файла. Такие параметры должны определяться фактической технической реализацией и применимыми условиями обслуживания.

### 3.3. Обработка изображений, иллюстраций и схем

Интеграция графических материалов является отдельным вопросом производственной архитектуры `MONOGRAPH-0001`.

В текущем описании лота предусмотрены три разных подхода:

- базовый уровень, исключающий изображения и схемы;
- стандартный уровень, включающий изображения с приведением к единому стилю;
- премиальный уровень, дополнительно предусматривающий генерацию схем.

Однако окончательное распределение этих функций между тарифами и их техническая реализация требуют подтверждения.

До утверждения соответствующей спецификации необходимо прямо указывать в условиях конкретного заказа, какие графические материалы принимаются, какие операции с ними выполняются и какие результаты входят в комплект поставки.

Если интеграция изображений и схем не завершена в рамках базового производственного контура, соответствующая работа должна быть обозначена как отдельная опция, этап или самостоятельный лот. Не следует представлять незавершённую интеграцию графического компонента как полностью реализованную стандартную функцию.

## 4. Форматы издания и библиотека стилей

Лот предусматривает три формата издания и шесть визуальных стилей оформления. Они предназначены для различных сценариев использования монографии и различных требований к её внешнему представлению.

### 4.1. Форматы издания

**PDF Базовый**

Цифровой формат для предварительного рецензирования, рабочих версий, черновиков и оперативного обмена материалами.

**PDF Полный**

Расширенный цифровой формат, ориентированный на публикационное использование, размещение в депозитарии и представление материалов в рамках грантовых или институциональных процедур.

Конкретные требования к структуре, выходным параметрам и составу полного PDF должны определяться спецификацией выбранного уровня работ.

**Печатная книга**

Печатное издание с мягкой обложкой, заявленное для заказа начиная от одного экземпляра.

Предполагаемые сценарии использования включают библиотечное хранение, презентацию авторской работы, подарочное распространение и коммерческую реализацию.

В рабочем описании лота указана возможность международной доставки посредством DHL, UPS или FedEx. Фактическая доступность перевозчика, стоимость и сроки доставки должны подтверждаться отдельно для конкретного направления.

Формат издания и тарифный уровень вёрстки следует рассматривать как разные параметры заказа, пока их взаимосвязь не будет окончательно определена в тарифной и технической документации.

### 4.2. Библиотека визуальных стилей Style A–F

**Style A. Monochrome Executive**

Строгий монохромный стиль для юридических документов, регуляторной коммуникации, инвестиционных материалов и публикаций, в которых приоритетны сдержанность, структурная ясность и визуальная дисциплина.

**Style B. Institutional Blue**

Корпоративный академический стиль для аналитических отчётов, материалов советов директоров, управленческих аудиторий уровня C-Level, фондов и институциональных партнёров.

**Style C. Oat-Olive Intelligence**

Приглушённая песочная и оливковая палитра для геополитических исследований, аналитических материалов и докладов, требующих сдержанного экспертного оформления.

**Style D. Canonical Minimalist**

Минималистичный стиль для формалогических исследований, академических работ и технической документации. Основной акцент делается на структуре, читаемости и отсутствии визуальных элементов, не несущих содержательной функции.

**Style E. Vibrant Color-Coded**

Цветовое кодирование для инфографики, практических материалов, инженерных публикаций и документов, в которых цвет помогает различать категории, процессы или структурные элементы.

**Style F. Dark-Cream Editorial**

Контрастный издательский стиль для манифестов, публикаций в СМИ, партнёрских материалов и текстов с выраженной редакционной или концептуальной подачей.

Выбор стиля не заменяет согласования требований к содержанию, структуре и техническому качеству итогового документа. Визуальная система применяется в пределах возможностей выбранного формата и согласованного состава работ.

## 5. Тарифные уровни, сроки и открытые вопросы

В рабочих материалах лота представлены три уровня вёрстки, несколько ориентиров по срокам и открытый вопрос о включении графического компонента.

До окончательного утверждения условий необходимо разграничить подтверждённые параметры и сведения, требующие дополнительного согласования.

### 5.1. Текущая тарифная модель

**Базовый — £50**

Заявленный состав: текст и таблицы без изображений и схем.

**Стандарт — £80**

Заявленный состав: текст, таблицы и изображения с приведением изображений к единому стилю.

**Премиум — от £100 / £120**

В карточке тарифов указана стоимость от £100. В форме выбора тарифа отображается £120.

Заявленный состав: текст, таблицы, изображения и генерация схем.

Расхождение между £100 и £120 требует устранения до публикации окончательных тарифных условий.

**Печатная книга**

Мягкая обложка, заказ от одного экземпляра, с возможностью международной доставки. Стоимость печати, упаковки и доставки в представленном черновике не определена и должна рассчитываться отдельно.

### 5.2. Сроки выполнения

В рабочих материалах встречаются следующие ориентиры:

- 24–48 часов в заголовочной части и описании шагов;
- от 24 часов в карточке статуса.

Эти формулировки пока не образуют единого подтверждённого срока исполнения заказа.

До согласования производственной спецификации их не следует представлять как гарантированный срок завершения любой монографии. Реальные сроки могут зависеть от объёма рукописи, сложности структуры, выбранного стиля, наличия таблиц и графических материалов, а также от состава заказанных работ.

Окончательный срок должен быть указан в подтверждении конкретного заказа или соответствующем техническом документе.

### 5.3. Вопросы, требующие окончательного решения

Перед утверждением чистовой редакции необходимо определить:

1. Окончательную стоимость тарифа `Премиум`: £100 или £120.
2. Соответствие состава тарифов фактически реализованным функциям IMARCH TFM Engine.
3. Статус интеграции изображений, иллюстраций и схем.
4. Разграничение форматов `PDF Базовый`, `PDF Полный` и тарифных уровней вёрстки.
5. Подтверждённые сроки выполнения для разных объёмов рукописи.
6. Условия заказа печатного экземпляра, расчёта стоимости и международной доставки.
7. Фактический порядок передачи, обработки и хранения исходных файлов.

До принятия этих решений меморандум сохраняет статус рабочего документа и не должен использоваться как окончательное описание всех параметров публичного предложения.

## 6. Правовой статус и связанные документы

Настоящий меморандум описывает назначение, архитектуру и рабочую модель лота `MONOGRAPH-0001`.

Он не заменяет публичную оферту Бонус-бутика, не является самостоятельным договором на издательские услуги и не устанавливает исчерпывающие условия обработки, хранения или использования исходных материалов.

Условия конкретного заказа, включая тариф, формат издания, состав работ, сроки, порядок передачи результата и применимые права сторон, определяются соответствующей офертой и согласованными параметрами заказа.

Технические характеристики IMARCH TFM Engine, порядок вычисления `SHA-256`, обработка изображений и схем, а также параметры цифровой и печатной поставки должны описываться в соответствующих технических спецификациях в пределах фактически реализованных возможностей.

Связанная документация может включать:

1. публичную оферту Бонус-бутика;
2. техническое описание IMARCH TFM Engine;
3. спецификацию тарифных уровней;
4. описание форматов цифрового и печатного издания;
5. регламент обработки изображений, иллюстраций и схем;
6. описание процедуры вычисления и фиксации SHA-256;
7. дополнительные условия печати и доставки.

## 7. Итоговое положение

`MONOGRAPH-0001` объединяет подготовку рукописи к издательской вёрстке, выбор визуального стиля, определение формата издания и вычисление контрольного значения `SHA-256` в едином производственном контуре **IMARCH TFM Engine**.

Его назначение состоит в создании структурированного и проверяемого маршрута от исходного файла автора до цифрового или печатного издательского результата.

При этом достоверность описания лота требует чёткого разграничения уже реализованных функций, заявленных тарифных возможностей и компонентов, находящихся в стадии технической доработки.

**Главный принцип лота:** монография должна получать не только профессионально оформленный макет, но и определённую производственную структуру, идентифицируемую исходную версию и ясные параметры итогового издания. Визуальное оформление, техническая проверяемость и издательский формат должны составлять согласованную систему в контуре **IMARCH LTD / Chronicle OS**.

---


# LOT MEMORANDUM
## MONOGRAPH-0001
### Monograph Typesetting with the IMARCH TFM Engine

**Document status:** Working Draft Framework Memorandum.

**Infrastructure:** IMARCH LTD / Chronicle OS / Bonus Boutique.

**Working file:** `monograph-public_2.md`.

**Subject matter:** Monograph preparation and typesetting using the IMARCH TFM Engine, calculation of a SHA-256 checksum, and selection of digital or printed publication formats.

**Proposed publication formats:** Basic PDF, Full PDF, Printed Book.

**Design library:** Style A–F.

**Indicative document length:** Approximately 10 A4 pages, corresponding to an estimated reading time of 15–20 minutes.

---

## 1. Purpose of the Lot and Status of the Memorandum

Within the **IMARCH LTD / Chronicle OS** infrastructure, `MONOGRAPH-0001` is intended to provide monograph preparation and publication typesetting through the **IMARCH TFM Engine**. The process provides for the production of a publication layout, selection of a visual style, determination of the final publication format and calculation of a `SHA-256` checksum for the submitted manuscript.

Preparing a monograph for publication involves more than the formatting of its text. It requires consistency across headings, sections, tables, formulae, numbering and other structural elements, as well as conformity with the intended use of the layout, whether for preliminary peer review, digital publication, repository deposit or production as a printed book.

The treatment of illustrations, images and diagrams may, however, require a separate production decision. The current working description of the Lot identifies different approaches to incorporating visual materials within the available pricing tiers. The final configuration of this component remains subject to agreement.

The **IMARCH TFM Engine** is intended to convert a source manuscript into a structured publication layout using the `Style A–F` design library. The calculation of a `SHA-256` checksum provides a control value for a particular file, enabling subsequent verification that a file corresponds to the recorded version.

Depending on the selected format and agreed scope of work, the resulting deliverable may be a digital PDF document or a printed book.

The current working description identifies the following indicative price levels:

- **Basic:** from £50. Intended for text and tables, excluding images and diagrams.
- **Standard:** £80. Intended for text, tables and images, with the images brought into a consistent visual style.
- **Premium:** from £100 in the pricing cards and £120 in the tariff selection form. The stated scope includes text, tables, images and diagram generation.

These figures reflect the current state of the working materials and should not be treated as a finally approved pricing schedule until the discrepancy concerning the Premium tier has been resolved.

The printed publication option provides for a softcover book, starting from a single copy, with stated provision for international delivery. The actual price, production and delivery periods, availability of the relevant destination and applicable shipping conditions require separate confirmation when an order is placed.

This Memorandum is a working framework document of an informational and architectural nature. It does not constitute a public offer, a standalone agreement or a financial guarantee. The final terms of an individual order are governed by the applicable Bonus Boutique offer and the parameters agreed for that order.

## 2. Rationale for a Standardised Monograph Typesetting Process

Once the substantive work on a manuscript has been completed, converting it into a publication-ready format may require considerable additional effort. Particular attention must be given to document structure, tables, formulae, graphic materials, consistency of presentation and preparation of the file for digital or printed use.

Authors, researchers, universities and organisations require more than a visually formatted document. They need a reproducible publication output corresponding to the selected format and a means of identifying the precise version of the source file used in production.

`MONOGRAPH-0001` provides a standardised route for manuscript preparation. It combines the selection of a publication format, the choice of a design style, submission of the source file, calculation of a `SHA-256` checksum and determination of the procedure applicable to graphic materials.

The `SHA-256` checksum must be understood as a technical identifier of the file's contents. It makes it possible to verify whether a subsequent file corresponds to a previously recorded version. It does not, in itself, establish authorship, exclusive rights, scientific validity, originality of content or the legal validity of a document.

The Lot is intended for:

- researchers and authors of academic monographs;
- universities and research institutes;
- independent authors and expert organisations;
- corporations and institutional clients requiring professionally typeset monographic or analytical publications.

Depending on the assignment, the resulting publication may be associated with the `IMARCH Publishing` environment, the `Verdictum` register or a DOI assignment procedure, provided that the relevant procedures are separately established and actually available for the particular publication.

The availability of such an option does not imply automatic DOI assignment, inclusion in a register or completion of an editorial assessment as part of a basic typesetting order.

## 3. Manuscript Submission and SHA-256 Calculation

The submission procedure is structured around the selection of publication parameters, provision of the source manuscript, calculation of its `SHA-256` checksum and determination of the scope of typesetting work.

### 3.1. Submission Sequence under IMARCH-STE

**Step 01. Selection of Publication Format and Design Style**

The author selects the intended publication format: `Basic PDF`, `Full PDF` or `Printed Book`.

The author then selects one of the `Style A–F` options from the design library. The selection should reflect the purpose of the monograph, its intended readership and the required visual presentation.

**Step 02. Entry of Publication Details**

The submission form requires the following information:

- author's full name;
- email address;
- title of the monograph;
- abstract;
- university or organisational details, where applicable.

Accurate information is required for the proper processing of the application and identification of the publication within the relevant procedure.

**Step 03. Selection of the Typesetting Tier**

The working form provides for three typesetting tiers:

- `Basic`: £50;
- `Standard`: £80;
- `Premium`: £120.

The pricing cards, however, identify the Premium tier as starting from £100. Until this discrepancy has been resolved, the £120 figure should be treated as the amount displayed in the form rather than as a finally approved tariff.

**Step 04. Manuscript Submission and SHA-256 Calculation**

The author uploads the manuscript in one of the stated formats:

`.docx`, `.doc`, `.md`, `.txt`, `.pdf`.

The process provides for calculation of a `SHA-256` checksum for the submitted file. The working description identifies this procedure as a browser-based hash calculation.

The resulting value relates to the particular state of the particular file. Any change to the file's contents, including editorial or technical modifications, may result in a different checksum.

**Step 05. Submission of Additional Graphic Materials**

Where applicable, the author may attach separate image or diagram files through the corresponding field of the form.

Submission of such materials does not, in itself, mean that all of them will automatically be incorporated into the publication layout. The extent of their processing depends on the selected pricing tier and the production arrangement agreed for the assignment.

**Step 06. Confirmation of Terms and Submission of the Application**

Before submitting the application, the author confirms acceptance of the applicable terms and sends the information required to proceed to the second stage of the submission process.

Submission of an application initiates the order review procedure. It does not constitute automatic acceptance of the order or final approval of its price or delivery schedule.

### 3.2. SHA-256 Checksum and Version Identification

`SHA-256` is used to calculate a checksum for the submitted file.

The practical purpose of this procedure is to enable a subsequent file to be compared with a particular recorded version of the manuscript. Where the checksum values match, the files may be identified as having identical contents for the purposes of cryptographic hashing.

The following concepts must nevertheless remain distinct:

1. the checksum of a file;
2. authorship and provenance of its content;
3. ownership or exclusive rights;
4. scientific validity and editorial assessment;
5. legal recognition of the document or its content.

The calculation of a `SHA-256` checksum directly relates to the first of these matters. It does not replace procedures required to establish any of the others.

This Memorandum does not establish additional guarantees concerning the retention of the source manuscript, confidentiality arrangements, backup procedures or the period for which a file remains available. Such matters must be determined by reference to the actual technical implementation and applicable service terms.

### 3.3. Processing of Images, Illustrations and Diagrams

The integration of graphic materials is a separate matter within the production architecture of `MONOGRAPH-0001`.

The current Lot description identifies three approaches:

- the Basic tier, which excludes images and diagrams;
- the Standard tier, which includes images brought into a consistent visual style;
- the Premium tier, which additionally provides for diagram generation.

The final allocation of these functions between the pricing tiers and their technical implementation remain subject to confirmation.

Until the relevant specification has been approved, the terms of an individual order should expressly identify which graphic materials may be submitted, which operations will be performed on them and which outputs are included in the deliverables.

Where the integration of images and diagrams has not been completed within the basic production environment, the relevant work should be identified as a separate option, stage or standalone Lot. An unfinished graphic production capability should not be represented as a fully implemented standard feature.

## 4. Publication Formats and the Style Library

The Lot provides for three publication formats and six visual design styles. These are intended to accommodate different uses of a monograph and different requirements concerning its presentation.

### 4.1. Publication Formats

**Basic PDF**

A digital format intended for preliminary peer review, working versions, drafts and the efficient exchange of materials.

**Full PDF**

An extended digital format intended for publication, repository deposit and the submission of materials in grant-related or institutional procedures.

The specific requirements concerning structure, output parameters and the contents of the Full PDF must be determined by the specification applicable to the selected scope of work.

**Printed Book**

A printed publication with a softcover, available for ordering from a single copy.

Intended uses include library collections, presentation of the author's work, gift distribution and commercial sale.

The working description of the Lot identifies the possibility of international delivery through DHL, UPS or FedEx. Actual carrier availability, shipping costs and delivery periods must be confirmed separately for the relevant destination.

Publication format and typesetting tier should be treated as separate order parameters unless their relationship is expressly established in the final pricing and technical documentation.

### 4.2. Style A–F Design Library

**Style A. Monochrome Executive**

A restrained monochrome design intended for legal documents, regulatory communications, investment materials and publications where visual discipline, structural clarity and formal presentation are paramount.

**Style B. Institutional Blue**

A corporate academic style intended for analytical reports, board-level materials, C-suite audiences, funding bodies and institutional partners.

**Style C. Oat-Olive Intelligence**

A muted sand and olive palette intended for geopolitical research, analytical materials and expert reports requiring a restrained visual approach.

**Style D. Canonical Minimalist**

A minimalist design intended for formological research, academic publications and technical documentation. Its principal emphasis is on structure, readability and the exclusion of visual elements that do not serve a substantive purpose.

**Style E. Vibrant Color-Coded**

A colour-coded design intended for infographics, practical materials, engineering publications and documents in which colour helps distinguish categories, processes or structural elements.

**Style F. Dark-Cream Editorial**

A contrasting editorial design intended for manifestos, media publications, partner materials and texts with a pronounced editorial or conceptual character.

Selection of a design style does not replace agreement on the substantive, structural and technical requirements of the final document. The selected visual system is applied within the capabilities of the chosen publication format and the agreed scope of work.

## 5. Pricing Tiers, Delivery Periods and Outstanding Matters

The working materials for the Lot identify three typesetting tiers, several indicative delivery periods and an unresolved question concerning the integration of graphic materials.

Before the terms are finally approved, confirmed parameters must be distinguished from information that remains subject to further agreement.

### 5.1. Current Pricing Model

**Basic: £50**

Stated scope: text and tables, excluding images and diagrams.

**Standard: £80**

Stated scope: text, tables and images, with the images brought into a consistent visual style.

**Premium: from £100 / £120**

The pricing cards state a price starting from £100. The tariff selection form displays £120.

Stated scope: text, tables, images and diagram generation.

The discrepancy between £100 and £120 must be resolved before the final pricing terms are published.

**Printed Book**

Softcover publication, available from a single copy, with the possibility of international delivery. The working draft does not specify the cost of printing, packaging or delivery. These costs must be calculated separately.

### 5.2. Delivery Periods

The working materials contain the following indicative references:

- 24–48 hours in the heading and description of the submission steps;
- from 24 hours in the status card.

These statements do not yet establish a single confirmed delivery period for an order.

Until the production specification has been agreed, they should not be presented as a guaranteed completion time for every monograph. Actual delivery periods may depend on the length of the manuscript, structural complexity, selected design style, the presence of tables and graphic materials and the scope of the commissioned work.

The final delivery period should be stated in the order confirmation or other applicable technical documentation.

### 5.3. Matters Requiring Final Determination

Before the clean edition is approved, the following matters require resolution:

1. The final price of the `Premium` tier: £100 or £120.
2. Whether the functions assigned to each tier correspond to capabilities actually implemented in the IMARCH TFM Engine.
3. The implementation status of image, illustration and diagram integration.
4. The distinction between `Basic PDF`, `Full PDF` and the typesetting pricing tiers.
5. Confirmed delivery periods for manuscripts of different lengths and complexity.
6. The terms governing printed copies, cost calculation and international delivery.
7. The actual procedure for submitting, processing and retaining source files.

Until these matters have been resolved, the Memorandum remains a working document and should not be used as a final description of all terms of the public offer.

## 6. Legal Status and Related Documentation

This Memorandum describes the purpose, architecture and working model of `MONOGRAPH-0001`.

It does not replace the public offer of the Bonus Boutique, constitute a standalone publishing services agreement or establish exhaustive terms governing the processing, retention or use of source materials.

The terms of an individual order, including the applicable tariff, publication format, scope of work, delivery period, procedure for delivery of the final materials and relevant rights of the parties, are determined by the applicable offer and the parameters agreed for that order.

The technical characteristics of the IMARCH TFM Engine, the procedure for calculating `SHA-256`, the processing of images and diagrams and the parameters of digital and printed delivery should be described in the relevant technical specifications, to the extent supported by the capabilities actually implemented.

Related documentation may include:

1. the public offer of the Bonus Boutique;
2. the technical description of the IMARCH TFM Engine;
3. the specification of the pricing tiers;
4. the description of digital and printed publication formats;
5. the procedure for processing images, illustrations and diagrams;
6. the description of the SHA-256 calculation and recording procedure;
7. additional terms governing printing and delivery.

## 7. Concluding Statement

`MONOGRAPH-0001` brings together manuscript preparation for publication typesetting, selection of a visual style, determination of the publication format and calculation of a `SHA-256` checksum within the single production environment of the **IMARCH TFM Engine**.

Its purpose is to provide a structured and verifiable route from the author's source file to a digital or printed publication deliverable.

The reliability of the Lot's description depends, however, on a clear distinction between functions already implemented, pricing capabilities currently stated and components that remain subject to technical development.

**The governing principle of the Lot:** a monograph should receive not only a professionally typeset layout, but also a defined production structure, an identifiable source version and clear parameters governing the final publication. Visual presentation, technical verifiability and publication format should operate as a coherent system within the **IMARCH LTD / Chronicle OS** environment.

---


# МЕМОРАНДУМ ЛОТА
## MONOGRAPH-0001
### Верстка монографій у середовищі IMARCH TFM Engine

**Статус документа:** Робочий проєкт рамкового меморандуму.

**Інфраструктурний контур:** IMARCH LTD / Chronicle OS / Бонус-бутик.

**Робочий файл:** `monograph-public_2.md`.

**Предмет:** Підготовка та видавнича верстка монографій із використанням IMARCH TFM Engine, обчисленням контрольного значення SHA-256 і вибором цифрового або друкованого формату видання.

**Передбачені формати видання:** PDF Базовий, PDF Повний, Друкована книга.

**Бібліотека стилів оформлення:** Style A–F.

**Орієнтовний обсяг документа:** Близько 10 сторінок формату А4, орієнтовний час читання 15–20 хвилин.

---

## 1. Призначення лота та статус меморандуму

У межах інфраструктури **IMARCH LTD / Chronicle OS** лот `MONOGRAPH-0001` призначений для підготовки та видавничої верстки монографій із використанням **IMARCH TFM Engine**. Процедура передбачає формування видавничого макета, вибір візуального стилю, визначення кінцевого формату видання та обчислення контрольного значення `SHA-256` для наданого рукопису.

Підготовка монографії до публікації передбачає не лише оформлення тексту. Необхідно забезпечити узгодженість заголовків, розділів, таблиць, формул, нумерації та інших структурних елементів, а також відповідність макета передбаченому способу використання: попередньому рецензуванню, цифровій публікації, розміщенню в репозитарії або випуску друкованої книги.

Водночас опрацювання ілюстрацій, зображень і схем може потребувати окремого виробничого рішення. У поточному робочому описі лота передбачено різні варіанти включення графічних матеріалів до тарифних рівнів, однак остаточна конфігурація цього компонента ще потребує погодження.

**IMARCH TFM Engine** призначений для перетворення вихідного рукопису на структурований видавничий макет із використанням бібліотеки стилів `Style A–F`. Обчислення `SHA-256` забезпечує отримання контрольного значення конкретного файла, що дає змогу надалі перевірити відповідність файла зафіксованій версії.

Залежно від обраного формату та погодженого складу робіт результатом може бути цифровий PDF-документ або друкована книга.

У робочому описі лота наведено такі орієнтири вартості:

- **Базовий:** від £50. Передбачає роботу з текстом і таблицями без включення зображень та схем.
- **Стандарт:** £80. Передбачає роботу з текстом, таблицями та зображеннями з приведенням останніх до єдиного візуального стилю.
- **Преміум:** від £100 у тарифних картках та £120 у формі вибору тарифу. Заявлений склад охоплює текст, таблиці, зображення та генерацію схем.

Зазначені значення відображають поточний стан робочих матеріалів і не повинні розглядатися як остаточно затверджена тарифна сітка до усунення розбіжності щодо рівня «Преміум».

Опція друкованого видання передбачає книгу з м’якою обкладинкою, починаючи від одного примірника, із заявленою можливістю міжнародної доставки. Фактична вартість, строки виготовлення й доставки, доступність відповідного напрямку та умови перевезення потребують окремого підтвердження під час оформлення замовлення.

Цей документ є робочим рамковим меморандумом інформаційно-архітектурного характеру. Він не становить публічної оферти, самостійного договору або фінансової гарантії. Остаточні умови конкретного замовлення визначаються застосовною офертою Бонус-бутика та погодженими параметрами замовлення.

## 2. Обґрунтування стандартизованого контуру верстки монографій

Після завершення змістовної роботи над рукописом його перетворення на видавничий формат може потребувати значних додаткових зусиль. Особливої уваги вимагають структура документа, таблиці, формули, графічні матеріали, єдність оформлення та підготовка файла до цифрового або друкованого використання.

Автори, дослідники, університети й організації потребують не просто візуально оформленого документа. Їм необхідний відтворюваний видавничий результат, що відповідає обраному формату та дає змогу ідентифікувати конкретну версію вихідного файла, використану під час підготовки.

`MONOGRAPH-0001` пропонує стандартизований маршрут підготовки рукопису. Він поєднує вибір формату видання, вибір стилю оформлення, передавання вихідного файла, обчислення `SHA-256` та визначення порядку опрацювання графічних матеріалів.

Контрольне значення `SHA-256` слід розглядати саме як технічний ідентифікатор вмісту файла. Воно дає змогу перевірити, чи відповідає файл, який перевіряється, раніше зафіксованій версії. Водночас саме по собі таке значення не підтверджує авторства, виключних прав, наукової достовірності, оригінальності змісту або юридичної чинності документа.

Лот орієнтований на:

- дослідників та авторів наукових монографій;
- університети й наукові інститути;
- незалежних авторів та експертні організації;
- корпорації й інституційних замовників, яким потрібні професійно оформлені монографічні або аналітичні видання.

Залежно від завдання підготовлений матеріал може бути пов’язаний із видавничим контуром `IMARCH Publishing`, реєстром `Verdictum` або процедурою присвоєння DOI, якщо відповідні процедури передбачені окремими умовами та фактично доступні для конкретного видання.

Наявність такої можливості не означає автоматичного присвоєння DOI, включення до реєстру або проходження видавничої експертизи в межах базового замовлення на верстку.

## 3. Порядок подання рукопису та обчислення SHA-256

Процедура подання побудована навколо вибору параметрів видання, надання вихідного рукопису, обчислення його контрольного значення `SHA-256` та визначення обсягу робіт з оформлення.

### 3.1. Послідовність подання відповідно до IMARCH-STE

**Крок 01. Вибір формату видання та стилю оформлення**

Автор визначає передбачуваний формат видання: `PDF Базовий`, `PDF Повний` або `Друкована книга`.

Після цього обирається один зі стилів бібліотеки `Style A–F`. Вибір має враховувати призначення монографії, передбачувану аудиторію та вимоги до її візуального представлення.

**Крок 02. Заповнення відомостей про видання**

У формі подання зазначаються обов’язкові відомості:

- ім’я та прізвище автора;
- адреса електронної пошти;
- назва монографії;
- анотація;
- відомості про університет або організацію, якщо це застосовно.

Точність цих відомостей необхідна для належного опрацювання заявки та ідентифікації видання в межах відповідної процедури.

**Крок 03. Вибір тарифного рівня**

У робочій формі передбачено три рівні верстки:

- `Базовий` — £50;
- `Стандарт` — £80;
- `Преміум` — £120.

Водночас у тарифних картках для рівня `Преміум` зазначено вартість від £100. До усунення цієї розбіжності суму £120 слід розглядати як значення, відображене у формі, а не як остаточно затверджену вартість тарифу.

**Крок 04. Надання рукопису та обчислення SHA-256**

Автор завантажує файл рукопису в одному із зазначених форматів:

`.docx`, `.doc`, `.md`, `.txt`, `.pdf`.

Для переданого файла передбачено обчислення контрольного значення `SHA-256`. У робочому описі процедура визначена як браузерне обчислення хешу.

Отримане значення стосується конкретного стану конкретного файла. Будь-яка зміна його вмісту, зокрема редакційні або технічні зміни, може призвести до зміни контрольного значення.

**Крок 05. Надання додаткових графічних матеріалів**

За потреби автор може додати окремі файли із зображеннями або схемами через відповідне поле форми.

Надання таких матеріалів саме по собі не означає, що всі вони автоматично включатимуться до видавничого макета. Обсяг їх опрацювання визначається обраним тарифним рівнем і погодженим виробничим сценарієм.

**Крок 06. Підтвердження умов та подання заявки**

Перед надсиланням заявки автор підтверджує згоду із застосовними умовами та передає відомості, необхідні для переходу до другого етапу оформлення.

Подання заявки є початком процедури розгляду замовлення. Воно не означає автоматичного підтвердження його прийняття, остаточної вартості або строків виконання.

### 3.2. Контрольне значення SHA-256 та ідентифікація версії

`SHA-256` використовується для обчислення контрольного значення наданого файла.

Практичне призначення цієї процедури полягає в можливості порівняти подальший файл із конкретною зафіксованою версією рукопису. Якщо контрольні значення збігаються, можна встановити, що файли мають однаковий вміст з погляду криптографічного хешування.

Водночас необхідно розмежовувати такі поняття:

1. контрольне значення файла;
2. авторство та походження його змісту;
3. право власності або виключні права;
4. наукова достовірність та редакційне оцінювання;
5. юридичне визнання документа або його змісту.

Обчислення `SHA-256` безпосередньо стосується першого пункту й не замінює процедур, необхідних для підтвердження інших обставин.

Цей меморандум не встановлює додаткових гарантій щодо зберігання вихідного рукопису, режиму конфіденційності, резервного копіювання або строку доступності файла. Такі параметри мають визначатися відповідно до фактичної технічної реалізації та застосовних умов обслуговування.

### 3.3. Опрацювання зображень, ілюстрацій і схем

Інтеграція графічних матеріалів є окремим питанням виробничої архітектури `MONOGRAPH-0001`.

У поточному описі лота передбачено три підходи:

- базовий рівень, який не включає зображення та схеми;
- стандартний рівень, який включає зображення з приведенням до єдиного візуального стилю;
- преміальний рівень, який додатково передбачає генерацію схем.

Остаточний розподіл цих функцій між тарифами та їх технічна реалізація потребують підтвердження.

До затвердження відповідної специфікації в умовах конкретного замовлення необхідно прямо визначати, які графічні матеріали можуть бути надані, які операції з ними виконуватимуться та які результати включатимуться до комплекту постачання.

Якщо інтеграцію зображень і схем не завершено в межах базового виробничого контуру, відповідну роботу слід визначати як окрему опцію, етап або самостійний лот. Не слід представляти незавершену інтеграцію графічного компонента як повністю реалізовану стандартну функцію.

## 4. Формати видання та бібліотека стилів

Лот передбачає три формати видання та шість візуальних стилів оформлення. Вони призначені для різних сценаріїв використання монографії та різних вимог до її зовнішнього представлення.

### 4.1. Формати видання

**PDF Базовий**

Цифровий формат для попереднього рецензування, робочих версій, чернеток та оперативного обміну матеріалами.

**PDF Повний**

Розширений цифровий формат, орієнтований на публікаційне використання, розміщення в репозитарії та подання матеріалів у межах грантових або інституційних процедур.

Конкретні вимоги до структури, вихідних параметрів і складу повного PDF мають визначатися специфікацією обраного обсягу робіт.

**Друкована книга**

Друковане видання з м’якою обкладинкою, доступне для замовлення починаючи від одного примірника.

Передбачені сценарії використання охоплюють бібліотечне зберігання, презентацію авторської роботи, подарункове поширення та комерційний продаж.

У робочому описі лота зазначено можливість міжнародної доставки через DHL, UPS або FedEx. Фактична доступність перевізника, вартість і строки доставки мають окремо підтверджуватися для відповідного напрямку.

Формат видання та тарифний рівень верстки слід розглядати як окремі параметри замовлення, доки їхній взаємозв’язок не буде остаточно визначений у тарифній і технічній документації.

### 4.2. Бібліотека візуальних стилів Style A–F

**Style A. Monochrome Executive**

Стриманий монохромний стиль для юридичних документів, регуляторної комунікації, інвестиційних матеріалів і публікацій, у яких пріоритетними є структурна чіткість, візуальна дисципліна та формальність подання.

**Style B. Institutional Blue**

Корпоративний академічний стиль для аналітичних звітів, матеріалів рад директорів, управлінських аудиторій рівня C-Level, фондів та інституційних партнерів.

**Style C. Oat-Olive Intelligence**

Приглушена пісочна й оливкова палітра для геополітичних досліджень, аналітичних матеріалів та експертних доповідей, що потребують стриманого візуального оформлення.

**Style D. Canonical Minimalist**

Мінімалістичний стиль для формалогічних досліджень, академічних праць і технічної документації. Основний акцент зроблено на структурі, читабельності та відсутності візуальних елементів, які не виконують змістової функції.

**Style E. Vibrant Color-Coded**

Кольорове кодування для інфографіки, практичних матеріалів, інженерних публікацій і документів, у яких колір допомагає розрізняти категорії, процеси або структурні елементи.

**Style F. Dark-Cream Editorial**

Контрастний видавничий стиль для маніфестів, публікацій у медіа, партнерських матеріалів і текстів із вираженою редакційною або концептуальною подачею.

Вибір стилю не замінює погодження вимог до змісту, структури й технічної якості кінцевого документа. Візуальна система застосовується в межах можливостей обраного формату та погодженого складу робіт.

## 5. Тарифні рівні, строки та питання, що потребують доопрацювання

У робочих матеріалах лота наведено три рівні верстки, кілька орієнтирів щодо строків і невирішене питання включення графічного компонента.

До остаточного затвердження умов необхідно розмежувати підтверджені параметри та відомості, що потребують додаткового погодження.

### 5.1. Поточна тарифна модель

**Базовий — £50**

Заявлений склад: текст і таблиці без зображень та схем.

**Стандарт — £80**

Заявлений склад: текст, таблиці та зображення з приведенням зображень до єдиного візуального стилю.

**Преміум — від £100 / £120**

У тарифних картках зазначено вартість від £100. У формі вибору тарифу відображається £120.

Заявлений склад: текст, таблиці, зображення та генерація схем.

Розбіжність між сумами £100 і £120 необхідно усунути до публікації остаточних тарифних умов.

**Друкована книга**

Видання з м’якою обкладинкою, доступне для замовлення від одного примірника, з можливістю міжнародної доставки. Вартість друку, пакування та доставки в робочому проєкті не визначена й має розраховуватися окремо.

### 5.2. Строки виконання

У робочих матеріалах наявні такі орієнтири:

- 24–48 годин у заголовковій частині та описі етапів подання;
- від 24 годин у картці статусу.

Наведені формулювання поки що не утворюють єдиного підтвердженого строку виконання замовлення.

До погодження виробничої специфікації їх не слід представляти як гарантований строк завершення роботи над будь-якою монографією. Фактична тривалість виконання може залежати від обсягу рукопису, складності його структури, обраного стилю, наявності таблиць і графічних матеріалів, а також від складу замовлених робіт.

Остаточний строк має зазначатися в підтвердженні конкретного замовлення або відповідній технічній документації.

### 5.3. Питання, що потребують остаточного визначення

До затвердження чистової редакції необхідно визначити:

1. Остаточну вартість тарифу `Преміум`: £100 або £120.
2. Відповідність складу тарифів функціям, фактично реалізованим в IMARCH TFM Engine.
3. Статус інтеграції зображень, ілюстрацій та схем.
4. Розмежування форматів `PDF Базовий`, `PDF Повний` і тарифних рівнів верстки.
5. Підтверджені строки виконання для рукописів різного обсягу та складності.
6. Умови замовлення друкованих примірників, розрахунку вартості та міжнародної доставки.
7. Фактичний порядок передавання, опрацювання та зберігання вихідних файлів.

До прийняття цих рішень меморандум зберігає статус робочого документа і не повинен використовуватися як остаточний опис усіх параметрів публічної пропозиції.

## 6. Правовий статус меморандуму та пов’язана документація

Цей меморандум описує призначення, архітектуру та робочу модель лота `MONOGRAPH-0001`.

Він не замінює публічну оферту Бонус-бутика, не є самостійним договором про надання видавничих послуг і не встановлює вичерпних умов опрацювання, зберігання або використання вихідних матеріалів.

Умови конкретного замовлення, зокрема тариф, формат видання, склад робіт, строки, порядок передавання результату та відповідні права сторін, визначаються застосовною офертою і погодженими параметрами замовлення.

Технічні характеристики IMARCH TFM Engine, порядок обчислення `SHA-256`, опрацювання зображень і схем, а також параметри цифрового та друкованого постачання мають описуватися у відповідних технічних специфікаціях у межах фактично реалізованих можливостей.

Пов’язана документація може включати:

1. публічну оферту Бонус-бутика;
2. технічний опис IMARCH TFM Engine;
3. специфікацію тарифних рівнів;
4. опис форматів цифрового та друкованого видання;
5. регламент опрацювання зображень, ілюстрацій і схем;
6. опис процедури обчислення та фіксації SHA-256;
7. додаткові умови друку та доставки.

## 7. Підсумкове положення

`MONOGRAPH-0001` поєднує підготовку рукопису до видавничої верстки, вибір візуального стилю, визначення формату видання та обчислення контрольного значення `SHA-256` у єдиному виробничому середовищі **IMARCH TFM Engine**.

Його призначення полягає у створенні структурованого та перевірюваного маршруту від вихідного файла автора до цифрового або друкованого видавничого результату.

Водночас достовірність опису лота потребує чіткого розмежування вже реалізованих функцій, заявлених тарифних можливостей і компонентів, що перебувають на стадії технічного доопрацювання.

**Основний принцип лота:** монографія має отримати не лише професійно оформлений макет, а й визначену виробничу структуру, ідентифіковану вихідну версію та зрозумілі параметри кінцевого видання. Візуальне оформлення, технічна перевірюваність і формат публікації мають становити узгоджену систему в інфраструктурному контурі **IMARCH LTD / Chronicle OS**.