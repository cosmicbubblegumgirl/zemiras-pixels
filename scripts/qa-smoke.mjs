import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const read = (name) => readFileSync(join(root, name), "utf8");
const html = read("index.html");
const appSource = read("app.js");
const manifest = JSON.parse(read("manifest.webmanifest"));
const serviceWorker = read("sw.js");

const requiredAssets = [
  "assets/zemira-logo.png",
  "assets/zemira-leaf-adventure.png"
];

for (const asset of requiredAssets) {
  if (!html.includes(asset) && !manifest.icons.some((icon) => icon.src === asset) && !serviceWorker.includes(asset)) {
    throw new Error(`Missing reference to ${asset}`);
  }
  if (!existsSync(join(root, asset))) {
    throw new Error(`Missing asset file ${asset}`);
  }
}

const searchableFiles = [html, read("styles.css"), appSource, JSON.stringify(manifest), serviceWorker];
if (searchableFiles.some((content) => content.includes("zemira-whimsy-portrait"))) {
  throw new Error("Removed portrait version is still referenced by the app");
}

class TokenList {
  constructor() {
    this.tokens = new Set();
  }

  add(...tokens) {
    tokens.forEach((token) => this.tokens.add(token));
  }

  remove(...tokens) {
    tokens.forEach((token) => this.tokens.delete(token));
  }

  toggle(token, force) {
    const shouldAdd = force ?? !this.tokens.has(token);
    if (shouldAdd) this.tokens.add(token);
    else this.tokens.delete(token);
    return shouldAdd;
  }

  contains(token) {
    return this.tokens.has(token);
  }

  toString() {
    return [...this.tokens].join(" ");
  }
}

class ElementMock {
  constructor(tagName = "div", id = "") {
    this.tagName = tagName.toUpperCase();
    this.id = id;
    this.children = [];
    this.dataset = {};
    this.style = { setProperty(name, value) { this[name] = value; } };
    this.events = new Map();
    this.classList = new TokenList();
    this.attributes = new Map();
    this.value = "";
    this.disabled = false;
    this.width = tagName === "canvas" ? 540 : 320;
    this.height = tagName === "canvas" ? 300 : 240;
    this._textContent = "";
    this._innerHTML = "";
  }

  set textContent(value) {
    this._textContent = String(value ?? "");
  }

  get textContent() {
    return this._textContent;
  }

  set innerHTML(value) {
    this._innerHTML = String(value ?? "");
    this.children = [];
  }

  get innerHTML() {
    return this._innerHTML;
  }

  setAttribute(name, value) {
    this.attributes.set(name, String(value));
    if (name.startsWith("data-")) {
      const key = name.slice(5).replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
      this.dataset[key] = String(value);
    }
  }

  append(...nodes) {
    for (const node of nodes.flat()) {
      if (!node) continue;
      if (node.isFragment) this.children.push(...node.children);
      else this.children.push(node);
    }
  }

  appendChild(node) {
    this.append(node);
    return node;
  }

  replaceChildren(...nodes) {
    this.children = [];
    this.append(...nodes);
  }

  addEventListener(type, handler) {
    const handlers = this.events.get(type) || [];
    handlers.push(handler);
    this.events.set(type, handlers);
  }

  click() {
    const event = {
      target: this,
      currentTarget: this,
      preventDefault() {},
      closest: (selector) => this.closest(selector)
    };
    for (const handler of this.events.get("click") || []) handler(event);
  }

  dispatch(type, event = {}) {
    const merged = { target: this, currentTarget: this, preventDefault() {}, ...event };
    for (const handler of this.events.get(type) || []) handler(merged);
  }

  closest(selector) {
    if (selector === "[data-game-id]" && this.dataset.gameId) return this;
    if (selector === "[data-spotlight-start]" && this.dataset.spotlightStart) return this;
    if (selector === "[data-category]" && this.dataset.category) return this;
    if (selector === "[data-tutorial-id]" && this.dataset.tutorialId) return this;
    if (selector === "[data-guide-tutorial]" && this.dataset.guideTutorial) return this;
    if (selector === "[data-tool]" && this.dataset.tool) return this;
    if (selector === "[data-stem-id]" && this.dataset.stemId) return this;
    return null;
  }

  querySelectorAll(selector) {
    const matches = [];
    const walk = (node) => {
      if (selector === ".answer-tile" && node.classList?.contains("answer-tile")) matches.push(node);
      for (const child of node.children || []) walk(child);
    };
    walk(this);
    return matches;
  }

  getBoundingClientRect() {
    return { left: 0, top: 0, width: this.width || 320, height: this.height || 240 };
  }

  getContext() {
    const noop = () => {};
    return {
      clearRect: noop,
      fillRect: noop,
      strokeRect: noop,
      beginPath: noop,
      moveTo: noop,
      lineTo: noop,
      arc: noop,
      fill: noop,
      stroke: noop,
      save: noop,
      restore: noop,
      translate: noop,
      rotate: noop,
      scale: noop,
      fillText: noop,
      strokeText: noop,
      setLineDash: noop,
      closePath: noop,
      quadraticCurveTo: noop,
      bezierCurveTo: noop,
      rect: noop,
      measureText: (text) => ({ width: String(text).length * 8 })
    };
  }

  setPointerCapture() {}

  focus() {}

  scrollIntoView() {}
}

const ids = [...html.matchAll(/id="([^"]+)"/g)].map((match) => match[1]);
const elements = new Map(ids.map((id) => [id, new ElementMock(id.endsWith("Canvas") ? "canvas" : "div", id)]));
const modes = ["letters", "numbers", "colors", "story", "feelings", "calm"].map((mode) => {
  const button = new ElementMock("button");
  button.dataset.mode = mode;
  button.classList.add("mode-button");
  return button;
});

const documentMock = {
  querySelector(selector) {
    if (!selector.startsWith("#")) return null;
    const id = selector.slice(1);
    if (!elements.has(id)) elements.set(id, new ElementMock("div", id));
    return elements.get(id);
  },
  querySelectorAll(selector) {
    return selector === ".mode-button" ? modes : [];
  },
  createElement(tagName) {
    return new ElementMock(tagName);
  },
  createDocumentFragment() {
    const fragment = new ElementMock("fragment");
    fragment.isFragment = true;
    return fragment;
  }
};

const storage = new Map();
const localStorageMock = {
  getItem(key) {
    return storage.has(key) ? storage.get(key) : null;
  },
  setItem(key, value) {
    storage.set(key, String(value));
  },
  removeItem(key) {
    storage.delete(key);
  }
};

const context = {
  console,
  document: documentMock,
  localStorage: localStorageMock,
  location: { protocol: "file:" },
  navigator: {},
  window: {
    addEventListener() {},
    clearInterval() {},
    confirm: () => true,
    crypto: undefined,
    localStorage: localStorageMock,
    print() {},
    requestAnimationFrame() {},
    setInterval: () => 1,
    setTimeout() {},
    speechSynthesis: { cancel() {}, speak() {} }
  },
  AudioContext: undefined,
  Math,
  setInterval: () => 1,
  clearInterval() {},
  setTimeout() {}
};
context.globalThis = context;

const instrumented = appSource.replace(
  /\ninit\(\);\s*$/,
  "\nglobalThis.__qaCounts = { games: gameLibrary.length, printables: printableCards.length, tutorials: drawingTutorials.length, stems: stemActivities.length };\nglobalThis.__initPromise = init();\n"
);

vm.runInNewContext(instrumented, context, { filename: "app.js" });
await context.__initPromise;

const expect = (condition, message) => {
  if (!condition) throw new Error(message);
};

expect(context.__qaCounts.games === 100, `Expected 100 games, got ${context.__qaCounts.games}`);
expect(context.__qaCounts.printables === 500, `Expected 500 printables, got ${context.__qaCounts.printables}`);
expect(context.__qaCounts.tutorials === 60, `Expected 60 tutorials, got ${context.__qaCounts.tutorials}`);
expect(context.__qaCounts.stems === 100, `Expected 100 STEM activities, got ${context.__qaCounts.stems}`);

expect(elements.get("gameBoard").children.length > 0, "Quest board did not render answers");
expect(elements.get("quickCards").children.length > 0, "Quick cards did not render");
expect(elements.get("gameLibrary").children.length > 0, "Game library did not render");
expect(elements.get("printDeck").children.length === 500, "Printable deck did not render 500 cards");
expect(elements.get("tutorialGrid").children.length > 0, "Tutorial grid did not render");
expect(elements.get("stemGrid").children.length > 0, "STEM grid did not render");

const mustHaveClick = ["nextButton", "seasonalMoveButton", "potionButton", "entangleCupcakeButton", "randomStemButton", "printButton"];
for (const id of mustHaveClick) {
  expect((elements.get(id)?.events.get("click") || []).length > 0, `${id} has no click handler`);
}

const pixelBefore = Number(elements.get("pixelCount").textContent || 0);
elements.get("gameBoard").children[0].click();
const pixelAfter = Number(elements.get("pixelCount").textContent || 0);
expect(pixelAfter >= pixelBefore, "Pixel count regressed after answer interaction");

elements.get("seasonalMoveButton").click();
expect(!elements.get("breakOverlay").classList.contains("is-hidden"), "Seasonal move did not open movement break");
elements.get("doneBreakButton").click();
expect(elements.get("breakOverlay").classList.contains("is-hidden"), "Done break did not close movement overlay");

elements.get("potionButton").click();
elements.get("entangleCupcakeButton").click();
elements.get("randomStemButton").click();

console.log(JSON.stringify({
  ok: true,
  counts: context.__qaCounts,
  rendered: {
    answers: elements.get("gameBoard").children.length,
    games: elements.get("gameLibrary").children.length,
    printables: elements.get("printDeck").children.length,
    tutorials: elements.get("tutorialGrid").children.length,
    stems: elements.get("stemGrid").children.length
  }
}, null, 2));
