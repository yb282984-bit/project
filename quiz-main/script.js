(() => {
  const QUESTIONS = [
    {
      id: 1,
      question: "chnw esm bent si tayeb w foufa?",
      answers: [
        { text: "fatma", correct: false },
        { text: "mariem", correct: false },
        { text: "kenza", correct: true },
        { text: "kmar", correct: false },
      ],
    },
    {
      id: 2,
      question: "fi ena saison sbou3i ta7 m sta7",
      answers: [
        { text: "2005", correct: true },
        { text: "2006", correct: false },
        { text: "2007", correct: false },
        { text: "2008", correct: false },
        { text: "2009", correct: false },
      ],
    },
    {
      id: 3,
      question:
        "esm mokhrej eli 3mal filme eli mathel fih sbou3i awel mara?",
      answers: [
        { text: "ibde3 mobde3 bad3awi", correct: false },
        { text: "rayen benali", correct: false },
        { text: "kamel tweti", correct: false },
        { text: "mobde3 bedi3 bad3awi", correct: true },
      ],
    },
    {
      id: 4,
      question: "chnw esm weld okht janet ?",
      answers: [
        { text: "mehrez", correct: true },
        { text: "samir", correct: false },
        { text: "wesssim", correct: false },
        { text: "ghassen", correct: false },
      ],
    },
    {
      id: 5,
      question: "chnw esm se7ebet ameni eli dalsetelha bulletin",
    
      answers: [
        { text: "sonia", correct: false },
        { text: "aicha", correct: true },
        { text: "abir", correct: false },
        { text: "arij", correct: false },
      ],
    },
    {
      id: 6,
      question:
      "chnw khtaret ameni mawdhou3 falsfa",
      answers: [
        {
          text: "dawla",
          correct: true,
        },
        { text: "sa3ada", correct: false },
        { text: "iniya w ghyriya", correct: false },
      ],
    },
    {
      id: 7,
      question:
        "chnw esm om fadhila",
      answers: [
        { text: "sabi7a", correct: false },
        { text: "moufida", correct: false },
        { text: "badi3a",correct: true },
        { text: "lobna",correct:false},
      ],
    },
    {
      id: 8,
      question: "chnw esm 7amas eli chré boutique zeineb",
      answers: [
        { text: "slimen", correct: false },
        { text: "majdi", correct: true },
        { text: "amine", correct: false },
        { text: "hamza", correct: false },
      ],
    },
    {
      id: 9,
      question: "chnw esm el 3arafa eli jet l balas janet",
      answers: [
        { text: "diamonta", correct: true },
        { text: "francoise", correct: false },
        { text: "boukerchel", correct: false },
        { text: "3arbeya", correct: false },
      ],
    },
    {
      id: 10,
      question: "chesmou far sbou3i?",
      answers: [
        {
          text: "ja3",
          correct: true,
        },
        {
          text: "jou3a",
          correct: false,
        },
        { text: "ja3jouna", correct: false },
      ],
    },
    {
      id: 11,
      question: "win yoskn weld 3am chabrouch",
      answers: [
        { text: "uk", correct: false },
        { text: "chicago", correct: true },
        { text: "paris", correct: false },
        { text: "rome", correct: false },
      ],
    },
    {
      id: 12,
      question: "chnw el alwen eli dhen bihom sbou3i bit slimen",
      answers: [
        { text: "a7mer w rose", correct: false },
        { text: "asfer w akhdher", correct: false },
        { text: "marron w oranger ", correct: false },
        { text: "ahmer w asfer", correct: true },
      ],
    },
    {
      id: 13,
      question: "chnw esm khatibet slimen lewla",
      answers: [
        { text: "zeineb", correct: false },
        { text: "samia", correct: false },
        { text: "malika", correct: true },
        { text: "salima", correct: false },
      ],
    },
    {
      id: 14,
      question: "chnw esm femme de menage mta3 khawla",
      answers: [
        {
          text: "zouhour",
          correct: true,
        },
        { text: "kalthoum", correct: false },
        { text: "mimi", correct: false },
        { text: "zeineb", correct: false },
      ],
    },
    {
      id: 15,
      question:
        "cnw esm tbib eli 3ada 3la slimen?",
      answers: [
        { text: "dr aswed", correct: true },
        { text: "dr azre9", correct: false },
        { text: "dr louz ", correct: false },
        { text: "dr jwejem", correct: false },
      ],
    },
    {
      id: 16,
      question:
        "kalthoum 9adeh 3andha men sghir",
      answers: [
        { text: "6", correct: true },
        { text: "9", correct: false },
        { text: "5", correct: false },
        { text: "7", correct: false },
      ],
    },
    {
      id: 17,
      question:
        "Ameni bac chnw?",
      answers: [
        { text: "lettres", correct: true },
        { text: "info", correct: false },
        { text: "svt", correct: false },
        { text: "eco", correct: false },
      ],
    },
    {
      id: 18,
      question:
        "chkn 9al el azza 3la regime kromb",
      answers: [
        { text: "foufa", correct: true },
        { text: "zeineb", correct: false },
        { text:"fadhila", correct: false },
        { text: "janet", correct: false },
      ],
    },
  ];

  const el = {
    score: document.getElementById("score"),
    qIndex: document.getElementById("qIndex"),
    qTotal: document.getElementById("qTotal"),

    startScreen: document.getElementById("startScreen"),
    quizScreen: document.getElementById("quizScreen"),
    resultScreen: document.getElementById("resultScreen"),

    questionText: document.getElementById("questionText"),
    feedback: document.getElementById("feedback"),
    answers: document.getElementById("answers"),

    submitBtn: document.getElementById("submitBtn"),
    nextBtn: document.getElementById("nextBtn"),

    finalScore: document.getElementById("finalScore"),
    percent: document.getElementById("percent"),
    summary: document.getElementById("summary"),

    reviewBtn: document.getElementById("reviewBtn"),
    retakeBtn: document.getElementById("retakeBtn"),

    reviewScreen: document.getElementById("reviewScreen"),
    review: document.getElementById("review"),
  };

  let state;

  function buildState() {
    return {
      order: QUESTIONS.map((_, i) => i),
      current: 0,
      locked: false,
      selectedAnswerIndex: null,
      correctCount: 0,
      results: [],
    };
  }

  function shuffle(array) {
    const a = array.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function showScreen(which) {
    el.startScreen.classList.toggle("hidden", which !== "start");
    el.quizScreen.classList.toggle("hidden", which !== "quiz");
    el.resultScreen.classList.toggle("hidden", which !== "result");
  }

  function setFeedback(message, kind) {
    el.feedback.textContent = message;
    el.feedback.classList.remove("hidden", "good", "bad");
    if (kind) el.feedback.classList.add(kind);
  }

  function clearFeedback() {
    el.feedback.textContent = "";
    el.feedback.classList.add("hidden");
    el.feedback.classList.remove("good", "bad");
  }

  function renderAnswers(question) {
    el.answers.innerHTML = "";

    question.answers.forEach((ans, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "answer-btn";
      btn.textContent = ans.text;
      btn.dataset.index = String(idx);

      btn.addEventListener("click", () => {
        if (state.locked) return;

        state.selectedAnswerIndex = idx;
        for (const node of el.answers.querySelectorAll(".answer-btn")) {
          node.classList.remove("selected");
        }
        btn.classList.add("selected");
        el.submitBtn.disabled = false;
      });

      el.answers.appendChild(btn);
    });
  }

  function renderQuestion() {
    const q = QUESTIONS[state.order[state.current]];
    el.questionText.textContent = q.question;

    el.qIndex.textContent = String(state.current + 1);
    el.qTotal.textContent = String(QUESTIONS.length);

    clearFeedback();
    state.locked = false;
    state.selectedAnswerIndex = null;

    el.submitBtn.disabled = true;
    el.nextBtn.disabled = true;

    el.reviewScreen.classList.add("hidden");
    renderAnswers(q);
  }

  function getCurrentQuestion() {
    return QUESTIONS[state.order[state.current]];
  }

  function gradeAndLock() {
    const q = getCurrentQuestion();
    const selectedIdx = state.selectedAnswerIndex;
    if (selectedIdx == null) return;

    const selected = q.answers[selectedIdx];
    const correct = q.answers.find((a) => a.correct);

    const isCorrect = !!selected.correct;
    if (isCorrect) state.correctCount += 1;

    state.results.push({
      questionId: q.id,
      question: q.question,
      selectedText: selected.text,
      correctText: correct.text,
      isCorrect,
    });

    el.score.textContent = String(state.correctCount);

    if (isCorrect) setFeedback("Correct! ✅", "good");
    else setFeedback("Wrong. Correct answer: " + correct.text, "bad");

    const nodes = [...el.answers.querySelectorAll(".answer-btn")];
    nodes.forEach((node) => {
      const idx = Number(node.dataset.index);
      const ans = q.answers[idx];

      node.classList.remove("selected");
      if (ans.correct) node.classList.add("correct");
      if (idx === selectedIdx && !ans.correct) node.classList.add("wrong");
    });

    state.locked = true;
    el.submitBtn.disabled = true;
    el.nextBtn.disabled = false;
  }

  function escapeHtml(str) {
    const s = String(str);
    return s
      .replaceAll("&", "&amp;")
      .replaceAll("<", "<")
      .replaceAll(">", ">")
      .replaceAll('"', '"')
      .replaceAll("'", "&#039;");
  }

  function renderSummary() {
    const total = QUESTIONS.length;
    const percent = Math.round((state.correctCount / total) * 100);

    el.finalScore.textContent = String(state.correctCount);
    el.percent.textContent = String(percent);

    el.summary.innerHTML = state.results
      .map((r, i) => {
        const status = r.isCorrect ? "Correct" : "Incorrect";
        const statusColor = r.isCorrect ? "good" : "bad";
        const correctLine = r.isCorrect
          ? ""
          : '<div class="a">Correct answer: ' +
            escapeHtml(r.correctText) +
            "</div>";

        return `
          <div class="summary-item">
            <div class="q">${i + 1}. ${escapeHtml(r.question)}</div>
            <div class="a ${statusColor}"><strong>${status}</strong></div>
            <div class="a">Your answer: ${escapeHtml(r.selectedText)}</div>
            ${correctLine}
          </div>
        `;
      })
      .join("");
  }

  function renderReview() {
    el.review.innerHTML = el.summary.innerHTML;
  }

  document.getElementById("startBtn").addEventListener("click", () => {
    state = buildState();
    state.order = shuffle(state.order);

    el.score.textContent = "0";
    el.qIndex.textContent = "1";
    el.textContent = String(QUESTIONS.length);

    state.results = [];
    showScreen("quiz");
    renderQuestion();
  });

  el.submitBtn.addEventListener("click", gradeAndLock);

  el.nextBtn.addEventListener("click", () => {
    if (state.current < QUESTIONS.length - 1) {
      state.current += 1;
      renderQuestion();
      return;
    }

    showScreen("result");
    el.reviewScreen.classList.add("hidden");
    renderSummary();
    el.review.innerHTML = "";
  });

  el.reviewBtn.addEventListener("click", () => {
    renderReview();
    el.reviewScreen.classList.remove("hidden");
  });

  el.retakeBtn.addEventListener("click", () => {
    showScreen("start");
    el.reviewScreen.classList.add("hidden");
    el.summary.innerHTML = "";
    el.review.innerHTML = "";
  });

  state = buildState();
  el.qTotal.textContent = String(QUESTIONS.length);
  showScreen("start");
})();
