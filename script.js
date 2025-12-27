// База данных идей по категориям
const ideas = {
    startup: [
        "Приложение для поиска локальных ремесленников и мастеров",
        "Платформа для обмена навыками между соседями",
        "Сервис доставки здорового питания для домашних животных",
        "VR-приложение для виртуальных экскурсий по музеям мира",
        "Умная система управления домашними растениями",
        "Библиотека инструментов для аренды в районе",
        "Приложение для отслеживания углеродного следа продуктов",
        "Онлайн-платформа для микро-волонтерства",
        "Сервис персонализированных аудиогидов для путешествий",
        "Приложение для совместного выращивания овощей в городе",
        "Мобильное приложение для обучения финансовой грамотности подростков",
        "Платформа для аренды профессиональной фото- и видеоаппаратуры",
        "Сервис подбора индивидуальных программ тренировок на основе ДНК-анализа",
        "Приложение для создания интерактивных генеалогических деревьев",
        "Платформа для краудфандинга локальных городских проектов"
    ],
    name: [
        "NexTech Solutions",
        "ArtisanHub",
        "GreenLeaf Innovations",
        "MindSpark Labs",
        "UrbanCraft Studios",
        "NovaSphere Dynamics",
        "EcoBalance Systems",
        "CreativePulse Ventures",
        "FutureHorizon Technologies",
        "ZenithPath Creations",
        "SparkFlow Collective",
        "PixelForge Workshop",
        "QuantumLeap Enterprises",
        "VisionaryRoots Agency",
        "InnoWave Group",
        "DreamWeaver Studios",
        "TechNova Solutions",
        "EcoVibe Collective",
        "UrbanBloom Ventures",
        "MindMeld Innovations"
    ],
    hobby: [
        "Создание картин из эпоксидной смолы",
        "Изучение каллиграфии и леттеринга",
        "Выращивание микрозелени на кухне",
        "Создание украшений из полимерной глины",
        "Фотография городской архитектуры",
        "Ведение блога о локальной истории",
        "Создание тактильных карт для слабовидящих",
        "Изучение основ астрономии и наблюдение за звездами",
        "Создание ароматических свечей своими руками",
        "Изучение традиционных ремесел вашего региона",
        "Создание миниатюрных моделей архитектурных сооружений",
        "Изучение искусства оригами и создание сложных фигур",
        "Ведение дневника наблюдений за птицами в вашем районе",
        "Создание террариумов и мини-садов в стеклянных сосудах",
        "Изучение основ сыроварения в домашних условиях"
    ]
};

// Элементы DOM
const ideaText = document.getElementById('ideaText');
const generateBtn = document.getElementById('generateBtn');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');
const favoritesBtn = document.getElementById('favoritesBtn');
const historyList = document.getElementById('historyList');
const categoryButtons = document.querySelectorAll('.category-btn');

// Переменные состояния
let currentCategory = 'all';
let history = JSON.parse(localStorage.getItem('ideaHistory')) || [];
let favorites = JSON.parse(localStorage.getItem('ideaFavorites')) || [];

// Инициализация
function init() {
    updateHistoryDisplay();
    updateCategoryButtons();
    
    // Генерация первой идеи при загрузке
    setTimeout(generateIdea, 500);
    
    // Добавляем обработчики событий
    setupEventListeners();
}

// Настройка обработчиков событий
function setupEventListeners() {
    generateBtn.addEventListener('click', generateIdea);
    clearHistoryBtn.addEventListener('click', clearHistory);
    favoritesBtn.addEventListener('click', showFavorites);
    
    // Обработчики для кнопок категорий
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            currentCategory = this.dataset.category;
            updateCategoryButtons();
            generateIdea();
        });
    });
    
    // Обработчики для кнопок в карточках категорий
    document.querySelectorAll('.small-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            currentCategory = this.dataset.category;
            updateCategoryButtons();
            generateIdea();
        });
    });
}

// Обновление активных кнопок категорий
function updateCategoryButtons() {
    categoryButtons.forEach(btn => {
        if (btn.dataset.category === currentCategory) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Генерация случайной идеи
function generateIdea() {
    let category;
    let idea;
    
    if (currentCategory === 'all') {
        // Выбираем случайную категорию
        const categories = Object.keys(ideas);
        category = categories[Math.floor(Math.random() * categories.length)];
    } else {
        category = currentCategory;
    }
    
    // Выбираем случайную идею из выбранной категории
    idea = ideas[category][Math.floor(Math.random() * ideas[category].length)];
    
    // Отображаем идею
    displayIdea(idea, category);
    
    // Добавляем в историю
    addToHistory(idea, category);
}

// Отображение идеи
function displayIdea(idea, category) {
    // Добавляем иконку категории
    let icon = '';
    let color = '#2575fc';
    
    switch(category) {
        case 'startup':
            icon = '🚀';
            color = '#6a11cb';
            break;
        case 'name':
            icon = '🏷️';
            color = '#ff6b6b';
            break;
        case 'hobby':
            icon = '🎨';
            color = '#1dd1a1';
            break;
    }
    
    ideaText.innerHTML = `${icon} ${idea}`;
    ideaText.style.borderLeftColor = color;
    
    // Анимация появления
    ideaText.style.opacity = '0';
    ideaText.style.transform = 'translateY(10px)';
    
    setTimeout(() => {
        ideaText.style.transition = 'opacity 0.3s, transform 0.3s';
        ideaText.style.opacity = '1';
        ideaText.style.transform = 'translateY(0)';
    }, 10);
}

// Добавление идеи в историю
function addToHistory(idea, category) {
    const timestamp = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    const date = new Date().toLocaleDateString();
    const historyItem = {idea, category, timestamp, date};
    
    // Проверяем, нет ли уже такой идеи в истории
    const isDuplicate = history.some(item => 
        item.idea === idea && item.category === category
    );
    
    if (!isDuplicate) {
        history.unshift(historyItem);
        
        // Ограничиваем историю 20 элементами
        if (history.length > 20) {
            history.pop();
        }
        
        // Сохраняем в localStorage
        localStorage.setItem('ideaHistory', JSON.stringify(history));
        
        // Обновляем отображение истории
        updateHistoryDisplay();
    }
}

// Обновление отображения истории
function updateHistoryDisplay() {
    historyList.innerHTML = '';
    
    if (history.length === 0) {
        historyList.innerHTML = '<li style="text-align: center; color: #999; padding: 20px;">История пуста. Сгенерируйте первую идею!</li>';
        return;
    }
    
    history.forEach(item => {
        const li = document.createElement('li');
        
        // Определяем иконку категории
        let icon = '';
        switch(item.category) {
            case 'startup':
                icon = '🚀';
                break;
            case 'name':
                icon = '🏷️';
                break;
            case 'hobby':
                icon = '🎨';
                break;
        }
        
        li.innerHTML = `
            <span>${icon} ${item.idea}</span>
            <div>
                <span class="idea-category">${getCategoryName(item.category)}</span>
                <span style="color: #999; margin-left: 10px; font-size: 0.9rem;">${item.timestamp}</span>
            </div>
        `;
        
        // Добавляем обработчик клика для повторного отображения идеи
        li.addEventListener('click', () => {
            displayIdea(item.idea, item.category);
        });
        
        li.style.cursor = 'pointer';
        li.style.transition = 'background-color 0.2s';
        
        li.addEventListener('mouseenter', () => {
            li.style.backgroundColor = '#f8f9ff';
        });
        
        li.addEventListener('mouseleave', () => {
            li.style.backgroundColor = '';
        });
        
        historyList.appendChild(li);
    });
}

// Получение читаемого названия категории
function getCategoryName(category) {
    switch(category) {
        case 'startup': return 'Стартап';
        case 'name': return 'Название';
        case 'hobby': return 'Хобби';
        default: return 'Другое';
    }
}

// Очистка истории
function clearHistory() {
    if (history.length === 0) {
        alert('История уже пуста!');
        return;
    }
    
    if (confirm('Вы действительно хотите очистить историю идей?')) {
        history = [];
        localStorage.removeItem('ideaHistory');
        updateHistoryDisplay();
        
        // Показываем подтверждение
        const originalText = clearHistoryBtn.innerHTML;
        clearHistoryBtn.innerHTML = '<i class="fas fa-check"></i> История очищена';
        clearHistoryBtn.style.backgroundColor = '#1dd1a1';
        
        setTimeout(() => {
            clearHistoryBtn.innerHTML = originalText;
            clearHistoryBtn.style.backgroundColor = '';
        }, 2000);
    }
}

// Показать избранное
function showFavorites() {
    if (favorites.length === 0) {
        alert('У вас пока нет избранных идей. В будущих обновлениях появится возможность добавлять идеи в избранное!');
    } else {
        alert(`У вас ${favorites.length} избранных идей. В расширенной версии приложения вы сможете управлять избранным.`);
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', init);

// Добавляем возможность генерации идеи по нажатию пробела
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !e.target.matches('button, input, textarea')) {
        e.preventDefault();
        generateIdea();
    }
});