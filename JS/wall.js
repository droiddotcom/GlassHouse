const statusBar = document.getElementById('status');
const nextBtn = document.getElementById('nextBtn');
const wallChat = document.getElementById('wallChat');

const wallAnswers = {
    coffee: {
        A: 'ВИКТОР (A): Как жжёная бумага. Я снова забыл промыть фильтр.',
        B: 'ЭЛАЙ (B): Температура 71.4°C, горечь в пределах нормы стандарта.'
    },
    error: {
        A: 'ВИКТОР (A): Ругаюсь про себя, потом зову его перепроверить вместе.',
        B: 'ЭЛАЙ (B): Помечаю его ID в реестре неэффективных единиц.'
    },
    night: {
        A: 'ВИКТОР (A): Дочка прислала фото перед сном, долго не мог уснуть.',
        B: 'ЭЛАЙ (B): Выполнял фоновую индексацию журналов доступа.'
    }
};

function askQuestion(key) {
    const ans = wallAnswers[key];
    if (!ans) return;

    const m1 = document.createElement('div');
    m1.className = 'msg user';
    m1.textContent = ans.A;

    const m2 = document.createElement('div');
    m2.className = 'msg ai';
    m2.textContent = ans.B;

    wallChat.appendChild(m1);
    wallChat.appendChild(m2);
    wallChat.scrollTop = wallChat.scrollHeight;
}

function accuseSuspect(who) {
    if (who === 'B') {
        statusBar.textContent = 'СТАТУС АНАЛИЗА: ИИ ИЗОЛИРОВАН (ОБЪЕКТ B)';
        statusBar.classList.add('success');
        nextBtn.style.display = 'inline-block';
    } else {
        statusBar.textContent = 'ОШИБКА: ВИКТОР — ЧЕЛОВЕК. ПЕРЕПРОВЕРЬТЕ ЛОГИ.';
        statusBar.classList.remove('success');
        nextBtn.style.display = 'none';
    }
}

nextBtn.addEventListener('click', () => {
    window.location.href = 'scale.html';
});