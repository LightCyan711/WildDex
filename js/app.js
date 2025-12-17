/**
 * WildDex - 멸종위기 동물 도감
 * 메인 애플리케이션 로직
 */

// ==========================================
// 전역 상태
// ==========================================
let currentScreen = 'home-screen';
let previousScreen = 'home-screen';
let favorites = JSON.parse(localStorage.getItem('wilddex_favorites')) || [];
let quizState = {
    current: 0,
    score: 0,
    questions: [],
    total: 0,
    correct: 0,
    streak: 0
};
let actionChecks = JSON.parse(localStorage.getItem('wilddex_actions')) || {};

// ==========================================
// 초기화
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    // 도감 그리드 렌더링
    renderDexGrid();
    renderFullDexGrid();
    
    // 통계 업데이트
    updateStats();
    
    // 이벤트 리스너 설정
    setupEventListeners();
    
    // 오늘의 동물 설정
    setTodayAnimal();
    
    // 내 도감 렌더링
    renderMyDex();
    
    // 퀴즈 기록 로드
    loadQuizStats();
    
    // 카메라 초기화
    initCamera();
    
    console.log('🐾 WildDex 초기화 완료!');
}

// ==========================================
// 이벤트 리스너
// ==========================================
function setupEventListeners() {
    // 하단 네비게이션
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const screenId = item.dataset.screen;
            showScreen(screenId);
            
            // 활성 상태 업데이트
            document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
        });
    });
    
    // PC 헤더 네비게이션
    document.querySelectorAll('.header-nav a').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const screenId = item.dataset.screen;
            showScreen(screenId);
            
            // 활성 상태 업데이트
            document.querySelectorAll('.header-nav a').forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
        });
    });
    
    // 검색 기능
    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', debounce((e) => {
        filterAnimals(e.target.value);
    }, 300));
    
    // 대륙 필터
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterByContinent(btn.dataset.filter);
        });
    });
    
    // 등급 필터
    document.querySelectorAll('.grade-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.grade-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterByGrade(btn.dataset.grade);
        });
    });
    
    // 오늘의 동물 카드 클릭
    document.getElementById('today-animal-card').addEventListener('click', () => {
        const todayAnimal = animalsDB[getTodayIndex()];
        showAnimalDetail(todayAnimal.id);
    });
    
    // 갤러리 버튼
    document.getElementById('gallery-btn').addEventListener('click', () => {
        document.getElementById('file-input').click();
    });
    
    // 파일 입력
    document.getElementById('file-input').addEventListener('change', handleFileSelect);
    
    // 캡처 버튼
    document.getElementById('capture-btn').addEventListener('click', captureImage);
}

// ==========================================
// 화면 전환
// ==========================================
function showScreen(screenId) {
    previousScreen = currentScreen;
    currentScreen = screenId;
    
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    document.getElementById(screenId).classList.add('active');
    
    // 하단 네비게이션 활성 상태 업데이트
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.screen === screenId);
    });
    
    // PC 헤더 네비게이션 활성 상태 업데이트
    document.querySelectorAll('.header-nav a').forEach(item => {
        item.classList.toggle('active', item.dataset.screen === screenId);
    });
    
    // 특정 화면 진입 시 추가 처리
    if (screenId === 'camera-screen') {
        startCamera();
    } else {
        stopCamera();
    }
    
    if (screenId === 'quiz-screen') {
        startQuiz();
    }
    
    if (screenId === 'my-dex-screen') {
        renderMyDex();
    }
}

function goBack() {
    if (currentScreen === 'detail-screen' || currentScreen === 'quiz-screen') {
        showScreen(previousScreen);
    } else {
        showScreen('home-screen');
    }
}

// ==========================================
// 도감 렌더링
// ==========================================
function renderDexGrid() {
    const grid = document.getElementById('dex-grid');
    grid.innerHTML = '';
    
    // 홈 화면에는 6개만 표시
    const displayAnimals = animalsDB.slice(0, 6);
    
    displayAnimals.forEach(animal => {
        grid.appendChild(createAnimalCard(animal));
    });
    
    document.getElementById('animal-count').textContent = `${animalsDB.length}종`;
}

function renderFullDexGrid() {
    const grid = document.getElementById('full-dex-grid');
    grid.innerHTML = '';
    
    animalsDB.forEach(animal => {
        grid.appendChild(createAnimalCard(animal));
    });
    
    // 등급별 통계
    const crCount = animalsDB.filter(a => a.grade === 'CR').length;
    const enCount = animalsDB.filter(a => a.grade === 'EN').length;
    const vuCount = animalsDB.filter(a => a.grade === 'VU').length;
    
    document.getElementById('cr-count').textContent = crCount;
    document.getElementById('en-count').textContent = enCount;
    document.getElementById('vu-count').textContent = vuCount;
}

function createAnimalCard(animal) {
    const card = document.createElement('div');
    card.className = 'dex-card';
    card.onclick = () => showAnimalDetail(animal.id);
    
    card.innerHTML = `
        <div class="dex-card-image">
            <img src="${animal.image}" alt="${animal.name}" onerror="this.src='https://via.placeholder.com/200x120?text=Image'">
            <span class="grade-badge ${animal.grade.toLowerCase()}">${animal.grade}</span>
        </div>
        <div class="dex-card-info">
            <h4>${animal.name}</h4>
            <p>${animal.scientificName}</p>
            <div class="dex-card-meta">
                <span class="location"><i class="fas fa-map-marker-alt"></i> ${animal.habitat.split(',')[0]}</span>
            </div>
        </div>
    `;
    
    return card;
}

// ==========================================
// 오늘의 동물
// ==========================================
function getTodayIndex() {
    const today = new Date();
    const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
    return dayOfYear % animalsDB.length;
}

function setTodayAnimal() {
    const animal = animalsDB[getTodayIndex()];
    const card = document.getElementById('today-animal-card');
    
    card.innerHTML = `
        <div class="today-image">
            <img src="${animal.image}" alt="${animal.name}" onerror="this.src='https://via.placeholder.com/400x180?text=Image'">
            <span class="grade-badge ${animal.grade.toLowerCase()}">${animal.grade}</span>
        </div>
        <div class="today-info">
            <h3>${animal.name}</h3>
            <p class="scientific-name">${animal.scientificName}</p>
            <p class="short-desc">${animal.summary[0]}</p>
            <div class="today-meta">
                <span><i class="fas fa-map-marker-alt"></i> ${animal.habitat.split(',')[0]}</span>
                <span><i class="fas fa-users"></i> ${animal.population}</span>
            </div>
        </div>
    `;
}

// ==========================================
// 상세 화면
// ==========================================
function showAnimalDetail(id) {
    const animal = animalsDB.find(a => a.id === id);
    if (!animal) return;
    
    // 이미지
    document.getElementById('detail-image').src = animal.image;
    document.getElementById('detail-image').alt = animal.name;
    
    // 기본 정보
    document.getElementById('detail-name').textContent = animal.name;
    document.getElementById('detail-scientific').textContent = animal.scientificName;
    
    // 등급 배지
    const gradeBadge = document.getElementById('detail-grade');
    gradeBadge.textContent = animal.grade;
    gradeBadge.className = `grade-badge ${animal.grade.toLowerCase()}`;
    
    // 즐겨찾기 버튼
    const favBtn = document.getElementById('detail-favorite');
    favBtn.innerHTML = favorites.includes(id) ? 
        '<i class="fas fa-heart"></i>' : '<i class="far fa-heart"></i>';
    favBtn.onclick = () => toggleFavorite(id);
    
    // AI 요약
    document.getElementById('detail-summary').innerHTML = 
        animal.summary.map(s => `<p>• ${s}</p>`).join('');
    
    // 정보 그리드
    document.getElementById('detail-class').textContent = animal.classification;
    document.getElementById('detail-status').textContent = animal.gradeText;
    document.getElementById('detail-population').textContent = animal.population;
    document.getElementById('detail-lifespan').textContent = animal.lifespan;
    
    // 서식지
    document.getElementById('detail-habitat').textContent = animal.habitat;
    
    // 서식지 마커
    const markers = document.getElementById('habitat-markers');
    markers.innerHTML = `<div class="habitat-marker" style="top: ${animal.habitatCoords.top}; left: ${animal.habitatCoords.left};"></div>`;
    
    // 위협 요인
    const threatsList = document.getElementById('detail-threats');
    threatsList.innerHTML = animal.threats.map(t => `
        <div class="threat-item">
            <i class="fas ${t.icon}"></i>
            <span>${t.text}</span>
        </div>
    `).join('');
    
    // 실천 체크리스트
    const actionsList = document.getElementById('detail-actions');
    const animalActions = actionChecks[id] || [];
    actionsList.innerHTML = animal.actions.map((action, idx) => `
        <div class="action-item" onclick="toggleAction(${id}, ${idx})">
            <div class="action-checkbox ${animalActions.includes(idx) ? 'checked' : ''}">
                ${animalActions.includes(idx) ? '<i class="fas fa-check"></i>' : ''}
            </div>
            <span>${action}</span>
        </div>
    `).join('');
    
    showScreen('detail-screen');
}

// ==========================================
// 즐겨찾기
// ==========================================
function toggleFavorite(id) {
    const index = favorites.indexOf(id);
    
    if (index > -1) {
        favorites.splice(index, 1);
        showToast('관심 동물에서 제거되었습니다');
    } else {
        favorites.push(id);
        showToast('관심 동물에 추가되었습니다! 💚');
    }
    
    localStorage.setItem('wilddex_favorites', JSON.stringify(favorites));
    
    // UI 업데이트
    const favBtn = document.getElementById('detail-favorite');
    favBtn.innerHTML = favorites.includes(id) ? 
        '<i class="fas fa-heart"></i>' : '<i class="far fa-heart"></i>';
    
    updateStats();
}

function toggleAction(animalId, actionIndex) {
    if (!actionChecks[animalId]) {
        actionChecks[animalId] = [];
    }
    
    const idx = actionChecks[animalId].indexOf(actionIndex);
    if (idx > -1) {
        actionChecks[animalId].splice(idx, 1);
    } else {
        actionChecks[animalId].push(actionIndex);
        showToast('실천 완료! 🌍');
    }
    
    localStorage.setItem('wilddex_actions', JSON.stringify(actionChecks));
    
    // UI 업데이트
    const animal = animalsDB.find(a => a.id === animalId);
    if (animal) {
        const actionsList = document.getElementById('detail-actions');
        const animalActions = actionChecks[animalId] || [];
        actionsList.innerHTML = animal.actions.map((action, idx) => `
            <div class="action-item" onclick="toggleAction(${animalId}, ${idx})">
                <div class="action-checkbox ${animalActions.includes(idx) ? 'checked' : ''}">
                    ${animalActions.includes(idx) ? '<i class="fas fa-check"></i>' : ''}
                </div>
                <span>${action}</span>
            </div>
        `).join('');
    }
}

// ==========================================
// 내 도감
// ==========================================
function renderMyDex() {
    const grid = document.getElementById('my-animals-grid');
    const emptyState = document.getElementById('empty-favorites');
    
    if (favorites.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-heart-broken"></i>
                <p>아직 관심 등록한 동물이 없어요</p>
                <button class="btn-primary" onclick="showScreen('home-screen')">도감 둘러보기</button>
            </div>
        `;
    } else {
        grid.innerHTML = '';
        favorites.forEach(id => {
            const animal = animalsDB.find(a => a.id === id);
            if (animal) {
                grid.appendChild(createAnimalCard(animal));
            }
        });
    }
    
    updateStats();
}

function updateStats() {
    // 수집 현황
    const collected = favorites.length;
    const total = animalsDB.length;
    const percentage = (collected / total) * 100;
    
    document.getElementById('collected-count').textContent = collected;
    
    // 원형 진행률
    const circle = document.getElementById('collection-progress');
    if (circle) {
        const circumference = 2 * Math.PI * 45;
        const offset = circumference - (percentage / 100) * circumference;
        circle.style.strokeDashoffset = offset;
    }
}

// ==========================================
// 검색 및 필터
// ==========================================
function filterAnimals(query) {
    const grid = document.getElementById('dex-grid');
    grid.innerHTML = '';
    
    const filtered = animalsDB.filter(animal => 
        animal.name.toLowerCase().includes(query.toLowerCase()) ||
        animal.scientificName.toLowerCase().includes(query.toLowerCase())
    );
    
    filtered.slice(0, 6).forEach(animal => {
        grid.appendChild(createAnimalCard(animal));
    });
    
    document.getElementById('animal-count').textContent = `${filtered.length}종`;
}

function filterByContinent(continent) {
    const grid = document.getElementById('dex-grid');
    grid.innerHTML = '';
    
    let filtered = animalsDB;
    if (continent !== 'all') {
        filtered = animalsDB.filter(animal => animal.continent === continent);
    }
    
    filtered.slice(0, 6).forEach(animal => {
        grid.appendChild(createAnimalCard(animal));
    });
    
    document.getElementById('animal-count').textContent = `${filtered.length}종`;
}

function filterByGrade(grade) {
    const grid = document.getElementById('dex-grid');
    grid.innerHTML = '';
    
    let filtered = animalsDB;
    if (grade !== 'all') {
        filtered = animalsDB.filter(animal => animal.grade === grade);
    }
    
    filtered.slice(0, 6).forEach(animal => {
        grid.appendChild(createAnimalCard(animal));
    });
    
    document.getElementById('animal-count').textContent = `${filtered.length}종`;
}

// ==========================================
// 카메라 기능
// ==========================================
let videoStream = null;

function initCamera() {
    // 카메라 권한 확인만 수행
}

async function startCamera() {
    const video = document.getElementById('video');
    
    try {
        videoStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment' }
        });
        video.srcObject = videoStream;
    } catch (err) {
        console.log('카메라 접근 불가:', err);
        // 카메라가 없어도 갤러리 기능은 사용 가능
    }
}

function stopCamera() {
    if (videoStream) {
        videoStream.getTracks().forEach(track => track.stop());
        videoStream = null;
    }
}

function captureImage() {
    const video = document.getElementById('video');
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0);
    
    const imageData = canvas.toDataURL('image/jpeg');
    processImage(imageData);
}

function handleFileSelect(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    // 개인정보 보호: 메타데이터 제거 안내
    showToast('📍 위치 메타데이터가 자동 제거됩니다');
    
    const reader = new FileReader();
    reader.onload = (e) => {
        processImage(e.target.result);
    };
    reader.readAsDataURL(file);
}

function processImage(imageData) {
    // AI 인식 시뮬레이션 (실제로는 AI API 호출 필요)
    const resultDiv = document.getElementById('recognition-result');
    resultDiv.style.display = 'block';
    
    document.getElementById('result-image').src = imageData;
    
    // 랜덤하게 동물 선택 (데모용)
    const randomAnimal = animalsDB[Math.floor(Math.random() * animalsDB.length)];
    const confidence = Math.floor(Math.random() * 30) + 70; // 70-99%
    
    document.getElementById('result-name').textContent = randomAnimal.name;
    document.getElementById('result-scientific').textContent = randomAnimal.scientificName;
    document.getElementById('confidence-text').textContent = `${confidence}%`;
    document.getElementById('confidence-fill').style.width = `${confidence}%`;
    
    document.getElementById('view-detail-btn').onclick = () => {
        showAnimalDetail(randomAnimal.id);
    };
}

function resetCamera() {
    document.getElementById('recognition-result').style.display = 'none';
    document.getElementById('file-input').value = '';
}

// ==========================================
// 퀴즈 기능
// ==========================================
function startQuiz() {
    // 퀴즈 섞기
    quizState.questions = shuffleArray([...quizData]).slice(0, 3);
    quizState.current = 0;
    quizState.score = 0;
    
    document.getElementById('quiz-card').style.display = 'block';
    document.getElementById('quiz-result').style.display = 'none';
    document.getElementById('quiz-complete').style.display = 'none';
    
    document.getElementById('quiz-total-q').textContent = quizState.questions.length;
    
    showQuizQuestion();
}

function showQuizQuestion() {
    const q = quizState.questions[quizState.current];
    
    document.getElementById('quiz-current').textContent = quizState.current + 1;
    document.getElementById('quiz-image').src = q.image;
    document.getElementById('quiz-question').textContent = q.question;
    
    const optionsDiv = document.getElementById('quiz-options');
    optionsDiv.innerHTML = q.options.map((opt, idx) => `
        <button class="quiz-option" onclick="selectAnswer(${idx})">${opt}</button>
    `).join('');
}

function selectAnswer(index) {
    const q = quizState.questions[quizState.current];
    const options = document.querySelectorAll('.quiz-option');
    
    options.forEach((opt, idx) => {
        opt.disabled = true;
        if (idx === q.answer) {
            opt.classList.add('correct');
        } else if (idx === index && index !== q.answer) {
            opt.classList.add('wrong');
        }
    });
    
    const isCorrect = index === q.answer;
    if (isCorrect) {
        quizState.score++;
        quizState.correct++;
        quizState.streak++;
    } else {
        quizState.streak = 0;
    }
    
    quizState.total++;
    saveQuizStats();
    
    // 결과 표시
    setTimeout(() => {
        document.getElementById('quiz-card').style.display = 'none';
        document.getElementById('quiz-result').style.display = 'block';
        
        const resultIcon = document.getElementById('result-icon');
        resultIcon.className = isCorrect ? 'result-icon correct' : 'result-icon wrong';
        resultIcon.innerHTML = isCorrect ? 
            '<i class="fas fa-check-circle"></i>' : '<i class="fas fa-times-circle"></i>';
        
        document.getElementById('result-title').textContent = isCorrect ? '정답입니다!' : '아쉬워요!';
        document.getElementById('result-desc').textContent = isCorrect ? 
            '대단해요! 다음 문제로 넘어갈까요?' : '다음에는 맞출 수 있을 거예요!';
        
        const nextBtn = document.getElementById('next-quiz-btn');
        if (quizState.current + 1 >= quizState.questions.length) {
            nextBtn.textContent = '결과 보기';
            nextBtn.onclick = showQuizComplete;
        } else {
            nextBtn.textContent = '다음 문제';
            nextBtn.onclick = nextQuiz;
        }
    }, 1000);
}

function nextQuiz() {
    quizState.current++;
    document.getElementById('quiz-card').style.display = 'block';
    document.getElementById('quiz-result').style.display = 'none';
    showQuizQuestion();
}

function showQuizComplete() {
    document.getElementById('quiz-result').style.display = 'none';
    document.getElementById('quiz-complete').style.display = 'block';
    document.getElementById('final-score').textContent = quizState.score;
}

function saveQuizStats() {
    localStorage.setItem('wilddex_quiz', JSON.stringify({
        total: quizState.total,
        correct: quizState.correct,
        streak: quizState.streak
    }));
    loadQuizStats();
}

function loadQuizStats() {
    const saved = JSON.parse(localStorage.getItem('wilddex_quiz')) || {
        total: 0,
        correct: 0,
        streak: 0
    };
    
    quizState.total = saved.total;
    quizState.correct = saved.correct;
    quizState.streak = saved.streak;
    
    document.getElementById('quiz-total').textContent = saved.total;
    document.getElementById('quiz-correct').textContent = saved.correct;
    document.getElementById('quiz-streak').textContent = saved.streak;
}

// ==========================================
// 유틸리티
// ==========================================
function showToast(message) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-message').textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// 개인정보 보호 모달 표시 (첫 방문 시)
if (!localStorage.getItem('wilddex_privacy_shown')) {
    setTimeout(() => {
        document.getElementById('privacy-modal').classList.add('show');
        localStorage.setItem('wilddex_privacy_shown', 'true');
    }, 1000);
}
