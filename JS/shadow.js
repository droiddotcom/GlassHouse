const room = document.getElementById('room');
const items = document.querySelectorAll('.item');
const statusBar = document.getElementById('status');
const keyTarget = document.querySelector('.key-target');
const nextBtn = document.getElementById('nextBtn');

if (keyTarget) {
    keyTarget.style.display = 'none';
}

nextBtn.addEventListener('click', () => {
    window.location.href = 'wall.html';
});

let activeItem = null;
let offsetX = 0;
let offsetY = 0;

function getRandomPos(item) {
    const maxX = room.clientWidth - item.offsetWidth - 20;
    const maxY = room.clientHeight - item.offsetHeight - 20;
    return {
        x: Math.floor(Math.random() * maxX) + 10,
        y: Math.floor(Math.random() * maxY) + 10
    };
}

const targets = {};

function updateShadow(item) {
    const shadow = document.getElementById(item.dataset.shadow);
    const target = targets[item.id];
    const x = item.offsetLeft;
    const y = item.offsetTop;

    shadow.style.left = x + 'px';
    shadow.style.top = y + 'px';

    const dist = Math.hypot(x - target.x, y - target.y);
    const blurAmount = dist < 25 ? 0 : Math.min(15, (dist - 25) / 10);
    shadow.style.filter = `blur(${blurAmount}px)`;
}

items.forEach(item => {
    targets[item.id] = getRandomPos(item);

    const startPos = getRandomPos(item);
    item.style.left = startPos.x + 'px';
    item.style.top = startPos.y + 'px';

    updateShadow(item);

    item.addEventListener('mousedown', (e) => {
        activeItem = item;
        item.style.cursor = 'grabbing';
        offsetX = e.clientX - item.offsetLeft;
        offsetY = e.clientY - item.offsetTop;
    });
});

document.addEventListener('mousemove', (e) => {
    if (!activeItem) return;

    let newX = e.clientX - offsetX;
    let newY = e.clientY - offsetY;

    const maxX = room.clientWidth - activeItem.offsetWidth;
    const maxY = room.clientHeight - activeItem.offsetHeight;

    newX = Math.max(0, Math.min(newX, maxX));
    newY = Math.max(0, Math.min(newY, maxY));

    activeItem.style.left = newX + 'px';
    activeItem.style.top = newY + 'px';

    updateShadow(activeItem);
    checkWin();
});

document.addEventListener('mouseup', () => {
    if (activeItem) {
        activeItem.style.cursor = 'grab';
        activeItem = null;
    }
});

function checkWin() {
    let matched = 0;

    items.forEach(item => {
        const target = targets[item.id];
        const dist = Math.hypot(item.offsetLeft - target.x, item.offsetTop - target.y);

        if (dist < 25) {
            matched++;
            item.style.borderColor = '#4ADE80';
        } else {
            item.style.borderColor = '#38BDF8';
        }
    });

    if (matched === 3) {
        statusBar.textContent = 'СТАТУС ЗАМКА: ПРОХОД ОТКРЫТ (3/3)';
        statusBar.style.color = '#4ADE80';
        statusBar.style.borderColor = '#4ADE80';
        nextBtn.style.display = 'inline-block';
    } else {
        statusBar.textContent = `СТАТУС ЗАМКА: ЗАБЛОКИРОВАНО (${matched}/3)`;
        statusBar.style.color = '#F87171';
        statusBar.style.borderColor = 'rgba(248, 113, 113, 0.5)';
        nextBtn.style.display = 'none';
    }
}
