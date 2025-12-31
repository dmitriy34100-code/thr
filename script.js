const flags = [
    { name: "Албания", url: "https://flagcdn.com/w320/al.png" },
    { name: "Андорра", url: "https://flagcdn.com/w320/ad.png" },
    { name: "Австрия", url: "https://flagcdn.com/w320/at.png" },
    { name: "Беларусь", url: "https://flagcdn.com/w320/by.png" },
    { name: "Бельгия", url: "https://flagcdn.com/w320/be.png" },
    { name: "Болгария", url: "https://flagcdn.com/w320/bg.png" },
    { name: "Босния и Герцеговина", url: "https://flagcdn.com/w320/ba.png" },
    { name: "Ватикан (Святой престол)", url: "https://flagcdn.com/w320/va.png" },
    { name: "Великобритания", url: "https://flagcdn.com/w320/gb.png" },
    { name: "Венгрия", url: "https://flagcdn.com/w320/hu.png" },
    { name: "Германия", url: "https://flagcdn.com/w320/de.png" },
    { name: "Греция", url: "https://flagcdn.com/w320/gr.png" },
    { name: "Дания", url: "https://flagcdn.com/w320/dk.png" },
    { name: "Ирландия", url: "https://flagcdn.com/w320/ie.png" },
    { name: "Исландия", url: "https://flagcdn.com/w320/is.png" },
    { name: "Испания", url: "https://flagcdn.com/w320/es.png" },
    { name: "Италия", url: "https://flagcdn.com/w320/it.png" },
    { name: "Казахстан", url: "https://flagcdn.com/w320/kz.png" },
    { name: "Кипр", url: "https://flagcdn.com/w320/cy.png" },
    { name: "Латвия", url: "https://flagcdn.com/w320/lv.png" },
    { name: "Литва", url: "https://flagcdn.com/w320/lt.png" },
    { name: "Лихтенштейн", url: "https://flagcdn.com/w320/li.png" },
    { name: "Люксембург", url: "https://flagcdn.com/w320/lu.png" },
    { name: "Македония (Северная Македония)", url: "https://flagcdn.com/w320/mk.png" },
    { name: "Мальта", url: "https://flagcdn.com/w320/mt.png" },
    { name: "Молдова", url: "https://flagcdn.com/w320/md.png" },
    { name: "Монако", url: "https://flagcdn.com/w320/mc.png" },
    { name: "Нидерланды", url: "https://flagcdn.com/w320/nl.png" },
    { name: "Норвегия", url: "https://flagcdn.com/w320/no.png" },
    { name: "Польша", url: "https://flagcdn.com/w320/pl.png" },
    { name: "Португалия", url: "https://flagcdn.com/w320/pt.png" },
    { name: "Россия", url: "https://flagcdn.com/w320/ru.png" },
    { name: "Румыния", url: "https://flagcdn.com/w320/ro.png" },
    { name: "Сан-Марино", url: "https://flagcdn.com/w320/sm.png" },
    { name: "Сербия", url: "https://flagcdn.com/w320/rs.png" },
    { name: "Словакия", url: "https://flagcdn.com/w320/sk.png" },
    { name: "Словения", url: "https://flagcdn.com/w320/si.png" },
    { name: "Украина", url: "https://flagcdn.com/w320/ua.png" },
    { name: "Финляндия", url: "https://flagcdn.com/w320/fi.png" },
    { name: "Франция", url: "https://flagcdn.com/w320/fr.png" },
    { name: "Хорватия", url: "https://flagcdn.com/w320/hr.png" },
    { name: "Черногория", url: "https://flagcdn.com/w320/me.png" },
    { name: "Чехия", url: "https://flagcdn.com/w320/cz.png" },
    { name: "Швеция", url: "https://flagcdn.com/w320/se.png" },
    { name: "Швейцария", url: "https://flagcdn.com/w320/ch.png" }
];

const game = {
    lvl: 1, score: 0, lives: 3, time: 60, correct: null, timer: null,

    start(l) {
        this.lvl = l; this.score = 0; this.lives = 3; this.time = 60;
        document.getElementById('screen-start').classList.add('hidden');
        document.getElementById('screen-end').classList.add('hidden');
        document.getElementById('screen-game').classList.remove('hidden');

        if(l === 2) {
            document.getElementById('timer-box').classList.remove('hidden');
            document.getElementById('lives-box').classList.add('hidden');
            this.runTimer();
        }
        this.render();
    },

    runTimer() {
        clearInterval(this.timer);
        this.timer = setInterval(() => {
            this.time--;
            document.getElementById('time-val').innerText = this.time;
            if(this.time <= 0) this.end("Время вышло!");
        }, 1000);
    },

    render() {
        document.getElementById('status-msg').innerText = "";
        const pool = [...flags].sort(() => Math.random() - 0.5);
        const options = pool.slice(0, 4);
        this.correct = options[Math.floor(Math.random() * 4)];

        document.getElementById('country-target').innerText = this.correct.name;
        document.getElementById('lvl-display').innerText = this.lvl;
        document.getElementById('lives-val').innerText = this.lives;

        const grid = document.getElementById('flags-grid');
        grid.innerHTML = '';
        options.forEach(item => {
            const card = document.createElement('div');
            card.className = 'flag-card';
            card.innerHTML = `<img src="${item.url}" alt="flag">`;
            card.onclick = () => this.check(item);
            grid.appendChild(card);
        });
    },

    check(pick) {
        if(pick.name === this.correct.name) {
            this.score++;
            if(this.lvl === 1 && this.score >= 10) this.start(2);
            else this.render();
        } else {
            if(this.lvl === 1) {
                this.lives--;
                document.getElementById('lives-val').innerText = this.lives;
                if(this.lives <= 0) this.end("Жизни закончились!");
            } else {
                this.time -= 5;
                document.getElementById('time-val').innerText = this.time;
                document.getElementById('status-msg').innerText = "-5 секунд!";
                if(this.time <= 0) this.end("Время вышло!");
            }
        }
    },

    end(msg) {
        clearInterval(this.timer);
        document.getElementById('screen-game').classList.add('hidden');
        document.getElementById('screen-end').classList.remove('hidden');
        document.getElementById('result-title').innerText = msg;
        document.getElementById('final-score').innerText = this.score;
    }
};
