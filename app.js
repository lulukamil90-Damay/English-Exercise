// State Management
let currentUser = null;
let currentPhase = null;
let currentQuestionIndex = 0;
let userAnswers = [];
let score = 0;

// DOM Elements
const pages = {
    login: document.getElementById('page-login'),
    home: document.getElementById('page-home'),
    quiz: document.getElementById('page-quiz'),
    result: document.getElementById('page-result')
};
const navbar = document.getElementById('navbar');

// Setup Event Listeners on Load
document.addEventListener('DOMContentLoaded', () => {
    checkLoginSession();

    // Login Form
    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value.trim();
        const role = document.getElementById('role').value;
        if(username) {
            loginUser(username, role);
        }
    });

    // Logout
    document.getElementById('btn-logout').addEventListener('click', logoutUser);

    // Phase Selection
    document.querySelectorAll('.btn-start-phase').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const phase = e.target.getAttribute('data-phase');
            startPhase(phase);
        });
    });

    // Quiz Navigation
    document.getElementById('btn-next').addEventListener('click', nextQuestion);
    document.getElementById('btn-prev').addEventListener('click', prevQuestion);
    document.getElementById('btn-submit').addEventListener('click', submitQuiz);

    // Result Actions
    document.getElementById('btn-back-home').addEventListener('click', () => navigateTo('home'));
    document.getElementById('btn-review').addEventListener('click', toggleReview);
});

// --- Navigation & Auth ---

function navigateTo(pageId) {
    // Hide all pages
    Object.values(pages).forEach(page => {
        page.classList.remove('active');
        page.classList.add('hidden');
    });
    
    // Show target page
    pages[pageId].classList.remove('hidden');
    pages[pageId].classList.add('active');

    // Navbar visibility
    if (pageId === 'login') {
        navbar.classList.add('hidden');
    } else {
        navbar.classList.remove('hidden');
    }

    // specific page inits
    if (pageId === 'home') {
        loadHistory();
    }
}

function checkLoginSession() {
    const savedUser = localStorage.getItem('engmaster_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        document.getElementById('user-display-name').textContent = currentUser.name;
        document.getElementById('welcome-name').textContent = currentUser.name;
        navigateTo('home');
    } else {
        navigateTo('login');
    }
}

function loginUser(name, role) {
    currentUser = { name, role, id: Date.now() };
    localStorage.setItem('engmaster_user', JSON.stringify(currentUser));
    document.getElementById('user-display-name').textContent = currentUser.name;
    document.getElementById('welcome-name').textContent = currentUser.name;
    navigateTo('home');
}

function logoutUser() {
    localStorage.removeItem('engmaster_user');
    currentUser = null;
    navigateTo('login');
}

// --- History Management ---

function loadHistory() {
    const historyContainer = document.getElementById('history-list');
    const noHistoryMsg = document.getElementById('no-history');
    
    const history = JSON.parse(localStorage.getItem('engmaster_history') || '[]');
    const userHistory = history.filter(h => h.userId === currentUser.id).reverse().slice(0, 5); // top 5

    historyContainer.innerHTML = '';
    
    if (userHistory.length === 0) {
        noHistoryMsg.style.display = 'block';
    } else {
        noHistoryMsg.style.display = 'none';
        userHistory.forEach(item => {
            const div = document.createElement('div');
            div.className = 'history-item';
            div.innerHTML = `
                <div>
                    <strong>Fase ${item.phase} - ${item.topic}</strong>
                    <div class="text-muted" style="font-size: 0.8rem;">${new Date(item.date).toLocaleDateString()}</div>
                </div>
                <div style="font-weight: bold; color: var(--primary);">Skor: ${item.score}</div>
            `;
            historyContainer.appendChild(div);
        });
    }
}

function saveHistory(scoreData) {
    const history = JSON.parse(localStorage.getItem('engmaster_history') || '[]');
    history.push({
        userId: currentUser.id,
        phase: currentPhase,
        topic: quizData[currentPhase].topic,
        score: scoreData,
        date: new Date().toISOString()
    });
    localStorage.setItem('engmaster_history', JSON.stringify(history));
}

// --- Quiz Logic ---

function startPhase(phase) {
    currentPhase = phase;
    currentQuestionIndex = 0;
    userAnswers = new Array(quizData[phase].questions.length).fill(null);
    score = 0;
    
    document.getElementById('quiz-phase-badge').textContent = `Fase ${phase}`;
    document.getElementById('quiz-topic-title').textContent = quizData[phase].topic;
    
    navigateTo('quiz');
    renderQuestion();
}

function renderQuestion() {
    const phaseData = quizData[currentPhase];
    const totalQuestions = phaseData.questions.length;
    const qData = phaseData.questions[currentQuestionIndex];

    // Update Progress
    document.getElementById('question-counter').textContent = `Soal ${currentQuestionIndex + 1} dari ${totalQuestions}`;
    const progressPercent = ((currentQuestionIndex) / totalQuestions) * 100;
    document.getElementById('quiz-progress-bar').style.width = `${progressPercent}%`;

    // Render Story (Only on first question for context, or always if you want)
    const questionContainer = document.getElementById('question-text');
    let html = '';
    
    if (currentQuestionIndex === 0) {
        html += `<div class="story-text"><strong>Read the following text:</strong><br/>${phaseData.story}</div>`;
    }
    
    html += `<div>${currentQuestionIndex + 1}. ${qData.question}</div>`;
    questionContainer.innerHTML = html;

    // Render Options
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';

    qData.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = `option-btn ${userAnswers[currentQuestionIndex] === idx ? 'selected' : ''}`;
        btn.textContent = `${String.fromCharCode(65 + idx)}. ${opt}`;
        btn.onclick = () => selectOption(idx, btn);
        optionsContainer.appendChild(btn);
    });

    // Handle Buttons
    document.getElementById('btn-prev').classList.toggle('hidden', currentQuestionIndex === 0);
    
    const isLast = currentQuestionIndex === totalQuestions - 1;
    document.getElementById('btn-next').classList.toggle('hidden', isLast);
    document.getElementById('btn-submit').classList.toggle('hidden', !isLast);
    
    checkAnswerSelected();
}

function selectOption(idx, btnElement) {
    userAnswers[currentQuestionIndex] = idx;
    
    // update UI
    document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
    btnElement.classList.add('selected');
    
    checkAnswerSelected();
}

function checkAnswerSelected() {
    const hasAnswer = userAnswers[currentQuestionIndex] !== null;
    document.getElementById('btn-next').disabled = !hasAnswer;
    document.getElementById('btn-submit').disabled = !hasAnswer;
}

function nextQuestion() {
    if (currentQuestionIndex < quizData[currentPhase].questions.length - 1) {
        currentQuestionIndex++;
        renderQuestion();
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        renderQuestion();
    }
}

function submitQuiz() {
    calculateScore();
    showResult();
}

function calculateScore() {
    const phaseData = quizData[currentPhase];
    let correctCount = 0;
    
    phaseData.questions.forEach((q, idx) => {
        if (userAnswers[idx] === q.correct) {
            correctCount++;
        }
    });

    score = Math.round((correctCount / phaseData.questions.length) * 100);
    
    // Save to history
    saveHistory(score);
}

function showResult() {
    const phaseData = quizData[currentPhase];
    
    // Set score circle
    document.getElementById('final-score').textContent = score;
    
    // Set message
    const msg = score >= 80 ? 'Luar Biasa!' : score >= 60 ? 'Kerja Bagus!' : 'Terus Berlatih!';
    document.getElementById('result-message').textContent = msg;
    document.getElementById('result-topic').textContent = phaseData.topic;
    
    // Set stats
    let correctCount = 0;
    phaseData.questions.forEach((q, idx) => {
        if (userAnswers[idx] === q.correct) correctCount++;
    });
    
    document.getElementById('stat-correct').textContent = correctCount;
    document.getElementById('stat-wrong').textContent = phaseData.questions.length - correctCount;

    // Reset review section
    document.getElementById('review-section').classList.add('hidden');
    generateReview();

    navigateTo('result');
}

function toggleReview() {
    const reviewSection = document.getElementById('review-section');
    reviewSection.classList.toggle('hidden');
    
    if(!reviewSection.classList.contains('hidden')) {
        // Scroll down
        reviewSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function generateReview() {
    const phaseData = quizData[currentPhase];
    const reviewList = document.getElementById('review-list');
    reviewList.innerHTML = '';

    phaseData.questions.forEach((q, idx) => {
        const userAnswerIdx = userAnswers[idx];
        const isCorrect = userAnswerIdx === q.correct;
        
        const div = document.createElement('div');
        div.className = 'review-item';
        
        let html = `
            <div class="review-question">${idx + 1}. ${q.question}</div>
            <div class="review-answer ${isCorrect ? 'correct' : 'wrong'}">
                <strong>Jawaban Anda:</strong> ${q.options[userAnswerIdx]} ${isCorrect ? '✅' : '❌'}
            </div>
        `;

        if (!isCorrect) {
            html += `
            <div class="review-answer correct">
                <strong>Jawaban Benar:</strong> ${q.options[q.correct]}
            </div>
            `;
        }

        html += `
            <div class="review-explanation">
                <em>Penjelasan:</em> ${q.explanation}
            </div>
        `;

        div.innerHTML = html;
        reviewList.appendChild(div);
    });
}
