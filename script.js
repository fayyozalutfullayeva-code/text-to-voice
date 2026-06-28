const recipes = [
  {
    icon: "🍜",
    name: "Osh (Palov)",
    time: "60 minut",
    steps: [
      "Guruchni yuving va 30 daqiqa suvda qoldiring.",
      "Piyoz va sabzini mayda to'g'rang.",
      "Qozonda moy qizdiring, piyozni oltin rangga qovuring.",
      "Go'sht qo'shing, qizarib chiqquncha qovuring.",
      "Sabzi va ziravorlarni soling, 5 daqiqa qovuring.",
      "Iliq suv qo'shing va 20 daqiqa damlab qo'ying.",
      "Guruchni ustiga soling, past olovda 25 daqiqa pishiring.",
    ],
  },
  {
    icon: "🥗",
    name: "Salat Olivier",
    time: "25 minut",
    steps: [
      "Kartoshka, sabzi va tuxumni qaynatib oling.",
      "Hammasi sovigach mayda kubiklarga to'g'rang.",
      "Kolbasa yoki go'shtni ham kubik qiling.",
      "Konserva nuxat va tuzlangan bodringni qo'shing.",
      "Mayonez solib, aralashtirib, sovutib bering.",
    ],
  },
  {
    icon: "🍖",
    name: "Tandir kabob",
    time: "90 minut",
    steps: [
      "Go'shtni katta bo'laklarga kesing.",
      "Piyoz, zira, qalampir va tuz aralashtirib marinada qiling.",
      "Go'shtni marinadga 1 soat qoldiring.",
      "Shampurga o'tkazing va cho'g'da pishiring.",
      "Har tomonini 10-15 daqiqadan qovuring.",
      "Piyoz va ko'k bilan birga bering.",
    ],
  },
  {
    icon: "🥘",
    name: "Lag'mon",
    time: "50 minut",
    steps: [
      "Undan qo'lda yoki mashina bilan uzun qilib lag'mon tayyorlang.",
      "Go'sht, piyoz, pomidor va qalampirni qovuring.",
      "Sho'rva qo'shing va 20 daqiqa qaynating.",
      "Lag'monni alohida qaynatib oling.",
      "Lagandagi lag'mon ustiga sho'rva soling.",
    ],
  },
  {
    icon: "🫓",
    name: "Non (Tandirda)",
    time: "40 minut",
    steps: [
      "Un, suv, tuz va achitqi aralashtirib xamir yoging.",
      "Xamirni 20 daqiqa damlab qo'ying.",
      "Yumaloq shaklga keltiring va o'rtasini bosib chiziq chizing.",
      "Tandirni qizdiring va nonni devorga yopishtirib pishiring.",
      "15-20 daqiqadan so'ng noni oling.",
    ],
  },
];


let activeIdx = null;


const recipeListEl = document.getElementById("recipeList");
const stepsBoxEl   = document.getElementById("stepsBox");
const ttsTextEl    = document.getElementById("ttsText");
const ttsVoiceEl   = document.getElementById("ttsVoice");
const fillBtn      = document.getElementById("fillBtn");
const speakBtn     = document.getElementById("speakBtn");


function renderList() {
  recipeListEl.innerHTML = recipes
    .map(
      (r, i) => `
      <div class="recipe-item${activeIdx === i ? " active" : ""}" data-idx="${i}">
        <div class="recipe-icon">${r.icon}</div>
        <div>
          <div class="recipe-name">${r.name}</div>
          <div class="recipe-time">⏱ ${r.time}</div>
        </div>
      </div>
    `
    )
    .join("");

  recipeListEl.querySelectorAll(".recipe-item").forEach((el) => {
    el.addEventListener("click", () => selectRecipe(Number(el.dataset.idx)));
  });
}


function selectRecipe(i) {
  activeIdx = i;
  const r = recipes[i];

  renderList();

  stepsBoxEl.innerHTML = `
    <div class="steps-title">
      <span>${r.icon}</span> ${r.name}
    </div>
    <ul class="steps-list">
      ${r.steps
        .map(
          (s, n) => `
        <li>
          <span class="step-num">${n + 1}.</span>
          <span>${s}</span>
        </li>`
        )
        .join("")}
    </ul>
  `;
}

fillBtn.addEventListener("click", () => {
  if (activeIdx === null) return;
  const r = recipes[activeIdx];
  const text =
    r.name +
    ":\n" +
    r.steps.map((s, i) => i + 1 + ". " + s).join("\n");
  ttsTextEl.value = text;
});


function loadVoices() {
  const voices = speechSynthesis.getVoices();
  ttsVoiceEl.innerHTML = voices.length
    ? voices
        .map(
          (v) =>
            `<option value="${v.name}">${v.name} (${v.lang})</option>`
        )
        .join("")
    : '<option>Microsoft David - English (United States) (en-US)</option>';
}

if ("speechSynthesis" in window) {
  speechSynthesis.onvoiceschanged = loadVoices;
  loadVoices();
}

speakBtn.addEventListener("click", () => {
  const text = ttsTextEl.value.trim();
  if (!text) {
    ttsTextEl.focus();
    return;
  }
  if (!("speechSynthesis" in window)) return;

  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  const voices = speechSynthesis.getVoices();
  const selected = voices.find((v) => v.name === ttsVoiceEl.value);
  if (selected) utterance.voice = selected;

  speechSynthesis.speak(utterance);
});

renderList();