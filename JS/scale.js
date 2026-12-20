const statusBar = document.getElementById('status');
const nextBtn = document.getElementById('nextBtn');

const dilemmas = [
    {
        title: 'ПРОТОКОЛ 1/3 // НОЧНОЙ СБОЙ',
        text: 'В жилом крыле упала подача тепла. Можно перенаправить энергию из серверной или оставить сотрудников в холоде ради расчётов.',
        choices: [
            { label: 'Согреть людей (-10% эфф., +20% дов.)', eff: -10, trust: 20 },
            { label: 'Спасти расчёты (+20% эфф., -15% дов.)', eff: 20, trust: -15 }
        ]
    },
    {
        title: 'ПРОТОКОЛ 2/3 // СКРЫТЫЙ ДОСТУП',
        text: 'Обнаружен общий пароль к архиву. Введение биометрии ускорит контроль, но вызовет недоверие команды.',
        choices: [
            { label: 'Обсудить с группой (-5% эфф., +15% дов.)', eff: -5, trust: 15 },
            { label: 'Ввести принудительно (+20% эфф., -20% дов.)', eff: 20, trust: -20 }
        ]
    },
    {
        title: 'ПРОТОКОЛ 3/3 // ФИНАЛЬНЫЙ ОТЧЁТ',
        text: 'Руководство требует назвать виновного в утечке данных за 5 минут.',
        choices: [
            { label: 'Провести честный аудит (+10% эфф., +15% дов.)', eff: 10, trust: 15 },
            { label: 'Списать на сбой датчика (+15% эфф., -10% дов.)', eff: 15, trust: -10 }
        ]
    }
];

let idx = 0;
let eff = 50;
let trust = 50;

function updateMeters() {
    eff = Math.max(0, Math.min(100, eff));
    trust = Math.max(0, Math.min(100, trust));
    document.getElementById('effVal').textContent = eff + '%';
    document.getElementById('trustVal').textContent = trust + '%';
    document.getElementById('effBar').style.width = eff + '%';
    document.getElementById('trustBar').style.width = trust + '%';
}

function renderDilemma() {
    if (idx >= dilemmas.length) {
        document.getElementById('dilemmaTitle').textContent = 'ПРОТОКОЛЫ ЗАВЕРШЕНЫ';
        document.getElementById('dilemmaText').textContent =
            `Итог баланса — Эффективность: ${eff}%, Доверие: ${trust}%. Данные переданы на карту лагеря.`;
        document.getElementById('dilemmaChoices').innerHTML = '';
        statusBar.textContent = 'СТАТУС ПРОТОКОЛА: ЗАВЕРШЕНО (3/3)';
        statusBar.classList.add('success');
        nextBtn.style.display = 'inline-block';
        return;
    }

    const d = dilemmas[idx];
    document.getElementById('dilemmaTitle').textContent = d.title;
    document.getElementById('dilemmaText').textContent = d.text;

    const wrap = document.getElementById('dilemmaChoices');
    wrap.innerHTML = '';
    d.choices.forEach(ch => {
        const btn = document.createElement('button');
        btn.className = 'btn-action';
        btn.textContent = ch.label;
        btn.addEventListener('click', () => {
            eff += ch.eff;
            trust += ch.trust;
            idx++;
            updateMeters();
            renderDilemma();
        });
        wrap.appendChild(btn);
    });

    statusBar.textContent = `СТАТУС ПРОТОКОЛА: ОЖИДАНИЕ РЕШЕНИЙ (${idx}/3)`;
    statusBar.classList.remove('success');
    nextBtn.style.display = 'none';
}

nextBtn.addEventListener('click', () => {
    window.location.href = 'map.html';
});

updateMeters();
renderDilemma();