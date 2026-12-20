const statusBar = document.getElementById('status');
const nextBtn = document.getElementById('nextBtn');
const scanBtn = document.getElementById('scanBtn');
const isolateBtn = document.getElementById('isolateBtn');
const sectorDetail = document.getElementById('sectorDetail');
const mapGrid = document.getElementById('mapGrid');

const sectors = [
    { id: 'A-1', name: 'ГЛАВНЫЙ ШЛЮЗ', desc: 'Герметичность в норме. Посторонних сигналов нет.', threat: false, scanned: false, isolated: false },
    { id: 'A-2', name: 'ЖИЛОЙ БЛОК', desc: 'Тихий фон. Персонал на своих местах.', threat: false, scanned: false, isolated: false },
    { id: 'A-3', name: 'АНТЕННА', desc: 'Связь стабильна, пакеты зашифрованы.', threat: false, scanned: false, isolated: false },
    { id: 'B-1', name: 'МЕДПУНКТ', desc: 'Автономное питание активно.', threat: false, scanned: false, isolated: false },
    { id: 'B-2', name: 'СЕРВЕРНАЯ', desc: 'ВНИМАНИЕ: зафиксирован скрытый канал передачи в обход брандмауэра!', threat: true, scanned: false, isolated: false },
    { id: 'B-3', name: 'АРХИВ', desc: 'Журналы заблокированы на чтение.', threat: false, scanned: false, isolated: false },
    { id: 'C-1', name: 'ГЕНЕРАТОР', desc: 'Выходная мощность 98%.', threat: false, scanned: false, isolated: false },
    { id: 'C-2', name: 'СКЛАД', desc: 'Датчики движения не активны.', threat: false, scanned: false, isolated: false },
    { id: 'C-3', name: 'ВЫХОД ЮГ', desc: 'Периметр чист.', threat: false, scanned: false, isolated: false }
];

let selectedIdx = null;

function renderMap() {
    mapGrid.innerHTML = '';
    sectors.forEach((s, idx) => {
        const el = document.createElement('div');
        el.className = 'map-sector';
        if (s.isolated) el.classList.add('cleared');
        else if (s.scanned && s.threat) el.classList.add('alert');

        const stText = s.isolated ? 'ИЗОЛИРОВАН' : (s.scanned ? (s.threat ? 'УГРОЗА!' : 'ЧИСТО') : 'НЕ ПРОВЕРЕН');
        el.innerHTML = `
            <div class="sector-id">${s.id}</div>
            <div class="sector-name">${s.name}</div>
            <div class="sector-status">${stText}</div>
        `;
        el.addEventListener('click', () => selectSector(idx));
        mapGrid.appendChild(el);
    });
}

function selectSector(idx) {
    selectedIdx = idx;
    const s = sectors[idx];
    const info = s.scanned ? s.desc : 'Данные скрыты. Нажмите «СКАНИРОВАТЬ» для проверки.';
    sectorDetail.innerHTML = `<strong style="color:#38BDF8;">${s.id} // ${s.name}</strong><br><br>${info}`;
    scanBtn.disabled = s.scanned;
    isolateBtn.disabled = !(s.scanned && s.threat && !s.isolated);
}

scanBtn.addEventListener('click', () => {
    if (selectedIdx === null) return;
    sectors[selectedIdx].scanned = true;
    renderMap();
    selectSector(selectedIdx);
});

isolateBtn.addEventListener('click', () => {
    if (selectedIdx === null) return;
    const s = sectors[selectedIdx];
    if (s.threat) {
        s.isolated = true;
        statusBar.textContent = 'СТАТУС ПЕРИМЕТРА: УТЕЧКА ОСТАНОВЛЕНА';
        statusBar.classList.add('success');
        nextBtn.style.display = 'inline-block';
    }
    renderMap();
    selectSector(selectedIdx);
});

nextBtn.addEventListener('click', () => {
    window.location.href = 'index.html';
});

renderMap();