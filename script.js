
// Массив случайных изображений для эффекта клика
const clickImages = [
'images/mad6',
'images/mad7'
];
// Функция создания эффекта при клике
function createClickEffect(x, y) {
const clickEffects = document.getElementById('clickEffects');
const randomImage = clickImages[Math.floor(Math.random() * clickImages.length)];
    
const effect = document.createElement('div');
effect.className = 'click-effect';
effect.style.left = x + 'px';
effect.style.top = y + 'px';
effect.style.background = `url('${randomImage}') center/cover`;
    
clickEffects.appendChild(effect);
    
// Удаляем элемент после анимации
setTimeout(() => {
    if (effect.parentNode) {
    effect.parentNode.removeChild(effect);
    }
}, 800);
}

// Обработчик клика по всей странице
document.addEventListener('click', function(e) {
// Исключаем клики по модальному окну и его элементам
if (!e.target.closest('.modal-content') && !e.target.closest('.modal')) {
    createClickEffect(e.clientX, e.clientY);
}
});

// Обработчик для мобильных устройств (тап)
document.addEventListener('touchstart', function(e) {
if (e.touches.length > 0) {
    const touch = e.touches[0];
    if (!e.target.closest('.modal-content') && !e.target.closest('.modal')) {
    createClickEffect(touch.clientX, touch.clientY);
    }
}
});

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
updateNominationStatus();
});

// Данные кандидатов для каждой номинации
const nominationsData = {
    streamer: {
        title: 'ИлюхаМэдБазейск Кинг',
        candidates: [
            { id: 1, name: 'Мэддисон', description: 'Лучший игровой контент', avatar: 'images/mad.jpg' },
            { id: 2, name: 'Maddyson', description: 'Топовые стримы', avatar: 'images/mad.jpg' },
            { id: 3, name: 'Жопич', description: 'Мастер игр', avatar: 'images/mad.jpg' },
            { id: 4, name: 'JoPeach', description: 'Профессионал', avatar: 'images/mad.jpg' },
            { id: 5, name: 'Илья Меддисон', description: 'Звезда стримов', avatar: 'images/mad.jpg' },
            { id: 6, name: 'Король рунета', description: 'Легенда прямых эфиров', avatar: 'images/mad.jpg' }
        ]
    },
    youtuber: {
        title: 'ИлюхаМэдБазейск Кингуха',
        candidates: [
            { id: 1, name: 'Мэддисонка', description: 'Креативный контент', avatar: 'images/mad2.jpg' },
            { id: 2, name: 'Мэддисониха', description: 'Король контента', avatar: 'images/mad2.jpg' },
            { id: 3, name: 'Аморантиха', description: 'Мастер влогов', avatar: 'images/mad2.jpg' },
            { id: 4, name: 'Мэддисоляша', description: 'Звезда YouTube', avatar: 'images/mad2.jpg' },
            { id: 5, name: 'Жопичка', description: 'Гений видео', avatar: 'images/mad2.jpg' },
            { id: 6, name: 'Ильина', description: 'Профи канала', avatar: 'images/mad2.jpg' }
        ]
    },
    tiktoker: {
        title: 'Джаст чаттинг года',
        candidates: [
            { id: 1, name: 'Бородач', description: 'Вирусный контент', avatar: 'images/mad3.jpg' },
            { id: 2, name: 'Ильин Мед', description: 'Король танцев', avatar: 'images/mad3.jpg' },
            { id: 3, name: 'JoPeach1337', description: 'Создатель трендов', avatar: 'images/mad3.jpg' },
            { id: 4, name: 'JojoPeachfag', description: 'Мастер вирусов', avatar: 'images/mad3.jpg' },
            { id: 5, name: 'Maddyson', description: 'TikTok профи', avatar: 'images/mad3.jpg' },
            { id: 6, name: 'RealMadnotSon', description: 'Королева контента', avatar: 'images/mad3.jpg' }
        ]
    },
    podcast: {
        title: 'Мультигейминг года',
        candidates: [
            { id: 1, name: 'Базовчанин', description: 'Мастер разговоров', avatar: 'images/mad4.jpg' },
            { id: 2, name: 'Илья Мэддисон', description: 'Король подкастов', avatar: 'images/mad4.jpg' },
            { id: 3, name: 'МеддисонПлей', description: 'Голос поколения', avatar: 'images/mad4.jpg' },
            { id: 4, name: 'КорольМайнкрафта', description: 'Звезда аудио', avatar: 'images/mad4.jpg' },
            { id: 5, name: 'рунетмазафакер3000', description: 'Мастер шоу', avatar: 'images/mad4.jpg' },
            { id: 6, name: 'ЛегендаТаркова', description: 'Легенда подкастов', avatar: 'images/mad4.jpg' }
        ]
    },
    game: {
        title: 'Мем года',
        candidates: [
            { id: 1, name: 'Memeson', description: 'Приключение года', avatar: 'images/mad5.jpg' },
            { id: 2, name: 'Персик', description: 'Лучший экшен', avatar: 'images/mad5.jpg' },
            { id: 3, name: 'Стружка адекватности', description: 'Стратегия года', avatar: 'images/mad5.jpg' },
            { id: 4, name: 'Мэдыч', description: 'Легендарная РПГ', avatar: 'images/mad5.jpg' },
            { id: 5, name: '5madopka', description: 'Лучшие гонки', avatar: 'images/mad5.jpg' },
            { id: 6, name: 'GeniusInternet3009', description: 'Гениальная головоломка', avatar: 'images/mad5.jpg' }
        ]
    },
    moment: {
        title: 'Завоз года',
        candidates: [
            { id: 1, name: 'Ссальное ведро меддисона', description: 'Ссальное ведро меддисона', avatar: 'images/ved.jpg' },
            { id: 2, name: 'Меддисон и аморантх', description: 'Меддисон и аморантх', avatar: 'images/amo.jpg' },
            { id: 3, name: 'Меддисон и ботофермы', description: 'Меддисон и ботофермы', avatar: 'images/bot.jpg' },
            { id: 4, name: 'Меддисон поет песню про братишкина', description: 'Меддисон поет песню про братишкина', avatar: 'images/brff.jpg' },
            { id: 5, name: 'Меддисон - мафия', description: 'Меддисон - мафия', avatar: 'images/maf.jpg' },
            { id: 6, name: 'Меддисон и прайм Юзи', description: 'Меддисон и прайм Юзи', avatar: 'images/prime.jpg' }
        ]
    }
};

let selectedCandidate = null;
let currentNomination = null;

// Функции для работы с localStorage
function saveVote(nomination, candidateId) {
    const votes = getVotes();
    votes[nomination] = candidateId;
    localStorage.setItem('awards_votes', JSON.stringify(votes));
}

function getVotes() {
    const votes = localStorage.getItem('awards_votes');
    return votes ? JSON.parse(votes) : {};
}

function getVoteForNomination(nomination) {
    const votes = getVotes();
    return votes[nomination] || null;
}

// Проверка и обновление статуса номинаций при загрузке
function updateNominationStatus() {
    const votes = getVotes();
document.querySelectorAll('.nomination-card').forEach(card => {
        const nomination = card.dataset.nomination;
        if (votes[nomination]) {
            card.classList.add('voted');
            const voteBtn = card.querySelector('.vote-btn');
            voteBtn.textContent = 'Изменить голос';
        }
    });
}

// Открытие модального окна
document.querySelectorAll('.nomination-card').forEach(card => {
    card.addEventListener('click', function() {
        const nomination = this.dataset.nomination;
        openModal(nomination);
    });
});

function openModal(nomination) {
    currentNomination = nomination;
    selectedCandidate = null;
    
    const modal = document.getElementById('voteModal');
    const modalTitle = document.getElementById('modalTitle');
    const candidatesGrid = document.querySelector('.candidates-grid');
    
    const data = nominationsData[nomination];
    modalTitle.textContent = data.title;
    
    // Получаем сохраненный голос
    const savedVote = getVoteForNomination(nomination);

    // Создаем карточки кандидатов
    candidatesGrid.innerHTML = '';
    data.candidates.forEach(candidate => {
        const candidateCard = document.createElement('div');
        candidateCard.className = 'candidate-card';
        candidateCard.dataset.candidateId = candidate.id;

        // Если есть сохраненный голос, выделяем его
        if (savedVote && savedVote == candidate.id) {
            candidateCard.classList.add('selected');
            selectedCandidate = candidate.id;
        }

        candidateCard.innerHTML = `
            <div class="candidate-avatar">
                <img src="${candidate.avatar}" alt="${candidate.name}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22%3E%3Crect fill=%22%23ddd%22 width=%22200%22 height=%22200%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-size=%2240%22 fill=%22%23999%22%3E?%3C/text%3E%3C/svg%3E'">
            </div>
            <div class="candidate-name">${candidate.name}</div>
            <div class="candidate-description">${candidate.description}</div>
        `;
        
        candidateCard.addEventListener('click', function() {
            selectCandidate(this);
        });
        
        candidatesGrid.appendChild(candidateCard);
    });
    
    modal.classList.add('active');

    // Если есть сохраненный голос, активируем кнопку
    document.getElementById('submitVote').disabled = !savedVote;
}

function selectCandidate(card) {
    // Убираем выделение со всех карточек
    document.querySelectorAll('.candidate-card').forEach(c => {
        c.classList.remove('selected');
    });
    
    // Выделяем выбранную карточку
    card.classList.add('selected');
    selectedCandidate = card.dataset.candidateId;
    
    // Активируем кнопку голосования
    document.getElementById('submitVote').disabled = false;
}

// Закрытие модального окна
document.querySelector('.modal-close').addEventListener('click', closeModal);

document.getElementById('voteModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

function closeModal() {
    document.getElementById('voteModal').classList.remove('active');
}

// Подтверждение голоса
document.getElementById('submitVote').addEventListener('click', function() {
    if (selectedCandidate) {
        const nominationData = nominationsData[currentNomination];
        const candidate = nominationData.candidates.find(c => c.id == selectedCandidate);
        
        // Сохраняем голос
        saveVote(currentNomination, selectedCandidate);

        // Обновляем статус номинации
        updateNominationStatus();

        alert(`✅ Ваш голос за "${candidate.name}" в номинации "${nominationData.title}" принят!`);
        closeModal();
    }
});

// Закрытие модального окна по ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Добавить проверку на повторное голосование
function canVote(nomination) {
    const votes = getVotes();
    return !votes[nomination] || confirm('Вы уверены, что хотите изменить свой голос?');
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    updateNominationStatus();
});
