
const TOTAL_QUESTIONS = 10;
let testWords = [];    
let results = [];
let currentIndex = 0;  
let correct = 0;        
let wrong = 0;  

function  startTest() {
  document.getElementById("startBtn").style.display = "none";
  document.getElementById("testArea").style.display = "block";
  document.getElementById("resultArea").style.display = "none";
  const shuffled = [...words].sort(() => Math.random() - 0.5);

  testWords = shuffled.slice(0, TOTAL_QUESTIONS);

  currentIndex = 0;
  correct = 0;
  wrong = 0;

  showWord();
}



function showWord() {
    document.getElementById("nextBtn").style.display = "none";
  answered = false;

  const wordObj = testWords[currentIndex];
  const container = document.getElementById("syllables");
  const counter = document.getElementById("counter");

  container.innerHTML = "";
  counter.textContent = `Слово ${currentIndex + 1} з ${TOTAL_QUESTIONS}`;

  wordObj.syllables.forEach((syl, index) => {
    const btn = document.createElement("button");
    btn.textContent = syl;

    btn.classList.add("syllable");

    btn.onclick = () => checkAnswer(index);
    container.appendChild(btn);
  });
}



function checkAnswer(selectedIndex) {
 if (answered) return;
  answered = true;

  const wordObj = testWords[currentIndex];
  const buttons = document.querySelectorAll("#syllables button");

  const correctIndexes = Array.isArray(wordObj.emphasis)
    ? wordObj.emphasis
    : [wordObj.emphasis];

  if (correctIndexes.includes(selectedIndex)) {
    correct++;
    buttons[selectedIndex].classList.add("correct");
  } else {
    wrong++;
    buttons[selectedIndex].classList.add("wrong");

    correctIndexes.forEach(i => {
      buttons[i].classList.add("correct");
    });
    results.push(wordObj);    
  }
    document.getElementById("nextBtn").style.display = "block";

  
  updateStats();
}




function updateStats() {
  document.getElementById("correct").textContent = correct;
  document.getElementById("wrong").textContent = wrong;
}

function nextWord() {
  if (!answered) return;

  currentIndex++;

  if (currentIndex < TOTAL_QUESTIONS) {
    showWord();
  } else {
    finishTest();
  }
}


function finishTest() {
  document.getElementById("testArea").style.display = "none";

  const resultArea = document.getElementById("resultArea");
  resultArea.style.display = "block";

  let html = `
    <h2>Результат</h2>
    <p>Правильних: ${correct}</p>
    <p>Неправильних: ${wrong}</p>
  `;

  if (results.length > 0) {
    html += "<h3>Помилки у словах:</h3><ul>";

    results.forEach(item => {
      const indexes = Array.isArray(item.emphasis)
        ? item.emphasis
        : [item.emphasis];

      const word = item.syllables
        .map((syl, i) => indexes.includes(i) ? `<b>${syl}</b>` : syl)
        .join("");

      html += `${word}\n`;
    });

    html += "</ul>";
    
  }

  html += `<button id="restartBtn">Пройти ще раз</button>`;
  html += `<p id="text"><b>©2026 AR</b></p>`;

  resultArea.innerHTML = html;

  document.getElementById("restartBtn").onclick = restartTest;
}


function restartTest() {
  document.getElementById("resultArea").style.display = "none";

  currentIndex = 0;
  correct = 0;
  wrong = 0;
  results = [];

  document.getElementById("startBtn").style.display = "block";
}








const words = [
{
    word: "Агрономія",
    syllables: ["а", "гро", "но","мі","я"],
    emphasis: 2
},
{
    word: "Алфавіт",
    syllables: ["ал", "фа", "віт"],
    emphasis: [1,2]
},
{
    word: "Аркушик",
    syllables: ["ар", "ку", "шик"],
    emphasis: 0
},
{
    word: "Асиметрія",
    syllables: ["а", "си", "мет","рі","я"],
    emphasis: 3
},
{
    word: "Багаторазовий",
    syllables: ["ба", "га", "то","ра","зо","вий"],
    emphasis: 4
},
{
    word: "Безпринципний",
    syllables: ["без", "прин", "цип","ний"],
    emphasis: 2
},
{
    word: "Бешкет",
    syllables: ["беш", "кет"],
    emphasis: 0
},
{
    word: "Благовіст",
    syllables: ["Бла", "го", "віст"],
    emphasis: 0
},
{
    word: "Близький",
    syllables: ["бли", "зький"],
    emphasis: 1
},
{
    word: "Болотистий",
    syllables: ["бо", "ло", "тис","тий"],
    emphasis: 2
},
{
    word: "Бородавка",
    syllables: ["бо", "ро", "дав","ка"],
    emphasis: 1
},
{
    word: "Босоніж",
    syllables: ["бо", "со", "ніж"],
    emphasis: 1
},
{
    word: "Боязнь",
    syllables: ["бо", "язнь"],
    emphasis: 1
},
{
    word: "Бурштиновий",
    syllables: ["бур", "шти", "но","вий"],
    emphasis: 2
},
{
    word: "Бюлетень",
    syllables: ["бю", "ле", "тень"],
    emphasis: 2
},
{
    word: "Ваги(у множині)",
    syllables: ["ва", "ги"],
    emphasis: 0
},
{
    word: "Вантажівка",
    syllables: ["ван", "та", "жів","ка"],
    emphasis: 2
},
{
    word: "Весняний",
    syllables: ["вес", "ня","ний"],
    emphasis: [1,2]
},
{
    word: "Вигода (користь)",
    syllables: ["ви", "го", "да"],
    emphasis: 0
},
{
    word: "Вигода (зручність)",
    syllables: ["ви", "го", "да"],
    emphasis: 1
},
{
    word: "Видання",
    syllables: ["ви", "дан", "ня"],
    emphasis: 1
},
{
    word: "Визвольний",
    syllables: ["виз", "воль","ний"],
    emphasis: 1
},
{
    word: "Вимога",
    syllables: ["ви", "мо", "га"],
    emphasis: 1
},
{
    word: "Випадок",
    syllables: ["ви", "па", "док"],
    emphasis: 0
},
{
    word: "Виразний",
    syllables: ["ви", "раз","ний"],
    emphasis: 1
},
{
    word: "Висіти",
    syllables: ["ви", "сі", "ти"],
    emphasis: 0
},

{
    word: "Витрата",
    syllables: ["вит", "ра", "та"],
    emphasis: 0
},
{
    word: "Вишиваний",
    syllables: ["ви", "ши", "ва","ний"],
    emphasis: 1
},
{
    word: "Відвезти",
    syllables: ["від", "вез", "ти"],
    emphasis: 2
},
{
    word: "Відвести",
    syllables: ["від", "вес", "ти"],
    emphasis: 2
},
{
    word: "Відгомін",
    syllables: ["від", "го", "мін"],
    emphasis: 0
},{
    word: "Віднести",
    syllables: ["від", "нес", "ти"],
    emphasis: 2
},
{
    word: "Відомість (список)",
    syllables: ["ві", "до", "мість"],
    emphasis: 0
},
{
    word: "Відомість (повідомлення, дані,популярність)",
    syllables: ["ві", "до", "мість"],
    emphasis: 1
},
{
    word: "Вірші",
    syllables: ["вір", "ші"],
    emphasis: 0
},
{
    word: "Віршовий",
    syllables: ["вір", "шо", "вий"],
    emphasis: 2
},
{
    word: "Вітчим",
    syllables: ["віт", "чим"],
    emphasis: 1
},
{
    word: "Гальмо",
    syllables: ["галь", "мо"],
    emphasis: 1
},
{
    word: "Гальма",
    syllables: ["га", "льма"],
    emphasis: 0
},
{
    word: "Глядач",
    syllables: ["гля", "дач"],
    emphasis: 1
},
{
    word: "Горошина",
    syllables: ["го", "ро", "ши","на"],
    emphasis: 2
},
{
    word: "Глаблі",
    syllables: ["граб", "лі"],
    emphasis: 1
},
{
    word: "Гуртожиток",
    syllables: ["гур", "то", "жи","ток"],
    emphasis: 1
},
{
    word: "Данина",
    syllables: ["да", "ни", "на"],
    emphasis: 1
},
{
    word: "Дано",
    syllables: ["да", "но"],
    emphasis: 0
},
{
    word: "Дециметр",
    syllables: ["де", "ци", "метр"],
    emphasis: 2
},
{
    word: "Дещиця",
    syllables: ["де", "щи", "ця"],
    emphasis: 0
},
{
    word: "Де-юре",
    syllables: ["де", "ю", "ре"],
    emphasis: 1
},
{
    word: "Джерело",
    syllables: ["дже", "ре", "ло"],
    emphasis: 2
},
{
    word: "Дивлячись",
    syllables: ["див", "ля", "чись"],
    emphasis: 0
},
{
    word: "Дичавіти",
    syllables: ["ди", "ча", "ві", "ти"],
    emphasis: 1
},
{
    word: "Діалог",
    syllables: ["ді", "а", "лог"],
    emphasis: 2
},
{
    word: "Добовий",
    syllables: ["до", "бо", "вий"],
    emphasis: 2
},
{
    word: "Добуток",
    syllables: ["до", "бу", "ток"],
    emphasis: 1
},
{
    word: "Довезти",
    syllables: ["до", "вез", "ти"],
    emphasis: 2
},
{
    word: "Довести",
    syllables: ["до", "вес", "ти"],
    emphasis: 2
},
{
    word: "Довідник",
    syllables: ["до", "ві", "дник"],
    emphasis: 1
},
{
    word: "Догмат",
    syllables: ["до", "гмат"],
    emphasis: 0
},
{
    word: "Донести",
    syllables: ["до", "не", "сти"],
    emphasis: 2
},
{
    word: "Донька",
    syllables: ["донь", "ка"],
    emphasis: 0
},
{
    word: "Дочка",
    syllables: ["до", "чка"],
    emphasis: 1
},
{
    word: "Дрова",
    syllables: ["дро", "ва"],
    emphasis: 0
},
{
    word: "Дрова",
    syllables: ["дро", "ва"],
    emphasis: 0
},
{
    word: "Експерт",
    syllables: ["е", "ксперт"],
    emphasis: 0
},
{
    word: "Єретик",
    syllables: ["є", "ре", "тик"],
    emphasis: 2
},
{
    word: "Жалюзі",
    syllables: ["жа", "лю", "зі"],
    emphasis: 2
},
{
    word: "Завдання",
    syllables: ["зав", "да", "ння"],
    emphasis: 1
},
{
    word: "Завезти",
    syllables: ["за", "вез", "ти"],
    emphasis: 2
},
{
    word: "Завести",
    syllables: ["за", "вес", "ти"],
    emphasis: 2
},
{
    word: "Завжди",
    syllables: ["зав", "жди"],
    emphasis: [0,1]
},
{
    word: "Завчасу",
    syllables: ["зав", "ча", "су"],
    emphasis: 2
},
{
    word: "Загадка",
    syllables: ["за", "гад", "ка"],
    emphasis: 0
},
{
    word: "Заіржавілий",
    syllables: ["за", "ір", "жа", "ві", "лий"],
    emphasis: 2
},
{
    word: "Заіржавіти",
    syllables: ["за", "ір", "жа", "ві", "ти"],
    emphasis: 2
},
{
    word: "Закінчити",
    syllables: ["за", "кін", "чи", "ти"],
    emphasis: 2
},
{
    word: "Закладка (у книзі)",
    syllables: ["за", "клад", "ка"],
    emphasis: 0
},
{
    word: "Закрутка",
    syllables: ["за", "кру", "тка"],
    emphasis: 0
},
{
    word: "Залишити",
    syllables: ["за", "ли", "ши", "ти"],
    emphasis: 2
},
{
    word: "Заміжня",
    syllables: ["за", "між", "ня"],
    emphasis: 1
},
{
    word: "Занести",
    syllables: ["за", "не", "сти"],
    emphasis: 2
},
{
    word: "Запонка",
    syllables: ["за", "пон", "ка"],
    emphasis: 0
},
{
    word: "Заробіток",
    syllables: ["за", "ро", "бі", "ток"],
    emphasis: 2
},
{
    word: "Заставка",
    syllables: ["за", "став", "ка"],
    emphasis: 0
},
{
    word: "Застібка",
    syllables: ["за", "стіб", "ка"],
    emphasis: 0
},
{
    word: "Застопорити",
    syllables: ["за", "сто", "по", "ри", "ти"],
    emphasis: 1
},
{
    word: "Звисока",
    syllables: ["зви", "со", "ка"],
    emphasis: 0
},
{
    word: "Здалека",
    syllables: ["зда", "ле", "ка"],
    emphasis: 0
},
{
    word: "Зібрання",
    syllables: ["зі", "бра", "ння"],
    emphasis: 1
},
{
    word: "Зобразити",
    syllables: ["зо", "бра", "зи", "ти"],
    emphasis: 2
},
{
    word: "Зозла",
    syllables: ["зо", "зла"],
    emphasis: 0
},
{
    word: "Зрання",
    syllables: ["зра", "ння"],
    emphasis: 0
},
{
    word: "Зручний",
    syllables: ["зруч", "ний"],
    emphasis: 0
},
{
    word: "Зубожіння",
    syllables: ["зу", "бо", "жі", "ння"],
    emphasis: 1
},
{
    word: "Індустрія",
    syllables: ["ін", "ду", "стрі", "я"],
    emphasis: 1
},
{
    word: "Камбала",
    syllables: ["кам", "ба", "ла"],
    emphasis: 0
},
{
    word: "Каталог",
    syllables: ["ка", "та", "лог"],
    emphasis: 2
},
{
    word: "Квартал",
    syllables: ["квар", "тал"],
    emphasis: 1
},
{
    word: "Кишка",
    syllables: ["ки", "шка"],
    emphasis: 0
},
{
    word: "Кілометр",
    syllables: ["кі", "ло", "метр"],
    emphasis: 2
},
{
    word: "Кінчити",
    syllables: ["кін", "чи", "ти"],
    emphasis: 1
},
{
    word: "Колесо",
    syllables: ["ко", "ле", "со"],
    emphasis: 0
},
{
    word: "Колія",
    syllables: ["ко", "лі", "я"],
    emphasis: 0
},
{
    word: "Копчений (дієприкметник)",
    syllables: ["ко", "пче", "ний"],
    emphasis: 0
},
{
    word: "Копчений (прикметник)",
    syllables: ["ко", "пче", "ний"],
    emphasis: 1
},
{
    word: "Корисний",
    syllables: ["ко", "ри", "сний"],
    emphasis: 1
},
{
    word: "Косий",
    syllables: ["ко", "сий"],
    emphasis: 0
},
{
    word: "Котрий",
    syllables: ["ко", "трий"],
    emphasis: 1
},
{
    word: "Крицевий",
    syllables: ["кри", "це", "вий"],
    emphasis: 1
},
{
    word: "Кроїти",
    syllables: ["кро", "ї", "ти"],
    emphasis: 0
},
{
    word: "Кропива",
    syllables: ["кро", "пи", "ва"],
    emphasis: 2
},
{
    word: "Кулінарія",
    syllables: ["ку", "лі", "на","рі", "я"],
    emphasis: 2
},
{
    word: "Курятина",
    syllables: ["ку", "ря", "ти", "на"],
    emphasis: 0
},
{
    word: "Лате",
    syllables: ["ла", "те"],
    emphasis: 0
},
{
    word: "Листопад",
    syllables: ["ли", "сто", "пад"],
    emphasis: 2
},
{
    word: "Літопис",
    syllables: ["лі", "то", "пис"],
    emphasis: 1
},
{
    word: "Люстро",
    syllables: ["лю", "стро"],
    emphasis: 0
},
{
    word: "Мабуть",
    syllables: ["ма", "буть"],
    emphasis: [0,1]
},
{
    word: "Магістерський (про вчений ступінь)",
    syllables: ["ма", "гі", "стер", "ський"],
    emphasis: 2
},
{
    word: "Маркетинг",
    syllables: ["мар", "ке", "тинг"],
    emphasis: 0
},
{
    word: "Мережа",
    syllables: ["ме", "ре", "жа"],
    emphasis: 1
},
{
    word: "Металургія",
    syllables: ["ме", "та", "лур", "гі", "я"],
    emphasis: 2
},
{
    word: "Міліметр",
    syllables: ["мі", "лі", "метр"],
    emphasis: 2
},
{
    word: "Навчання",
    syllables: ["нав", "ча", "ння"],
    emphasis: 1
},
{
    word: "Нанести",
    syllables: ["на", "не", "сти"],
    emphasis: 2
},
{
    word: "Напій",
    syllables: ["на", "пій"],
    emphasis: 1
},
{
    word: "Наскрізний",
    syllables: ["на", "скріз", "ний"],
    emphasis: 0
},
{
    word: "Начинка",
    syllables: ["на", "чин", "ка"],
    emphasis: 0
},
{
    word: "Ненавидіти",
    syllables: ["не", "на", "ви", "ді", "ти"],
    emphasis: 1
},
{
    word: "Ненависний",
    syllables: ["не", "на", "ви", "сний"],
    emphasis: 1
},
{
    word: "Ненависть",
    syllables: ["не", "на", "висть"],
    emphasis: 1
},
{
    word: "Нести",
    syllables: ["не", "сти"],
    emphasis: 1
},
{
    word: "Ніздря",
    syllables: ["ні", "здря"],
    emphasis: 0
},
{
    word: "Новий",
    syllables: ["но", "вий"],
    emphasis: 1
},
{
    word: "Обіцянка",
    syllables: ["о", "бі", "цян", "ка"],
    emphasis: 2
},
{
    word: "Обрання",
    syllables: ["о", "бра", "ння"],
    emphasis: 1
},
{
    word: "Обруч (іменник)",
    syllables: ["о", "бруч"],
    emphasis: 1
},
{
    word: "Одинадцять",
    syllables: ["о", "ди", "над", "цять"],
    emphasis: 2
},
{
    word: "Одноразовий",
    syllables: ["о", "дно", "ра", "зо", "вий"],
    emphasis: 3
},
{
    word: "Ознака",
    syllables: ["о", "зна", "ка"],
    emphasis: 1
},
{
    word: "Олень",
    syllables: ["о", "лень"],
    emphasis: 0
},
{
    word: "Оптовий",
    syllables: ["о", "пто", "вий"],
    emphasis: 1
},
{
    word: "Осетер",
    syllables: ["о", "се", "тер"],
    emphasis: 2
},
{
    word: "Отаман",
    syllables: ["о", "та", "ман"],
    emphasis: 1
},
{
    word: "Оцет",
    syllables: ["о", "цет"],
    emphasis: 0
},
{
    word: "Павич",
    syllables: ["па", "вич"],
    emphasis: 1
},
{
    word: "Партер",
    syllables: ["пар", "тер"],
    emphasis: 1
},
{
    word: "Пекарський",
    syllables: ["пе", "кар", "ський"],
    emphasis: 0
},
{
    word: "Перевезти",
    syllables: ["пе", "ре", "вез", "ти"],
    emphasis: 3
},
{
    word: "Перевести",
    syllables: ["пе", "ре", "ве", "сти"],
    emphasis: 3
},
{
    word: "Перекис",
    syllables: ["пе", "ре", "кис"],
    emphasis: 1
},
{
    word: "Переляк",
    syllables: ["пе", "ре", "ляк"],
    emphasis: 2
},
{
    word: "Перенести",
    syllables: ["пе", "ре", "не", "сти"],
    emphasis: 3
},
{
    word: "Перепад",
    syllables: ["пе", "ре", "пад"],
    emphasis: 1
},
{
    word: "Перепис",
    syllables: ["пе", "ре", "пис"],
    emphasis: 1
},
{
    word: "Піала",
    syllables: ["пі", "а", "ла"],
    emphasis: 2
},
{
    word: "Підданий (дієприкметник)",
    syllables: ["пі", "дда", "ний"],
    emphasis: 0
},
{
    word: "Підданий (іменник, істота)",
    syllables: ["пі", "дда", "ний"],
    emphasis: 1
},
{
    word: "Підлітковий",
    syllables: ["пі", "длі", "тко", "вий"],
    emphasis: 0
},
{
    word: "Пізнання",
    syllables: ["пі", "зна", "ння"],
    emphasis: 1
},
{
    word: "Пітний",
    syllables: ["пі", "тний"],
    emphasis: 1
},
{
    word: "Піцерія",
    syllables: ["пі", "це", "рі", "я"],
    emphasis: 1
},
{
    word: "Подруга",
    syllables: ["по", "дру", "га"],
    emphasis: 0
},
{
    word: "Позначка",
    syllables: ["по", "зна", "чка"],
    emphasis: 0
},
{
    word: "Помилка",
    syllables: ["по", "мил", "ка"],
    emphasis: [0,1]
},
{
    word: "Поміщик",
    syllables: ["по", "мі", "щик"],
    emphasis: 1
},
{
    word: "Помовчати",
    syllables: ["по", "мов", "ча", "ти"],
    emphasis: 1
},
{
    word: "Поняття",
    syllables: ["по", "ня", "ття"],
    emphasis: 1
},
{
    word: "Порядковий",
    syllables: ["по", "ряд", "ко", "вий"],
    emphasis: 2
},
{
    word: "Посередині",
    syllables: ["по", "се", "ре", "ди", "ні"],
    emphasis: 2
},
{
    word: "Привезти",
    syllables: ["при", "вез", "ти"],
    emphasis: 2
},
{
    word: "Привести",
    syllables: ["при", "ве", "сти"],
    emphasis: 2
},
{
    word: "Приморозок",
    syllables: ["при", "мо", "ро", "зок"],
    emphasis: 0
},
{
    word: "Принести",
    syllables: ["при", "не", "сти"],
    emphasis: 2
},
{
    word: "Причіп",
    syllables: ["при", "чіп"],
    emphasis: 0
},
{
    word: "Проділ",
    syllables: ["про", "діл"],
    emphasis: 0
},
{
    word: "Проміжок",
    syllables: ["про", "мі", "жок"],
    emphasis: 1
},
{
    word: "Псевдонім",
    syllables: ["псев", "до", "нім"],
    emphasis: 2
},
{
    word: "Разом",
    syllables: ["ра", "зом"],
    emphasis: 0
},
{
    word: "Ремінь (пояс)",
    syllables: ["ре", "мінь"],
    emphasis: 0
},
{
    word: "Решето",
    syllables: ["ре", "ше", "то"],
    emphasis: 0
},
{
    word: "Ринковий",
    syllables: ["рин", "ко", "вий"],
    emphasis: 0
},
{
    word: "Рівнина",
    syllables: ["рів", "ни", "на"],
    emphasis: 1
},
{
    word: "Роздрібний",
    syllables: ["ро", "здрі", "бний"],
    emphasis: 2
},
{
    word: "Розпірка",
    syllables: ["роз", "пір", "ка"],
    emphasis: 0
},
{
    word: "Рукопис",
    syllables: ["ру", "ко", "пис"],
    emphasis: 1
},
{
    word: "Русло",
    syllables: ["ру", "сло"],
    emphasis: 1
},
{
    word: "Сантиметр",
    syllables: ["сан", "ти", "метр"],
    emphasis: 2
},
{
    word: "Свердло",
    syllables: ["сверд", "ло"],
    emphasis: 0
},
{
    word: "Середина",
    syllables: ["се", "ре", "ди", "на"],
    emphasis: 1
},
{
    word: "Сеча",
    syllables: ["се", "ча"],
    emphasis: 0
},
{
    word: "Симетрія",
    syllables: ["си", "ме", "трі", "я"],
    emphasis: 2
},
{
    word: "Сільськогосподарський",
    syllables: ["сіль", "сько", "го", "спо", "дар", "ський"],
    emphasis: 4
},
{
    word: "Сімдесят",
    syllables: ["сім", "де", "сят"],
    emphasis: 2
},
{
    word: "Слина",
    syllables: ["сли", "на"],
    emphasis: 0
},
{
    word: "Соломинка",
    syllables: ["со", "ло", "мин", "ка"],
    emphasis: 2
},
{
    word: "Статуя",
    syllables: ["ста", "ту", "я"],
    emphasis: 0
},
{
    word: "Стовідсотковий",
    syllables: ["сто", "від", "со", "тко", "вий"],
    emphasis: 2
},
{
    word: "Стрибати",
    syllables: ["стри", "ба", "ти"],
    emphasis: 1
},
{
    word: "Текстовий",
    syllables: ["те", "ксто", "вий"],
    emphasis: 2
},
{
    word: "Течія",
    syllables: ["те", "чі", "я"],
    emphasis: 2
},
{
    word: "Тигровий",
    syllables: ["ти", "гро", "вий"],
    emphasis: 0
},
{
    word: "Тисовий",
    syllables: ["ти", "со", "вий"],
    emphasis: 1
},
{
    word: "Тім'яний",
    syllables: ["ті", "м'я", "ний"],
    emphasis: 2
},
{
    word: "Травестія",
    syllables: ["тра", "ве", "сті", "я"],
    emphasis: 3
},
{
    word: "Тризуб",
    syllables: ["три", "зуб"],
    emphasis: 1
},
{
    word: "Тулуб",
    syllables: ["ту", "луб"],
    emphasis: 0
},
{
    word: "Український",
    syllables: ["у", "кра", "їн", "ський"],
    emphasis: 2
},
{
    word: "Уподобання",
    syllables: ["у", "по", "до", "ба", "ння"],
    emphasis: 2
},
{
    word: "Урочистий",
    syllables: ["у", "ро", "чи", "стий"],
    emphasis: 2
},
{
    word: "Усередині",
    syllables: ["у", "се", "ре", "ди", "ні"],
    emphasis: 2
},
{
    word: "Фартух",
    syllables: ["фар", "тух"],
    emphasis: 1
},
{
    word: "Фаховий",
    syllables: ["фа", "хо", "вий"],
    emphasis: 2
},
{
    word: "Феномен",
    syllables: ["фе", "но", "мен"],
    emphasis: 1
},
{
    word: "Фольга",
    syllables: ["фоль", "га"],
    emphasis: 0
},
{
    word: "Форзац",
    syllables: ["фор", "зац"],
    emphasis: 0
},
{
    word: "Хаос (у міфології: стихія)",
    syllables: ["ха", "ос"],
    emphasis: 0
},
{
    word: "Хаос (безлад)",
    syllables: ["ха", "ос"],
    emphasis: 1
},
{
    word: "Царина",
    syllables: ["ца", "ри", "на"],
    emphasis: 0
},
{
    word: "Цемент",
    syllables: ["це", "мент"],
    emphasis: 1
},
{
    word: "Центнер",
    syllables: ["цент", "нер"],
    emphasis: 0
},
{
    word: "Цінник",
    syllables: ["ці", "нник"],
    emphasis: 1
},
{
    word: "Чарівний",
    syllables: ["ча", "рів", "ний"],
    emphasis: 2
},
{
    word: "Черговий",
    syllables: ["чер", "го", "вий"],
    emphasis: 2
},
{
    word: "Читання",
    syllables: ["чи", "та", "ння"],
    emphasis: 1
},
{
    word: "Чорнозем",
    syllables: ["чор", "но", "зем"],
    emphasis: 1
},
{
    word: "Чорнослив",
    syllables: ["чор", "но", "слив"],
    emphasis: 1
},
{
    word: "Чотирнадцять",
    syllables: ["чо", "тир", "над", "цять"],
    emphasis: 2
},
{
    word: "Шляхопровід",
    syllables: ["шля", "хо", "про", "від"],
    emphasis: 3
},
{
    word: "Шовковий",
    syllables: ["шов", "ко", "вий"],
    emphasis: 1
},
{
    word: "Шофер",
    syllables: ["шо", "фер"],
    emphasis: 1
},
{
    word: "Щелепа",
    syllables: ["ще", "ле", "па"],
    emphasis: 0
},
{
    word: "Щипці",
    syllables: ["щи", "пці"],
    emphasis: 0
},
{
    word: "Щодобовий",
    syllables: ["що", "до", "бо", "вий"],
    emphasis: 3
},
{
    word: "Ярмарковий",
    syllables: ["яр", "мар", "ко", "вий"],
    emphasis: 2
}
]




