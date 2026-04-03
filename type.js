let images = [
    'assets/images/0.jpg', 'assets/images/1.jpg', 'assets/images/2.jpg', 'assets/images/3.jpg', 'assets/images/4.jpg',
    'assets/images/10.jpg', 'assets/images/5.jpg', 'assets/images/9.jpg', 'assets/images/8.jpg', 'assets/images/7.jpg',
    'assets/images/0.jpg', 'assets/images/1.jpg', 'assets/images/2.jpg', 'assets/images/3.jpg', 'assets/images/4.jpg',
    'assets/images/10.jpg', 'assets/images/5.jpg', 'assets/images/9.jpg', 'assets/images/8.jpg', 'assets/images/7.jpg'
];
let cards = images.sort(() => Math.random() - 0.5);
let board = document.getElementById('board');
let flip = new Audio('assets/audio/flip.mp3');
let match = new Audio('assets/audio/good.mp3');
let wrong = new Audio('assets/audio/fail.mp3');
let win = new Audio('assets/audio/game-over.mp3');
let backGround = new Audio('assets/audio/fulltrack.mp3');
backGround.loop = true;
function Progress() {
    let bar = document.getElementById('progressBar');
    if (bar) {
        bar.style.width = Math.floor((count / 10) * 100) + '%';
        bar.textContent = Math.floor((count / 10) * 100) + '%';
    }
}
let first = null;
let second = null;
let lock = false;
let count = 0;
cards.forEach((img, index) => {
    let card = document.createElement('div');
    card.className = 'card';
    const obj = {
        element: card,
        image: img
    };
    card.innerHTML = `
    <div class="card-number">${index + 1}</div>
    <div class="inner">
      <div class="front"><img src="${img}" /></div>
      <div class="back"></div>
    </div>
  `;
    card.addEventListener('click', () => {
        backGround.play();
        if (lock || card.classList.contains('flipped'))
            return;
        card.classList.add('flipped');
        flip.currentTime = 0;
        flip.play();
        if (!first) {
            first = obj;
            return;
        }
        second = obj;
        lock = true;
        if (first.image === second.image) {
            match.currentTime = 0;
            match.play();
            count++;
            Progress();
            first = null;
            second = null;
            lock = false;
            if (count === 10) {
                win.play();
            }
        }
        else {
            wrong.currentTime = 0;
            wrong.play();
            setTimeout(() => {
                if (first && second) {
                    first.element.classList.remove('flipped');
                    second.element.classList.remove('flipped');
                }
                first = null;
                second = null;
                lock = false;
            }, 800);
        }
    });
    if (board) {
        board.appendChild(card);
    }
});
export {};
//# sourceMappingURL=type.js.map