/**
 * Pearson A1 — UNIT 3 TEST | Version B (интерактив).
 * Ключи из PDF (стр. с Answers), кроме блока с местоимениями (a/b/c):
 * в ответах учебника он не выделен отдельно — использованы стандартные формы.
 * Аудирование 1: по ключу PDF (предметы) + формулировки как в UT3.01.
 */
const AUDIO_SRC = "audio/UT3.01.mp3";

/** Аудирование 1 — правильные варианты (A/B) по порядку вопросов 1–5. */
const LISTENING_MC_CORRECT = ["B", "B", "A", "A", "B"];

const botToken = "8543757949:AAHkb7EeGKgHpNsH7DJN0sc3jgoM-3U4Ibg";
const chatId = "385632170";

const LS_KEY = "unit3b_test_state_v1";

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function stripDuplicateOptionLetter(key, text) {
  const t = String(text).trim();
  const letter = String(key).charAt(0);
  if (!letter) return text;
  const re = new RegExp(`^${letter}\\)\\s*`, "i");
  return t.replace(re, "").trim() || t;
}

function optionCaption(key, text) {
  return `${key}) ${stripDuplicateOptionLetter(key, text)}`;
}

function shuffleCopy(array) {
  const a = array.slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** @typedef {{ key: string, text: string }} TestOption */
/**
 * @typedef {{
 *   id: string;
 *   prompt: string;
 *   options?: TestOption[];
 *   correctKey?: string;
 *   wordBank?: string[];
 *   correctSentence?: string;
 * }} TestQuestion
 */

/**
 * @typedef {{
 *   title: string;
 *   instruction?: string;
 *   audio?: boolean;
 *   inputKind?: "radio" | "select" | "wordOrder";
 *   insertReadingPassageBefore?: boolean;
 *   questions: TestQuestion[];
 * }} Exercise
 */

/** @type {{ title: string; exercises: Exercise[] }[]} */
const TEST_BLUEPRINT = [];

function pushPart(title) {
  const part = { title, exercises: [] };
  TEST_BLUEPRINT.push(part);
  return part;
}

function pushExercise(part, ex) {
  part.exercises.push(ex);
}

const partA = pushPart("Часть A — Grammar, Vocabulary and How to…");

pushExercise(partA, {
  title: "Grammar 1 — Choose the correct alternative",
  instruction: "Выберите правильный вариант (как в учебнике: варианты через «/»).",
  questions: [
    {
      id: "g1p1",
      prompt: "Rosa is ___ best friend.",
      options: [
        { key: "A", text: "John's" },
        { key: "B", text: "John" },
      ],
      correctKey: "A",
    },
    {
      id: "g1p2",
      prompt: "My ___ has a blue bag.",
      options: [
        { key: "A", text: "sister" },
        { key: "B", text: "sister's" },
      ],
      correctKey: "A",
    },
    {
      id: "g1p3",
      prompt: "What is ___ phone number?",
      options: [
        { key: "A", text: "Zara" },
        { key: "B", text: "Zara's" },
      ],
      correctKey: "B",
    },
    {
      id: "g1p4",
      prompt: "___ really likes her camera.",
      options: [
        { key: "A", text: "Xin's" },
        { key: "B", text: "Xin" },
      ],
      correctKey: "B",
    },
    {
      id: "g1p5",
      prompt: "This is my ___ car.",
      options: [
        { key: "A", text: "father's" },
        { key: "B", text: "fathers" },
      ],
      correctKey: "A",
    },
  ],
});

pushExercise(partA, {
  title: "Grammar 1b — Choose the correct answer (a, b or c)",
  instruction:
    "Выберите правильный ответ",
  questions: [
    {
      id: "g1b1",
      prompt: "Tara doesn't live with ___ parents.",
      options: [
        { key: "A", text: "them" },
        { key: "B", text: "her" },
        { key: "C", text: "she" },
      ],
      correctKey: "B",
    },
    {
      id: "g1b2",
      prompt: "Joe is my best friend. ___ is a police officer.",
      options: [
        { key: "A", text: "He" },
        { key: "B", text: "They" },
        { key: "C", text: "Him" },
      ],
      correctKey: "A",
    },
    {
      id: "g1b3",
      prompt: "My manager Lucia always helps ___.",
      options: [
        { key: "A", text: "we" },
        { key: "B", text: "I" },
        { key: "C", text: "me" },
      ],
      correctKey: "C",
    },
    {
      id: "g1b4",
      prompt: "We live in São Paolo. ___ is a great city.",
      options: [
        { key: "A", text: "She" },
        { key: "B", text: "It" },
        { key: "C", text: "He" },
      ],
      correctKey: "B",
    },
    {
      id: "g1b5",
      prompt: "Miriam has two brothers. She likes ___ a lot.",
      options: [
        { key: "A", text: "them" },
        { key: "B", text: "they" },
        { key: "C", text: "him" },
      ],
      correctKey: "A",
    },
    {
      id: "g1b6",
      prompt: "Do you like ___ new job?",
      options: [
        { key: "A", text: "you" },
        { key: "B", text: "it" },
        { key: "C", text: "your" },
      ],
      correctKey: "C",
    },
  ],
});

pushExercise(partA, {
  title: "Grammar 2 — Complete the sentences",
  inputKind: "select",
  instruction:
    "Дополните предложения словами и фразами из рамки: an, any, do, don't, don't have, do you have, have, some.",
  questions: [
    {
      id: "g2q1",
      prompt: "I have ___ email from my friend.",
      options: [
        { key: "A", text: "an" },
        { key: "B", text: "any" },
        { key: "C", text: "do" },
        { key: "D", text: "don't" },
        { key: "E", text: "don't have" },
        { key: "F", text: "do you have" },
        { key: "G", text: "have" },
        { key: "H", text: "some" },
      ],
      correctKey: "A",
    },
    {
      id: "g2q2",
      prompt: "___ a tablet?",
      options: [
        { key: "A", text: "an" },
        { key: "B", text: "any" },
        { key: "C", text: "do" },
        { key: "D", text: "don't" },
        { key: "E", text: "don't have" },
        { key: "F", text: "do you have" },
        { key: "G", text: "have" },
        { key: "H", text: "some" },
      ],
      correctKey: "F",
    },
    {
      id: "g2q3",
      prompt: "No, I ___.",
      options: [
        { key: "A", text: "an" },
        { key: "B", text: "any" },
        { key: "C", text: "do" },
        { key: "D", text: "don't" },
        { key: "E", text: "don't have" },
        { key: "F", text: "do you have" },
        { key: "G", text: "have" },
        { key: "H", text: "some" },
      ],
      correctKey: "D",
    },
    {
      id: "g2q4",
      prompt: "I have a brother, but I ___ a sister.",
      options: [
        { key: "A", text: "an" },
        { key: "B", text: "any" },
        { key: "C", text: "do" },
        { key: "D", text: "don't" },
        { key: "E", text: "don't have" },
        { key: "F", text: "do you have" },
        { key: "G", text: "have" },
        { key: "H", text: "some" },
      ],
      correctKey: "E",
    },
    {
      id: "g2q5",
      prompt: "They have ___ notebooks.",
      options: [
        { key: "A", text: "an" },
        { key: "B", text: "any" },
        { key: "C", text: "do" },
        { key: "D", text: "don't" },
        { key: "E", text: "don't have" },
        { key: "F", text: "do you have" },
        { key: "G", text: "have" },
        { key: "H", text: "some" },
      ],
      correctKey: "H",
    },
    {
      id: "g2q6",
      prompt: "I ___ a cup of coffee in the morning.",
      options: [
        { key: "A", text: "an" },
        { key: "B", text: "any" },
        { key: "C", text: "do" },
        { key: "D", text: "don't" },
        { key: "E", text: "don't have" },
        { key: "F", text: "do you have" },
        { key: "G", text: "have" },
        { key: "H", text: "some" },
      ],
      correctKey: "G",
    },
    {
      id: "g2q7",
      prompt: "Do you have a laptop? Yes, I ___.",
      options: [
        { key: "A", text: "an" },
        { key: "B", text: "any" },
        { key: "C", text: "do" },
        { key: "D", text: "don't" },
        { key: "E", text: "don't have" },
        { key: "F", text: "do you have" },
        { key: "G", text: "have" },
        { key: "H", text: "some" },
      ],
      correctKey: "C",
    },
    {
      id: "g2q8",
      prompt: "I don't have ___ pens.",
      options: [
        { key: "A", text: "an" },
        { key: "B", text: "any" },
        { key: "C", text: "do" },
        { key: "D", text: "don't" },
        { key: "E", text: "don't have" },
        { key: "F", text: "do you have" },
        { key: "G", text: "have" },
        { key: "H", text: "some" },
      ],
      correctKey: "B",
    },
  ],
});

pushExercise(partA, {
  title: "Grammar 3 — Choose the correct answer (a or b)",
  instruction: "Выберите правильный вариант",
  questions: [
    {
      id: "g3q1",
      prompt: "We ___ tablets. We have five!",
      options: [
        { key: "A", text: "love" },
        { key: "B", text: "don't like" },
      ],
      correctKey: "A",
    },
    {
      id: "g3q2",
      prompt: "Do you ___ shopping?",
      options: [
        { key: "A", text: "think" },
        { key: "B", text: "like" },
      ],
      correctKey: "B",
    },
    {
      id: "g3q3",
      prompt: "Arun and Kai ___ tennis.",
      options: [
        { key: "A", text: "love really" },
        { key: "B", text: "really love" },
      ],
      correctKey: "B",
    },
    {
      id: "g3q4",
      prompt: "Do you ___ this game is good?",
      options: [
        { key: "A", text: "think" },
        { key: "B", text: "love" },
      ],
      correctKey: "A",
    },
    {
      id: "g3q5",
      prompt: "I ___ Mondays. I love weekends!",
      options: [
        { key: "A", text: "love" },
        { key: "B", text: "hate" },
      ],
      correctKey: "B",
    },
    {
      id: "g3q6",
      prompt: "We like Mexico ___.",
      options: [
        { key: "A", text: "really" },
        { key: "B", text: "a lot" },
      ],
      correctKey: "B",
    },
    {
      id: "g3q7",
      prompt: "My brothers ___ books. They like football.",
      options: [
        { key: "A", text: "don't like" },
        { key: "B", text: "love" },
      ],
      correctKey: "A",
    },
  ],
});

pushExercise(partA, {
  title: "Vocabulary 4",
  instruction: "Выберите правильный ответ (a, b или c)",
  questions: [
    {
      id: "v4q1",
      prompt: "When I'm tired, I love my ___.",
      options: [
        { key: "A", text: "bed" },
        { key: "B", text: "bike" },
        { key: "C", text: "ring" },
      ],
      correctKey: "A",
    },
    {
      id: "v4q2",
      prompt: "I love my ___. I don't have a car.",
      options: [
        { key: "A", text: "bike" },
        { key: "B", text: "guitar" },
        { key: "C", text: "coffee machine" },
      ],
      correctKey: "A",
    },
    {
      id: "v4q3",
      prompt: "My favourite thing is my ___. I love music.",
      options: [
        { key: "A", text: "watch" },
        { key: "B", text: "camera" },
        { key: "C", text: "guitar" },
      ],
      correctKey: "C",
    },
    {
      id: "v4q4",
      prompt: "This is my mother's ___. It's made of gold",
      options: [
        { key: "A", text: "bed" },
        { key: "B", text: "ring" },
        { key: "C", text: "coffee machine" },
      ],
      correctKey: "B",
    },
    {
      id: "v4q5",
      prompt: "I love my ___. I have two coffees in the morning.",
      options: [
        { key: "A", text: "bike" },
        { key: "B", text: "car" },
        { key: "C", text: "coffee machine" },
      ],
      correctKey: "C",
    },
    {
      id: "v4q6",
      prompt: "My favourite thing is my ___. I love photos.",
      options: [
        { key: "A", text: "camera" },
        { key: "B", text: "ring" },
        { key: "C", text: "car" },
      ],
      correctKey: "A",
    },
    {
      id: "v4q7",
      prompt: "My new ___ is perfect for the town. I love it.",
      options: [
        { key: "A", text: "guitar" },
        { key: "B", text: "bed" },
        { key: "C", text: "car" },
      ],
      correctKey: "C",
    },
  ],
});

pushExercise(partA, {
  title: "Vocabulary 5",
  inputKind: "select",
  instruction:
    "Выберите слово из рамки: book, clothes, computer, sports, supermarket.",
  questions: [
    {
      id: "v6q1",
      prompt: "A ___ shop has T-shirts.",
      options: [
        { key: "A", text: "book" },
        { key: "B", text: "clothes" },
        { key: "C", text: "computer" },
        { key: "D", text: "sports" },
        { key: "E", text: "supermarket" },
      ],
      correctKey: "B",
    },
    {
      id: "v6q2",
      prompt: "A ___ shop has notebooks.",
      options: [
        { key: "A", text: "book" },
        { key: "B", text: "clothes" },
        { key: "C", text: "computer" },
        { key: "D", text: "sports" },
        { key: "E", text: "supermarket" },
      ],
      correctKey: "A",
    },
    {
      id: "v6q3",
      prompt: "A ___ shop has keyboards.",
      options: [
        { key: "A", text: "book" },
        { key: "B", text: "clothes" },
        { key: "C", text: "computer" },
        { key: "D", text: "sports" },
        { key: "E", text: "supermarket" },
      ],
      correctKey: "C",
    },
    {
      id: "v6q4",
      prompt: "A ___ has food and drinks.",
      options: [
        { key: "A", text: "book" },
        { key: "B", text: "clothes" },
        { key: "C", text: "computer" },
        { key: "D", text: "sports" },
        { key: "E", text: "supermarket" },
      ],
      correctKey: "E",
    },
    {
      id: "v6q5",
      prompt: "A ___ shop has footballs.",
      options: [
        { key: "A", text: "book" },
        { key: "B", text: "clothes" },
        { key: "C", text: "computer" },
        { key: "D", text: "sports" },
        { key: "E", text: "supermarket" },
      ],
      correctKey: "D",
    },
  ],
});

const WO_QUESTIONS = [
  {
    id: "wo1",
    prompt: "Put the words in the correct order: you / What / size / are",
    wordBank: shuffleCopy(["What", "size", "are", "you?"]),
    correctSentence: "What size are you?",
  },
  {
    id: "wo2",
    prompt: "Put the words in the correct order: dress / much / is / this / How",
    wordBank: shuffleCopy(["How", "much", "is", "this", "dress?"]),
    correctSentence: "How much is this dress?",
  },
  {
    id: "wo3",
    prompt: "Put the words in the correct order: on / it / I / Can / try",
    wordBank: shuffleCopy(["Can", "I", "try", "it", "on?"]),
    correctSentence: "Can I try it on?",
  },
  {
    id: "wo4",
    prompt: "Put the words in the correct order: large / I'm / size / a",
    wordBank: shuffleCopy(["I'm", "a", "size", "large."]),
    correctSentence: "I'm a size large.",
  },
  {
    id: "wo5",
    prompt: "Put the words in the correct order: changing / rooms/ are / the / Where",
    wordBank: shuffleCopy(["Where", "are", "the", "changing", "rooms?"]),
    correctSentence: "Where are the changing rooms?",
  },
];

pushExercise(partA, {
  title: "How to… 6 — Word order",
  instruction:
    "Расположите слова в правильном порядке (перетащите фишки или нажимайте по ним).",
  inputKind: "wordOrder",
  questions: WO_QUESTIONS,
});

pushExercise(partA, {
  title: "How to… 7 — Conversation",
  inputKind: "select",
  instruction:
    "Вставьте слова из рамки: changing, excuse, help, size, there. (Каждое слово используется один раз.)",
  questions: [
    {
      id: "h8q1",
      prompt: "A: ___ me?",
      options: [
        { key: "A", text: "Excuse" },
        { key: "B", text: "help" },
        { key: "C", text: "size" },
        { key: "D", text: "changing" },
        { key: "E", text: "there" },
      ],
      correctKey: "A",
    },
    {
      id: "h8q2",
      prompt: "B: Can I ___ you?",
      options: [
        { key: "A", text: "Excuse" },
        { key: "B", text: "help" },
        { key: "C", text: "size" },
        { key: "D", text: "changing" },
        { key: "E", text: "there" },
      ],
      correctKey: "B",
    },
    {
      id: "h8q3",
      prompt: "A: Do you have a small ___?",
      options: [
        { key: "A", text: "Excuse" },
        { key: "B", text: "help" },
        { key: "C", text: "size" },
        { key: "D", text: "changing" },
        { key: "E", text: "there" },
      ],
      correctKey: "C",
    },
    {
      id: "h8q4",
      prompt: "A: Thank you. Where's the ___ room?",
      options: [
        { key: "A", text: "Excuse" },
        { key: "B", text: "help" },
        { key: "C", text: "size" },
        { key: "D", text: "changing" },
        { key: "E", text: "there" },
      ],
      correctKey: "D",
    },
    {
      id: "h8q5",
      prompt: "B: It's over ___.",
      options: [
        { key: "A", text: "Excuse" },
        { key: "B", text: "help" },
        { key: "C", text: "size" },
        { key: "D", text: "changing" },
        { key: "E", text: "there" },
      ],
      correctKey: "E",
    },
  ],
});

const partB = pushPart("Часть B — Listening, Reading and Writing");


pushExercise(partB, {
  title: "Listening 1 [UT3.01]",
  instruction:
    "Прослушайте запись ещё раз. Вставьте ОДНО слово (выберите вариант в списке)",
  audio: true,
  inputKind: "select",
  questions: [
    {
      id: "l2q1",
      prompt: "Mary's notebooks are ___.",
      options: [
        { key: "A", text: "blue" },
        { key: "B", text: "green" },
        { key: "C", text: "new" },
        { key: "D", text: "small" },
        { key: "E", text: "nice" },
      ],
      correctKey: "A",
    },
    {
      id: "l2q2",
      prompt: "Josh has a(n) ___ bike.",
      options: [
        { key: "A", text: "blue" },
        { key: "B", text: "green" },
        { key: "C", text: "old" },
        { key: "D", text: "red" },
        { key: "E", text: "big" },
      ],
      correctKey: "B",
    },
    {
      id: "l2q3",
      prompt: "Alexis's glasses are ___.",
      options: [
        { key: "A", text: "blue" },
        { key: "B", text: "new" },
        { key: "C", text: "old" },
        { key: "D", text: "red" },
        { key: "E", text: "green" },
      ],
      correctKey: "B",
    },
    {
      id: "l2q4",
      prompt: "Robert has a new ___ car.",
      options: [
        { key: "A", text: "blue" },
        { key: "B", text: "green" },
        { key: "C", text: "red" },
        { key: "D", text: "old" },
        { key: "E", text: "small" },
      ],
      correctKey: "C",
    },
    {
      id: "l2q5",
      prompt: "Lisa's watch is ___.",
      options: [
        { key: "A", text: "blue" },
        { key: "B", text: "green" },
        { key: "C", text: "new" },
        { key: "D", text: "old" },
        { key: "E", text: "red" },
      ],
      correctKey: "D",
    },
  ],
});

pushExercise(partB, {
  title: "Reading 3",
  insertReadingPassageBefore: true,
  instruction: "Прочитайте текст и определите, верно (True) или неверно (False) утверждение.",
  questions: [
    {
      id: "r3q1",
      prompt: "Frida is from Colombia.",
      options: [
        { key: "A", text: "True" },
        { key: "B", text: "False" },
      ],
      correctKey: "B",
    },
    {
      id: "r3q2",
      prompt: "Frida thinks her job isn't difficult.",
      options: [
        { key: "A", text: "True" },
        { key: "B", text: "False" },
      ],
      correctKey: "A",
    },
    {
      id: "r3q3",
      prompt: "Frida's favourite sport is football.",
      options: [
        { key: "A", text: "True" },
        { key: "B", text: "False" },
      ],
      correctKey: "A",
    },
    {
      id: "r3q4",
      prompt: "Jack likes his city a lot.",
      options: [
        { key: "A", text: "True" },
        { key: "B", text: "False" },
      ],
      correctKey: "A",
    },
    {
      id: "r3q5",
      prompt: "Jack really hates music.",
      options: [
        { key: "A", text: "True" },
        { key: "B", text: "False" },
      ],
      correctKey: "B",
    },
  ],
});

pushExercise(partB, {
  title: "Reading 4",
  instruction: "Прочитайте текст ещё раз и выберите правильный ответ (a или b).",
  questions: [
    {
      id: "r4q1",
      prompt: "Frida's job is in ___.",
      options: [
        { key: "A", text: "an office" },
        { key: "B", text: "a hospital" },
      ],
      correctKey: "B",
    },
    {
      id: "r4q2",
      prompt: "Frida really likes the colour ___.",
      options: [
        { key: "A", text: "green" },
        { key: "B", text: "red" },
      ],
      correctKey: "B",
    },
    {
      id: "r4q3",
      prompt: "Jack is a ___.",
      options: [
        { key: "A", text: "digital designer" },
        { key: "B", text: "businessman" },
      ],
      correctKey: "A",
    },
    {
      id: "r4q4",
      prompt: "Jack really likes ___.",
      options: [
        { key: "A", text: "sport" },
        { key: "B", text: "music" },
      ],
      correctKey: "B",
    },
    {
      id: "r4q5",
      prompt: "Jack thinks his favourite actor is ___.",
      options: [
        { key: "A", text: "great" },
        { key: "B", text: "beautiful" },
      ],
      correctKey: "A",
    },
  ],
});

const FLAT_QUESTIONS = [];
let serial = 1;
for (const part of TEST_BLUEPRINT) {
  for (const ex of part.exercises) {
    const inputKind = ex.inputKind || "radio";
    for (const q of ex.questions) {
      FLAT_QUESTIONS.push({
        serial,
        partTitle: part.title,
        exTitle: ex.title,
        ex,
        q,
        inputKind,
      });
      serial += 1;
    }
  }
}

function formatAnswerLine(key, options) {
  if (!options || !key) return "(нет вариантов)";
  const hit = options.find((o) => o.key === key);
  if (!hit) return `${key}) (нет ответа)`;
  return optionCaption(hit.key, hit.text);
}

function correctAnswerDisplay(item) {
  const { q, inputKind } = item;
  if (inputKind === "wordOrder" && q.correctSentence) {
    return q.correctSentence;
  }
  if (q.correctKey && q.options) {
    return formatAnswerLine(q.correctKey, q.options);
  }
  return "—";
}

function isAnswerCorrect(item, chosen) {
  const { q, inputKind } = item;
  if (inputKind === "wordOrder") {
    const c = q.correctSentence ? normalizeSentence(q.correctSentence) : "";
    const s = chosen ? normalizeSentence(chosen) : "";
    return c.length > 0 && c === s;
  }
  return chosen === (q.correctKey || "");
}

function normalizeSentence(s) {
  return String(s)
    .replace(/\s+/g, " ")
    .replace(/\s+([.,?!])/g, "$1")
    .trim();
}

function studentAnswerDisplay(item, chosen) {
  const { q, inputKind } = item;
  if (inputKind === "wordOrder") {
    return chosen.trim() === "" ? "(нет ответа)" : chosen;
  }
  if (!q.options) return chosen || "(нет ответа)";
  if (chosen === "") return "(нет ответа)";
  return formatAnswerLine(chosen, q.options);
}

const READING_PASSAGE_HTML = `
    <article class="exercise reading-passage">
      <h3>Текст для заданий по чтению</h3>
      <p class="instruction">Прочитайте фрагмент сайта <strong>WorldFriends.com</strong> и выполните задания «Reading 3» и «Reading 4».</p>
      <div class="passage" lang="en">
        <p><strong>WorldFriends.com</strong> — Do you have friends around the world? Read some profiles here!</p>
        <p>Hello! My name is Frida and I'm from Mexico. I love my country, but I also like other countries. I love Canada and Colombia! I work in a hospital in the centre of Mexico City. I'm a nurse and I think my job is easy. My favourite sport is football and my favourite colour is red. What do you like?</p>
        <p>Hi everybody! I'm Jack and I'm Chinese. I'm from Shanghai. It's a great city. I'm a digital designer. I like technology a lot, but I don't really like books! I don't like sport, but I love films and I like music a lot. My favourite actor is Zhang Ziyi. I think she's great. What about you?</p>
      </div>
    </article>
  `;

const wordOrderRefreshers = {};

/** @type {Record<string, { bank: string[]; answer: string[] }>} */
const wordOrderState = {};

function getWordOrderSentence(qid) {
  const st = wordOrderState[qid];
  if (!st) return "";
  return st.answer.join(" ");
}

function syncWordOrderHiddenInput(qid) {
  const el = document.getElementById(`wo_hidden_${qid}`);
  if (el) el.value = getWordOrderSentence(qid);
}

function renderWordOrderQuestion(qEl, q) {
  const bank = shuffleCopy(q.wordBank || []);
  wordOrderState[q.id] = { bank, answer: [] };

  const wrap = document.createElement("div");
  wrap.className = "word-order-wrap";
  wrap.innerHTML = `
    <p class="wo-bank-label">Слова (нажмите или перетащите в поле ниже)</p>
    <div class="wo-bank" data-wo-bank="${escapeHtml(q.id)}" aria-label="Банк слов"></div>
    <p class="wo-answer-label">Ваше предложение</p>
    <div class="wo-answer" data-wo-answer="${escapeHtml(q.id)}" aria-label="Собранное предложение"></div>
    <input type="hidden" class="wo-hidden" id="wo_hidden_${escapeHtml(q.id)}" name="answer_${escapeHtml(
      q.id,
    )}" value="" />
    <p class="wo-hint">Слово из нижней строки можно нажать, чтобы вернуть его в банк.</p>
  `;
  qEl.appendChild(wrap);

  const bankEl = wrap.querySelector(".wo-bank");
  const answerEl = wrap.querySelector(".wo-answer");
  if (!bankEl || !answerEl) return;

  function renderChips() {
    const st = wordOrderState[q.id];
    if (!st) return;
    bankEl.innerHTML = "";
    answerEl.innerHTML = "";
    for (const token of st.bank) {
      bankEl.appendChild(makeWordChip(q.id, token, "bank"));
    }
    for (const token of st.answer) {
      answerEl.appendChild(makeWordChip(q.id, token, "answer"));
    }
    syncWordOrderHiddenInput(q.id);
    scheduleSave();
  }

  function makeWordChip(qid, token, zone) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "wo-chip";
    btn.textContent = token;
    btn.draggable = true;
    btn.dataset.token = token;
    btn.dataset.zone = zone;
    btn.dataset.qid = qid;
    btn.addEventListener("click", () => {
      if (document.body.classList.contains("test-locked")) return;
      const st2 = wordOrderState[qid];
      if (!st2) return;
      if (zone === "bank") {
        st2.bank = st2.bank.filter((t) => t !== token);
        st2.answer.push(token);
      } else {
        st2.answer = st2.answer.filter((t) => t !== token);
        st2.bank.push(token);
      }
      renderChips();
    });
    btn.addEventListener("dragstart", (ev) => {
      ev.dataTransfer.setData("text/plain", `${qid}|${token}|${zone}`);
      ev.dataTransfer.effectAllowed = "move";
    });
    return btn;
  }

  answerEl.addEventListener("dragover", (ev) => {
    ev.preventDefault();
    answerEl.classList.add("wo-drag-over");
  });
  answerEl.addEventListener("dragleave", () => {
    answerEl.classList.remove("wo-drag-over");
  });
  answerEl.addEventListener("drop", (ev) => {
    ev.preventDefault();
    answerEl.classList.remove("wo-drag-over");
    if (document.body.classList.contains("test-locked")) return;
    const raw = ev.dataTransfer.getData("text/plain");
    if (!raw) return;
    const [qid, token, zone] = raw.split("|");
    if (qid !== q.id) return;
    const st2 = wordOrderState[q.id];
    if (!st2) return;
    if (zone === "bank") {
      st2.bank = st2.bank.filter((t) => t !== token);
      st2.answer.push(token);
    }
    renderChips();
  });

  bankEl.addEventListener("dragover", (ev) => {
    ev.preventDefault();
  });
  bankEl.addEventListener("drop", (ev) => {
    ev.preventDefault();
    if (document.body.classList.contains("test-locked")) return;
    const raw = ev.dataTransfer.getData("text/plain");
    if (!raw) return;
    const [qid, token, zone] = raw.split("|");
    if (qid !== q.id) return;
    const st2 = wordOrderState[q.id];
    if (!st2) return;
    if (zone === "answer") {
      st2.answer = st2.answer.filter((t) => t !== token);
      st2.bank.push(token);
    }
    renderChips();
  });

  renderChips();
  wordOrderRefreshers[q.id] = renderChips;
}

function remainingBankTokens(wordBank, answer) {
  const counts = {};
  for (const w of wordBank) counts[w] = (counts[w] || 0) + 1;
  for (const w of answer) counts[w] -= 1;
  const bank = [];
  for (const w of wordBank) {
    while (counts[w] > 0) {
      bank.push(w);
      counts[w] -= 1;
    }
  }
  return bank;
}

function multisetSameTokens(a, b) {
  return [...a].sort().join("\u0001") === [...b].sort().join("\u0001");
}

function applySavedWordOrder(qid, answerArr) {
  const flat = FLAT_QUESTIONS.find((it) => it.q.id === qid);
  if (!flat || flat.inputKind !== "wordOrder" || !flat.q.wordBank) return;
  const q = flat.q;
  const st = wordOrderState[qid];
  if (!st || !Array.isArray(answerArr)) return;
  const merged = [...answerArr, ...remainingBankTokens(q.wordBank, answerArr)];
  if (!multisetSameTokens(merged, q.wordBank)) return;
  st.answer = answerArr.slice();
  st.bank = remainingBankTokens(q.wordBank, answerArr);
  wordOrderRefreshers[qid]?.();
}

let saveTimer = 0;
let suppressSave = true;

function scheduleSave() {
  if (suppressSave) return;
  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(saveFormState, 200);
}

function loadFormState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveFormState() {
  const nameInput = document.getElementById("student-name");
  const answers = collectAnswers();
  const payload = {
    v: 1,
    name: nameInput ? nameInput.value : "",
    answers,
  };
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(payload));
  } catch {
    /* ignore */
  }
}

function applyFormState(state) {
  if (!state || typeof state !== "object") return;
  const nameInput = document.getElementById("student-name");
  if (nameInput && typeof state.name === "string") nameInput.value = state.name;
  const ans = state.answers && typeof state.answers === "object" ? state.answers : {};
  for (const item of FLAT_QUESTIONS) {
    const { q, inputKind } = item;
    const v = ans[q.id];
    if (v === undefined || v === null) continue;
    if (inputKind === "wordOrder" && Array.isArray(v)) {
      applySavedWordOrder(q.id, v);
      continue;
    }
    if (inputKind === "select") {
      const sel = document.getElementById(`answer_select_${q.id}`);
      if (sel && typeof v === "string") sel.value = v;
      continue;
    }
    if (typeof v !== "string" || v === "") continue;
    const esc =
      typeof CSS !== "undefined" && CSS.escape ? CSS.escape(v) : v.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
    const input = document.querySelector(`input[name="answer_${q.id}"][value="${esc}"]`);
    if (input) input.checked = true;
  }
}

function bindAutosave() {
  ensureTestRoot()?.addEventListener("change", scheduleSave);
  document.getElementById("student-name")?.addEventListener("input", scheduleSave);
}

function ensureTestRoot() {
  let el = document.getElementById("test-root");
  if (el) return el;
  const page = document.querySelector(".page");
  const actions = document.querySelector(".actions");
  el = document.createElement("div");
  el.id = "test-root";
  el.className = "test-root";
  el.setAttribute("role", "main");
  if (page && actions && actions.parentNode === page) {
    page.insertBefore(el, actions);
  } else if (page) {
    page.appendChild(el);
  } else {
    document.body.appendChild(el);
  }
  return el;
}

function renderTest() {
  const root = ensureTestRoot();
  root.replaceChildren();

  for (const part of TEST_BLUEPRINT) {
    const partEl = document.createElement("section");
    partEl.className = "part";
    partEl.innerHTML = `<h2 class="part-title">${escapeHtml(part.title)}</h2>`;
    root.appendChild(partEl);

    for (const ex of part.exercises) {
      if (ex.insertReadingPassageBefore) {
        partEl.insertAdjacentHTML("beforeend", READING_PASSAGE_HTML);
      }

      const exEl = document.createElement("article");
      exEl.className = "exercise";

      let html = `<h3>${escapeHtml(ex.title)}</h3>`;
      if (ex.instruction) {
        html += `<p class="instruction">${escapeHtml(ex.instruction)}</p>`;
      }
      if (ex.audio) {
        html += `<div class="audio-block"><audio controls preload="none" src="${escapeHtml(
          AUDIO_SRC,
        )}"></audio><p class="audio-hint">Файл: <code>${escapeHtml(AUDIO_SRC)}</code></p></div>`;
      }
      exEl.innerHTML = html;

      const inputKind = ex.inputKind || "radio";

      for (const q of ex.questions) {
        const flat = FLAT_QUESTIONS.find((item) => item.q.id === q.id);
        const num = flat ? flat.serial : 0;

        const qEl = document.createElement("div");
        qEl.className = "question";
        qEl.dataset.qid = q.id;

        let inner = `<div class="question-id">Вопрос ${num}</div>`;
        inner += `<p class="question-prompt">${escapeHtml(q.prompt)}</p>`;
        qEl.innerHTML = inner;

        if (inputKind === "wordOrder") {
          renderWordOrderQuestion(qEl, q);
        } else if (inputKind === "select" && q.options) {
          const selId = `answer_select_${q.id}`;
          let sel = `<label class="select-wrap" for="${escapeHtml(selId)}"><span class="visually-hidden">Ответ</span>`;
          sel += `<select class="answer-select" id="${escapeHtml(selId)}" name="answer_${escapeHtml(q.id)}">`;
          sel += `<option value="">— выберите —</option>`;
          for (const opt of q.options) {
            sel += `<option value="${escapeHtml(opt.key)}">${escapeHtml(
              optionCaption(opt.key, opt.text),
            )}</option>`;
          }
          sel += `</select></label>`;
          const holder = document.createElement("div");
          holder.className = "options";
          holder.innerHTML = sel;
          qEl.appendChild(holder);
        } else if (q.options) {
          const groupName = `answer_${q.id}`;
          const opts = document.createElement("div");
          opts.className = "options";
          let radioHtml = "";
          for (const opt of q.options) {
            const inputId = `${q.id}_${opt.key}`;
            radioHtml += `<label class="option" for="${escapeHtml(inputId)}">`;
            radioHtml += `<input type="radio" name="${escapeHtml(groupName)}" id="${escapeHtml(
              inputId,
            )}" value="${escapeHtml(opt.key)}" />`;
            radioHtml += `<span>${escapeHtml(optionCaption(opt.key, opt.text))}</span>`;
            radioHtml += `</label>`;
          }
          opts.innerHTML = radioHtml;
          qEl.appendChild(opts);
        }

        exEl.appendChild(qEl);
      }

      partEl.appendChild(exEl);
    }
  }
}

function collectAnswers() {
  /** @type {Record<string, string|string[]>} */
  const out = {};
  for (const item of FLAT_QUESTIONS) {
    const { q, inputKind } = item;
    if (inputKind === "wordOrder") {
      out[q.id] = wordOrderState[q.id] ? wordOrderState[q.id].answer.slice() : [];
      continue;
    }
    if (inputKind === "select") {
      const sel = document.getElementById(`answer_select_${q.id}`);
      out[q.id] = sel && sel.value ? sel.value : "";
      continue;
    }
    const group = document.querySelector(`input[name="answer_${q.id}"]:checked`);
    out[q.id] = group ? group.value : "";
  }
  return out;
}

function gradeAnswers(answers) {
  let score = 0;
  const rows = [];
  for (const item of FLAT_QUESTIONS) {
    const { q, serial } = item;
    const raw = answers[q.id];
    const chosen =
      item.inputKind === "wordOrder"
        ? Array.isArray(raw)
          ? raw.join(" ")
          : ""
        : typeof raw === "string"
          ? raw
          : "";
    const ok = isAnswerCorrect(item, chosen);
    if (ok) score += 1;
    const correctLine = correctAnswerDisplay(item);
    let studentLine;
    if (chosen === "" || (Array.isArray(raw) && raw.length === 0)) {
      studentLine = "(нет ответа) ❌";
    } else {
      studentLine = `${studentAnswerDisplay(item, chosen)} ${ok ? "✅" : "❌"}`;
    }
    rows.push({
      serial,
      qid: q.id,
      correctLine,
      studentLine,
      ok,
    });
  }
  return { score, rows, max: FLAT_QUESTIONS.length };
}

function highlightResults(result) {
  for (const row of result.rows) {
    const el = document.querySelector(`.question[data-qid="${row.qid}"]`);
    if (!el) continue;
    el.classList.remove("question-correct", "question-incorrect");
    if (row.ok) el.classList.add("question-correct");
    else el.classList.add("question-incorrect");
  }
}

function buildTelegramPre(studentName, result) {
  const lines = [];
  lines.push(`Студент: ${studentName}`);
  lines.push(`Балл: ${result.score} из ${result.max}`);
  lines.push("");
  lines.push("№ | Правильный ответ | Ответ студента");
  lines.push("--+------------------+----------------");
  for (const row of result.rows) {
    const n = String(row.serial).padStart(2, " ");
    lines.push(`${n} | ${row.correctLine} | ${row.studentLine}`);
  }
  return lines.join("\n");
}

async function sendTelegramHtmlChunk(htmlBody) {
  const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
  const payload = {
    chat_id: chatId,
    text: htmlBody,
    parse_mode: "HTML",
    disable_web_page_preview: true,
  };
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data || data.ok !== true) {
    const desc = data && data.description ? data.description : res.statusText;
    throw new Error(desc || "Ошибка Telegram API");
  }
}

async function sendTelegramPreTable(prePlain) {
  const maxLen = 3500;
  const lines = prePlain.split("\n");
  const chunks = [];
  let buf = [];
  let len = 0;

  const flush = () => {
    if (buf.length) {
      chunks.push(buf.join("\n"));
      buf = [];
      len = 0;
    }
  };

  for (const line of lines) {
    const add = line.length + (buf.length ? 1 : 0);
    if (len + add > maxLen && buf.length) {
      flush();
    }
    buf.push(line);
    len += add;
  }
  flush();

  for (let i = 0; i < chunks.length; i += 1) {
    const header =
      chunks.length > 1 ? `Сообщение ${i + 1} из ${chunks.length}\n\n` : "";
    const html = `<pre>${escapeHtml(header + chunks[i])}</pre>`;
    await sendTelegramHtmlChunk(html);
  }
}

function lockTest() {
  document.body.classList.add("test-locked");
  document
    .querySelectorAll(
      '#test-root input[type="radio"], #test-root input[type="hidden"], #test-root select, #student-name, #finish-btn',
    )
    .forEach((el) => {
      el.setAttribute("disabled", "disabled");
    });
  document.querySelectorAll(".wo-chip").forEach((el) => {
    el.setAttribute("disabled", "disabled");
    el.removeAttribute("draggable");
  });
}

function init() {
  try {
    suppressSave = true;
    renderTest();
    applyFormState(loadFormState());
    bindAutosave();
    suppressSave = false;
  } catch (err) {
    const root = ensureTestRoot();
    const msg = err instanceof Error ? err.message : String(err);
    root.innerHTML = `<p class="init-error">Не удалось построить тест: ${escapeHtml(msg)}. Откройте консоль браузера (F12) для подробностей.</p>`;
    console.error(err);
    return;
  }

  const btn = document.getElementById("finish-btn");
  const nameInput = document.getElementById("student-name");
  const panel = document.getElementById("result-panel");
  const scoreLine = document.getElementById("score-line");
  const tgStatus = document.getElementById("telegram-status");
  const tgError = document.getElementById("telegram-error");

  if (!btn) {
    console.error("Не найден элемент #finish-btn");
    return;
  }

  btn.addEventListener("click", async () => {
    const studentName = (nameInput && nameInput.value.trim()) || "";
    if (!studentName) {
      alert("Введите ФИО в начале страницы.");
      nameInput?.focus();
      return;
    }

    const answers = collectAnswers();
    const result = gradeAnswers(answers);
    highlightResults(result);
    saveFormState();

    if (scoreLine) {
      scoreLine.textContent = `Набрано баллов: ${result.score} из ${result.max}`;
    }
    if (panel) panel.classList.add("visible");
    if (tgStatus) tgStatus.textContent = "Отправка в Telegram…";
    if (tgError) tgError.textContent = "";

    const pre = buildTelegramPre(studentName, result);

    try {
      await sendTelegramPreTable(pre);
      if (tgStatus) tgStatus.textContent = "Результаты отправлены в Telegram.";
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      if (tgStatus) tgStatus.textContent = "Не удалось отправить в Telegram.";
      if (tgError) tgError.textContent = msg;
    }

    lockTest();
    saveFormState();
  });
}

document.addEventListener("DOMContentLoaded", init);
