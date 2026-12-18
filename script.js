// вопросы для теста
let questions = [
    {
        text: "Что тебе больше нравится делать в свободное время?",
        answers: [
            { text: "Сидеть за компьютером", type: "it" },
            { text: "Рисовать или фотографировать", type: "art" },
            { text: "Помогать людям", type: "med" },
            { text: "Что-то собирать или чинить", type: "eng" }
        ]
    },
    {
        text: "Какой предмет в школе тебе нравился больше всего?",
        answers: [
            { text: "Информатика", type: "it" },
            { text: "Рисование или музыка", type: "art" },
            { text: "Биология или химия", type: "med" },
            { text: "Физика", type: "eng" }
        ]
    },
    {
        text: "Где бы ты хотел работать?",
        answers: [
            { text: "В офисе или из дома", type: "it" },
            { text: "В студии", type: "art" },
            { text: "В больнице", type: "med" },
            { text: "На заводе или стройке", type: "eng" }
        ]
    },
    {
        text: "Что для тебя важнее в работе?",
        answers: [
            { text: "Решать сложные задачи", type: "it" },
            { text: "Придумывать что-то новое", type: "art" },
            { text: "Заботиться о здоровье людей", type: "med" },
            { text: "Видеть результат своими руками", type: "eng" }
        ]
    },
    {
        text: "Какое качество есть у тебя?",
        answers: [
            { text: "Логика", type: "it" },
            { text: "Фантазия", type: "art" },
            { text: "Доброта и терпение", type: "med" },
            { text: "Внимательность к деталям", type: "eng" }
        ]
    }
];

// результаты
let results = {
    it: {
        title: "IT сфера",
        text: "Тебе нравится работать с компьютером и решать логические задачи.",
        jobs: "программист, веб-разработчик, тестировщик, дизайнер интерфейсов"
    },
    art: {
        title: "Творчество",
        text: "У тебя хорошая фантазия и ты любишь создавать что-то красивое.",
        jobs: "дизайнер, фотограф, художник, видеомонтажер"
    },
    med: {
        title: "Медицина",
        text: "Тебе важно помогать людям и заботиться о них.",
        jobs: "врач, медсестра, фармацевт, психолог"
    },
    eng: {
        title: "Инженерия",
        text: "Тебе нравится техника и делать что-то своими руками.",
        jobs: "инженер, архитектор, электрик, механик"
    }
};

// список профессий для раздела Профессии
let jobs = [
    { name: "Программист", text: "Пишет программы и сайты." },
    { name: "Веб-дизайнер", text: "Делает красивый дизайн для сайтов." },
    { name: "Врач", text: "Лечит людей." },
    { name: "Психолог", text: "Помогает людям с их проблемами." },
    { name: "Инженер", text: "Проектирует технику и здания." },
    { name: "Архитектор", text: "Придумывает как будут выглядеть здания." },
    { name: "Фотограф", text: "Делает фотографии." },
    { name: "Учитель", text: "Учит детей в школе." },
    { name: "Бухгалтер", text: "Ведет учет денег в компании." }
];

let currentQuestion = 0;
let score = { it: 0, art: 0, med: 0, eng: 0 };

function startTest() {
    document.getElementById("test").scrollIntoView();
    showQuestion();
}

function showQuestion() {
    let q = questions[currentQuestion];

    document.getElementById("question-number").innerText = "Вопрос " + (currentQuestion + 1) + " из " + questions.length;
    document.getElementById("question").innerText = q.text;

    let answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    for (let i = 0; i < q.answers.length; i++) {
        let btn = document.createElement("button");
        btn.innerText = q.answers[i].text;
        btn.className = "answer-btn";
        btn.onclick = function () {
            chooseAnswer(q.answers[i].type);
        };
        answersDiv.appendChild(btn);
    }
}

function chooseAnswer(type) {
    score[type]++;
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    // ищем у какого типа больше всего баллов
    let best = "it";
    for (let key in score) {
        if (score[key] > score[best]) {
            best = key;
        }
    }

    document.getElementById("quiz-box").style.display = "none";
    document.getElementById("result-box").style.display = "block";

    document.getElementById("result-title").innerText = results[best].title;
    document.getElementById("result-text").innerText = results[best].text;
    document.getElementById("result-jobs").innerText = results[best].jobs;
}

function restartTest() {
    currentQuestion = 0;
    score = { it: 0, art: 0, med: 0, eng: 0 };

    document.getElementById("quiz-box").style.display = "block";
    document.getElementById("result-box").style.display = "none";

    showQuestion();
}

// показываем карточки профессий
function showJobs(list) {
    let jobList = document.getElementById("job-list");
    jobList.innerHTML = "";

    for (let i = 0; i < list.length; i++) {
        jobList.innerHTML += "<div class='job-card'><h3>" + list[i].name + "</h3><p>" + list[i].text + "</p></div>";
    }
}

function searchJob() {
    let text = document.getElementById("search").value.toLowerCase();
    let found = [];

    for (let i = 0; i < jobs.length; i++) {
        if (jobs[i].name.toLowerCase().includes(text)) {
            found.push(jobs[i]);
        }
    }

    showJobs(found);
}

// при загрузке страницы
showJobs(jobs);
showQuestion();
