let words = [
  "everyone's",
  "art's",
  "humanity's",
  "artist's",
  "my",
  "life's",
  "people's",
  "society's",
  "culture's",
  "public's",
  "the world's",
  "all our",
  "anyone",
  "our",
  "enjoyment's",
  "creativity's",
  "each other's",
  "education's",
  "expression's",
  "community's",
  "our sanity's",
  "engagement's",
  "communication's",
  "perspective's",
  "aesthetic's",
  "the soul's",
  "goodness",
  "fucksake",
  "being alive's",
  "break the norm's",
  "peace's",
  "Progeny",
  "the dollar's (sadly)",
  "the devil's"
];

let mainEl, pEl;
let span1, wordWrap, sizerWord, oldWord, newWord, span3;

let currentWord = "________";
let targetWord = "________";
let animating = false;
let animationStart = 0;
let animationDuration = 750;

function setup() {
  noCanvas();
  buildLayout();
  setSizerWord(currentWord);
  setInterval(changeWord, 1800);
}

function draw() {
  if (!animating) return;

  let elapsed = millis() - animationStart;
  let t = constrain(elapsed / animationDuration, 0, 1);
  let e = easeOutBack(t);

  oldWord.style("transform", `translateY(${e * 100}%)`);
  oldWord.style("opacity", `${1 - t}`);

  newWord.style("transform", `translateY(${-100 + e * 100}%)`);
  newWord.style("opacity", `${t}`);

  if (t >= 1) {
    finishTransition();
  }
}

function buildLayout() {
  mainEl = createElement("main");
  mainEl.parent(document.body);

  pEl = createP("");
  pEl.parent(mainEl);

  span1 = createSpan("Art for");
  span1.addClass("static-word");
  span1.parent(pEl);

  wordWrap = createSpan("");
  wordWrap.addClass("word-wrap");
  wordWrap.parent(pEl);

  sizerWord = createSpan(currentWord);
  sizerWord.addClass("sizer-word");
  sizerWord.parent(wordWrap);

  oldWord = createSpan(currentWord);
  oldWord.addClass("swap-word current");
  oldWord.parent(wordWrap);

  newWord = createSpan("");
  newWord.addClass("swap-word incoming");
  newWord.parent(wordWrap);

  span3 = createSpan("sake");
  span3.addClass("static-word");
  span3.parent(pEl);
}

function changeWord() {
  if (animating) return;

  let next = random(words);

  while (next === currentWord && words.length > 1) {
    next = random(words);
  }

  targetWord = next;
  startTransition();
}

function startTransition() {
  animating = true;
  animationStart = millis();

  oldWord.html(currentWord);
  newWord.html(targetWord);

  // Reserve enough inline space for the longer of the two words
  let longest =
    currentWord.length >= targetWord.length ? currentWord : targetWord;
  setSizerWord(longest);

  oldWord.style("transform", "translateY(0%)");
  oldWord.style("opacity", "1");

  newWord.style("transform", "translateY(-100%)");
  newWord.style("opacity", "0");
}

function finishTransition() {
  currentWord = targetWord;
  animating = false;

  oldWord.html(currentWord);
  newWord.html("");

  setSizerWord(currentWord);

  oldWord.style("transform", "translateY(0%)");
  oldWord.style("opacity", "1");

  newWord.style("transform", "translateY(-100%)");
  newWord.style("opacity", "0");
}

function setSizerWord(word) {
  sizerWord.html(word + "\u00A0");
}

function easeOutBack(x) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * pow(x - 1, 3) + c1 * pow(x - 1, 2);
}