(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const pool = [
    ["🍎", "apple"],
    ["🍌", "banana"],
    ["🍇", "grapes"],
    ["🍉", "watermelon"],
    ["🍓", "strawberry"],
    ["🍒", "cherries"],
    ["🍍", "pineapple"],
    ["🥝", "kiwi"],
    ["🥑", "avocado"],
    ["🥕", "carrot"],
    ["🌽", "corn"],
    ["🍕", "pizza"],
    ["🍔", "burger"],
    ["🍟", "fries"],
    ["🌭", "hot dog"],
    ["🍿", "popcorn"],
    ["🍩", "donut"],
    ["🍪", "cookie"],
    ["🎂", "cake"],
    ["🍫", "chocolate"],
    ["🍦", "ice cream"],
    ["🥨", "pretzel"],
    ["🧀", "cheese"],
    ["🥚", "egg"],
    ["🍞", "bread"],
    ["🍚", "rice"],
    ["🍜", "noodles"],
    ["🍣", "sushi"],
    ["☕", "coffee"],
    ["🧃", "juice"],
    ["⚽", "football"],
    ["🏀", "basketball"],
    ["🏈", "american football"],
    ["⚾", "baseball"],
    ["🎾", "tennis ball"],
    ["🏐", "volleyball"],
    ["🎱", "billiards"],
    ["🏓", "ping pong"],
    ["🏸", "badminton"],
    ["🥊", "boxing glove"],
    ["🥋", "martial arts uniform"],
    ["🏆", "trophy"],
    ["🥇", "gold medal"],
    ["🎯", "target"],
    ["🎮", "game controller"],
    ["🧩", "puzzle"],
    ["♟️", "chess pawn"],
    ["🎲", "dice"],
    ["🪁", "kite"],
    ["🎸", "guitar"],
    ["🎹", "piano"],
    ["🥁", "drum"],
    ["🎺", "trumpet"],
    ["🎻", "violin"],
    ["🎧", "headphones"],
    ["🎤", "microphone"],
    ["📷", "camera"],
    ["🎬", "clapperboard"],
    ["🚗", "car"],
    ["🚕", "taxi"],
    ["🚌", "bus"],
    ["🚎", "trolleybus"],
    ["🏎️", "race car"],
    ["🚓", "police car"],
    ["🚑", "ambulance"],
    ["🚒", "fire engine"],
    ["🚲", "bicycle"],
    ["🛵", "scooter"],
    ["🏍️", "motorcycle"],
    ["🚂", "train"],
    ["🚄", "high speed train"],
    ["✈️", "airplane"],
    ["🚁", "helicopter"],
    ["🚀", "rocket"],
    ["⛵", "sailboat"],
    ["🚢", "ship"],
    ["🚜", "tractor"],
    ["🛺", "auto rickshaw"],
    ["🚦", "traffic light"],
    ["⛽", "fuel pump"],
    ["⌚", "watch"],
    ["📱", "phone"],
    ["💻", "laptop"],
    ["⌨️", "keyboard"],
    ["🖥️", "desktop computer"],
    ["🖨️", "printer"],
    ["🖱️", "computer mouse"],
    ["💡", "light bulb"],
    ["🔦", "flashlight"],
    ["📺", "television"],
    ["📻", "radio"],
    ["📷", "camera"],
    ["🔋", "battery"],
    ["🔌", "plug"],
    ["🧲", "magnet"],
    ["⚙️", "gear"],
    ["🔧", "wrench"],
    ["🔨", "hammer"],
    ["🪛", "screwdriver"],
    ["🪚", "saw"],
    ["🧰", "toolbox"],
    ["🪜", "ladder"],
    ["🔑", "key"],
    ["🔒", "lock"],
    ["🧯", "fire extinguisher"],
    ["🪞", "mirror"],
    ["🧸", "teddy bear"],
    ["🪑", "chair"],
    ["🛏️", "bed"],
    ["🚪", "door"],
    ["🪟", "window"],
    ["🕯️", "candle"],
    ["🧹", "broom"],
    ["🧺", "basket"],
    ["🧼", "soap"],
    ["🪥", "toothbrush"],
    ["🧻", "toilet paper"],
    ["📚", "books"],
    ["📖", "book"],
    ["✏️", "pencil"],
    ["🖊️", "pen"],
    ["🖍️", "crayon"],
    ["📏", "ruler"],
    ["✂️", "scissors"],
    ["📎", "paperclip"],
    ["📌", "pushpin"],
    ["📦", "package"],
    ["✉️", "envelope"],
    ["📅", "calendar"],
    ["🗓️", "date calendar"],
    ["🗝️", "old key"],
    ["💰", "money bag"],
    ["💎", "gem"],
    ["🪙", "coin"],
    ["💳", "credit card"],
    ["🧾", "receipt"],
    ["🎁", "gift"],
    ["🎈", "balloon"],
    ["🔍", "magnifying glass"],
    ["🧭", "compass"],
    ["⏰", "alarm clock"],
    ["⌛", "hourglass"],
    ["🏠", "house"],
    ["🏰", "castle"],
    ["⛺", "tent"],
    ["🗽", "statue of liberty"],
    ["👓", "glasses"],
    ["🕶️", "sunglasses"],
    ["👑", "crown"],
    ["🎩", "top hat"],
    ["🧢", "cap"],
    ["👒", "hat"],
    ["👟", "sneaker"],
    ["👞", "shoe"],
    ["🥾", "boot"],
    ["🧦", "socks"],
    ["🧤", "gloves"],
    ["🧣", "scarf"],
    ["👕", "shirt"],
    ["👖", "jeans"],
    ["🧥", "coat"],
    ["🎒", "backpack"],
    ["👜", "handbag"],
    ["💍", "ring"],
    ["💄", "lipstick"],
    ["🪭", "fan"],
    ["🧴", "lotion bottle"],
    ["🩺", "stethoscope"],
    ["💊", "pill"],
    ["🩹", "bandage"],
    ["🔬", "microscope"],
    ["🔭", "telescope"],
    ["🧪", "test tube"],
    ["🛡️", "shield"],
    ["⚔️", "crossed swords"],
  ];
  const uniquePool = [...new Map(pool.map((x) => [x[1], x])).values()];
  const levels = { easy: 6, medium: 9, hard: 13, expert: 17 };
  let level = "easy",
    players = [],
    seconds = 15,
    round = 1,
    timerId = null,
    original = [],
    missing = null,
    lastSet = [],
    practiceReplay = false;
  let phase = "setup";
  function shuffle(a) {
    const b = [...a];
    for (let i = b.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [b[i], b[j]] = [b[j], b[i]];
    }
    return b;
  }
  function chooseSet() {
    let chosen;
    do {
      chosen = shuffle(uniquePool).slice(0, levels[level]);
    } while (lastSet.length && chosen.some((x) => lastSet.includes(x[1])));
    lastSet = chosen.map((x) => x[1]);
    return chosen;
  }
  function show(id) {
    ["setup", "game", "result"].forEach((x) =>
      $(x).classList.toggle("hidden", x !== id),
    );
  }
  function renderEmojis(items) {
    const cloud = $("emojiCloud");
    cloud.innerHTML = "";
    shuffle(items).forEach((item, i) => {
      const el = document.createElement("span");
      el.className = "emoji-item";
      el.textContent = item[0];
      el.title = item[1];
      el.setAttribute("aria-label", item[1]);
      el.style.setProperty(
        "--rot",
        `${Math.round(Math.random() * 20 - 10)}deg`,
      );
      el.style.animationDelay = `${i * 18}ms`;
      cloud.appendChild(el);
    });
  }
  function readPlayers() {
    return [...document.querySelectorAll(".player-name")].map(
      (el, i) => el.value.trim() || `Player ${i + 1}`,
    );
  }
  function startRound(reuse = false) {
    clearInterval(timerId);
    if (!reuse) {
      original = chooseSet();
      missing = original[Math.floor(Math.random() * original.length)];
      practiceReplay = false;
    } else {
      practiceReplay = true;
    }
    renderEmojis(original);
    phase = "memorize";
    show("game");
    $("playerLabel").textContent = "SPY VISION";
    $("round").textContent = round;
    $("playerCount").textContent = players.length;
    $("phaseTitle").textContent = "Memorize the scene";
    $("phaseText").textContent = "Remember every object.";
    $("phaseNote").textContent = "";
    $("answerArea").classList.add("hidden");
    $("timerWrap").classList.remove("hidden");
    $("timer").textContent = seconds;
    $("timerBar").style.width = "100%";
    runTimer(seconds, () => {
      renderEmojis(original.filter((x) => x !== missing));
      phase = "answer";
      $("phaseTitle").textContent = "One object is missing";
      $("phaseText").textContent = "Pass the device. Every agent must answer.";
      $("phaseNote").textContent = "";
      $("timerWrap").classList.add("hidden");
      buildAnswerCards();
      $("answerArea").classList.remove("hidden");
    });
  }
  function runTimer(total, done) {
    let left = total;
    $("timer").textContent = left;
    $("timerBar").style.width = "100%";
    timerId = setInterval(() => {
      left--;
      $("timer").textContent = left;
      $("timerBar").style.width = `${Math.max(0, (left / total) * 100)}%`;
      if (left <= 0) {
        clearInterval(timerId);
        done();
      }
    }, 1000);
  }
  function buildAnswerCards() {
    const grid = $("answerGrid");
    grid.innerHTML = "";
    players.forEach((p, i) => {
      const card = document.createElement("div");
      card.className = "answer-card";
      const label = document.createElement("label");
      label.textContent = `${i + 1}. ${p.name}`;
      label.htmlFor = `answer-${i}`;
      const input = document.createElement("input");
      input.id = `answer-${i}`;
      input.className = "player-answer";
      input.placeholder = "Object name or emoji";
      input.autocomplete = "off";
      input.dataset.player = i;
      input.addEventListener("input", updateAnswerStatus);
      card.append(label, input);
      grid.append(card);
    });
    updateAnswerStatus();
  }
  function updateAnswerStatus() {
    const filled = [...document.querySelectorAll(".player-answer")].filter(
      (x) => x.value.trim(),
    ).length;
    $("answerStatus").textContent = `${filled} of ${players.length} submitted`;
    $("submitAllBtn").disabled = filled !== players.length;
  }
  function normalize(s) {
    return s
      .toLocaleLowerCase()
      .trim()
      .replace(/[^\p{L}\p{N}]/gu, "");
  }
  function isCorrect(value) {
    const v = value.trim();
    if (v === missing[0]) return true;
    const a = normalize(v),
      name = normalize(missing[1]),
      emoji = normalize(missing[0]);
    return a === name || a === emoji;
  }
  function submitAll() {
    if (phase !== "answer") return;
    const inputs = [...document.querySelectorAll(".player-answer")];
    if (inputs.some((x) => !x.value.trim())) return;
    phase = "result";
    players.forEach((p, i) => {
      const answer = inputs[i].value.trim();
      const correct = isCorrect(answer);
      const gained = correct ? (practiceReplay ? 0 : 100) : 0;
      if (correct && !practiceReplay) p.score += gained;
      p.lastAnswer = answer;
      p.correct = correct;
      p.gained = gained;
    });
    showResults();
  }
  function showResults() {
    const rows = $("scoreRows");
    rows.innerHTML = "";
    players.forEach((p, i) => {
      const tr = document.createElement("tr");
      const name = document.createElement("td");
      name.textContent = p.name;
      const answer = document.createElement("td");
      answer.textContent = p.lastAnswer;
      const result = document.createElement("td");
      result.textContent = p.correct ? "✓ Correct" : "✕ Missed";
      result.className = p.correct ? "correct-tag" : "wrong-tag";
      const points = document.createElement("td");
      points.textContent = p.gained
        ? `+${p.gained}`
        : p.correct
          ? "Practice"
          : "0";
      tr.append(name, answer, result, points);
      rows.append(tr);
    });
    $("resultDetail").textContent =
      `Missing object: ${missing[0]} ${missing[1]}` +
      (practiceReplay ? " · Practice replay — no points awarded" : "");
    const sorted = [...players].sort((a, b) => b.score - a.score);
    $("leaderboard").textContent =
      "Leaderboard: " +
      sorted.map((p, i) => `${i + 1}. ${p.name} (${p.score})`).join("  ·  ");
    $("nextBtn").textContent = "Next round →";
    show("result");
  }
  function addPlayerInput(value = "") {
    const list = $("playersList");
    if (list.children.length >= 8) return;
    const index = list.children.length + 1;
    const row = document.createElement("div");
    row.className = "player-input-row";
    const input = document.createElement("input");
    input.className = "player-name";
    input.maxLength = 22;
    input.placeholder = `Player ${index} name`;
    input.value = value;
    input.setAttribute("aria-label", `Player ${index} name`);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-player";
    remove.textContent = "×";
    remove.setAttribute("aria-label", "Remove player");
    remove.addEventListener("click", () => {
      row.remove();
      refreshPlayerRows();
    });
    row.append(input, remove);
    list.append(row);
    refreshPlayerRows();
    input.focus();
  }
  function refreshPlayerRows() {
    const rows = [...$("playersList").children];
    rows.forEach((row, i) => {
      row.querySelector("input").placeholder = `Player ${i + 1} name`;
      row
        .querySelector("input")
        .setAttribute("aria-label", `Player ${i + 1} name`);
      row.querySelector("button").disabled = rows.length === 1;
    });
    $("addPlayer").disabled = rows.length >= 8;
    $("addPlayer").textContent =
      rows.length >= 8 ? "Maximum 8 players" : "＋ Add player";
  }
  $("addPlayer").addEventListener("click", () => addPlayerInput());
  $("difficulty").addEventListener("click", (e) => {
    const btn = e.target.closest(".diff");
    if (!btn) return;
    level = btn.dataset.level;
    document
      .querySelectorAll(".diff")
      .forEach((x) => x.classList.toggle("active", x === btn));
  });
  $("startBtn").addEventListener("click", () => {
    const names = readPlayers();
    const seen = new Set();
    players = names.map((name, i) => {
      let unique = name;
      let n = 2;
      while (seen.has(unique.toLowerCase())) unique = `${name} (${n++})`;
      seen.add(unique.toLowerCase());
      return {
        name: unique,
        score: 0,
        lastAnswer: "",
        correct: false,
        gained: 0,
      };
    });
    seconds = Number($("timeSelect").value);
    round = 1;
    lastSet = [];
    startRound();
  });
  $("submitAllBtn").addEventListener("click", submitAll);
  $("nextBtn").addEventListener("click", () => {
    round++;
    startRound();
  });
  $("replayBtn").addEventListener("click", () => startRound(true));
  $("homeBtn").addEventListener("click", () => {
    clearInterval(timerId);
    show("setup");
  });
  refreshPlayerRows();
})();
