// "look" phrase family lesson data.
// Inventory grounded in this repo's own wordlists:
// - primary_school.json: look, look at, look for, look up (查阅), have a look, look .out
// - middle_school.json: + look after, look like, look out, look through, look up to
// - pep2024 unit-sentences / pep-3-1.json examples use "Look at the dog." etc.
// "look forward to" is in audio-manifest / extra-words, not in the two main JSON lists.
// "look upon" is in neither list -> recognition-only note, not a core scene.

export type LookSceneId =
  | "look-at" | "look-for" | "look-up-dict" | "look-up-sky"
  | "look-like" | "look-after" | "look-out" | "look-forward-to";

export interface LookScene {
  id: LookSceneId;
  phrase: string;
  phonetic: string;
  senseLabel: string;
  meaningCn: string;
  sentenceEn: string;
  sentenceCn: string;
  blankedEn: string;
  sourceNote: string;
  beats: [string, string, string];
  objectLabel: string;
}

export const LOOK_SCENES: LookScene[] = [
  {
    id: "look-at", phrase: "look at", phonetic: "/lʊk æt/",
    senseLabel: "看 · 瞧", meaningCn: "把目光放在某个具体东西上",
    sentenceEn: "Look at the tall giraffe!", sentenceCn: "看那只高高的长颈鹿！",
    blankedEn: "Look __BLANK__ the tall giraffe!",
    sourceNote: "小学 + 初中词表都有；新版三上课文原句 “Look at the dog.”",
    beats: ["莉莉第一次到动物园，还没看长颈鹿。", "她转过头，目光落到长颈鹿身上。", "因为看见了，她喊出来：Look at the giraffe!"],
    objectLabel: "长颈鹿",
  },
  {
    id: "look-for", phrase: "look for", phonetic: "/lʊk fɔː/",
    senseLabel: "寻找", meaningCn: "为了找到而到处看（东西不在眼前，要去找）",
    sentenceEn: "I look for my keys under the desk.", sentenceCn: "我在课桌下面找我的钥匙。",
    blankedEn: "I look __BLANK__ my keys under the desk.",
    sourceNote: "小学 + 初中词表都有，释义均为「寻找」",
    beats: ["小明的钥匙不见了，不知道在哪儿。", "他弯下腰一处一处看：桌下、抽屉、书包里。", "找了一圈，在课桌下面找到了。"],
    objectLabel: "钥匙",
  },
  {
    id: "look-up-dict", phrase: "look up", phonetic: "/lʊk ʌp/",
    senseLabel: "查阅 · 查找", meaningCn: "在词典/书里找一个不认识的词（眼睛向下看书）",
    sentenceEn: "Look up the new word in the dictionary.", sentenceCn: "在词典里查这个新词。",
    blankedEn: "Look __BLANK__ the new word in the dictionary.",
    sourceNote: "小学词表释义「查阅」；初中词表同词条另有「向上看」——本课两个画面分开教",
    beats: ["安安读故事时碰到一个不认识的词。", "她打开词典，顺着字母往下找这个词。", "查到了，继续往下读故事。"],
    objectLabel: "词典",
  },
  {
    id: "look-up-sky", phrase: "look up", phonetic: "/lʊk ʌp/",
    senseLabel: "抬头看 · 向上看", meaningCn: "把头抬起来看上面（天上、楼顶）",
    sentenceEn: "Look up! A red kite is in the sky.", sentenceCn: "抬头看！一只红风筝在天上。",
    blankedEn: "Look __BLANK__! A red kite is in the sky.",
    sourceNote: "初中词表释义「向上看，抬头看」；与上一画面同形不同义，要靠情境分辨",
    beats: ["风筝飞起来了，豆豆的头还低着。", "妈妈喊他，他把头慢慢抬起来。", "头抬起来——风筝在蓝天里。"],
    objectLabel: "风筝",
  },
  {
    id: "look-like", phrase: "look like", phonetic: "/lʊk laɪk/",
    senseLabel: "看起来像", meaningCn: "长得像、看起来像（A 像 B）",
    sentenceEn: "The puppy looks like a small bear.", sentenceCn: "这只小狗看起来像一只小熊。",
    blankedEn: "The puppy looks __BLANK__ a small bear.",
    sourceNote: "初中词表有；小学词表无，属进阶搭配",
    beats: ["小狗圆溜溜、毛茸茸地跑过来。", "它站在小熊玩偶旁边，越看越像。", "所以大家说：It looks like a bear."],
    objectLabel: "小熊玩偶",
  },
  {
    id: "look-after", phrase: "look after", phonetic: "/lʊk ˈɑːftə/",
    senseLabel: "照顾 · 照看", meaningCn: "关心并照料某人/某物",
    sentenceEn: "Grandma is tired. I look after her.", sentenceCn: "奶奶累了，我来照顾她。",
    blankedEn: "Grandma is tired. I look __BLANK__ her.",
    sourceNote: "初中词表有（站内有现成真人音频 look-after.mp3）；小学词表无",
    beats: ["奶奶坐了一天，很累，只想歇着。", "小雨端来水和毛毯，陪在奶奶身边。", "因为有人照顾，奶奶安心休息了。"],
    objectLabel: "奶奶",
  },
  {
    id: "look-out", phrase: "look out", phonetic: "/lʊk aʊt/",
    senseLabel: "当心 · 留神", meaningCn: "注意危险！常单独喊出来提醒别人",
    sentenceEn: "Look out! A car is coming!", sentenceCn: "当心！一辆车开过来了！",
    blankedEn: "__BLANK__! A car is coming!",
    sourceNote: "小学词表有 “look .out”（原文小误，现统一写作 look out）；初中词表「留神，注意」",
    beats: ["小杰在路边追皮球，没看马路。", "一辆车快开到了，妈妈大声喊：Look out!", "他停住脚步，车安全地开过去。"],
    objectLabel: "汽车",
  },
  {
    id: "look-forward-to", phrase: "look forward to", phonetic: "/lʊk ˈfɔːwəd tuː/",
    senseLabel: "期待 · 盼望", meaningCn: "很想快点儿到将要发生的好事（后面常跟动名词）",
    sentenceEn: "I look forward to our school trip.", sentenceCn: "我很期待我们的学校旅行。",
    blankedEn: "I look __BLANK__ our school trip.",
    sourceNote: "站内音频/拓展词表有 look-forward-to.mp3；两份主词表 JSON 未收，标为拓展高频",
    beats: ["学校旅行还有三天，乐乐天天看日历。", "他把旅行那天画上星星，收拾好小包。", "越盼越开心：I look forward to it!"],
    objectLabel: "日历上的旅行日",
  },
];

/** Reference-only phrases: in the wordlists, useful to recognise, not given a full scene. */
export const LOOK_REFERENCE: { phrase: string; meaningCn: string; note: string }[] = [
  { phrase: "look", meaningCn: "看；看上去、显得", note: "单用：Look!（快看）；look + 形容词：You look happy." },
  { phrase: "have a look", meaningCn: "看一看", note: "小学 + 初中词表都有，想看时用 Have a look!" },
  { phrase: "look through", meaningCn: "浏览，快速查看", note: "初中词表；指粗粗翻一遍，如 look through the book" },
  { phrase: "look up to", meaningCn: "钦佩；尊敬", note: "初中词表；对象通常是人，如 look up to my teacher" },
  { phrase: "look the same", meaningCn: "看起来一样", note: "初中词表收录条目，属 look like 的亲戚说法" },
  { phrase: "look upon", meaningCn: "（正式）把…看作，认为", note: "两份词表都没有收录、语体偏正式，K12 考频低。本课只作辨认：不进核心学习，只在练习里当干扰项出现并说明为什么不用。" },
];

export interface LookQuizItem {
  id: string;
  /** new transfer context, not the teaching sentence */
  promptEn: string;
  blankedEn: string;
  answer: string; // phrase
  options: string[];
  explainCn: string;
  sceneId: LookSceneId;
}

export const LOOK_QUIZ: LookQuizItem[] = [
  {
    id: "q1", promptEn: "“The baby looks like her mother.”",
    blankedEn: "The baby looks ____ her mother.",
    answer: "like", options: ["like", "after", "out"],
    explainCn: "look like = 看起来像，可以跟人或物。look after 是照顾人，不表长得像。",
    sceneId: "look-like",
  },
  {
    id: "q2", promptEn: "“I can't find my pen. I must ____ it in my bag.”",
    blankedEn: "I can't find my pen. I must look ____ it in my bag.",
    answer: "for", options: ["for", "at", "up to"],
    explainCn: "找不到、去找 = look for。look at 是已经看见了盯着看，情境不合。",
    sceneId: "look-for",
  },
  {
    id: "q3", promptEn: "“There are many stars. ____ at the sky!”",
    blankedEn: "There are many stars. Look ____ at the sky!",
    answer: "up", options: ["up", "after", "forward to"],
    explainCn: "星星在上面，要抬头 = look up（抬头）。它和「查词典」同形，靠 sky 这个情境分义。",
    sceneId: "look-up-sky",
  },
  {
    id: "q4", promptEn: "“This word is new. Let me ____ it in the dictionary.”",
    blankedEn: "This word is new. Let me look ____ it in the dictionary.",
    answer: "up", options: ["up", "out", "like"],
    explainCn: "字典里查词 = look up（查阅）。虽然动作是低头看书，介词仍是 up，记住搭配即可。",
    sceneId: "look-up-dict",
  },
  {
    id: "q5", promptEn: "“____! The traffic light is red.”",
    blankedEn: "____! The traffic light is red.",
    answer: "out", options: ["out", "after", "like"],
    explainCn: "危险警告 = look out，不接宾语、单独喊。look after 后面必须跟要照顾的人。",
    sceneId: "look-out",
  },
  {
    id: "q6", promptEn: "“She can ____ her little sister when Mum is busy.”",
    blankedEn: "She can look ____ her little sister when Mum is busy.",
    answer: "after", options: ["after", "at", "like"],
    explainCn: "帮妈妈照顾妹妹 = look after + 人。look at 只是看，不含照料动作。",
    sceneId: "look-after",
  },
  {
    id: "q7", promptEn: "“Next week is our holiday. I ____ seeing my cousins.”",
    blankedEn: "Next week is our holiday. I look ____ seeing my cousins.",
    answer: "forward to", options: ["forward to", "out", "at"],
    explainCn: "期待将来的事 = look forward to + 动名词/名词。它和 look forward（方向朝前）不是一回事，to 后面常跟 -ing。",
    sceneId: "look-forward-to",
  },
  {
    id: "q8", promptEn: "“____ that painting! The colours are beautiful.”（老师指着画）",
    blankedEn: "____ that painting! The colours are beautiful.",
    answer: "at", options: ["at", "up to", "upon"],
    explainCn: "指着具体东西让大家看 = look at + 物。look upon（把…看作）是正式说法，词表未收录，中小学情境不用它。",
    sceneId: "look-at",
  },
];
