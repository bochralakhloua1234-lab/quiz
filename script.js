(() => {
  "use strict";

  /* ===== Settings ===== */
  const TOTAL_QUESTIONS = 10;
  const TIME_PER_QUESTION = 10; // seconds
  const AUTO_ADVANCE_DELAY = 1600; // ms after time expires
  const LETTERS = ["A", "B", "C", "D"];

  /* ===== Question bank =====
     a = correct answer, w = three wrong answers.
     Each game picks 10 random questions and shuffles the answers. */
  const QUESTION_BANK = {
    easy: [
      { q: "How many wheels does a standard bicycle have?", a: "Two", w: ["One", "Three", "Four"] },
      { q: "Which part transfers pedal power to the rear wheel?", a: "The chain", w: ["The saddle", "The handlebar", "The bell"] },
      { q: "Which part do you squeeze to slow down or stop a bicycle?", a: "The brake lever", w: ["The pedal", "The kickstand", "The reflector"] },
      { q: "Which of these is a well-known bicycle brand?", a: "Trek", w: ["Zara", "Rolex", "Nokia"] },
      { q: "Which Italian brand is famous for its celeste green racing bikes?", a: "Bianchi", w: ["Giant", "Schwinn", "Raleigh"] },
      { q: "What should you wear on your head to ride safely?", a: "A helmet", w: ["A cap", "A scarf", "Sunglasses"] },
      { q: "What do you turn to steer a bike?", a: "The handlebar", w: ["The saddle", "The pedals", "The spokes"] },
      { q: "Which Japanese company builds the Ninja sport motorcycles?", a: "Kawasaki", w: ["Ducati", "Harley-Davidson", "Triumph"] },
      { q: "Which country is the home of Harley-Davidson?", a: "United States", w: ["Italy", "Japan", "Germany"] },
      { q: "What fuel does a typical motorcycle use?", a: "Gasoline (petrol)", w: ["Coal", "Water", "Steam"] },
      { q: "What do you call the seat of a bicycle?", a: "Saddle", w: ["Fork", "Frame", "Crank"] },
      { q: "Which Italian brand is known for its red racing motorcycles?", a: "Ducati", w: ["Honda", "Yamaha", "KTM"] },
      { q: "What are the air-filled rubber rings around the wheels called?", a: "Tires", w: ["Rims", "Hubs", "Spokes"] }
    ],

    medium: [
      { q: "What is the correct order of a four-stroke engine cycle?", a: "Intake, compression, power, exhaust", w: ["Power, intake, exhaust, compression", "Compression, exhaust, intake, power", "Exhaust, power, compression, intake"] },
      { q: "What does \"cc\" mean when describing engine size?", a: "Cubic centimeters", w: ["Cylinder count", "Combustion capacity", "Cooling control"] },
      { q: "Which Honda sportbike carries the \"Fireblade\" nickname?", a: "CBR1000RR", w: ["CB125F", "Gold Wing", "Rebel 500"] },
      { q: "Which company builds the Hayabusa?", a: "Suzuki", w: ["Kawasaki", "Yamaha", "Triumph"] },
      { q: "What does ABS stand for on motorcycles?", a: "Anti-lock Braking System", w: ["Automatic Balance System", "Advanced Brake Sensor", "All-wheel Braking Setup"] },
      { q: "Which component lets you disconnect the engine from the gearbox when shifting?", a: "The clutch", w: ["The carburetor", "The radiator", "The swingarm"] },
      { q: "Which engine layout is most associated with Harley-Davidson?", a: "V-twin", w: ["Inline-four", "Rotary", "Flat-six"] },
      { q: "What does a bicycle's derailleur do?", a: "Moves the chain between gears", w: ["Absorbs bumps", "Holds the wheel in place", "Powers the lights"] },
      { q: "Which wheel size standard is most common on road bikes?", a: "700c", w: ["10-inch", "12-inch", "16-inch"] },
      { q: "Which company makes the Vespa scooter?", a: "Piaggio", w: ["Suzuki", "BMW", "Bajaj"] },
      { q: "What does RPM measure on a motorcycle's tachometer?", a: "Engine revolutions per minute", w: ["Speed in miles per minute", "Fuel use per mile", "Tire pressure"] },
      { q: "How are the cylinders arranged in a BMW boxer engine?", a: "Horizontally opposed", w: ["In a V shape", "In a single row", "In a circle"] },
      { q: "Which bicycle brake type uses a metal rotor attached to the hub?", a: "Disc brake", w: ["V-brake", "Coaster brake", "Rim pad brake"] }
    ],

    hard: [
      { q: "Which rider won 15 Grand Prix world championships across classes?", a: "Giacomo Agostini", w: ["Valentino Rossi", "Mick Doohan", "Barry Sheene"] },
      { q: "What does DOHC stand for?", a: "Double Overhead Camshaft", w: ["Direct Oil Hydraulic Control", "Dual Output Heat Cycle", "Dynamic Optimized High Compression"] },
      { q: "Which manufacturer is famous for desmodromic valve actuation?", a: "Ducati", w: ["Honda", "Triumph", "Husqvarna"] },
      { q: "What does a slipper clutch help prevent?", a: "Rear-wheel hop on hard downshifts", w: ["Chain stretch at idle", "Tire wear on straights", "Fuel starvation in corners"] },
      { q: "In which year did MotoGP replace 500cc two-strokes with four-stroke engines of up to 990cc?", a: "2002", w: ["1996", "2007", "2012"] },
      { q: "Which crankshaft design gives the Yamaha YZF-R1 (from 2009) its distinctive firing order and sound?", a: "Crossplane", w: ["Flat-plane", "Single-plane", "Counter-balanced"] },
      { q: "Around the year 2000, manufacturers agreed to limit production motorcycles to roughly what top speed?", a: "About 300 km/h (186 mph)", w: ["About 220 km/h (137 mph)", "About 250 km/h (155 mph)", "About 350 km/h (217 mph)"] },
      { q: "About how long is the Snaefell Mountain Course used for the Isle of Man TT?", a: "37.7 miles (60.7 km)", w: ["12.4 miles (20 km)", "24.5 miles (39.4 km)", "52.3 miles (84 km)"] },
      { q: "Who won the 2007 MotoGP world championship on a Ducati?", a: "Casey Stoner", w: ["Nicky Hayden", "Loris Capirossi", "Dani Pedrosa"] },
      { q: "What is the minimum bike weight in UCI road racing?", a: "6.8 kg", w: ["5.0 kg", "7.5 kg", "8.2 kg"] },
      { q: "Which Suzuki, launched in 1974, used a Wankel rotary engine?", a: "RE5", w: ["GSX-R750", "Katana", "V-Strom"] },
      { q: "What does a motorcycle quickshifter allow?", a: "Upshifts without using the clutch", w: ["Automatic downshifts only", "Instant engine start", "Adjustable seat height"] },
      { q: "Which engine has powered every Moto2 bike since 2019?", a: "A Triumph 765 cc three-cylinder", w: ["A Honda 600 cc four-cylinder", "A Ducati 1,000 cc V4", "A Yamaha 450 cc single"] }
    ]
  };

  const LEVEL_LABELS = { easy: "Easy", medium: "Medium", hard: "Hard" };

  /* ===== DOM ===== */
  const $ = (selector) => document.querySelector(selector);

  const screens = {
    start: $("#start-screen"),
    quiz: $("#quiz-screen"),
    result: $("#result-screen")
  };

  const nameInput = $("#player-name");
  const levelButtons = document.querySelectorAll(".level");
  const startBtn = $("#start-btn");
  const startHint = $("#start-hint");

  const questionCount = $("#question-count");
  const levelChip = $("#level-chip");
  const scoreLive = $("#score-live");
  const progressBar = document.querySelector(".progress");
  const progressFill = $("#progress-fill");
  const timerBox = $("#timer");
  const timerRing = $("#timer-ring");
  const timerText = $("#timer-text");
  const questionText = $("#question-text");
  const optionsBox = $("#options");
  const feedback = $("#feedback");
  const nextBtn = $("#next-btn");

  const resultPlayer = $("#result-player");
  const resultLevel = $("#result-level");
  const resultScore = $("#result-score");
  const resultPercent = $("#result-percent");
  const statCorrect = $("#stat-correct");
  const statIncorrect = $("#stat-incorrect");
  const statUnanswered = $("#stat-unanswered");
  const resultMessage = $("#result-message");
  const againBtn = $("#again-btn");
  const homeBtn = $("#home-btn");

  /* Timer ring geometry */
  const RING_LENGTH = 2 * Math.PI * 44;
  timerRing.style.strokeDasharray = RING_LENGTH.toFixed(2);

  /* ===== State ===== */
  let playerName = "";
  let difficulty = "";
  let questions = [];
  let currentIndex = 0;
  let score = 0;
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;
  let locked = false;      // true once the question is answered or time is up
  let timerId = null;
  let advanceId = null;
  let endTime = 0;

  /* ===== Helpers ===== */
  function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showScreen(name) {
    Object.keys(screens).forEach((key) => {
      screens[key].hidden = key !== name;
    });
    window.scrollTo(0, 0);
  }

  function buildQuestions(level) {
    return shuffle(QUESTION_BANK[level])
      .slice(0, TOTAL_QUESTIONS)
      .map((item) => {
        const options = shuffle([item.a, ...item.w]);
        return { text: item.q, options, correctIndex: options.indexOf(item.a) };
      });
  }

  /* ===== Start screen ===== */
  function updateStartState() {
    const hasName = nameInput.value.trim().length > 0;
    const hasLevel = difficulty !== "";
    startBtn.disabled = !(hasName && hasLevel);

    if (!hasName && !hasLevel) {
      startHint.textContent = "Enter your name and pick a difficulty to start.";
    } else if (!hasName) {
      startHint.textContent = "Enter your name to start.";
    } else if (!hasLevel) {
      startHint.textContent = "Pick a difficulty to start.";
    } else {
      startHint.textContent = "Ready when you are.";
    }
  }

  function selectLevel(level) {
    difficulty = level;
    levelButtons.forEach((btn) => {
      btn.setAttribute("aria-checked", String(btn.dataset.level === level));
    });
    updateStartState();
  }

  nameInput.addEventListener("input", updateStartState);
  nameInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !startBtn.disabled) startQuiz();
  });
  levelButtons.forEach((btn) => {
    btn.addEventListener("click", () => selectLevel(btn.dataset.level));
  });
  startBtn.addEventListener("click", () => {
    if (!startBtn.disabled) startQuiz();
  });

  /* ===== Quiz flow ===== */
  function startQuiz() {
    playerName = nameInput.value.trim();
    questions = buildQuestions(difficulty);
    currentIndex = 0;
    score = 0;
    correctCount = 0;
    incorrectCount = 0;
    unansweredCount = 0;

    levelChip.textContent = LEVEL_LABELS[difficulty];
    scoreLive.textContent = "0";
    showScreen("quiz");
    renderQuestion();
  }

  function renderQuestion() {
    const question = questions[currentIndex];
    locked = false;
    clearTimeout(advanceId);

    questionCount.textContent = `Question ${currentIndex + 1}/${questions.length}`;
    questionText.textContent = question.text;
    setProgress(currentIndex);

    feedback.textContent = "";
    feedback.className = "feedback";
    nextBtn.hidden = true;
    nextBtn.textContent =
      currentIndex === questions.length - 1 ? "See Results" : "Next Question";

    optionsBox.innerHTML = "";
    question.options.forEach((text, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option";
      button.dataset.index = String(index);

      const letter = document.createElement("span");
      letter.className = "option-letter";
      letter.textContent = LETTERS[index];

      const label = document.createElement("span");
      label.className = "option-text";
      label.textContent = text;

      const mark = document.createElement("span");
      mark.className = "option-mark";
      mark.setAttribute("aria-hidden", "true");

      button.append(letter, label, mark);
      button.addEventListener("click", () => selectAnswer(index));
      optionsBox.appendChild(button);
    });

    startTimer(); // fresh 10 seconds for every question
  }

  function setProgress(done) {
    const percent = (done / questions.length) * 100;
    progressFill.style.width = `${percent}%`;
    progressBar.setAttribute("aria-valuenow", String(done));
  }

  /* ===== Timer ===== */
  function renderTimer(msLeft) {
    const seconds = Math.ceil(msLeft / 1000);
    const used = 1 - msLeft / (TIME_PER_QUESTION * 1000);
    timerText.textContent = String(seconds);
    timerRing.style.strokeDashoffset = (RING_LENGTH * used).toFixed(2);
    timerBox.classList.toggle("warning", seconds <= 3 && msLeft > 0);
  }

  function startTimer() {
    stopTimer();
    timerBox.classList.remove("stopped", "warning");
    endTime = Date.now() + TIME_PER_QUESTION * 1000;
    renderTimer(TIME_PER_QUESTION * 1000);

    timerId = setInterval(() => {
      const msLeft = Math.max(0, endTime - Date.now());
      renderTimer(msLeft);
      if (msLeft <= 0) handleTimeout();
    }, 100);
  }

  function stopTimer() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  /* ===== Answering ===== */
  function revealCorrect() {
    const question = questions[currentIndex];
    const buttons = optionsBox.querySelectorAll(".option");
    buttons.forEach((btn, index) => {
      btn.disabled = true;
      const mark = btn.querySelector(".option-mark");
      if (index === question.correctIndex) {
        btn.classList.add("correct");
        mark.textContent = "✓";
      }
    });
    return buttons;
  }

  function selectAnswer(index) {
    if (locked) return; // no answers after time expires or after answering
    locked = true;
    stopTimer();
    timerBox.classList.remove("warning");
    timerBox.classList.add("stopped");

    const question = questions[currentIndex];
    const buttons = revealCorrect();
    const isCorrect = index === question.correctIndex;

    if (isCorrect) {
      score += 1;
      correctCount += 1;
      scoreLive.textContent = String(score);
      feedback.textContent = "Correct! +1 point";
      feedback.className = "feedback good";
    } else {
      incorrectCount += 1;
      const chosen = buttons[index];
      chosen.classList.add("wrong");
      chosen.querySelector(".option-mark").textContent = "✕";
      feedback.textContent = `Incorrect. The right answer is ${question.options[question.correctIndex]}.`;
      feedback.className = "feedback bad";
    }

    buttons.forEach((btn, i) => {
      if (i !== index && i !== question.correctIndex) btn.classList.add("dim");
    });

    finishQuestion();
  }

  function handleTimeout() {
    if (locked) return;
    locked = true;
    stopTimer();
    renderTimer(0);
    timerBox.classList.remove("warning");
    timerBox.classList.add("stopped");

    unansweredCount += 1; // 0 points, marked as unanswered

    const question = questions[currentIndex];
    const buttons = revealCorrect();
    buttons.forEach((btn, i) => {
      if (i !== question.correctIndex) btn.classList.add("dim");
    });

    feedback.textContent = `Time's up! The right answer is ${question.options[question.correctIndex]}.`;
    feedback.className = "feedback skip";

    finishQuestion();
    // move on automatically
    advanceId = setTimeout(nextQuestion, AUTO_ADVANCE_DELAY);
  }

  function finishQuestion() {
    setProgress(currentIndex + 1);
    nextBtn.hidden = false;
    nextBtn.focus({ preventScroll: true });
  }

  function nextQuestion() {
    clearTimeout(advanceId);
    if (currentIndex >= questions.length - 1) {
      showResults();
    } else {
      currentIndex += 1;
      renderQuestion();
    }
  }

  nextBtn.addEventListener("click", nextQuestion);

  // Keyboard shortcuts: 1-4 or A-D pick an answer
  document.addEventListener("keydown", (event) => {
    if (screens.quiz.hidden || locked) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const key = event.key.toUpperCase();
    let index = LETTERS.indexOf(key);
    if (index === -1 && ["1", "2", "3", "4"].includes(key)) index = Number(key) - 1;
    if (index > -1 && index < questions[currentIndex].options.length) {
      selectAnswer(index);
    }
  });

  /* ===== Results ===== */
  function getMessage(percent) {
    if (percent >= 90) return "Podium finish! You really know your bikes.";
    if (percent >= 70) return "Strong ride! Just a few corners left to master.";
    if (percent >= 50) return "Solid pace. A little more training and you'll fly.";
    if (percent >= 30) return "You're warming up. Take another lap and go faster.";
    return "Time for a tune-up. Hit Play Again and try another lap.";
  }

  function showResults() {
    stopTimer();
    clearTimeout(advanceId);

    const percent = Math.round((score / questions.length) * 100);

    resultPlayer.textContent = playerName;
    resultLevel.textContent = `${LEVEL_LABELS[difficulty]} level`;
    resultScore.textContent = String(score);
    resultPercent.textContent = `${percent}%`;
    statCorrect.textContent = String(correctCount);
    statIncorrect.textContent = String(incorrectCount);
    statUnanswered.textContent = String(unansweredCount);
    resultMessage.textContent = getMessage(percent);

    showScreen("result");
  }

  againBtn.addEventListener("click", startQuiz);

  homeBtn.addEventListener("click", () => {
    stopTimer();
    clearTimeout(advanceId);
    selectLevel("");
    updateStartState();
    showScreen("start");
    nameInput.focus();
  });

  /* ===== Init ===== */
  updateStartState();
})();