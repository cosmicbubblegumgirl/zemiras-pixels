const STORAGE_KEY = "zemiras-pixels-progress-v1";
const STUDIO_STORAGE_KEY = "zemiras-pixels-studio-v1";
const SESSION_KEY = "zemiras-pixels-current-user-v1";
const DB_NAME = "zemiras-pixels-db";
const DB_VERSION = 1;
const USER_STORE = "users";
const USER_FALLBACK_KEY = "zemiras-pixels-users-fallback-v1";

const palette = {
  black: "#17202a",
  white: "#ffffff",
  teal: "#2f8f9d",
  tealDark: "#214d5b",
  coral: "#f26f5b",
  gold: "#f5c84c",
  leaf: "#6abf69",
  sky: "#8cc7ff",
  violet: "#9b7ede",
  pink: "#f5a0bb",
  brown: "#9a6b3f",
  cream: "#fff4d6"
};

const sprites = {
  ball: [
    "01110",
    "12221",
    "12321",
    "12221",
    "01110"
  ],
  bee: [
    "00100",
    "02220",
    "13131",
    "02220",
    "01010"
  ],
  book: [
    "11011",
    "12221",
    "12221",
    "12221",
    "11011"
  ],
  cat: [
    "10001",
    "14441",
    "40204",
    "44444",
    "04040"
  ],
  dog: [
    "10010",
    "13331",
    "30203",
    "33333",
    "03030"
  ],
  fish: [
    "00110",
    "01121",
    "12221",
    "01121",
    "00110"
  ],
  moon: [
    "01110",
    "12200",
    "12200",
    "12200",
    "01110"
  ],
  sun: [
    "10101",
    "01110",
    "11211",
    "01110",
    "10101"
  ],
  star: [
    "00100",
    "01210",
    "12221",
    "01110",
    "01010"
  ],
  rocket: [
    "00100",
    "01210",
    "12221",
    "12321",
    "30403"
  ],
  castle: [
    "10101",
    "11111",
    "12221",
    "12221",
    "11211"
  ],
  rainbow: [
    "11111",
    "22222",
    "33333",
    "44444",
    "00000"
  ],
  pencil: [
    "00010",
    "00120",
    "01200",
    "12000",
    "30000"
  ]
};

const spriteColors = {
  ball: { 1: palette.black, 2: palette.coral, 3: palette.sky },
  bee: { 1: palette.black, 2: palette.gold, 3: palette.white },
  book: { 1: palette.black, 2: palette.violet },
  cat: { 1: palette.black, 2: palette.sky, 4: palette.gold },
  dog: { 1: palette.black, 2: palette.sky, 3: palette.brown },
  fish: { 1: palette.black, 2: palette.teal },
  moon: { 1: palette.black, 2: palette.gold },
  sun: { 1: palette.gold, 2: palette.coral },
  star: { 1: palette.black, 2: palette.gold },
  rocket: { 1: palette.black, 2: palette.sky, 3: palette.coral, 4: palette.gold },
  castle: { 1: palette.black, 2: palette.violet },
  rainbow: { 1: palette.coral, 2: palette.gold, 3: palette.leaf, 4: palette.sky },
  pencil: { 1: palette.gold, 2: palette.tealDark, 3: palette.pink }
};

const letterQuestions = [
  {
    letter: "B",
    answer: "ball",
    choices: [
      { id: "ball", label: "Ball", sprite: "ball" },
      { id: "moon", label: "Moon", sprite: "moon" },
      { id: "cat", label: "Cat", sprite: "cat" },
      { id: "fish", label: "Fish", sprite: "fish" }
    ]
  },
  {
    letter: "D",
    answer: "dog",
    choices: [
      { id: "sun", label: "Sun", sprite: "sun" },
      { id: "dog", label: "Dog", sprite: "dog" },
      { id: "bee", label: "Bee", sprite: "bee" },
      { id: "book", label: "Book", sprite: "book" }
    ]
  },
  {
    letter: "S",
    answer: "star",
    choices: [
      { id: "rocket", label: "Rocket", sprite: "rocket" },
      { id: "star", label: "Star", sprite: "star" },
      { id: "cat", label: "Cat", sprite: "cat" },
      { id: "book", label: "Book", sprite: "book" }
    ]
  },
  {
    letter: "F",
    answer: "fish",
    choices: [
      { id: "moon", label: "Moon", sprite: "moon" },
      { id: "fish", label: "Fish", sprite: "fish" },
      { id: "ball", label: "Ball", sprite: "ball" },
      { id: "dog", label: "Dog", sprite: "dog" }
    ]
  }
];

const colorQuestions = [
  { color: "red", swatch: "#f26f5b", answer: "red" },
  { color: "yellow", swatch: "#f5c84c", answer: "yellow" },
  { color: "green", swatch: "#6abf69", answer: "green" },
  { color: "blue", swatch: "#8cc7ff", answer: "blue" },
  { color: "purple", swatch: "#9b7ede", answer: "purple" },
  { color: "pink", swatch: "#f5a0bb", answer: "pink" }
];

const storySets = {
  hero: [
    { label: "Zemira", value: "Zemira", sprite: "star", bg: "#fff3a8" },
    { label: "A robot", value: "a tiny robot", sprite: "rocket", bg: "#d5f2ff" },
    { label: "A cat", value: "a brave cat", sprite: "cat", bg: "#ffe2de" },
    { label: "A fish", value: "a singing fish", sprite: "fish", bg: "#dff7e1" }
  ],
  place: [
    { label: "Castle", value: "in a pixel castle", sprite: "castle", bg: "#eee6ff" },
    { label: "Moon", value: "on the moon", sprite: "moon", bg: "#fff4d6" },
    { label: "Rainbow", value: "under a rainbow", sprite: "rainbow", bg: "#dff7ff" },
    { label: "Rocket", value: "inside a rocket", sprite: "rocket", bg: "#ffe2de" }
  ],
  twist: [
    { label: "Danced", value: "did a square dance", sprite: "ball", bg: "#fff3a8" },
    { label: "Painted", value: "painted the clouds", sprite: "pencil", bg: "#dff7e1" },
    { label: "Sang", value: "sang to the stars", sprite: "star", bg: "#eee6ff" },
    { label: "Built", value: "built a snack tower", sprite: "book", bg: "#d5f2ff" }
  ]
};

const moveBreaks = [
  { title: "Move Break", text: "Rocket reaches: stretch up high 6 times.", seconds: 20 },
  { title: "Move Break", text: "Freeze dance: wiggle, then freeze for 3 counts.", seconds: 20 },
  { title: "Move Break", text: "Wall pushes: press gently 5 times.", seconds: 18 },
  { title: "Move Break", text: "Color hunt: touch something blue, red, and yellow.", seconds: 25 },
  { title: "Calm Bubble", text: "Breathe in as the pixels grow, breathe out as they shrink.", seconds: 30 }
];

const feelingQuestions = [
  {
    title: "Which face feels happy?",
    answer: "happy",
    choices: [
      { id: "happy", label: "Happy", mood: "happy", color: "#fff3a8" },
      { id: "sad", label: "Sad", mood: "sad", color: "#d5f2ff" },
      { id: "angry", label: "Angry", mood: "angry", color: "#ffe2de" },
      { id: "worried", label: "Worried", mood: "worried", color: "#eee6ff" }
    ]
  },
  {
    title: "Which face feels worried?",
    answer: "worried",
    choices: [
      { id: "calm", label: "Calm", mood: "happy", color: "#dff7e1" },
      { id: "worried", label: "Worried", mood: "worried", color: "#eee6ff" },
      { id: "excited", label: "Excited", mood: "happy", color: "#fff3a8" },
      { id: "angry", label: "Angry", mood: "angry", color: "#ffe2de" }
    ]
  },
  {
    title: "Zemira is frustrated. What can help?",
    answer: "breathe",
    choices: [
      { id: "shout", label: "Shout louder", mood: "angry", color: "#ffe2de" },
      { id: "breathe", label: "Take a breath", mood: "happy", color: "#dff7e1" },
      { id: "grab", label: "Grab the toy", mood: "angry", color: "#fff3a8" },
      { id: "hide", label: "Hide forever", mood: "sad", color: "#d5f2ff" }
    ]
  },
  {
    title: "A friend wants a turn. What can Zemira say?",
    answer: "timer",
    choices: [
      { id: "timer", label: "Use a timer", mood: "happy", color: "#dff7e1" },
      { id: "no", label: "Never", mood: "angry", color: "#ffe2de" },
      { id: "run", label: "Run away", mood: "worried", color: "#eee6ff" },
      { id: "cry", label: "Cry only", mood: "sad", color: "#d5f2ff" }
    ]
  }
];

const calmChoices = [
  { id: "bubble", label: "Bubble Breath", text: "Breathe in for 3, out for 3.", color: "#d5f2ff" },
  { id: "hands", label: "Hand Squeeze", text: "Squeeze hands, then let go.", color: "#dff7e1" },
  { id: "count", label: "Count Pixels", text: "Count 5 things you can see.", color: "#fff3a8" },
  { id: "reset", label: "Reset Timer", text: "Pause for a tiny calm reset.", color: "#ffe2de" }
];

const familyDefinitions = [
  { name: "Letter Launch", category: "Letters", mode: "letters", skill: "phonics", minutes: 3, offline: false, setup: "Use picture tiles or objects nearby.", play: "Match the beginning sound to the right picture, then say the sound out loud.", cardTask: "Choose a target letter and find or draw something that starts with it." },
  { name: "Rhyme Rockets", category: "Letters", mode: "letters", skill: "phonemic awareness", minutes: 4, offline: true, setup: "Pick one simple word.", play: "Name words that rhyme and launch a finger rocket after each one.", cardTask: "Say one word, then make two silly rhymes." },
  { name: "Sound Safari", category: "Letters", mode: "letters", skill: "listening", minutes: 4, offline: true, setup: "Choose a room to explore.", play: "Hunt for objects that begin with a chosen sound.", cardTask: "Search the room for one object with the target sound." },
  { name: "Syllable Stomp", category: "Letters", mode: "letters", skill: "word parts", minutes: 3, offline: true, setup: "Choose a name or animal word.", play: "Clap or stomp once for each syllable.", cardTask: "Clap the parts of three words." },
  { name: "Word Builder", category: "Letters", mode: "letters", skill: "early spelling", minutes: 5, offline: true, setup: "Use paper squares, blocks, or finger writing.", play: "Build a tiny word one sound at a time.", cardTask: "Build a short word with blocks, paper, or finger tracing." },
  { name: "Math Dash", category: "Numbers", mode: "numbers", skill: "addition", minutes: 4, offline: false, setup: "Use buttons, cereal pieces, or pixel dots.", play: "Solve a small addition problem by grouping objects.", cardTask: "Make two groups, count them together, and say the total." },
  { name: "Number Scoop", category: "Numbers", mode: "numbers", skill: "counting", minutes: 3, offline: true, setup: "Place small safe objects in a cup.", play: "Scoop, count, and compare which group has more.", cardTask: "Scoop a small group and count every item slowly." },
  { name: "Shape Sort", category: "Patterns", mode: "colors", skill: "geometry", minutes: 4, offline: true, setup: "Find circles, squares, and rectangles nearby.", play: "Sort real objects by shape and tap the matching shape name.", cardTask: "Find two objects with the same shape." },
  { name: "Pattern Pop", category: "Patterns", mode: "colors", skill: "sequencing", minutes: 4, offline: true, setup: "Choose two colors or two motions.", play: "Make a repeating pattern and pop the next missing part.", cardTask: "Create an AB or ABC pattern with colors or movements." },
  { name: "Color Quest", category: "Colors", mode: "colors", skill: "visual discrimination", minutes: 3, offline: false, setup: "Pick a color goal.", play: "Find, tap, or point to items that match the color.", cardTask: "Find three things that match the card color." },
  { name: "Wiggle Breaks", category: "Movement", mode: "movement", skill: "body regulation", minutes: 2, offline: true, setup: "Clear a small safe space.", play: "Do a quick movement challenge, then freeze like a statue.", cardTask: "Do the movement, freeze, and take one slow breath." },
  { name: "Balance Beam", category: "Movement", mode: "movement", skill: "coordination", minutes: 3, offline: true, setup: "Use a floor line, tape, or imaginary path.", play: "Step heel-to-toe while counting or naming colors.", cardTask: "Walk a pretend line and say one word each step." },
  { name: "Obstacle Path", category: "Movement", mode: "movement", skill: "planning", minutes: 5, offline: true, setup: "Use pillows, tape, or safe furniture edges.", play: "Move through a tiny path while following one rule.", cardTask: "Make a three-step path and travel through it." },
  { name: "Freeze Flow", category: "Movement", mode: "movement", skill: "inhibition", minutes: 3, offline: true, setup: "Choose a start and stop signal.", play: "Move while the signal is on, then freeze when it stops.", cardTask: "Move for ten counts, then freeze for three." },
  { name: "Story Builder", category: "Story", mode: "story", skill: "language", minutes: 5, offline: false, setup: "Pick a character, place, and surprise.", play: "Choose picture tiles to make a silly story and hear it read aloud.", cardTask: "Choose who, where, and what happened, then tell the story." },
  { name: "Picture Picnic", category: "Story", mode: "story", skill: "description", minutes: 4, offline: true, setup: "Pick three objects or drawings.", play: "Tell what each item does in the story picnic.", cardTask: "Use three objects to tell a tiny story." },
  { name: "Puppet Prompt", category: "Story", mode: "story", skill: "social language", minutes: 5, offline: true, setup: "Use a sock, hand, or paper puppet.", play: "Make the puppet ask for help, share, or try again.", cardTask: "Make a puppet say one kind sentence." },
  { name: "Calm Button", category: "Calm", mode: "calm", skill: "self-regulation", minutes: 2, offline: false, setup: "Choose a reset action.", play: "Use breathing bubbles, soft sound, or a reset timer when the body feels too busy.", cardTask: "Pick a calm reset and practice it for three breaths." },
  { name: "Feelings Lab", category: "Feelings", mode: "feelings", skill: "emotional literacy", minutes: 4, offline: false, setup: "Look at a face, story, or situation.", play: "Name the feeling and choose one helpful action.", cardTask: "Name the feeling, then choose one helpful next step." },
  { name: "Kindness Switch", category: "Feelings", mode: "feelings", skill: "social problem solving", minutes: 4, offline: true, setup: "Choose a small social situation.", play: "Turn a tricky choice into a kind choice.", cardTask: "Practice one helpful phrase for sharing or waiting." }
];

const gameVariations = [
  { prefix: "Pixel", twist: "Use two choices first, then add a third choice when it feels easy.", materials: "Keep the first round tiny and fast." },
  { prefix: "Rocket", twist: "After each answer, do one rocket reach or finger launch.", materials: "Add movement between turns." },
  { prefix: "Rainbow", twist: "Use color as the clue, reward, or sorting rule.", materials: "Let the child pick the first color." },
  { prefix: "Treasure", twist: "Hide one clue in the room and bring it back to the play space.", materials: "Works well away from the screen." },
  { prefix: "Tiny Timer", twist: "Play for one minute, celebrate, then choose continue or stop.", materials: "Use a visible timer or count together." }
];

const cardMoves = [
  { label: "Tap It", prompt: "Tap or point to the answer.", cue: "One instruction at a time.", minutes: 2 },
  { label: "Build It", prompt: "Build the answer with blocks, paper, or fingers.", cue: "Hands first, words second.", minutes: 4 },
  { label: "Say It", prompt: "Say the answer in a tiny, normal, and giant voice.", cue: "Let silly voices carry the repetition.", minutes: 3 },
  { label: "Find It", prompt: "Find one real-world match nearby.", cue: "Move the body before sitting again.", minutes: 3 },
  { label: "Draw It", prompt: "Draw a quick version on paper or in the air.", cue: "No perfect drawings needed.", minutes: 4 },
  { label: "Jump It", prompt: "Jump once for each answer or idea.", cue: "Keep jumps small and safe.", minutes: 2 },
  { label: "Whisper It", prompt: "Whisper the answer, then say it clearly.", cue: "Great for lowering volume.", minutes: 2 },
  { label: "Sort It", prompt: "Sort two or three items into groups.", cue: "Stop before the table gets busy.", minutes: 4 },
  { label: "Match It", prompt: "Match a tile, object, or picture to the clue.", cue: "Offer only two choices to start.", minutes: 3 },
  { label: "Trace It", prompt: "Trace the answer with a finger.", cue: "Use a table, back, carpet, or paper.", minutes: 3 },
  { label: "Clap It", prompt: "Clap the parts, counts, or steps.", cue: "Clap slowly and predictably.", minutes: 2 },
  { label: "Dance It", prompt: "Make one tiny dance move for the answer.", cue: "Freeze after the move.", minutes: 2 },
  { label: "Stack It", prompt: "Stack one item for each step or answer.", cue: "Stop at five pieces.", minutes: 4 },
  { label: "Choose It", prompt: "Choose between two playful options.", cue: "Choice reduces pushback.", minutes: 2 },
  { label: "Tell It", prompt: "Tell a one-sentence story with the answer.", cue: "Accept fragments and model gently.", minutes: 4 },
  { label: "Hunt It", prompt: "Walk around and hunt for a matching clue.", cue: "Name the boundary first.", minutes: 4 },
  { label: "Breathe It", prompt: "Take one slow breath before answering.", cue: "Reset before retrying.", minutes: 2 },
  { label: "Timer Try", prompt: "Try the activity until the timer ends.", cue: "End while it still feels fun.", minutes: 3 },
  { label: "Pattern It", prompt: "Turn the answer into a two-part pattern.", cue: "Repeat only three rounds.", minutes: 4 },
  { label: "Puzzle It", prompt: "Cover one clue and guess what is missing.", cue: "Give a hint quickly.", minutes: 3 },
  { label: "Partner It", prompt: "Take turns with a grown-up.", cue: "The grown-up makes mistakes too.", minutes: 4 },
  { label: "Move It", prompt: "Add a safe movement after each answer.", cue: "Movement is part of learning.", minutes: 2 },
  { label: "Calm It", prompt: "Pause, breathe, and try one more tiny step.", cue: "Useful after frustration.", minutes: 2 },
  { label: "Sticker It", prompt: "Mark success with a star, dot, or smile.", cue: "Reward effort, not speed.", minutes: 3 },
  { label: "Mix It", prompt: "Combine this card with a color, sound, or movement.", cue: "Let novelty do some work.", minutes: 4 }
];

const categoryAccents = {
  Letters: "#fff3a8",
  Numbers: "#eee6ff",
  Patterns: "#dff7e1",
  Colors: "#d5f2ff",
  Movement: "#ffe2de",
  Story: "#f7dcff",
  Calm: "#dff7ff",
  Feelings: "#fff0c2"
};

function buildGameLibrary() {
  return familyDefinitions.flatMap((family, familyIndex) => (
    gameVariations.map((variation, variationIndex) => ({
      id: `game-${familyIndex + 1}-${variationIndex + 1}`,
      title: `${variation.prefix} ${family.name}`,
      category: family.category,
      skill: family.skill,
      minutes: family.minutes + (variationIndex % 2),
      offline: family.offline || variation.prefix === "Treasure",
      setup: `${family.setup} ${variation.materials}`,
      play: `${family.play} ${variation.twist}`,
      mode: family.mode
    }))
  ));
}

function buildPrintableCards() {
  return familyDefinitions.flatMap((family, familyIndex) => (
    cardMoves.map((move, moveIndex) => ({
      id: `card-${String(familyIndex * cardMoves.length + moveIndex + 1).padStart(3, "0")}`,
      number: familyIndex * cardMoves.length + moveIndex + 1,
      title: `${family.name}: ${move.label}`,
      category: family.category,
      minutes: Math.max(1, Math.round((family.minutes + move.minutes) / 2)),
      task: `${move.prompt} ${family.cardTask}`,
      cue: move.cue,
      skill: family.skill
    }))
  ));
}

const gameLibrary = buildGameLibrary();
const printableCards = buildPrintableCards();

const potionAdjectives = [
  "rainbow",
  "sleepy",
  "sparkly",
  "tiny",
  "happy",
  "super",
  "wobbly",
  "brave",
  "magic",
  "glowing",
  "stripey",
  "friendly"
];

const potionSubjects = [
  { name: "rocket", guide: "rocket", color: palette.coral },
  { name: "star", guide: "star", color: palette.gold },
  { name: "flower", guide: "flower", color: palette.pink },
  { name: "cat face", guide: "face", color: palette.gold },
  { name: "sun", guide: "sun", color: palette.gold },
  { name: "fish", guide: "fish", color: palette.teal },
  { name: "butterfly", guide: "butterfly", color: palette.violet },
  { name: "robot", guide: "robot", color: palette.sky },
  { name: "house", guide: "house", color: palette.tealDark },
  { name: "tree", guide: "tree", color: palette.leaf },
  { name: "cupcake", guide: "cupcake", color: palette.pink },
  { name: "turtle", guide: "turtle", color: palette.leaf },
  { name: "rainbow", guide: "rainbow", color: palette.sky },
  { name: "moon", guide: "moon", color: palette.gold },
  { name: "car", guide: "car", color: palette.coral },
  { name: "balloon", guide: "balloon", color: palette.pink },
  { name: "ice cream", guide: "iceCream", color: palette.sky },
  { name: "dinosaur", guide: "dino", color: palette.leaf },
  { name: "boat", guide: "boat", color: palette.teal },
  { name: "ladybug", guide: "bug", color: palette.coral }
];

const tutorialSubjects = [
  { name: "Rocket", guide: "rocket", group: "Space", thumb: "RO", steps: ["Draw a tall triangle nose.", "Add a rectangle body.", "Draw two side fins.", "Add a round window.", "Color fire pixels underneath."] },
  { name: "Star", guide: "star", group: "Space", thumb: "ST", steps: ["Draw a tiny top point.", "Add two side points.", "Draw two lower points.", "Connect the middle lines.", "Color it bright yellow."] },
  { name: "Flower", guide: "flower", group: "Nature", thumb: "FL", steps: ["Draw a round middle.", "Add petals around it.", "Draw a straight stem.", "Add two leaves.", "Color each petal a new color."] },
  { name: "Cat Face", guide: "face", group: "Animals", thumb: "CF", steps: ["Draw a circle face.", "Add two triangle ears.", "Draw two dot eyes.", "Add a tiny nose and smile.", "Draw whiskers on both sides."] },
  { name: "Happy Sun", guide: "sun", group: "Sky", thumb: "SU", steps: ["Draw a big circle.", "Add short rays around it.", "Draw two dot eyes.", "Add a curved smile.", "Color the rays orange."] },
  { name: "Fish", guide: "fish", group: "Animals", thumb: "FI", steps: ["Draw a long oval body.", "Add a triangle tail.", "Draw one dot eye.", "Add top and bottom fins.", "Color scales in a pattern."] },
  { name: "Butterfly", guide: "butterfly", group: "Nature", thumb: "BU", steps: ["Draw a skinny body.", "Add two big top wings.", "Add two small bottom wings.", "Draw antenna lines.", "Fill wings with dots."] },
  { name: "Robot", guide: "robot", group: "Play", thumb: "RB", steps: ["Draw a square head.", "Add a rectangle body.", "Draw stick arms.", "Add blocky legs.", "Give it button pixels."] },
  { name: "House", guide: "house", group: "Places", thumb: "HO", steps: ["Draw a square wall.", "Add a triangle roof.", "Draw a door.", "Add two windows.", "Color a path to the door."] },
  { name: "Tree", guide: "tree", group: "Nature", thumb: "TR", steps: ["Draw a brown trunk.", "Add a round treetop.", "Add two branch lines.", "Draw fruit or dots.", "Color grass underneath."] },
  { name: "Cupcake", guide: "cupcake", group: "Food", thumb: "CU", steps: ["Draw a wrapper cup.", "Add frosting on top.", "Draw a cherry dot.", "Add wrapper stripes.", "Sprinkle tiny pixels."] },
  { name: "Turtle", guide: "turtle", group: "Animals", thumb: "TU", steps: ["Draw a round shell.", "Add a small head.", "Draw four little feet.", "Add a tiny tail.", "Make shell pattern squares."] },
  { name: "Rainbow", guide: "rainbow", group: "Sky", thumb: "RA", steps: ["Draw one big arch.", "Draw two smaller arches.", "Add little clouds.", "Color each stripe.", "Put a star nearby."] },
  { name: "Moon", guide: "moon", group: "Sky", thumb: "MO", steps: ["Draw a big curve.", "Draw a smaller inner curve.", "Close the crescent points.", "Add little stars.", "Color the moon soft yellow."] },
  { name: "Car", guide: "car", group: "Vehicles", thumb: "CA", steps: ["Draw a long rectangle.", "Add a roof bump.", "Draw two wheels.", "Add window squares.", "Color a road line."] },
  { name: "Balloon", guide: "balloon", group: "Party", thumb: "BA", steps: ["Draw a round balloon.", "Add a tiny knot.", "Draw a long string.", "Add a bow or shine mark.", "Color it your favorite color."] },
  { name: "Ice Cream", guide: "iceCream", group: "Food", thumb: "IC", steps: ["Draw a triangle cone.", "Add one scoop circle.", "Add another scoop.", "Draw cone crisscross lines.", "Add sprinkles."] },
  { name: "Dinosaur", guide: "dino", group: "Animals", thumb: "DI", steps: ["Draw a big bean body.", "Add a long neck.", "Draw a small head.", "Add legs and a tail.", "Put spikes on the back."] },
  { name: "Boat", guide: "boat", group: "Vehicles", thumb: "BO", steps: ["Draw a curved boat bottom.", "Add a mast line.", "Draw a triangle sail.", "Add a little flag.", "Color waves below."] },
  { name: "Ladybug", guide: "bug", group: "Animals", thumb: "LB", steps: ["Draw a round body.", "Add a small head.", "Draw a line down the middle.", "Add spot dots.", "Draw tiny legs."] }
];

const tutorialStyles = [
  { label: "Tiny", extra: "Keep it small and use only three colors." },
  { label: "Silly", extra: "Add one funny detail, like dots, stripes, or a big smile." },
  { label: "Rainbow", extra: "Finish with a bright rainbow color pass." }
];

const drawingTutorials = tutorialSubjects.flatMap((subject, subjectIndex) => (
  tutorialStyles.map((style, styleIndex) => ({
    id: `draw-${subjectIndex + 1}-${styleIndex + 1}`,
    title: `${style.label} ${subject.name}`,
    group: subject.group,
    guide: subject.guide,
    thumb: subject.thumb,
    color: Object.values(categoryAccents)[(subjectIndex + styleIndex) % Object.values(categoryAccents).length],
    steps: [...subject.steps.slice(0, 4), style.extra],
    subject: subject.name
  }))
));

const guidePatterns = {
  rocket: [[7, 2], [6, 3], [7, 3], [8, 3], [6, 4], [7, 4], [8, 4], [6, 5], [7, 5], [8, 5], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [5, 7], [7, 7], [9, 7], [6, 8], [7, 8], [8, 8], [6, 9], [8, 9]],
  star: [[7, 2], [7, 3], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [6, 5], [7, 5], [8, 5], [5, 6], [7, 6], [9, 6], [4, 7], [6, 7], [8, 7], [10, 7]],
  flower: [[7, 2], [6, 3], [7, 3], [8, 3], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [6, 5], [7, 5], [8, 5], [7, 6], [7, 7], [6, 8], [7, 8], [8, 8], [5, 9], [9, 9]],
  face: [[5, 3], [6, 2], [7, 2], [8, 2], [9, 3], [4, 4], [10, 4], [4, 5], [6, 5], [9, 5], [10, 5], [4, 6], [10, 6], [5, 7], [7, 8], [8, 8], [9, 7]],
  sun: [[7, 2], [4, 3], [10, 3], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [4, 5], [6, 5], [8, 5], [10, 5], [5, 6], [7, 7], [8, 7], [9, 6], [4, 8], [10, 8], [7, 9]],
  fish: [[5, 4], [6, 3], [7, 3], [8, 3], [9, 4], [10, 3], [10, 5], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5], [5, 6], [6, 7], [7, 7], [8, 7], [9, 6]],
  butterfly: [[7, 3], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [4, 5], [5, 5], [7, 5], [9, 5], [10, 5], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [7, 7]],
  robot: [[5, 2], [6, 2], [7, 2], [8, 2], [9, 2], [5, 3], [7, 3], [9, 3], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [6, 5], [7, 5], [8, 5], [5, 6], [9, 6], [6, 7], [8, 7], [6, 8], [8, 8]],
  house: [[7, 2], [6, 3], [7, 3], [8, 3], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [5, 5], [9, 5], [5, 6], [7, 6], [9, 6], [5, 7], [6, 7], [7, 7], [8, 7], [9, 7]],
  tree: [[7, 2], [6, 3], [7, 3], [8, 3], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [6, 5], [7, 5], [8, 5], [7, 6], [7, 7], [7, 8], [6, 9], [7, 9], [8, 9]],
  cupcake: [[6, 3], [7, 2], [8, 3], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [5, 5], [7, 5], [9, 5], [6, 6], [7, 6], [8, 6], [6, 7], [7, 7], [8, 7], [6, 8], [8, 8]],
  turtle: [[6, 4], [7, 3], [8, 4], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5], [10, 5], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [6, 7], [8, 7], [4, 7], [10, 7]],
  rainbow: [[4, 8], [5, 6], [6, 5], [7, 4], [8, 4], [9, 5], [10, 6], [11, 8], [5, 8], [6, 7], [7, 6], [8, 6], [9, 7], [10, 8]],
  moon: [[7, 2], [6, 3], [6, 4], [7, 5], [8, 6], [8, 7], [7, 8], [6, 8], [5, 7], [5, 6], [6, 6], [7, 7]],
  car: [[4, 6], [5, 5], [6, 4], [7, 4], [8, 4], [9, 5], [10, 6], [4, 7], [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [10, 7], [5, 8], [9, 8]],
  balloon: [[7, 2], [6, 3], [7, 3], [8, 3], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [6, 5], [7, 5], [8, 5], [7, 6], [7, 7], [7, 8], [6, 9]],
  iceCream: [[6, 2], [7, 2], [8, 2], [5, 3], [6, 3], [7, 3], [8, 3], [9, 3], [6, 4], [7, 4], [8, 4], [7, 5], [6, 6], [8, 6], [6, 7], [8, 7], [7, 8], [7, 9]],
  dino: [[5, 5], [6, 4], [7, 4], [8, 4], [9, 5], [10, 4], [11, 4], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [4, 7], [6, 7], [8, 7], [10, 7], [5, 8], [8, 8]],
  boat: [[5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [10, 6], [6, 7], [7, 7], [8, 7], [9, 7], [7, 2], [7, 3], [7, 4], [8, 3], [9, 4], [6, 8], [9, 8]],
  bug: [[7, 3], [6, 4], [7, 4], [8, 4], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5], [5, 6], [7, 6], [9, 6], [6, 7], [7, 7], [8, 7], [4, 6], [10, 6]]
};

const stemFamilies = [
  { title: "Bridge Builder", category: "Engineering", goal: "Build a bridge across the river line.", parts: ["block", "beam", "ramp"], minPieces: 6 },
  { title: "Ramp Racer", category: "Physics", goal: "Build a ramp path for a rolling wheel.", parts: ["ramp", "wheel", "block"], minPieces: 5 },
  { title: "Tall Tower", category: "Engineering", goal: "Stack a tower that reaches the sparkle line.", parts: ["block", "beam"], minPieces: 7 },
  { title: "Marble Maze", category: "Logic", goal: "Make a path with turns from start to finish.", parts: ["block", "ramp", "beam"], minPieces: 8 },
  { title: "Tiny Habitat", category: "Life Science", goal: "Build a home with food, water, and shelter.", parts: ["plant", "block", "water"], minPieces: 5 },
  { title: "Weather Station", category: "Earth Science", goal: "Build tools to watch wind, rain, and sun.", parts: ["beam", "wheel", "water"], minPieces: 6 },
  { title: "Pattern Machine", category: "Math", goal: "Build a repeating pattern machine.", parts: ["block", "plant", "spark"], minPieces: 6 },
  { title: "Balance Scale", category: "Physics", goal: "Make two sides feel balanced.", parts: ["beam", "block", "wheel"], minPieces: 5 },
  { title: "Garden Grid", category: "Life Science", goal: "Plant a tiny garden in rows and columns.", parts: ["plant", "water", "block"], minPieces: 6 },
  { title: "Circuit Path", category: "Technology", goal: "Connect power dots with a clear path.", parts: ["spark", "beam", "block"], minPieces: 6 },
  { title: "Boat Float", category: "Engineering", goal: "Build a boat shape that can carry cargo.", parts: ["block", "beam", "water"], minPieces: 5 },
  { title: "Shadow Lab", category: "Science", goal: "Build a shape that makes a silly shadow.", parts: ["block", "beam", "spark"], minPieces: 5 },
  { title: "Robot Arm", category: "Technology", goal: "Build a robot arm that can reach a star.", parts: ["beam", "wheel", "spark"], minPieces: 6 },
  { title: "Shape City", category: "Math", goal: "Build a city with three different shapes.", parts: ["block", "ramp", "beam"], minPieces: 7 },
  { title: "Pulley Play", category: "Physics", goal: "Make a lift with a wheel and a platform.", parts: ["wheel", "beam", "block"], minPieces: 5 },
  { title: "Seed Sprout", category: "Life Science", goal: "Show how a seed grows from soil to stem.", parts: ["plant", "water", "spark"], minPieces: 5 },
  { title: "Code Path", category: "Coding", goal: "Build a step-by-step path for a pixel robot.", parts: ["block", "spark", "ramp"], minPieces: 6 },
  { title: "Space Lander", category: "Space", goal: "Build landing legs for a moon machine.", parts: ["beam", "block", "spark"], minPieces: 6 },
  { title: "Sound Stage", category: "Science", goal: "Build a stage that shows soft and loud sounds.", parts: ["block", "wheel", "spark"], minPieces: 5 },
  { title: "Recycle Sorter", category: "Earth Science", goal: "Build bins that sort three kinds of objects.", parts: ["block", "plant", "water"], minPieces: 6 }
];

const stemVariations = [
  { prefix: "Pixel", twist: "Use only two tools first, then add one surprise piece." },
  { prefix: "Rainbow", twist: "Make each part a different color or tool type." },
  { prefix: "Timer", twist: "Try a tiny version in one minute, then improve it." },
  { prefix: "Rescue", twist: "Add a helper path so a tiny toy can get through." },
  { prefix: "Mega", twist: "Make it taller, longer, stronger, or more bendy." }
];

const stemActivities = stemFamilies.flatMap((family, familyIndex) => (
  stemVariations.map((variation, variationIndex) => ({
    id: `stem-${familyIndex + 1}-${variationIndex + 1}`,
    title: `${variation.prefix} ${family.title}`,
    category: family.category,
    goal: family.goal,
    twist: variation.twist,
    parts: family.parts,
    minPieces: family.minPieces + (variationIndex % 2)
  }))
));

const stemTools = [
  { id: "block", label: "Block", color: palette.coral },
  { id: "beam", label: "Beam", color: palette.gold },
  { id: "ramp", label: "Ramp", color: palette.violet },
  { id: "wheel", label: "Wheel", color: palette.sky },
  { id: "plant", label: "Plant", color: palette.leaf },
  { id: "water", label: "Water", color: palette.teal },
  { id: "spark", label: "Spark", color: palette.pink }
];

const state = {
  mode: "letters",
  stars: 0,
  earnedPixels: 0,
  streak: 0,
  rounds: 0,
  pieces: [],
  muted: false,
  current: null,
  storyStep: 0,
  storyPicks: [],
  sessionRemaining: 180,
  breakRemaining: 20,
  breakInterval: null,
  sessionInterval: null,
  gameFilter: "all",
  cardFilter: "all",
  cardPreviewSeed: 0,
  studioColor: "#f26f5b",
  studioPixels: [],
  currentPotion: null,
  currentTutorial: null,
  currentUser: null,
  pixelDb: null,
  cupcake: {
    frosting: "#f5a0bb",
    wrapper: "#8cc7ff",
    topping: "#f5c84c",
    phase: "sparkle",
    name: "Rainbow Sprinkle Cupcake"
  },
  cupcakeFrame: 0,
  currentStem: stemActivities[0],
  stemTool: "block",
  stemPieces: []
};

const elements = {
  starCount: document.querySelector("#starCount"),
  streakCount: document.querySelector("#streakCount"),
  pixelCount: document.querySelector("#pixelCount"),
  pieceCount: document.querySelector("#pieceCount"),
  gameBoard: document.querySelector("#gameBoard"),
  questTitle: document.querySelector("#questTitle"),
  questPrompt: document.querySelector("#questPrompt"),
  questChip: document.querySelector("#questChip"),
  feedbackText: document.querySelector("#feedbackText"),
  sessionTimer: document.querySelector("#sessionTimer"),
  worldCanvas: document.querySelector("#worldCanvas"),
  nextButton: document.querySelector("#nextButton"),
  moveButton: document.querySelector("#moveButton"),
  calmButton: document.querySelector("#calmButton"),
  seasonalMoveButton: document.querySelector("#seasonalMoveButton"),
  soundButton: document.querySelector("#soundButton"),
  resetButton: document.querySelector("#resetButton"),
  accountName: document.querySelector("#accountName"),
  loginButton: document.querySelector("#loginButton"),
  logoutButton: document.querySelector("#logoutButton"),
  authOverlay: document.querySelector("#authOverlay"),
  authForm: document.querySelector("#authForm"),
  usernameInput: document.querySelector("#usernameInput"),
  passwordInput: document.querySelector("#passwordInput"),
  authMessage: document.querySelector("#authMessage"),
  authCloseButton: document.querySelector("#authCloseButton"),
  printButton: document.querySelector("#printButton"),
  quickCards: document.querySelector("#quickCards"),
  gameCount: document.querySelector("#gameCount"),
  movementCount: document.querySelector("#movementCount"),
  gameFilters: document.querySelector("#gameFilters"),
  gameLibrary: document.querySelector("#gameLibrary"),
  gameSearch: document.querySelector("#gameSearch"),
  gameSpotlight: document.querySelector("#gameSpotlight"),
  surpriseGameButton: document.querySelector("#surpriseGameButton"),
  cardCategoryFilter: document.querySelector("#cardCategoryFilter"),
  cardCount: document.querySelector("#cardCount"),
  printCardPreview: document.querySelector("#printCardPreview"),
  printDeck: document.querySelector("#printDeck"),
  shuffleCardsButton: document.querySelector("#shuffleCardsButton"),
  studioCanvas: document.querySelector("#studioCanvas"),
  studioPalette: document.querySelector("#studioPalette"),
  sparkleStudioButton: document.querySelector("#sparkleStudioButton"),
  clearStudioButton: document.querySelector("#clearStudioButton"),
  potionButton: document.querySelector("#potionButton"),
  potionChip: document.querySelector("#potionChip"),
  potionTitle: document.querySelector("#potionTitle"),
  potionPrompt: document.querySelector("#potionPrompt"),
  guideButton: document.querySelector("#guideButton"),
  tutorialSearch: document.querySelector("#tutorialSearch"),
  tutorialCount: document.querySelector("#tutorialCount"),
  tutorialSpotlight: document.querySelector("#tutorialSpotlight"),
  tutorialGrid: document.querySelector("#tutorialGrid"),
  cupcakeCanvas: document.querySelector("#cupcakeCanvas"),
  cupcakeName: document.querySelector("#cupcakeName"),
  cupcakeDescription: document.querySelector("#cupcakeDescription"),
  cupcakeButtons: document.querySelector("#cupcakeButtons"),
  entangleCupcakeButton: document.querySelector("#entangleCupcakeButton"),
  saveCupcakeButton: document.querySelector("#saveCupcakeButton"),
  stemCanvas: document.querySelector("#stemCanvas"),
  stemTools: document.querySelector("#stemTools"),
  stemBadge: document.querySelector("#stemBadge"),
  stemChallengeTitle: document.querySelector("#stemChallengeTitle"),
  stemChallengeText: document.querySelector("#stemChallengeText"),
  stemPieceCount: document.querySelector("#stemPieceCount"),
  stemGoalCount: document.querySelector("#stemGoalCount"),
  stemSearch: document.querySelector("#stemSearch"),
  stemCount: document.querySelector("#stemCount"),
  stemBuiltCount: document.querySelector("#stemBuiltCount"),
  stemGrid: document.querySelector("#stemGrid"),
  randomStemButton: document.querySelector("#randomStemButton"),
  testStemButton: document.querySelector("#testStemButton"),
  clearStemButton: document.querySelector("#clearStemButton"),
  breakOverlay: document.querySelector("#breakOverlay"),
  breakTitle: document.querySelector("#breakTitle"),
  breakText: document.querySelector("#breakText"),
  breakTimer: document.querySelector("#breakTimer"),
  startBreakButton: document.querySelector("#startBreakButton"),
  doneBreakButton: document.querySelector("#doneBreakButton"),
  modeButtons: document.querySelectorAll(".mode-button")
};

const ctx = elements.worldCanvas.getContext("2d");
const studioCtx = elements.studioCanvas.getContext("2d");
const cupcakeCtx = elements.cupcakeCanvas.getContext("2d");
const stemCtx = elements.stemCanvas.getContext("2d");
let audioContext;

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    state.stars = Number.isFinite(saved.stars) ? saved.stars : 0;
    state.earnedPixels = Number.isFinite(saved.earnedPixels) ? saved.earnedPixels : (Array.isArray(saved.pieces) ? saved.pieces.length : 0);
    state.streak = Number.isFinite(saved.streak) ? saved.streak : 0;
    state.rounds = Number.isFinite(saved.rounds) ? saved.rounds : 0;
    state.pieces = Array.isArray(saved.pieces) ? saved.pieces.slice(-48) : [];
    state.muted = Boolean(saved.muted);
  } catch {
    state.stars = 0;
    state.earnedPixels = 0;
    state.streak = 0;
    state.rounds = 0;
    state.pieces = [];
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    stars: state.stars,
    earnedPixels: state.earnedPixels,
    streak: state.streak,
    rounds: state.rounds,
    pieces: state.pieces,
    muted: state.muted
  }));
  saveCurrentUserProfile();
}

function loadStudio() {
  try {
    const saved = JSON.parse(localStorage.getItem(STUDIO_STORAGE_KEY) || "{}");
    state.studioColor = saved.color || state.studioColor;
    state.studioPixels = Array.isArray(saved.pixels) ? saved.pixels.slice(0, 192) : [];
  } catch {
    state.studioPixels = [];
  }
}

function saveStudio() {
  localStorage.setItem(STUDIO_STORAGE_KEY, JSON.stringify({
    color: state.studioColor,
    pixels: state.studioPixels
  }));
  saveCurrentUserProfile();
}

function normalizeUsername(value) {
  return value.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 24);
}

async function hashSecret(secret) {
  const text = `zemiras-pixels:${secret}`;

  if (window.crypto?.subtle) {
    const data = new TextEncoder().encode(text);
    const hash = await window.crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(hash)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
  }

  return btoa(text);
}

function openPixelDatabase() {
  if (!("indexedDB" in window)) {
    return Promise.resolve(null);
  }

  return new Promise((resolve) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(USER_STORE)) {
        db.createObjectStore(USER_STORE, { keyPath: "username" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => resolve(null);
  });
}

async function initPixelDatabase() {
  state.pixelDb = await openPixelDatabase();
}

function fallbackUsers() {
  try {
    return JSON.parse(localStorage.getItem(USER_FALLBACK_KEY) || "{}");
  } catch {
    return {};
  }
}

function getUserRecord(username) {
  if (!state.pixelDb) {
    return Promise.resolve(fallbackUsers()[username] || null);
  }

  return new Promise((resolve) => {
    const transaction = state.pixelDb.transaction(USER_STORE, "readonly");
    const request = transaction.objectStore(USER_STORE).get(username);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => resolve(null);
  });
}

function putUserRecord(record) {
  if (!state.pixelDb) {
    const users = fallbackUsers();
    users[record.username] = record;
    localStorage.setItem(USER_FALLBACK_KEY, JSON.stringify(users));
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const transaction = state.pixelDb.transaction(USER_STORE, "readwrite");
    transaction.objectStore(USER_STORE).put(record);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => resolve();
  });
}

function getProfileSnapshot() {
  return {
    stars: state.stars,
    earnedPixels: state.earnedPixels,
    streak: state.streak,
    rounds: state.rounds,
    pieces: state.pieces,
    muted: state.muted,
    studioColor: state.studioColor,
    studioPixels: state.studioPixels,
    cupcake: state.cupcake,
    currentStemId: state.currentStem?.id || null,
    stemTool: state.stemTool,
    stemPieces: state.stemPieces,
    currentPotion: state.currentPotion,
    currentTutorialId: state.currentTutorial?.id || null
  };
}

function applyProfileSnapshot(profile = {}) {
  state.stars = Number.isFinite(profile.stars) ? profile.stars : 0;
  state.earnedPixels = Number.isFinite(profile.earnedPixels) ? profile.earnedPixels : (Array.isArray(profile.pieces) ? profile.pieces.length : 0);
  state.streak = Number.isFinite(profile.streak) ? profile.streak : 0;
  state.rounds = Number.isFinite(profile.rounds) ? profile.rounds : 0;
  state.pieces = Array.isArray(profile.pieces) ? profile.pieces.slice(0, 24) : [];
  state.muted = Boolean(profile.muted);
  state.studioColor = profile.studioColor || state.studioColor;
  state.studioPixels = Array.isArray(profile.studioPixels) ? profile.studioPixels.slice(0, 192) : [];
  state.cupcake = profile.cupcake || state.cupcake;
  state.currentStem = stemActivities.find((activity) => activity.id === profile.currentStemId) || state.currentStem;
  state.stemTool = profile.stemTool || state.stemTool;
  state.stemPieces = Array.isArray(profile.stemPieces) ? profile.stemPieces.slice(0, 160) : [];
  state.currentPotion = profile.currentPotion || state.currentPotion;
  state.currentTutorial = drawingTutorials.find((tutorial) => tutorial.id === profile.currentTutorialId) || state.currentTutorial;
}

async function saveCurrentUserProfile() {
  if (!state.currentUser) return;

  const record = await getUserRecord(state.currentUser.username);
  if (!record) return;

  record.profile = getProfileSnapshot();
  record.updatedAt = new Date().toISOString();
  await putUserRecord(record);
}

async function restoreCurrentUser() {
  const username = localStorage.getItem(SESSION_KEY);
  if (!username) return false;

  const record = await getUserRecord(username);
  if (!record) {
    localStorage.removeItem(SESSION_KEY);
    return false;
  }

  state.currentUser = { username: record.username, displayName: record.displayName };
  applyProfileSnapshot(record.profile);
  return true;
}

function updateAccountUi() {
  const signedIn = Boolean(state.currentUser);
  elements.accountName.textContent = signedIn ? state.currentUser.displayName : "Guest";
  elements.loginButton.classList.toggle("is-hidden", signedIn);
  elements.logoutButton.classList.toggle("is-hidden", !signedIn);
}

function openAuth() {
  elements.authOverlay.classList.remove("is-hidden");
  elements.authMessage.textContent = "New names create a local account.";
  elements.usernameInput.focus();
}

function closeAuth() {
  elements.authOverlay.classList.add("is-hidden");
  elements.passwordInput.value = "";
}

async function handleAuthSubmit(event) {
  event.preventDefault();
  const username = normalizeUsername(elements.usernameInput.value);
  const displayName = elements.usernameInput.value.trim().slice(0, 24) || "Pixel Player";
  const secret = elements.passwordInput.value;

  if (!username || secret.length < 3) {
    elements.authMessage.textContent = "Use a name and a secret word with at least 3 letters.";
    return;
  }

  const passwordHash = await hashSecret(secret);
  const existing = await getUserRecord(username);

  if (existing && existing.passwordHash !== passwordHash) {
    elements.authMessage.textContent = "That secret word does not match this player.";
    return;
  }

  const record = existing || {
    username,
    displayName,
    passwordHash,
    profile: getProfileSnapshot(),
    createdAt: new Date().toISOString()
  };

  record.displayName = displayName;
  record.updatedAt = new Date().toISOString();
  await putUserRecord(record);

  state.currentUser = { username, displayName };
  localStorage.setItem(SESSION_KEY, username);
  applyProfileSnapshot(record.profile);
  updateAccountUi();
  updateStats();
  renderStudioPalette();
  drawStudio();
  renderPotion();
  renderTutorials();
  renderCupcakeControls();
  drawWorld();
  closeAuth();
  setFeedback(`Welcome, ${displayName}. Your pixel database is ready.`);
}

function pickRandom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

function makeSprite(name) {
  const sprite = document.createElement("div");
  sprite.className = "pixel-sprite";
  sprite.setAttribute("aria-hidden", "true");

  const pattern = sprites[name] || sprites.star;
  const colors = spriteColors[name] || spriteColors.star;

  pattern.join("").split("").forEach((cell) => {
    const block = document.createElement("span");
    block.className = "pixel-cell";
    if (cell !== "0") {
      block.style.background = colors[cell] || palette.black;
    }
    sprite.append(block);
  });

  return sprite;
}

function makeCountSprite(count) {
  const sprite = document.createElement("div");
  sprite.className = "count-sprite";
  sprite.setAttribute("aria-hidden", "true");

  for (let index = 0; index < count; index += 1) {
    const dot = document.createElement("span");
    dot.className = "count-dot";
    dot.style.background = [palette.coral, palette.gold, palette.leaf, palette.sky, palette.violet][index % 5];
    sprite.append(dot);
  }

  return sprite;
}

function makeSwatch(color) {
  const swatch = document.createElement("div");
  swatch.className = "swatch-sprite";
  swatch.style.setProperty("--swatch", color);
  swatch.setAttribute("aria-hidden", "true");
  return swatch;
}

function makeStoryVisual(item) {
  const stack = document.createElement("div");
  stack.className = "story-stack";
  stack.style.setProperty("--story-bg", item.bg);
  stack.append(makeSprite(item.sprite));
  return stack;
}

function makeFaceVisual(choice) {
  const face = document.createElement("div");
  face.className = "face-sprite";
  face.dataset.mood = choice.mood;
  face.style.setProperty("--face-bg", choice.color);
  face.setAttribute("aria-hidden", "true");

  const mouth = document.createElement("span");
  mouth.className = "face-mouth";
  face.append(mouth);
  return face;
}

function makeCalmVisual(choice) {
  const visual = document.createElement("div");
  visual.className = "calm-visual";
  visual.style.background = choice.color;
  visual.setAttribute("aria-hidden", "true");
  const bubble = document.createElement("span");
  visual.append(bubble);
  return visual;
}

function clearBoard() {
  elements.gameBoard.replaceChildren();
}

function makeTile({ label, visual, value, onPick }) {
  const button = document.createElement("button");
  button.className = "answer-tile";
  button.type = "button";
  button.dataset.value = value;
  button.setAttribute("aria-label", label);
  button.append(visual);

  const text = document.createElement("span");
  text.textContent = label;
  button.append(text);

  button.addEventListener("click", () => onPick(button, value));
  return button;
}

function updateStats() {
  elements.starCount.textContent = state.stars;
  elements.streakCount.textContent = state.streak;
  elements.pixelCount.textContent = state.earnedPixels;
  elements.pieceCount.textContent = `${state.earnedPixels} earned ${state.earnedPixels === 1 ? "pixel" : "pixels"}`;
  elements.soundButton.classList.toggle("is-muted", state.muted);
}

function updateModeButtons() {
  elements.modeButtons.forEach((button) => {
    const active = button.dataset.mode === state.mode;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function setFeedback(message) {
  elements.feedbackText.textContent = message;
}

function setQuest({ title, prompt, chip }) {
  elements.questTitle.textContent = title;
  elements.questPrompt.textContent = prompt;
  elements.questChip.textContent = chip;
}

function tone(frequency, duration = 0.12) {
  if (state.muted) return;

  try {
    audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "square";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.05, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
  } catch {
    state.muted = true;
  }
}

function celebrate() {
  tone(640, 0.1);
  window.setTimeout(() => tone(840, 0.12), 90);
}

function speak(text) {
  if (state.muted || !("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.88;
  utterance.pitch = 1.08;
  window.speechSynthesis.speak(utterance);
}

function addWorldPiece() {
  const pieceNames = ["star", "rocket", "castle", "rainbow", "pencil", "bee", "fish", "book"];
  state.pieces.push({
    name: pieceNames[state.pieces.length % pieceNames.length],
    x: 38 + ((state.pieces.length * 47) % 330),
    y: 72 + ((state.pieces.length * 31) % 150)
  });
  state.pieces = state.pieces.slice(-48);
}

function bumpPixelCounter() {
  const stat = elements.pixelCount.closest(".stat");
  stat.classList.remove("is-bumping");
  window.requestAnimationFrame(() => {
    stat.classList.add("is-bumping");
  });
}

function reward(message) {
  state.stars += 1;
  state.earnedPixels += 1;
  state.streak += 1;
  state.rounds += 1;
  addWorldPiece();

  setFeedback(message);
  celebrate();
  saveProgress();
  updateStats();
  bumpPixelCounter();
  drawWorld();

  if (state.rounds > 0 && state.rounds % 3 === 0) {
    window.setTimeout(() => showBreak(false), 650);
  }
}

function miss(correctLabel) {
  state.streak = 0;
  setFeedback(`Good try. The matching tile is ${correctLabel}.`);
  tone(220, 0.14);
  saveProgress();
  updateStats();
}

function renderLetters() {
  const question = pickRandom(letterQuestions);
  state.current = question;
  clearBoard();
  setQuest({
    title: `Find the picture that starts with ${question.letter}`,
    prompt: "One small choice, one bright pixel.",
    chip: "Letter Quest"
  });
  setFeedback("Pick a tile when you are ready.");

  shuffle(question.choices).forEach((choice) => {
    const tile = makeTile({
      label: choice.label,
      value: choice.id,
      visual: makeSprite(choice.sprite),
      onPick: (button, value) => {
        if (button.disabled) return;
        disableTiles();
        if (value === question.answer) {
          button.classList.add("is-correct");
          reward(`${choice.label} starts with ${question.letter}. Pixel earned.`);
        } else {
          button.classList.add("is-wrong");
          const answer = question.choices.find((item) => item.id === question.answer);
          markCorrect(question.answer);
          miss(answer.label);
        }
      }
    });
    elements.gameBoard.append(tile);
  });
}

function renderNumbers() {
  const left = 1 + Math.floor(Math.random() * 5);
  const right = 1 + Math.floor(Math.random() * 5);
  const answer = left + right;
  const choices = shuffle([answer, answer + 1, Math.max(1, answer - 1), answer + 2]).slice(0, 4);

  state.current = { answer };
  clearBoard();
  setQuest({
    title: `Which tile shows ${left} + ${right}?`,
    prompt: "Count the bright blocks.",
    chip: "Number Quest"
  });
  setFeedback("Pick a tile when you are ready.");

  choices.forEach((count) => {
    const tile = makeTile({
      label: `${count}`,
      value: String(count),
      visual: makeCountSprite(count),
      onPick: (button, value) => {
        if (button.disabled) return;
        disableTiles();
        if (Number(value) === answer) {
          button.classList.add("is-correct");
          reward(`${left} plus ${right} is ${answer}. Pixel earned.`);
        } else {
          button.classList.add("is-wrong");
          markCorrect(String(answer));
          miss(String(answer));
        }
      }
    });
    elements.gameBoard.append(tile);
  });
}

function renderColors() {
  const question = pickRandom(colorQuestions);
  const choices = shuffle(colorQuestions).slice(0, 4);
  if (!choices.some((choice) => choice.answer === question.answer)) {
    choices[0] = question;
  }

  state.current = question;
  clearBoard();
  setQuest({
    title: `Find ${question.color}`,
    prompt: "Tap the matching color tile.",
    chip: "Color Quest"
  });
  setFeedback("Pick a tile when you are ready.");

  shuffle(choices).forEach((choice) => {
    const tile = makeTile({
      label: choice.color,
      value: choice.answer,
      visual: makeSwatch(choice.swatch),
      onPick: (button, value) => {
        if (button.disabled) return;
        disableTiles();
        if (value === question.answer) {
          button.classList.add("is-correct");
          reward(`${question.color} found. Pixel earned.`);
        } else {
          button.classList.add("is-wrong");
          markCorrect(question.answer);
          miss(question.color);
        }
      }
    });
    elements.gameBoard.append(tile);
  });
}

function renderStory() {
  const stepNames = ["hero", "place", "twist"];
  const labels = ["Pick a hero", "Pick a place", "Pick a surprise"];
  const chips = ["Story Quest", "Story Quest", "Story Quest"];
  const step = stepNames[state.storyStep];
  const choices = storySets[step];

  clearBoard();
  setQuest({
    title: labels[state.storyStep],
    prompt: state.storyPicks.length ? state.storyPicks.map((pick) => pick.value).join(" ") : "Build a tiny silly story.",
    chip: chips[state.storyStep]
  });
  setFeedback("Pick a tile when you are ready.");

  shuffle(choices).forEach((choice) => {
    const tile = makeTile({
      label: choice.label,
      value: choice.value,
      visual: makeStoryVisual(choice),
      onPick: () => {
        state.storyPicks.push(choice);
        state.storyStep += 1;
        tone(520, 0.08);

        if (state.storyStep >= stepNames.length) {
          const sentence = `${state.storyPicks[0].value} ${state.storyPicks[1].value} ${state.storyPicks[2].value}.`;
          state.storyStep = 0;
          state.storyPicks = [];
          reward(sentence);
          speak(sentence);
          window.setTimeout(renderStory, 900);
        } else {
          renderStory();
        }
      }
    });
    elements.gameBoard.append(tile);
  });
}

function renderFeelings() {
  const question = pickRandom(feelingQuestions);
  state.current = question;
  clearBoard();
  setQuest({
    title: question.title,
    prompt: "Name the feeling, then choose what helps.",
    chip: "Feelings Lab"
  });
  setFeedback("Look at each face and pick the kindest match.");

  shuffle(question.choices).forEach((choice) => {
    const tile = makeTile({
      label: choice.label,
      value: choice.id,
      visual: makeFaceVisual(choice),
      onPick: (button, value) => {
        if (button.disabled) return;
        disableTiles();
        if (value === question.answer) {
          button.classList.add("is-correct");
          reward(`${choice.label} is a helpful pick. Pixel earned.`);
        } else {
          button.classList.add("is-wrong");
          markCorrect(question.answer);
          const answer = question.choices.find((item) => item.id === question.answer);
          miss(answer.label);
        }
      }
    });
    elements.gameBoard.append(tile);
  });
}

function renderCalm() {
  clearBoard();
  setQuest({
    title: "Pick a reset",
    prompt: "Every calm choice counts. Choose what your body needs.",
    chip: "Calm Button"
  });
  setFeedback("Pick one tiny reset. There is no wrong calm choice.");

  calmChoices.forEach((choice) => {
    const tile = makeTile({
      label: choice.label,
      value: choice.id,
      visual: makeCalmVisual(choice),
      onPick: (button) => {
        if (button.disabled) return;
        disableTiles();
        button.classList.add("is-correct");
        reward(choice.text);
        if (choice.id === "bubble" || choice.id === "reset") {
          window.setTimeout(() => showBreak(true), 500);
        }
      }
    });
    elements.gameBoard.append(tile);
  });
}

function renderQuest() {
  updateModeButtons();

  if (state.mode === "letters") renderLetters();
  if (state.mode === "numbers") renderNumbers();
  if (state.mode === "colors") renderColors();
  if (state.mode === "story") renderStory();
  if (state.mode === "feelings") renderFeelings();
  if (state.mode === "calm") renderCalm();
}

function disableTiles() {
  elements.gameBoard.querySelectorAll(".answer-tile").forEach((tile) => {
    tile.disabled = true;
  });
}

function markCorrect(value) {
  elements.gameBoard.querySelectorAll(".answer-tile").forEach((tile) => {
    if (tile.dataset.value === value) {
      tile.classList.add("is-correct");
    }
  });
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}

function startSessionTimer() {
  window.clearInterval(state.sessionInterval);
  elements.sessionTimer.textContent = formatTime(state.sessionRemaining);
  state.sessionInterval = window.setInterval(() => {
    state.sessionRemaining -= 1;
    if (state.sessionRemaining <= 0) {
      state.sessionRemaining = 180;
      showBreak(false);
    }
    elements.sessionTimer.textContent = formatTime(state.sessionRemaining);
  }, 1000);
}

function showBreak(calm) {
  const breakItem = calm ? moveBreaks[moveBreaks.length - 1] : pickRandom(moveBreaks.slice(0, -1));
  state.breakRemaining = breakItem.seconds;
  elements.breakTitle.textContent = breakItem.title;
  elements.breakText.textContent = breakItem.text;
  elements.breakTimer.textContent = state.breakRemaining;
  elements.breakOverlay.classList.remove("is-hidden");
  elements.startBreakButton.focus();
}

function closeBreak() {
  window.clearInterval(state.breakInterval);
  state.breakInterval = null;
  elements.breakOverlay.classList.add("is-hidden");
  elements.nextButton.focus();
}

function startBreakTimer() {
  window.clearInterval(state.breakInterval);
  elements.breakTimer.textContent = state.breakRemaining;
  state.breakInterval = window.setInterval(() => {
    state.breakRemaining -= 1;
    elements.breakTimer.textContent = Math.max(0, state.breakRemaining);

    if (state.breakRemaining <= 0) {
      tone(500, 0.12);
      closeBreak();
    }
  }, 1000);
}

function drawBlock(x, y, size, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, size, size);
  ctx.strokeStyle = palette.black;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, size, size);
}

function drawMiniSprite(name, x, y, scale) {
  const pattern = sprites[name] || sprites.star;
  const colors = spriteColors[name] || spriteColors.star;
  const size = 5 * scale;
  pattern.forEach((row, rowIndex) => {
    row.split("").forEach((cell, columnIndex) => {
      if (cell === "0") return;
      drawBlock(x + columnIndex * size, y + rowIndex * size, size, colors[cell] || palette.black);
    });
  });
}

function drawWorld() {
  const canvas = elements.worldCanvas;
  const width = canvas.width;
  const height = canvas.height;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#cfefff";
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "#fff4d6";
  ctx.fillRect(0, 208, width, 72);

  for (let x = 0; x < width; x += 28) {
    drawBlock(x, 224 + ((x / 28) % 2) * 12, 20, x % 56 === 0 ? palette.leaf : palette.gold);
  }

  drawMiniSprite("sun", 328, 24, 2.2);
  drawMiniSprite("castle", 24, 138, 2.1);

  state.pieces.forEach((piece, index) => {
    const drift = (index % 3) * 8;
    drawMiniSprite(piece.name, piece.x, piece.y + drift, 1.45);
  });

  if (state.pieces.length === 0) {
    ctx.fillStyle = palette.black;
    ctx.font = "bold 20px Trebuchet MS, Arial, sans-serif";
    ctx.fillText("Earn pixels", 150, 138);
  }
}

function getCategories(items) {
  return ["all", ...Array.from(new Set(items.map((item) => item.category)))];
}

function renderGameFilters() {
  const fragment = document.createDocumentFragment();
  getCategories(gameLibrary).forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-chip";
    button.dataset.category = category;
    button.textContent = category === "all" ? "All" : category;
    button.classList.toggle("is-active", state.gameFilter === category);
    fragment.append(button);
  });
  elements.gameFilters.replaceChildren(fragment);
}

function getFilteredGames() {
  const term = elements.gameSearch.value.trim().toLowerCase();
  return gameLibrary.filter((game) => {
    const matchesCategory = state.gameFilter === "all" || game.category === state.gameFilter;
    const haystack = `${game.title} ${game.category} ${game.skill} ${game.play}`.toLowerCase();
    return matchesCategory && (!term || haystack.includes(term));
  });
}

function gameAccent(category) {
  return categoryAccents[category] || "#fff";
}

function renderGameCard(game) {
  const card = document.createElement("article");
  card.className = "game-card";
  card.style.setProperty("--tag-bg", gameAccent(game.category));

  const meta = document.createElement("div");
  meta.className = "game-meta";
  meta.innerHTML = `
    <span class="game-tag">${game.category}</span>
    <span class="game-tag">${game.minutes} min</span>
    <span class="game-tag">${game.offline ? "Offline" : "Screen"}</span>
  `;

  const body = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = game.title;
  const text = document.createElement("p");
  text.textContent = game.play;
  body.append(title, text);

  const start = document.createElement("button");
  start.className = "start-game-button";
  start.type = "button";
  start.dataset.gameId = game.id;
  start.textContent = "Start";

  card.append(meta, body, start);
  return card;
}

function setSpotlight(game) {
  elements.gameSpotlight.style.setProperty("--tag-bg", gameAccent(game.category));
  elements.gameSpotlight.innerHTML = `
    <div>
      <span class="spotlight-tag">${game.category} - ${game.minutes} min - ${game.offline ? "Offline-ready" : "App-guided"}</span>
      <h3>${game.title}</h3>
      <p>${game.setup}</p>
      <p>${game.play}</p>
    </div>
    <button class="primary-action" type="button" data-spotlight-start="${game.id}">
      <span class="next-icon" aria-hidden="true"></span>
      <span>Play</span>
    </button>
  `;
}

function renderGameLibrary() {
  renderGameFilters();
  const filtered = getFilteredGames();
  const fragment = document.createDocumentFragment();

  filtered.forEach((game) => {
    fragment.append(renderGameCard(game));
  });

  elements.gameLibrary.replaceChildren(fragment);
  elements.gameCount.textContent = filtered.length;
  elements.movementCount.textContent = gameLibrary.filter((game) => game.offline).length;

  if (filtered.length) {
    setSpotlight(filtered[0]);
  } else {
    elements.gameSpotlight.innerHTML = "<p>No games match that search yet.</p>";
  }
}

function startLibraryGame(game) {
  setSpotlight(game);

  if (["letters", "numbers", "colors", "story", "feelings", "calm"].includes(game.mode)) {
    state.mode = game.mode;
    state.storyStep = 0;
    state.storyPicks = [];
    renderQuest();
  }

  if (game.mode === "movement") {
    showBreak(false);
  }

  setFeedback(`Try ${game.title}: ${game.play}`);
  document.querySelector("#play").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderQuickCards() {
  const quick = [0, 34, 83].map((index) => printableCards[index]);
  const fragment = document.createDocumentFragment();

  quick.forEach((card) => {
    fragment.append(renderActivityCard(card, "resource-card"));
  });

  elements.quickCards.replaceChildren(fragment);
}

function populateCardFilters() {
  const categories = getCategories(printableCards);
  const current = elements.cardCategoryFilter.value || "all";
  elements.cardCategoryFilter.replaceChildren();

  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category === "all" ? "All categories" : category;
    elements.cardCategoryFilter.append(option);
  });

  elements.cardCategoryFilter.value = categories.includes(current) ? current : "all";
}

function getFilteredCards() {
  const category = elements.cardCategoryFilter.value || "all";
  return printableCards.filter((card) => category === "all" || card.category === category);
}

function renderActivityCard(card, extraClass = "") {
  const article = document.createElement("article");
  article.className = `activity-card ${extraClass}`.trim();
  article.style.setProperty("--card-accent", gameAccent(card.category));
  article.innerHTML = `
    <span class="card-number">#${String(card.number).padStart(3, "0")} - ${card.category} - ${card.minutes} min</span>
    <h3>${card.title}</h3>
    <p>${card.task}</p>
    <p><strong>Grown-up cue:</strong> ${card.cue}</p>
    <div class="card-footer">
      <span class="game-tag">${card.skill}</span>
      <span class="game-tag">Offline friendly</span>
    </div>
  `;
  return article;
}

function renderCardPreview() {
  const cards = getFilteredCards();
  const rotated = [...cards.slice(state.cardPreviewSeed), ...cards.slice(0, state.cardPreviewSeed)];
  const preview = rotated.slice(0, 12);
  const fragment = document.createDocumentFragment();

  preview.forEach((card) => {
    fragment.append(renderActivityCard(card));
  });

  elements.printCardPreview.replaceChildren(fragment);
  elements.cardCount.textContent = printableCards.length;
}

function renderPrintDeck() {
  const fragment = document.createDocumentFragment();
  printableCards.forEach((card) => {
    fragment.append(renderActivityCard(card));
  });
  elements.printDeck.replaceChildren(fragment);
}

function renderResourceSystems() {
  populateCardFilters();
  renderQuickCards();
  renderGameLibrary();
  renderCardPreview();
  renderPrintDeck();
}

function drawStudio() {
  const cols = 16;
  const rows = 12;
  const cell = 20;

  studioCtx.clearRect(0, 0, elements.studioCanvas.width, elements.studioCanvas.height);
  studioCtx.fillStyle = "#fffaf0";
  studioCtx.fillRect(0, 0, elements.studioCanvas.width, elements.studioCanvas.height);

  state.studioPixels.forEach((pixel) => {
    studioCtx.fillStyle = pixel.color;
    studioCtx.fillRect(pixel.x * cell, pixel.y * cell, cell, cell);
  });

  studioCtx.strokeStyle = "rgba(23, 32, 42, 0.22)";
  studioCtx.lineWidth = 1;
  for (let x = 0; x <= cols; x += 1) {
    studioCtx.beginPath();
    studioCtx.moveTo(x * cell, 0);
    studioCtx.lineTo(x * cell, rows * cell);
    studioCtx.stroke();
  }
  for (let y = 0; y <= rows; y += 1) {
    studioCtx.beginPath();
    studioCtx.moveTo(0, y * cell);
    studioCtx.lineTo(cols * cell, y * cell);
    studioCtx.stroke();
  }
}

function paintStudioAt(clientX, clientY) {
  const rect = elements.studioCanvas.getBoundingClientRect();
  const x = Math.floor(((clientX - rect.left) / rect.width) * 16);
  const y = Math.floor(((clientY - rect.top) / rect.height) * 12);

  if (x < 0 || x > 15 || y < 0 || y > 11) return;

  const nextPixels = state.studioPixels.filter((pixel) => pixel.x !== x || pixel.y !== y);
  nextPixels.push({ x, y, color: state.studioColor });
  state.studioPixels = nextPixels.slice(-192);
  saveStudio();
  drawStudio();
  tone(360 + x * 12, 0.04);
}

function renderStudioPalette() {
  const colors = [palette.coral, palette.gold, palette.leaf, palette.sky, palette.violet, palette.pink, palette.tealDark, palette.white];
  const fragment = document.createDocumentFragment();

  colors.forEach((color) => {
    const button = document.createElement("button");
    button.className = "palette-button";
    button.type = "button";
    button.style.setProperty("--paint", color);
    button.setAttribute("aria-label", `Paint ${color}`);
    button.classList.toggle("is-active", color === state.studioColor);
    button.addEventListener("click", () => {
      state.studioColor = color;
      saveStudio();
      renderStudioPalette();
    });
    fragment.append(button);
  });

  elements.studioPalette.replaceChildren(fragment);
}

function sparkleStudio() {
  const colors = [palette.coral, palette.gold, palette.leaf, palette.sky, palette.violet, palette.pink];
  const pixels = [];

  for (let index = 0; index < 46; index += 1) {
    pixels.push({
      x: Math.floor(Math.random() * 16),
      y: Math.floor(Math.random() * 12),
      color: colors[index % colors.length]
    });
  }

  state.studioPixels = pixels;
  saveStudio();
  drawStudio();
  celebrate();
}

function paintGuidePattern(patternName, color = "#d5f2ff") {
  const pattern = guidePatterns[patternName] || guidePatterns.star;
  const nextPixels = state.studioPixels.filter((pixel) => (
    !pattern.some(([x, y]) => pixel.x === x && pixel.y === y)
  ));

  pattern.forEach(([x, y], index) => {
    nextPixels.push({
      x,
      y,
      color: index % 5 === 0 ? palette.white : color
    });
  });

  state.studioPixels = nextPixels.slice(-192);
  saveStudio();
  drawStudio();
}

function mixPotion() {
  const adjective = pickRandom(potionAdjectives);
  const subject = pickRandom(potionSubjects);
  state.currentPotion = {
    title: `Draw a ${adjective} ${subject.name}`,
    guide: subject.guide,
    color: subject.color,
    prompt: `Try big shapes first, then add ${adjective} details.`
  };
  renderPotion();
  saveStudio();
  celebrate();
}

function renderPotion() {
  if (!state.currentPotion) {
    state.currentPotion = {
      title: "Draw a rainbow rocket",
      guide: "rocket",
      color: palette.coral,
      prompt: "Mix the potion for a new silly thing to draw."
    };
  }

  elements.potionTitle.textContent = state.currentPotion.title;
  elements.potionPrompt.textContent = state.currentPotion.prompt;
  elements.potionChip.textContent = "Picture Potion";
}

function getFilteredTutorials() {
  const term = elements.tutorialSearch.value.trim().toLowerCase();
  return drawingTutorials.filter((tutorial) => {
    const haystack = `${tutorial.title} ${tutorial.group} ${tutorial.steps.join(" ")}`.toLowerCase();
    return !term || haystack.includes(term);
  });
}

function renderTutorialCard(tutorial) {
  const card = document.createElement("article");
  card.className = "tutorial-card";
  card.innerHTML = `
    <div class="tutorial-thumb" style="--thumb-bg: ${tutorial.color}">${tutorial.thumb}</div>
    <span class="game-tag">${tutorial.group}</span>
    <h4>${tutorial.title}</h4>
    <p>${tutorial.steps[0]}</p>
    <button type="button" data-tutorial-id="${tutorial.id}">Start</button>
  `;
  return card;
}

function setTutorialSpotlight(tutorial) {
  state.currentTutorial = tutorial;
  elements.tutorialSpotlight.innerHTML = `
    <div>
      <span class="spotlight-tag">${tutorial.group} - 5 easy steps</span>
      <h4>${tutorial.title}</h4>
      <div class="tutorial-steps">
        ${tutorial.steps.map((step, index) => `<div class="tutorial-step">${index + 1}. ${step}</div>`).join("")}
      </div>
    </div>
    <button class="primary-action" type="button" data-guide-tutorial="${tutorial.id}">
      <span class="next-icon" aria-hidden="true"></span>
      <span>Add Guide</span>
    </button>
  `;
  saveCurrentUserProfile();
}

function renderTutorials() {
  const tutorials = getFilteredTutorials();
  const fragment = document.createDocumentFragment();

  tutorials.forEach((tutorial) => {
    fragment.append(renderTutorialCard(tutorial));
  });

  elements.tutorialGrid.replaceChildren(fragment);
  elements.tutorialCount.textContent = drawingTutorials.length;

  if (!state.currentTutorial || !tutorials.some((tutorial) => tutorial.id === state.currentTutorial.id)) {
    setTutorialSpotlight(tutorials[0] || drawingTutorials[0]);
  }
}

function startTutorial(tutorial) {
  setTutorialSpotlight(tutorial);
  paintGuidePattern(tutorial.guide, tutorial.color);
  setFeedback(`Drawing guide added: ${tutorial.title}. Follow the five steps below.`);
  document.querySelector("#studio").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderCupcakeControls() {
  const controls = [
    { key: "frosting", label: "Frosting", colors: [palette.pink, palette.sky, palette.violet, palette.gold] },
    { key: "wrapper", label: "Wrapper", colors: [palette.sky, palette.coral, palette.leaf, palette.tealDark] },
    { key: "topping", label: "Topping", colors: [palette.gold, palette.pink, palette.white, palette.leaf] }
  ];
  const fragment = document.createDocumentFragment();

  controls.forEach((control) => {
    control.colors.forEach((color, index) => {
      const button = document.createElement("button");
      button.className = "cupcake-option";
      button.type = "button";
      button.style.setProperty("--option-bg", color);
      button.textContent = `${control.label} ${index + 1}`;
      button.addEventListener("click", () => {
        state.cupcake[control.key] = color;
        state.cupcake.name = makeCupcakeName();
        updateCupcakeText();
        saveCurrentUserProfile();
      });
      fragment.append(button);
    });
  });

  elements.cupcakeButtons.replaceChildren(fragment);
  updateCupcakeText();
}

function makeCupcakeName() {
  const names = ["Quantum Sprinkle", "Rainbow Orbit", "Star Swirl", "Pixel Pop", "Moonbeam", "Superposition"];
  return `${pickRandom(names)} Cupcake`;
}

function updateCupcakeText() {
  elements.cupcakeName.textContent = state.cupcake.name;
  elements.cupcakeDescription.textContent = `Phase: ${state.cupcake.phase}. Tap Entangle to remix colors and orbit sprinkles.`;
}

function entangleCupcake() {
  const colors = [palette.coral, palette.gold, palette.leaf, palette.sky, palette.violet, palette.pink];
  const phases = ["sparkle", "orbit", "glow", "rainbow"];
  state.cupcake = {
    frosting: pickRandom(colors),
    wrapper: pickRandom(colors),
    topping: pickRandom(colors),
    phase: pickRandom(phases),
    name: makeCupcakeName()
  };
  updateCupcakeText();
  saveCurrentUserProfile();
  celebrate();
}

function drawCupcake() {
  state.cupcakeFrame += 1;
  const frame = state.cupcakeFrame;
  const canvas = elements.cupcakeCanvas;
  const width = canvas.width;
  const height = canvas.height;

  cupcakeCtx.clearRect(0, 0, width, height);
  cupcakeCtx.fillStyle = "#dff7ff";
  cupcakeCtx.fillRect(0, 0, width, height);

  for (let index = 0; index < 8; index += 1) {
    const angle = frame / 40 + index * 0.8;
    const x = 180 + Math.cos(angle) * 110;
    const y = 104 + Math.sin(angle) * 46;
    cupcakeCtx.fillStyle = [palette.pink, palette.gold, palette.sky, palette.leaf][index % 4];
    cupcakeCtx.fillRect(x, y, 12, 12);
  }

  cupcakeCtx.fillStyle = state.cupcake.wrapper;
  cupcakeCtx.beginPath();
  cupcakeCtx.moveTo(116, 138);
  cupcakeCtx.lineTo(244, 138);
  cupcakeCtx.lineTo(224, 232);
  cupcakeCtx.lineTo(136, 232);
  cupcakeCtx.closePath();
  cupcakeCtx.fill();
  cupcakeCtx.strokeStyle = palette.black;
  cupcakeCtx.lineWidth = 6;
  cupcakeCtx.stroke();

  cupcakeCtx.fillStyle = state.cupcake.frosting;
  cupcakeCtx.beginPath();
  cupcakeCtx.arc(180, 130, 62, Math.PI, 0);
  cupcakeCtx.arc(134, 130, 32, Math.PI, 0);
  cupcakeCtx.arc(226, 130, 32, Math.PI, 0);
  cupcakeCtx.lineTo(256, 146);
  cupcakeCtx.lineTo(104, 146);
  cupcakeCtx.closePath();
  cupcakeCtx.fill();
  cupcakeCtx.stroke();

  cupcakeCtx.fillStyle = state.cupcake.topping;
  for (let index = 0; index < 16; index += 1) {
    const x = 122 + (index * 23) % 116;
    const y = 88 + ((index * 17 + frame) % 42);
    cupcakeCtx.fillRect(x, y, 12, 5);
  }

  cupcakeCtx.fillStyle = palette.white;
  cupcakeCtx.font = "bold 18px Trebuchet MS, Arial, sans-serif";
  cupcakeCtx.fillText("Q", 174, 196);

  window.requestAnimationFrame(drawCupcake);
}

function saveCupcakeToStudio() {
  paintGuidePattern("cupcake", state.cupcake.frosting);
  setFeedback(`${state.cupcake.name} became a pixel guide in the studio.`);
}

function drawStemPiece(piece) {
  const cell = 30;
  const x = piece.x * cell;
  const y = piece.y * cell;
  const tool = stemTools.find((item) => item.id === piece.tool) || stemTools[0];

  stemCtx.fillStyle = tool.color;
  stemCtx.strokeStyle = palette.black;
  stemCtx.lineWidth = 3;

  if (piece.tool === "wheel") {
    stemCtx.beginPath();
    stemCtx.arc(x + 15, y + 15, 13, 0, Math.PI * 2);
    stemCtx.fill();
    stemCtx.stroke();
    stemCtx.beginPath();
    stemCtx.arc(x + 15, y + 15, 4, 0, Math.PI * 2);
    stemCtx.fillStyle = palette.white;
    stemCtx.fill();
    stemCtx.stroke();
    return;
  }

  if (piece.tool === "ramp") {
    stemCtx.beginPath();
    stemCtx.moveTo(x + 3, y + 26);
    stemCtx.lineTo(x + 27, y + 26);
    stemCtx.lineTo(x + 27, y + 5);
    stemCtx.closePath();
    stemCtx.fill();
    stemCtx.stroke();
    return;
  }

  if (piece.tool === "plant") {
    stemCtx.fillRect(x + 12, y + 12, 6, 16);
    stemCtx.strokeRect(x + 12, y + 12, 6, 16);
    stemCtx.beginPath();
    stemCtx.arc(x + 10, y + 12, 8, 0, Math.PI * 2);
    stemCtx.arc(x + 20, y + 11, 8, 0, Math.PI * 2);
    stemCtx.fill();
    stemCtx.stroke();
    return;
  }

  if (piece.tool === "water") {
    stemCtx.beginPath();
    stemCtx.moveTo(x + 15, y + 4);
    stemCtx.quadraticCurveTo(x + 29, y + 18, x + 15, y + 28);
    stemCtx.quadraticCurveTo(x + 1, y + 18, x + 15, y + 4);
    stemCtx.fill();
    stemCtx.stroke();
    return;
  }

  if (piece.tool === "spark") {
    stemCtx.beginPath();
    stemCtx.moveTo(x + 15, y + 2);
    stemCtx.lineTo(x + 20, y + 12);
    stemCtx.lineTo(x + 29, y + 15);
    stemCtx.lineTo(x + 20, y + 19);
    stemCtx.lineTo(x + 15, y + 29);
    stemCtx.lineTo(x + 10, y + 19);
    stemCtx.lineTo(x + 1, y + 15);
    stemCtx.lineTo(x + 10, y + 12);
    stemCtx.closePath();
    stemCtx.fill();
    stemCtx.stroke();
    return;
  }

  const height = piece.tool === "beam" ? 14 : 26;
  stemCtx.fillRect(x + 3, y + (30 - height) / 2, 24, height);
  stemCtx.strokeRect(x + 3, y + (30 - height) / 2, 24, height);
}

function drawStemBoard() {
  const canvas = elements.stemCanvas;
  stemCtx.clearRect(0, 0, canvas.width, canvas.height);
  stemCtx.fillStyle = "#dff7ff";
  stemCtx.fillRect(0, 0, canvas.width, canvas.height);

  stemCtx.fillStyle = "#fff4d6";
  stemCtx.fillRect(0, 244, canvas.width, 56);

  if (state.currentStem.category === "Engineering") {
    stemCtx.fillStyle = "#8cc7ff";
    stemCtx.fillRect(0, 214, canvas.width, 30);
  }

  stemCtx.strokeStyle = "rgba(23, 32, 42, 0.16)";
  stemCtx.lineWidth = 1;
  for (let x = 0; x <= 18; x += 1) {
    stemCtx.beginPath();
    stemCtx.moveTo(x * 30, 0);
    stemCtx.lineTo(x * 30, 300);
    stemCtx.stroke();
  }
  for (let y = 0; y <= 10; y += 1) {
    stemCtx.beginPath();
    stemCtx.moveTo(0, y * 30);
    stemCtx.lineTo(540, y * 30);
    stemCtx.stroke();
  }

  state.stemPieces.forEach(drawStemPiece);
}

function renderStemTools() {
  const fragment = document.createDocumentFragment();
  stemTools.forEach((tool) => {
    const button = document.createElement("button");
    button.className = "stem-tool";
    button.type = "button";
    button.dataset.tool = tool.id;
    button.style.setProperty("--tool-bg", tool.color);
    button.textContent = tool.label;
    button.classList.toggle("is-active", state.stemTool === tool.id);
    fragment.append(button);
  });
  elements.stemTools.replaceChildren(fragment);
}

function updateStemChallenge() {
  elements.stemBadge.textContent = state.currentStem.category;
  elements.stemChallengeTitle.textContent = state.currentStem.title;
  elements.stemChallengeText.textContent = `${state.currentStem.goal} ${state.currentStem.twist}`;
  elements.stemPieceCount.textContent = `${state.stemPieces.length} ${state.stemPieces.length === 1 ? "part" : "parts"}`;
  elements.stemGoalCount.textContent = `Goal ${state.currentStem.minPieces}`;
  elements.stemBuiltCount.textContent = state.stemPieces.length;
}

function getFilteredStemActivities() {
  const term = elements.stemSearch.value.trim().toLowerCase();
  return stemActivities.filter((activity) => {
    const haystack = `${activity.title} ${activity.category} ${activity.goal} ${activity.twist}`.toLowerCase();
    return !term || haystack.includes(term);
  });
}

function renderStemCard(activity) {
  const card = document.createElement("article");
  card.className = "stem-card";
  card.innerHTML = `
    <span class="game-tag">${activity.category}</span>
    <h3>${activity.title}</h3>
    <p>${activity.goal}</p>
    <p>${activity.twist}</p>
    <button type="button" data-stem-id="${activity.id}">Build</button>
  `;
  return card;
}

function renderStemGrid() {
  const activities = getFilteredStemActivities();
  const fragment = document.createDocumentFragment();
  activities.forEach((activity) => {
    fragment.append(renderStemCard(activity));
  });
  elements.stemGrid.replaceChildren(fragment);
  elements.stemCount.textContent = stemActivities.length;
}

function startStemActivity(activity) {
  state.currentStem = activity;
  state.stemPieces = [];
  renderStemTools();
  updateStemChallenge();
  drawStemBoard();
  saveCurrentUserProfile();
  setFeedback(`STEM build ready: ${activity.title}. Tap tools, then place parts on the board.`);
  document.querySelector("#stem-lab").scrollIntoView({ behavior: "smooth", block: "start" });
}

function placeStemPiece(clientX, clientY) {
  const rect = elements.stemCanvas.getBoundingClientRect();
  const x = Math.floor(((clientX - rect.left) / rect.width) * 18);
  const y = Math.floor(((clientY - rect.top) / rect.height) * 10);

  if (x < 0 || x > 17 || y < 0 || y > 9) return;

  const nextPieces = state.stemPieces.filter((piece) => !(piece.x === x && piece.y === y));
  nextPieces.push({ x, y, tool: state.stemTool });
  state.stemPieces = nextPieces.slice(-160);
  updateStemChallenge();
  drawStemBoard();
  saveCurrentUserProfile();
  tone(300 + y * 22, 0.04);
}

function testStemBuild() {
  const usedTools = new Set(state.stemPieces.map((piece) => piece.tool));
  const hasNeededTool = state.currentStem.parts.some((part) => usedTools.has(part));
  const enoughPieces = state.stemPieces.length >= state.currentStem.minPieces;

  if (enoughPieces && hasNeededTool) {
    reward(`${state.currentStem.title} tested. STEM pixel earned.`);
    return;
  }

  setFeedback(`Keep building: use ${state.currentStem.parts.join(", ")} and place at least ${state.currentStem.minPieces} parts.`);
  tone(240, 0.12);
}

function initStemLab() {
  renderStemTools();
  renderStemGrid();
  updateStemChallenge();
  drawStemBoard();
}

function initStudio(shouldLoad = true) {
  if (shouldLoad) {
    loadStudio();
  }
  renderStudioPalette();
  renderPotion();
  renderTutorials();
  renderCupcakeControls();
  drawStudio();
}

function attachEvents() {
  elements.modeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      state.mode = button.dataset.mode;
      state.storyStep = 0;
      state.storyPicks = [];
      renderQuest();
    });
  });

  elements.nextButton.addEventListener("click", renderQuest);
  elements.moveButton.addEventListener("click", () => showBreak(false));
  elements.calmButton.addEventListener("click", () => showBreak(true));
  elements.seasonalMoveButton.addEventListener("click", () => showBreak(false));
  elements.doneBreakButton.addEventListener("click", closeBreak);
  elements.startBreakButton.addEventListener("click", startBreakTimer);
  elements.printButton.addEventListener("click", () => window.print());
  elements.shuffleCardsButton.addEventListener("click", () => {
    const cards = getFilteredCards();
    state.cardPreviewSeed = cards.length ? (state.cardPreviewSeed + 17) % cards.length : 0;
    renderCardPreview();
  });

  elements.cardCategoryFilter.addEventListener("change", () => {
    state.cardPreviewSeed = 0;
    renderCardPreview();
  });

  elements.gameSearch.addEventListener("input", renderGameLibrary);

  elements.gameFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    state.gameFilter = button.dataset.category;
    renderGameLibrary();
  });

  elements.gameLibrary.addEventListener("click", (event) => {
    const button = event.target.closest("[data-game-id]");
    if (!button) return;
    const game = gameLibrary.find((item) => item.id === button.dataset.gameId);
    if (game) startLibraryGame(game);
  });

  elements.gameSpotlight.addEventListener("click", (event) => {
    const button = event.target.closest("[data-spotlight-start]");
    if (!button) return;
    const game = gameLibrary.find((item) => item.id === button.dataset.spotlightStart);
    if (game) startLibraryGame(game);
  });

  elements.surpriseGameButton.addEventListener("click", () => {
    const game = pickRandom(gameLibrary);
    state.gameFilter = "all";
    elements.gameSearch.value = "";
    renderGameLibrary();
    startLibraryGame(game);
  });

  elements.loginButton.addEventListener("click", openAuth);
  elements.authCloseButton.addEventListener("click", closeAuth);
  elements.authForm.addEventListener("submit", handleAuthSubmit);
  elements.logoutButton.addEventListener("click", () => {
    saveCurrentUserProfile();
    state.currentUser = null;
    localStorage.removeItem(SESSION_KEY);
    updateAccountUi();
    setFeedback("Logged out. Guest play stays on this device.");
  });

  elements.studioCanvas.addEventListener("pointerdown", (event) => {
    elements.studioCanvas.setPointerCapture(event.pointerId);
    paintStudioAt(event.clientX, event.clientY);
  });

  elements.studioCanvas.addEventListener("pointermove", (event) => {
    if (event.buttons !== 1) return;
    paintStudioAt(event.clientX, event.clientY);
  });

  elements.sparkleStudioButton.addEventListener("click", sparkleStudio);
  elements.potionButton.addEventListener("click", mixPotion);
  elements.guideButton.addEventListener("click", () => {
    paintGuidePattern(state.currentPotion?.guide || "rocket", state.currentPotion?.color || palette.coral);
    setFeedback(`${state.currentPotion?.title || "A drawing guide"} is ready on the board.`);
  });
  elements.tutorialSearch.addEventListener("input", renderTutorials);
  elements.tutorialGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-tutorial-id]");
    if (!button) return;
    const tutorial = drawingTutorials.find((item) => item.id === button.dataset.tutorialId);
    if (tutorial) startTutorial(tutorial);
  });
  elements.tutorialSpotlight.addEventListener("click", (event) => {
    const button = event.target.closest("[data-guide-tutorial]");
    if (!button) return;
    const tutorial = drawingTutorials.find((item) => item.id === button.dataset.guideTutorial);
    if (tutorial) startTutorial(tutorial);
  });
  elements.entangleCupcakeButton.addEventListener("click", entangleCupcake);
  elements.saveCupcakeButton.addEventListener("click", saveCupcakeToStudio);
  elements.stemTools.addEventListener("click", (event) => {
    const button = event.target.closest("[data-tool]");
    if (!button) return;
    state.stemTool = button.dataset.tool;
    renderStemTools();
    saveCurrentUserProfile();
  });
  elements.stemCanvas.addEventListener("pointerdown", (event) => {
    elements.stemCanvas.setPointerCapture(event.pointerId);
    placeStemPiece(event.clientX, event.clientY);
  });
  elements.stemCanvas.addEventListener("pointermove", (event) => {
    if (event.buttons !== 1) return;
    placeStemPiece(event.clientX, event.clientY);
  });
  elements.stemSearch.addEventListener("input", renderStemGrid);
  elements.stemGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-stem-id]");
    if (!button) return;
    const activity = stemActivities.find((item) => item.id === button.dataset.stemId);
    if (activity) startStemActivity(activity);
  });
  elements.randomStemButton.addEventListener("click", () => startStemActivity(pickRandom(stemActivities)));
  elements.testStemButton.addEventListener("click", testStemBuild);
  elements.clearStemButton.addEventListener("click", () => {
    state.stemPieces = [];
    updateStemChallenge();
    drawStemBoard();
    saveCurrentUserProfile();
    setFeedback("STEM board cleared. Ready for a new build.");
  });

  elements.clearStudioButton.addEventListener("click", () => {
    state.studioPixels = [];
    saveStudio();
    drawStudio();
    setFeedback("Pixel Studio is clear and ready.");
  });

  elements.soundButton.addEventListener("click", () => {
    state.muted = !state.muted;
    saveProgress();
    updateStats();
    if (!state.muted) tone(440, 0.08);
  });

  elements.resetButton.addEventListener("click", () => {
    const confirmed = window.confirm("Reset Zemira's pixels?");
    if (!confirmed) return;
    state.stars = 0;
    state.earnedPixels = 0;
    state.streak = 0;
    state.rounds = 0;
    state.pieces = [];
    state.stemPieces = [];
    saveProgress();
    updateStats();
    drawWorld();
    updateStemChallenge();
    drawStemBoard();
    setFeedback("Fresh board. New pixels are ready.");
  });
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator) || location.protocol === "file:") return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

async function init() {
  await initPixelDatabase();
  const restoredUser = await restoreCurrentUser();

  if (!restoredUser) {
    loadProgress();
    loadStudio();
  }

  attachEvents();
  updateAccountUi();
  updateStats();
  renderResourceSystems();
  initStudio(false);
  initStemLab();
  renderQuest();
  drawWorld();
  drawCupcake();
  startSessionTimer();
  registerServiceWorker();
}

init();
