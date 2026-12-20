/* ウィロウ館の殺人(標準レベル:CEFR A2)
   このファイルを書きかえると、事件の中身(証言・手がかり・解説)が変わります。
   答えは [英語, 日本語訳] の組で書きます。
   答えのキーは「人物.質問の型.話題」(例: lane.at.930)で、決め手の判定に使います。 */
window.SCENARIO = {
  id: "willow-a2",
  version: 3,
  title: "Murder at Willow Hall",
  titleJa: "ウィロウ館の殺人",
  level: "標準(CEFR A2)",
  maxQuestions: 30,

  /* ---------- 質問カード ---------- */
  slots: {
    time: [
      { id: "830", text: "8:30" },
      { id: "900", text: "9:00" },
      { id: "915", text: "9:15" },
      { id: "930", text: "9:30" },
      { id: "945", text: "9:45" },
      { id: "1000", text: "10:00" }
    ],
    person: [
      { id: "george", text: "Mr. Willow", ja: "ウィロウ氏" },
      { id: "emma", text: "Emma", ja: "エマ" },
      { id: "tom", text: "Tom", ja: "トム" },
      { id: "lane", text: "Dr. Lane", ja: "レーン先生" },
      { id: "ben", text: "Ben", ja: "ベン" },
      { id: "lucy", text: "Lucy", ja: "ルーシー" }
    ],
    room: [
      { id: "study", text: "the study", ja: "書斎" },
      { id: "library", text: "the library", ja: "図書室" },
      { id: "music", text: "the music room", ja: "音楽室" },
      { id: "dining", text: "the dining room", ja: "食堂" },
      { id: "kitchen", text: "the kitchen", ja: "台所" },
      { id: "cellar", text: "the cellar", ja: "地下室" }
    ],
    item: [
      { id: "tea", text: "the tea", ja: "紅茶" },
      { id: "letter", text: "the letter", ja: "手紙" },
      { id: "money", text: "the money", ja: "お金" }
    ]
  },
  slotNames: { time: "Time", person: "People", room: "Places", item: "Things" },

  words: [
    { group: "Question words", list: ["where", "what", "who", "when"] },
    { group: "Verbs", list: ["did", "do", "were", "was", "are", "is", "doing", "hear", "see", "saw", "go", "went", "think", "know"] },
    { group: "Other words", list: ["you", "with", "anything", "to", "at", "in", "of", "about"] }
  ],

  /* 使える質問の形。{time} などは話題カードが入る場所。
     frame は答えの型(answers の中の at / with / hear / see / go / think / know)。
     話題カードが2枚ある形は、use の種類のカードで答えを選ぶ(書かないときは最初のカード)。
     wh: true の形(When 〜? や Where was Tom? など)では、答えの Yes / No を外す */
  patterns: [
    { frame: "at", text: "where were you at {time}" },
    { frame: "at", text: "what were you doing at {time}" },
    { frame: "at", text: "where did you go at {time}" },
    { frame: "at", text: "what did you do at {time}" },
    { frame: "with", text: "who was with you at {time}" },
    { frame: "with", text: "who were you with at {time}" },
    { frame: "hear", text: "did you hear anything at {time}" },
    { frame: "hear", text: "what did you hear at {time}" },
    { frame: "see", text: "did you see {person}" },
    { frame: "see", text: "when did you see {person}" },
    { frame: "go", text: "did you go to {room}" },
    { frame: "go", text: "when did you go to {room}" },
    { frame: "think", text: "what do you think of {person}" },
    { frame: "think", text: "what do you think about {person}" },
    { frame: "think", text: "what do you know about {person}" },
    { frame: "know", text: "what do you know about {item}" },
    { frame: "know", text: "do you know anything about {item}" },

    /* 同じ答えで返せる、ほかの言い方 */
    // 自分のこと
    { frame: "at", text: "were you in {room} at {time}", use: "time" },
    { frame: "at", text: "did you go to {room} at {time}", use: "time" },
    { frame: "with", text: "were you with {person} at {time}", use: "time" },
    { frame: "with", text: "was {person} with you at {time}", use: "time" },
    { frame: "go", text: "were you in {room}" },
    { frame: "go", text: "when were you in {room}", wh: true },
    { frame: "go", text: "what were you doing in {room}", wh: true },
    { frame: "go", text: "what did you do in {room}", wh: true },
    // ほかの人のこと(「〜を見かけましたか?」と同じ答え)
    { frame: "see", text: "where was {person}", wh: true },
    { frame: "see", text: "where was {person} at {time}", wh: true },
    { frame: "see", text: "what was {person} doing", wh: true },
    { frame: "see", text: "what was {person} doing at {time}", wh: true },
    { frame: "see", text: "where did {person} go", wh: true },
    { frame: "see", text: "where did {person} go at {time}", wh: true },
    { frame: "see", text: "what did {person} do", wh: true },
    { frame: "see", text: "what did {person} do at {time}", wh: true },
    { frame: "see", text: "where did you see {person}", wh: true },
    { frame: "see", text: "did you see {person} at {time}", wh: true },
    { frame: "see", text: "was {person} in {room}", wh: true },
    { frame: "see", text: "was {person} in {room} at {time}", wh: true },
    { frame: "see", text: "did {person} go to {room}", wh: true },
    { frame: "see", text: "were you with {person}", wh: true },
    { frame: "see", text: "was {person} with you", wh: true },
    { frame: "see", text: "did you see {person} in {room}", wh: true },
    { frame: "see", text: "did you see {person} go to {room}", wh: true },
    { frame: "see", text: "when was {person} in {room}", wh: true },
    { frame: "see", text: "when did {person} go to {room}", wh: true },
    { frame: "see", text: "did {person} go to {room} at {time}", wh: true },
    { frame: "see", text: "what was {person} doing in {room}", wh: true },
    { frame: "see", text: "what did {person} do in {room}", wh: true },
    // 人やもののこと
    { frame: "think", text: "who is {person}" },
    { frame: "think", text: "who was {person}" },
    { frame: "think", text: "do you know {person}" },
    { frame: "think", text: "do you know anything about {person}" },
    { frame: "know", text: "what do you think of {item}" },
    { frame: "know", text: "what do you think about {item}" },
    { frame: "know", text: "what did you do with {item}", wh: true }
  ],

  /* 英語は正しいけれど、この館の人たちが答えられない形。to の形で聞くように案内する(回数にもまちがいにも数えない) */
  redirects: [
    { text: "who was in {room}", to: "did you go to {room}" },
    { text: "who was in {room} at {time}", to: "did you go to {room}" },
    { text: "who went to {room}", to: "did you go to {room}" },
    { text: "who went to {room} at {time}", to: "did you go to {room}" },
    { text: "who did you see", to: "did you see {person}" },
    { text: "who did you see at {time}", to: "what were you doing at {time}" },
    { text: "what did you see", to: "did you see {person}" },
    { text: "what did you see at {time}", to: "what were you doing at {time}" },
    { text: "did you see anything", to: "did you see {person}" },
    { text: "did you see anything at {time}", to: "what were you doing at {time}" },
    { text: "who saw {person}", to: "did you see {person}" },
    { text: "who was with {person}", to: "did you see {person}" },
    { text: "who was with {person} at {time}", to: "did you see {person} at {time}" },
    { text: "did {person} see {person}", to: "did you see {person}", askThem: true },
    { text: "did you hear {person}", to: "did you hear anything at {time}" },
    { text: "did you hear {person} at {time}", to: "did you hear anything at {time}" },
    { text: "did you hear anything in {room}", to: "did you hear anything at {time}" },
    { text: "what did you hear in {room}", to: "did you hear anything at {time}" },
    { text: "did you see anything in {room}", to: "did you go to {room}" },
    { text: "who did you see in {room}", to: "did you go to {room}" },
    { text: "did you go to {room} with {person}", to: "were you with {person}" },
    { text: "were you in {room} with {person}", to: "were you with {person}" },
    { text: "what do you know about {room}", to: "did you go to {room}" },
    { text: "did you see {item}", to: "what do you know about {item}" },
    { text: "where is {item}", to: "what do you know about {item}" },
    { text: "where was {item}", to: "what do you know about {item}" },
    { text: "what is {item}", to: "what do you know about {item}" },
    { text: "what was {item}", to: "what do you know about {item}" }
  ],

  /* よくある間違い:1語入れかえると正しくなるときのヒント */
  subs: [
    { from: "are", to: "were", hint: "ゆうべのことなので、are ではなく were を使おう。" },
    { from: "is", to: "was", hint: "ゆうべのことなので、is ではなく was を使おう。" },
    { from: "was", to: "were", hint: "you と組むときは was ではなく were を使おう。" },
    { from: "were", to: "was", hint: "主語が1人(Tom や who など)のときは、were ではなく was を使おう。" },
    { from: "went", to: "go", hint: "did を使う質問では、動詞はもとの形(went → go)にしよう。" },
    { from: "saw", to: "see", hint: "did を使う質問では、動詞はもとの形(saw → see)にしよう。" },
    { from: "do", to: "did", hint: "ゆうべのことなので、do ではなく did を使おう。" },
    { from: "did", to: "do", hint: "「今どう思うか」「今知っていること」を聞くときは did ではなく do を使おう。" },
    { from: "in", to: "at", hint: "時刻の前は in ではなく at を使おう(at 9:30)。" },
    { from: "to", to: "at", hint: "時刻の前は at を使おう(at 9:30)。" },
    { from: "in", to: "to", hint: "「〜へ行く」は go to 〜 で表そう。" },
    { from: "at", to: "to", hint: "「〜へ行く」は go to 〜 で表そう。" },
    { from: "of", to: "about", hint: "「〜について知っている」は know about 〜 で表そう。" }
  ],

  /* 「ヒント」ボタンで出す、質問の形の一覧(始めの1語だけ見せる) */
  hints: [
    { ja: "〜時に、どこにいましたか?", start: "Where …?" },
    { ja: "〜時に、何をしていましたか?", start: "What … doing …?" },
    { ja: "〜時に、だれと一緒にいましたか?", start: "Who …?" },
    { ja: "〜時に、何か聞こえましたか?", start: "Did … hear …?" },
    { ja: "〜を見かけましたか?", start: "Did … see …?" },
    { ja: "(ほかの人)はどこにいましたか?", start: "Where was …?" },
    { ja: "〜へ行きましたか?", start: "Did … go …?" },
    { ja: "〜のことをどう思いますか?", start: "What … think …?" },
    { ja: "〜について何か知っていますか?", start: "What … know …?" }
  ],

  /* ---------- 登場人物 ---------- */
  victim: {
    id: "george", name: "Mr. George Willow", role: "The owner of Willow Hall", about: "He died in his study tonight.", roleJa: "館の主人(亡くなった人)", age: 68,
    look: { bg: "#cfd3dc", skin: "#f0c8a8", hair: "#f4f4f4", hairStyle: "bald", coat: "#4b3a5c", shirt: "#f7f1e6", extra: "mustache" }
  },
  characters: [
    {
      id: "emma", name: "Emma Willow", short: "Emma", age: 26,
      role: "Mr. Willow's daughter", roleShort: "Daughter", about: "She plays the piano well.", roleJa: "ウィロウ氏の娘。ピアノが得意",
      look: { bg: "#bfe3f2", skin: "#f3cfb3", hair: "#6b3f22", hairStyle: "long", coat: "#1f6f78", shirt: "#1f6f78", extra: "pearls" },
      greet: ["Hello, detective. Please find the person who killed my father.", "こんばんは、探偵さん。父を殺した人を見つけてください。"]
    },
    {
      id: "tom", name: "Tom Willow", short: "Tom", age: 22,
      role: "Mr. Willow's nephew", roleShort: "Nephew", about: "He lives in this house.", roleJa: "ウィロウ氏のおい。館に住んでいる",
      look: { bg: "#f6dc8c", skin: "#f1c6a2", hair: "#e3b04b", hairStyle: "messy", coat: "#8a5a2b", shirt: "#fdfbf6", extra: "open" },
      greet: ["What? You want to talk to me? I didn't do anything!", "なに? ぼくと話したいの? ぼくは何もしてないよ!"]
    },
    {
      id: "lane", name: "Dr. Sarah Lane", short: "Dr. Lane", age: 52,
      role: "Mr. Willow's doctor and old friend", roleShort: "Doctor", about: "She came for dinner tonight.", roleJa: "ウィロウ氏の主治医で古い友人。夕食に招かれていた",
      look: { bg: "#d7ead2", skin: "#eec3a3", hair: "#a9a9b3", hairStyle: "bob", coat: "#2f4b3a", shirt: "#f4efe8", extra: "glasses stetho" },
      greet: ["Good evening, detective. I'm Dr. Sarah Lane. I'll help you. Ask me anything.", "こんばんは、探偵さん。サラ・レーンです。お手伝いします。何でも聞いてください。"]
    },
    {
      id: "ben", name: "Ben Carter", short: "Ben", age: 61,
      role: "The butler", roleShort: "Butler", about: "He has worked here for 20 years.", roleJa: "執事。20年この館で働いている",
      look: { bg: "#e5dcef", skin: "#e9b996", hair: "#8c8c8c", hairStyle: "side", coat: "#1d1a22", shirt: "#ffffff", extra: "bowtie" },
      greet: ["Good evening, detective. I'm Ben, the butler. I found Mr. Willow at 10:00.", "こんばんは、探偵様。執事のベンでございます。10時にウィロウ様を見つけたのは私です。"]
    },
    {
      id: "lucy", name: "Lucy Hill", short: "Lucy", age: 45,
      role: "The cook", roleShort: "Cook", about: "She cooks all the meals in the house.", roleJa: "料理人。館の食事を全部作っている",
      look: { bg: "#f7cfc6", skin: "#f3cdb0", hair: "#c4472c", hairStyle: "cap", coat: "#ffffff", shirt: "#ffffff", extra: "apron" },
      greet: ["Oh, detective! This is terrible. Please ask me anything.", "まあ、探偵さん! なんてひどいこと。何でも聞いてください。"]
    }
  ],

  /* ---------- 証言 ---------- */
  answers: {
    emma: {
      at: {
        "830": ["I was in the living room. I was drinking coffee with Dr. Lane.", "居間にいました。レーン先生とコーヒーを飲んでいました。"],
        "900": ["I went to the music room. I started to play the piano.", "音楽室へ行きました。ピアノをひき始めました。"],
        "915": ["I went to the kitchen. I wanted some water.", "台所へ行きました。水が飲みたかったんです。"],
        "930": ["I was in the music room. I was playing the piano.", "音楽室にいました。ピアノをひいていました。"],
        "945": ["I was in the living room. On the way, at 9:40, I saw someone in the hall. The person came out of the study and went into the library. It was dark, so I don't know who it was.", "居間にいました。行くとちゅうの9時40分に、廊下でだれかを見ました。その人は書斎から出てきて、図書室へ入っていきました。暗かったので、だれかはわかりませんでした。"],
        "1000": ["I was in the living room. I was reading a magazine. Then I heard Ben shout.", "居間にいました。雑誌を読んでいました。そのとき、ベンのさけび声が聞こえました。"]
      },
      with: {
        "830": ["Dr. Lane was with me. Tom was there too, but he went to the study at 8:30.", "レーン先生と一緒でした。トムもいましたが、8時半に書斎へ行きました。"],
        "900": ["Nobody. I was alone in the music room.", "だれも。音楽室に一人でいました。"],
        "915": ["Lucy was in the kitchen. Then Tom came in, too.", "台所にはルーシーがいました。そのあと、トムも入ってきました。"],
        "930": ["Nobody. I was alone. I was playing the piano.", "だれも。一人でピアノをひいていました。"],
        "945": ["Nobody. I was alone in the living room.", "だれも。居間に一人でいました。"],
        "1000": ["Nobody. I was alone in the living room.", "だれも。居間に一人でいました。"]
      },
      hear: {
        "830": ["Yes. Tom and my father were shouting in the study. Tom wanted money again.", "はい。トムと父が書斎でどなり合っていました。トムはまたお金をほしがっていたんです。"],
        "900": ["No. I only heard my piano.", "いいえ。自分のピアノの音だけです。"],
        "915": ["No. I was in the kitchen with Lucy.", "いいえ。ルーシーと台所にいました。"],
        "930": ["No. I was playing the piano, so I didn't hear anything.", "いいえ。ピアノをひいていたので、何も聞こえませんでした。"],
        "945": ["No. The storm was very loud.", "いいえ。嵐の音がとても大きかったので。"],
        "1000": ["Yes. Ben shouted, 'Help!' I ran to the study.", "はい。ベンが「助けて!」とさけびました。私は書斎へ走りました。"]
      },
      see: {
        george: ["Yes. I saw him at dinner. After dinner, he went to his study. I didn't see him again before 10:00.", "はい。夕食のときに会いました。夕食のあと、父は書斎へ行きました。10時までは、もう会っていません。"],
        tom: ["Yes. After dinner, he was in the living room. At 8:30 he went to the study. Then at 9:15, I saw him in the kitchen.", "はい。夕食のあと居間にいて、8時半に書斎へ行きました。それから9時15分に、台所で見ました。"],
        lane: ["Yes. After dinner, we had coffee in the living room. Then I saw her at 10:00.", "はい。夕食のあと、居間で一緒にコーヒーを飲みました。それから10時に会いました。"],
        ben: ["Yes. At 10:00, he was shouting at the study door.", "はい。10時に、書斎のドアのところでさけんでいました。"],
        lucy: ["Yes. At 9:15 I saw her in the kitchen.", "はい。9時15分に台所で見ました。"]
      },
      go: {
        study: ["Yes, but only at 10:00, after Ben shouted. Not before.", "はい。でも10時、ベンがさけんだあとだけです。その前は行っていません。"],
        library: ["No, I didn't.", "いいえ、行っていません。"],
        music: ["Yes. I played the piano there from 9:00 to 9:40. But at 9:15, I went to the kitchen for a few minutes.", "はい。9時から9時40分まで、そこでピアノをひいていました。でも9時15分に、少しだけ台所へ行きました。"],
        dining: ["Only for dinner.", "夕食のときだけです。"],
        kitchen: ["Yes. At 9:15 I went there for some water.", "はい。9時15分に、水を飲みに行きました。"],
        cellar: ["No. I never go to the cellar. It's dark and cold!", "いいえ。地下室には行きません。暗くて寒いんです!"]
      },
      think: {
        george: ["He was my father. He was strict, but I loved him.", "私の父です。厳しかったけれど、大好きでした。"],
        tom: ["He's my cousin. He's lazy, and he always needs money.", "いとこです。なまけ者で、いつもお金に困っています。"],
        lane: ["She's my father's doctor and his old friend. She was always kind to me.", "父の主治医で、古い友人です。私にはいつもやさしくしてくれました。"],
        ben: ["He's a good man. He worked for my father for 20 years.", "いい人です。20年間、父のもとで働いてくれました。"],
        lucy: ["She's a wonderful cook, and she's very honest.", "すばらしい料理人で、とても正直な人です。"]
      },
      know: {
        tea: ["My father always drank tea at 9:00. Lucy made it, and Ben took it to him.", "父はいつも9時に紅茶を飲みました。ルーシーがいれて、ベンが運びました。"],
        letter: ["A letter? I don't know anything about a letter.", "手紙? 手紙のことは何も知りません。"],
        money: ["My father was very rich. Now Tom and I will get his money, I think.", "父はとてもお金持ちでした。これからはトムと私がお金を受けつぐのだと思います。"]
      }
    },

    tom: {
      at: {
        "830": ["I was in my uncle's study. We were talking... OK, we were arguing.", "おじさんの書斎にいたよ。話をしていて…わかったよ、言い合いをしていたんだ。"],
        "900": ["I was in my room. I was angry, so I went to my room at 8:45.", "自分の部屋にいた。腹が立ったから、8時45分に部屋へ行ったんだ。"],
        "915": ["I was in my room. I was listening to music.", "自分の部屋にいたよ。音楽を聞いていた。"],
        "930": ["I was in my room. I was sleeping.", "自分の部屋にいた。寝ていたよ。"],
        "945": ["I was in my room. I was still sleeping.", "部屋にいたよ。まだ寝ていた。"],
        "1000": ["I was in my room. Then I heard Ben shout.", "部屋にいた。そうしたら、ベンのさけび声が聞こえたんだ。"]
      },
      with: {
        "830": ["My uncle. It was just the two of us.", "おじさんだよ。二人だけだった。"],
        "900": ["Nobody. I was alone.", "だれも。一人だったよ。"],
        "915": ["Nobody. I was alone in my room.", "だれも。部屋に一人だった。"],
        "930": ["Nobody. I was alone in my room.", "だれも。部屋に一人でいた。"],
        "945": ["Nobody. I was alone.", "だれも。一人だったよ。"],
        "1000": ["Nobody. I was alone.", "だれも。一人だったよ。"]
      },
      hear: {
        "830": ["Well, I was the one shouting. My uncle and I had a big argument.", "まあ、どなっていたのはぼくだよ。おじさんと大げんかしたんだ。"],
        "900": ["I heard Emma's piano.", "エマのピアノが聞こえた。"],
        "915": ["No. I didn't hear anything.", "いや。何も聞いていない。"],
        "930": ["No. I was sleeping, so I didn't hear anything.", "いや。寝ていたから、何も聞いていない。"],
        "945": ["No. I was sleeping.", "いや。寝ていたから。"],
        "1000": ["Yes. Ben shouted, 'Help!' So I ran downstairs.", "うん。ベンが「助けて!」ってさけんだ。だから下へ走っていった。"]
      },
      see: {
        george: ["Yes. At 8:30 I went to his study. We argued. But he was alive when I left at 8:45!", "ああ。8時半に書斎へ行って、言い合いをした。でも、8時45分に出たときは生きていたよ!"],
        emma: ["Yes. I saw her at dinner and in the living room after dinner. Then at 10:00.", "うん。夕食のときと、夕食のあとの居間で見たよ。それから10時にも。"],
        lane: ["Yes. I saw her at dinner and in the living room after dinner. Then at 10:00.", "うん。夕食のときと、夕食のあとの居間で見たよ。それから10時にも。"],
        ben: ["Yes. I saw him at 10:00. He was shouting for help.", "うん。10時に見たよ。助けを呼んでさけんでいた。"],
        lucy: ["Lucy? No... I didn't see her tonight.", "ルーシー? いや…今夜は見ていないよ。"]
      },
      go: {
        study: ["Yes. At 8:30 I asked my uncle for money. He said no. I left at 8:45.", "ああ。8時半に、おじさんにお金を頼んだ。だめだと言われた。8時45分に出たよ。"],
        library: ["No. I don't like books.", "いや。本は好きじゃない。"],
        music: ["No, I didn't.", "いや、行ってない。"],
        dining: ["Only for dinner.", "夕食のときだけ。"],
        kitchen: ["The kitchen? No... Why do you ask?", "台所? いや…どうしてそんなことを聞くの?"],
        cellar: ["...OK, yes. I went to the cellar at 9:15. I took two bottles of my uncle's expensive wine. I wanted to sell them. I was there until 9:50. But I didn't kill him! Ask Lucy.", "…わかったよ、行った。9時15分に地下室へ行って、おじさんの高いワインを2本持ち出した。売るつもりだったんだ。9時50分までそこにいた。でも殺してなんかいない! ルーシーに聞いてよ。"]
      },
      think: {
        george: ["He was rich, but he never helped me.", "お金持ちだったけど、ぼくを全然助けてくれなかった。"],
        emma: ["She's OK. But now she'll get a lot of money, right?", "まあ、いい人だよ。でも、これで大金が手に入るんだよね?"],
        lane: ["She's nice. But these days, she always looks worried.", "いい人だよ。でも最近、いつも心配そうな顔をしている。"],
        ben: ["He's boring. But he took the tea to my uncle, right?", "つまらない人だよ。でも、おじさんに紅茶を運んだのはベンだよね?"],
        lucy: ["She's kind. She gives me cake.", "やさしいよ。ケーキをくれるんだ。"]
      },
      know: {
        tea: ["Tea? I don't drink tea. I like coffee.", "紅茶? ぼくは紅茶は飲まない。コーヒーが好きなんだ。"],
        letter: ["A letter? I don't know.", "手紙? 知らないよ。"],
        money: ["OK, I needed money. I asked my uncle at 8:30, but he said no.", "そうだよ、お金が必要だった。8時半におじさんに頼んだけど、断られた。"]
      }
    },

    lane: {
      at: {
        "830": ["I was in the living room with Emma. We were drinking coffee.", "エマと居間にいました。コーヒーを飲んでいました。"],
        "900": ["I went to the library. I wanted to read a book.", "図書室へ行きました。本を読みたかったので。"],
        "915": ["I was in the library. I was reading a book.", "図書室にいました。本を読んでいました。"],
        "930": ["I was in the library. I was reading a book.", "図書室にいました。本を読んでいました。"],
        "945": ["I was in the library. I was still reading.", "図書室にいました。まだ本を読んでいました。"],
        "1000": ["I was in the library. Then I heard Ben shout, so I ran to the study.", "図書室にいました。そのときベンのさけび声が聞こえたので、書斎へ走りました。"]
      },
      with: {
        "830": ["Emma was with me. Tom was there too, but he left at 8:30.", "エマと一緒でした。トムもいましたが、8時半に出ていきました。"],
        "900": ["Nobody. I was alone in the library.", "だれも。図書室に一人でいました。"],
        "915": ["Nobody. I was alone in the library.", "だれも。図書室に一人でいました。"],
        "930": ["Nobody. I was alone in the library.", "だれも。図書室に一人でいました。"],
        "945": ["Nobody. I was alone in the library.", "だれも。図書室に一人でいました。"],
        "1000": ["Nobody. I was alone until Ben shouted.", "だれも。ベンがさけぶまで一人でした。"]
      },
      hear: {
        "830": ["Yes. Tom and George were shouting in the study. Tom was very angry.", "はい。トムとジョージが書斎でどなり合っていました。トムはとても怒っていました。"],
        "900": ["I heard Emma's piano. She plays very well.", "エマのピアノが聞こえました。とても上手なんですよ。"],
        "915": ["Yes. Emma's piano stopped for a while. Then it started again.", "はい。エマのピアノがしばらく止まりました。それからまた鳴り始めました。"],
        "930": ["No. The library was very quiet.", "いいえ。図書室はとても静かでした。"],
        "945": ["No. Only the rain.", "いいえ。雨の音だけです。"],
        "1000": ["Yes. Ben shouted, 'Help!' I ran to the study. But it was too late.", "はい。ベンが「助けて!」とさけびました。書斎へ走りましたが、もう手遅れでした。"]
      },
      see: {
        george: ["Yes. I only saw him at dinner. I didn't see him after dinner.", "はい。夕食のときに会っただけです。夕食のあとは会っていません。"],
        emma: ["Yes. I saw her in the living room after dinner. Then at 10:00.", "はい。夕食のあとの居間で会いました。それから10時にも。"],
        tom: ["Yes. At 8:30 he went to the study. He was very angry.", "はい。8時半に書斎へ行きました。とても怒っていました。"],
        ben: ["Yes. I saw him at 10:00. He was shouting for help.", "はい。10時に見ました。助けを呼んでさけんでいました。"],
        lucy: ["No, I didn't.", "いいえ、見ていません。"]
      },
      go: {
        study: ["No. I didn't go to the study after dinner. Only at 10:00, after Ben shouted.", "いいえ。夕食のあと、書斎には行っていません。10時、ベンがさけんだあとだけです。"],
        library: ["Yes. I was in the library from 9:00 to 10:00. I was reading all the time.", "はい。9時から10時まで図書室にいました。ずっと本を読んでいました。"],
        music: ["No. But I heard Emma's piano.", "いいえ。でも、エマのピアノは聞こえました。"],
        dining: ["Only for dinner.", "夕食のときだけです。"],
        kitchen: ["No, I didn't.", "いいえ、行っていません。"],
        cellar: ["No, I didn't.", "いいえ、行っていません。"]
      },
      think: {
        george: ["He was a good friend. We never argued.", "いい友人でした。けんかをしたことは一度もありません。"],
        emma: ["She's a sweet girl. She plays the piano very well.", "かわいいお嬢さんです。ピアノがとても上手なんですよ。"],
        tom: ["He's a nice boy. But he argued with George tonight.", "いい子ですよ。でも今夜は、ジョージと言い争っていました。"],
        ben: ["He's a good butler. He always takes George's tea at 9:00.", "優秀な執事です。いつも9時に、ジョージに紅茶を運ぶんです。"],
        lucy: ["She's a good cook. Her bread is wonderful.", "腕のいい料理人です。彼女のパンはすばらしいんですよ。"]
      },
      know: {
        tea: ["Tea? I didn't drink tea tonight. I had coffee after dinner.", "紅茶? 今夜は紅茶を飲んでいません。夕食のあとはコーヒーでした。"],
        letter: ["The letter to his lawyer? No, I don't know anything about it.", "弁護士への手紙のことですか? いいえ、何も知りません。"],
        money: ["George's money? I don't know anything about it.", "ジョージのお金ですか? 何も知りません。"]
      }
    },

    ben: {
      at: {
        "830": ["I was in the dining room. I was cleaning the table.", "食堂にいました。テーブルを片づけていました。"],
        "900": ["I was in the study. I took tea to Mr. Willow.", "書斎にいました。ウィロウ様に紅茶をお持ちしました。"],
        "915": ["I was in the dining room. I was cleaning the floor.", "食堂にいました。床をそうじしていました。"],
        "930": ["I went to the library to close the windows. The storm was very strong.", "窓を閉めに図書室へ行きました。嵐がとても強かったので。"],
        "945": ["I was in the kitchen with Lucy. We were talking about the storm.", "ルーシーと台所にいました。嵐の話をしていました。"],
        "1000": ["I went to the study to take the cup. Then I found Mr. Willow. He was dead in his chair.", "カップを下げに書斎へ行きました。そこでウィロウ様を見つけたのです。いすに座ったまま亡くなっていました。"]
      },
      with: {
        "830": ["Nobody. I was alone in the dining room.", "だれも。食堂に一人でいました。"],
        "900": ["Mr. Willow. I gave him his tea.", "ウィロウ様です。紅茶をお渡ししました。"],
        "915": ["Nobody. I was alone in the dining room.", "だれも。食堂に一人でいました。"],
        "930": ["Nobody. I was alone in the library.", "だれも。図書室に一人でいました。"],
        "945": ["Lucy was with me in the kitchen.", "台所でルーシーと一緒でした。"],
        "1000": ["Lucy was with me in the kitchen until 10:00. Then I went to the study alone.", "10時までは台所でルーシーと一緒でした。それから一人で書斎へ行きました。"]
      },
      hear: {
        "830": ["Yes. Tom and Mr. Willow were shouting in the study. Tom said, 'I need money!'", "はい。トム様とウィロウ様が書斎でどなり合っていました。トム様は「お金が必要なんだ!」と言っていました。"],
        "900": ["Yes. I heard Emma's piano. She started to play at 9:00.", "はい。エマ様のピアノが聞こえました。9時にひき始められました。"],
        "915": ["Yes. At about 9:15, the piano stopped. Then I heard someone walking in the hall.", "はい。9時15分ごろ、ピアノの音が止まりました。それから、廊下をだれかが歩く音がしました。"],
        "930": ["Yes. I walked past the study. Mr. Willow was talking with someone. He said, 'I want my money back by Friday!' I didn't hear the other person.", "はい。書斎の前を通ったとき、ウィロウ様がだれかと話していました。「金曜までに金を返してくれ!」とおっしゃっていました。相手の声は聞こえませんでした。"],
        "945": ["Only the rain. The storm was very loud.", "雨の音だけです。嵐がとてもひどかったので。"],
        "1000": ["Before 10:00, I only heard the rain. Then I found Mr. Willow, and I shouted for help.", "10時より前は、雨の音だけでした。そのあとウィロウ様を見つけて、助けを呼んでさけびました。"]
      },
      see: {
        george: ["Yes. At 9:00 I took tea to him. He drank some and said, 'Good tea, Ben.' He was writing a letter. At 10:00, I found him dead.", "はい。9時に紅茶をお持ちしました。少し飲まれて「おいしいよ、ベン」とおっしゃいました。手紙を書いておられました。10時に、亡くなっているのを見つけました。"],
        emma: ["Yes. I saw her at dinner and at 10:00. I heard her piano until about 9:40.", "はい。夕食のときと、10時にお見かけしました。9時40分ごろまで、ピアノの音が聞こえていました。"],
        tom: ["At 8:45 he came out of the study. He was very angry. I didn't see him after that.", "8時45分に書斎から出てこられました。とても怒っていました。そのあとは見ていません。"],
        lane: ["Yes. At 9:00 she said, 'I'm going to the library.' After that, I didn't see her before 10:00.", "はい。9時に「図書室へ行きます」とおっしゃいました。そのあとは、10時まで見ていません。"],
        lucy: ["Yes. From 9:35 to 10:00, I was with Lucy in the kitchen.", "はい。9時35分から10時まで、台所でルーシーと一緒でした。"]
      },
      go: {
        study: ["Yes. At 9:00 I took tea to Mr. Willow. At 10:00 I went again, and I found him.", "はい。9時にウィロウ様へ紅茶をお持ちしました。10時にもう一度行き、そこで見つけたのです。"],
        library: ["Yes. At 9:30 I went there to close the windows. But nobody was there. The lamp was on, and there was a book on the chair.", "はい。9時半に窓を閉めに行きました。でも、だれもいませんでした。ランプがついていて、いすの上に本がありました。"],
        music: ["No. But I heard Emma's piano.", "いいえ。でも、エマ様のピアノは聞こえました。"],
        dining: ["Yes. After dinner, I cleaned the dining room until 9:30.", "はい。夕食のあと、9時半まで食堂を片づけていました。"],
        kitchen: ["Yes. From 9:35 to 10:00, I was in the kitchen with Lucy.", "はい。9時35分から10時まで、ルーシーと台所にいました。"],
        cellar: ["No, not tonight.", "いいえ、今夜は行っていません。"]
      },
      think: {
        george: ["He was a good master. He was strict, but kind to us.", "よいご主人でした。厳しい方でしたが、私たちにはやさしくしてくださいました。"],
        emma: ["She's a kind lady. She loved her father.", "やさしいお嬢様です。お父様が大好きでした。"],
        tom: ["He's young, and he always needs money. But he's not a bad boy.", "お若くて、いつもお金に困っておられます。でも、悪い方ではありません。"],
        lane: ["She's Mr. Willow's doctor. She comes here every week.", "ウィロウ様の主治医です。毎週こちらにいらっしゃいます。"],
        lucy: ["She's my friend. We work together every day.", "友人です。毎日一緒に働いています。"]
      },
      know: {
        tea: ["Lucy made it at 9:00, and I took it to the study. Mr. Willow drank some. He said, 'Good tea, Ben.'", "9時にルーシーがいれて、私が書斎へ運びました。ウィロウ様は少し飲まれて「おいしいよ、ベン」とおっしゃいました。"],
        letter: ["At 9:00 he was writing a letter. He said, 'This letter is very important.' I didn't read it. At 10:00, the letter wasn't on the desk.", "9時に手紙を書いておられました。「この手紙はとても大切なんだ」と。私は読んでいません。10時には、その手紙は机の上にありませんでした。"],
        money: ["Mr. Willow was very rich. Tom always asked him for money.", "ウィロウ様はとてもお金持ちでした。トム様はいつもお金をねだっておられました。"]
      }
    },

    lucy: {
      at: {
        "830": ["I was in the kitchen. I was washing the dishes.", "台所にいました。お皿を洗っていました。"],
        "900": ["I was in the kitchen. I made tea for Mr. Willow, and Ben took it to him.", "台所にいました。ウィロウ様の紅茶をいれて、ベンが運びました。"],
        "915": ["I was in the kitchen. I started to make bread for tomorrow.", "台所にいました。明日のパンを作り始めました。"],
        "930": ["I was in the kitchen. I was still making bread.", "台所にいました。まだパンを作っていました。"],
        "945": ["I was in the kitchen with Ben. We were talking.", "ベンと台所にいました。おしゃべりをしていました。"],
        "1000": ["I was in the kitchen with Ben. Then he went to the study, and I heard him shout.", "ベンと台所にいました。そのあとベンが書斎へ行って、さけび声が聞こえました。"]
      },
      with: {
        "830": ["Nobody. I was alone.", "だれも。一人でした。"],
        "900": ["Ben. He came to get the tea.", "ベンです。紅茶を取りに来ました。"],
        "915": ["Emma came in. She wanted some water. Then Tom came in, too.", "エマさんが来ました。水がほしかったんです。そのあと、トムさんも来ました。"],
        "930": ["Nobody. I was alone. I was busy with the bread.", "だれも。一人でした。パン作りでいそがしかったんです。"],
        "945": ["Ben. He came back to the kitchen at 9:35.", "ベンです。9時35分に台所へ戻ってきました。"],
        "1000": ["Ben was with me. Then he went to the study.", "ベンが一緒でした。そのあと書斎へ行きました。"]
      },
      hear: {
        "830": ["Yes. Somebody was shouting in the study. It was very loud.", "はい。だれかが書斎でどなっていました。とても大きな声でした。"],
        "900": ["Yes, Emma's piano. It's beautiful.", "はい、エマさんのピアノです。きれいな音でした。"],
        "915": ["Only the rain.", "雨の音だけです。"],
        "930": ["Only the rain and the piano. The kitchen is far from the study.", "雨とピアノの音だけです。台所は書斎から遠いんです。"],
        "945": ["Only the rain. Ben and I were talking.", "雨の音だけです。ベンとおしゃべりをしていました。"],
        "1000": ["Yes. Ben shouted, 'Help! Help!' It was terrible.", "はい。ベンが「助けて! 助けて!」とさけびました。おそろしかったです。"]
      },
      see: {
        george: ["No. I didn't see him after dinner. I was in the kitchen.", "いいえ。夕食のあとは見ていません。台所にいましたから。"],
        emma: ["Yes. At 9:15 she came to the kitchen for some water. At 9:20 she went back, and I heard the piano again.", "はい。9時15分に、水を飲みに台所へ来ました。9時20分に戻っていって、またピアノの音が聞こえました。"],
        tom: ["Yes. At 9:15 he came into the kitchen and went down to the cellar. He came up at 9:50 with two bottles of wine. He didn't come up before that. I was next to the cellar door all the time.", "はい。9時15分に台所に来て、地下室へおりていきました。9時50分にワインを2本持って上がってきました。それより前には上がってきていません。私はずっと地下室のドアのそばにいました。"],
        lane: ["No. I didn't see her after dinner.", "いいえ。夕食のあとは見ていません。"],
        ben: ["At 9:00 he took the tea. At 9:35 he came back to the kitchen. He said, 'The library is empty, but the lamp is on. Strange!'", "9時に紅茶を運んでいきました。9時35分に台所へ戻ってきて、「図書室にはだれもいないのに、ランプがついている。変だな」と言いました。"]
      },
      go: {
        study: ["No. I didn't go there tonight.", "いいえ。今夜は行っていません。"],
        library: ["No, I didn't.", "いいえ、行っていません。"],
        music: ["No, I didn't.", "いいえ、行っていません。"],
        dining: ["Yes, before dinner. I put the food on the table.", "はい、夕食の前に。料理をテーブルに並べました。"],
        kitchen: ["Of course! I was in the kitchen all evening.", "もちろん! 一晩中、台所にいました。"],
        cellar: ["No, I didn't. But I was next to the cellar door all evening.", "いいえ、行っていません。でも、一晩中、地下室のドアのそばにいました。"]
      },
      think: {
        george: ["He was strict, but he was good to us.", "厳しい方でしたが、私たちにはよくしてくれました。"],
        emma: ["She's a sweet lady.", "やさしいお嬢さんです。"],
        tom: ["He's not a bad boy. But he likes wine too much.", "悪い子ではありません。でも、ワインが好きすぎるんです。"],
        lane: ["She comes here every week. She always says my bread is wonderful.", "毎週いらっしゃいます。いつも私のパンをほめてくださるんです。"],
        ben: ["He's very honest. He never tells lies.", "とても正直な人です。うそは絶対につきません。"]
      },
      know: {
        tea: ["I made it at 9:00. It was his usual tea. Ben took it to him.", "9時に私がいれました。いつもの紅茶です。ベンが運びました。"],
        letter: ["A letter? No, I don't know anything about it.", "手紙? いいえ、何も知りません。"],
        money: ["Last week, Mr. Willow said to me, 'My doctor never pays me back!' He was very angry.", "先週、ウィロウ様が私に「わしの主治医は、ちっとも金を返さん!」とおっしゃいました。とても怒っていました。"]
      }
    }
  },

  defaults: {
    self: ["That's me! Please ask about someone else.", "それは私です! ほかの人のことを聞いてください。"],
    none: ["Sorry, I don't know.", "ごめんなさい、わかりません。"],
    notUnderstood: ["Sorry? I don't understand.", "え? よくわかりません。"],
    // 英語は正しいが答えられない形のとき
    redirect: ["Hmm... I'm not sure. Can you ask me in a different way?", "うーん…よくわかりません。別の聞き方で聞いてもらえますか?"],
    // 話題が足りないとき(Where were you? など)
    which: {
      time: ["What time do you mean?", "何時のことですか?"],
      person: ["Who do you mean?", "だれのことですか?"],
      room: ["Which room do you mean?", "どの部屋のことですか?"],
      item: ["What do you mean?", "何のことですか?"]
    }
  },

  /* When 〜? や Where was Tom? などで聞かれたときの答え。
     ここにない答えは、最初の Yes / No を外して使う(「No, I didn't.」のように外すと文にならないものだけ書く) */
  whAnswers: {
    "emma.go.library": ["I didn't go there.", "行っていません。"],
    "tom.go.library": ["I didn't go there. I don't like books.", "行ってないよ。本は好きじゃない。"],
    "tom.go.music": ["I didn't go there.", "行ってないよ。"],
    "tom.go.cellar": ["...OK. I went to the cellar at 9:15. I took two bottles of my uncle's expensive wine. I wanted to sell them. I was there until 9:50. But I didn't kill him! Ask Lucy.", "…わかったよ。9時15分に地下室へ行って、おじさんの高いワインを2本持ち出した。売るつもりだったんだ。9時50分までそこにいた。でも殺してなんかいない! ルーシーに聞いてよ。"],
    "lane.see.lucy": ["I didn't see her.", "見ていません。"],
    "lane.go.music": ["I didn't go there. But I heard Emma's piano.", "行っていません。でも、エマのピアノは聞こえました。"],
    "lane.go.kitchen": ["I didn't go there.", "行っていません。"],
    "lane.go.cellar": ["I didn't go there.", "行っていません。"],
    "ben.go.music": ["I didn't go there. But I heard Emma's piano.", "行っていません。でも、エマ様のピアノは聞こえました。"],
    "ben.go.cellar": ["I didn't go there tonight.", "今夜は行っていません。"],
    "lucy.go.library": ["I didn't go there.", "行っていません。"],
    "lucy.go.music": ["I didn't go there.", "行っていません。"],
    "lucy.go.cellar": ["I didn't go there. But I was next to the cellar door all evening.", "行っていません。でも、一晩中、地下室のドアのそばにいました。"]
  },

  /* ---------- 事件ファイル ---------- */
  caseFile: {
    en: [
      "It was a dark and stormy night. Your car stopped near an old house, Willow Hall. At 10:30 p.m., you knocked on the door. The butler, Ben, opened it. 'Please help us!' he said. 'Mr. Willow is dead!'",
      "Mr. George Willow was dead in his chair in the study. There was a cup of tea on his desk. The tea had a strange smell. Someone put poison in it! This poison works very fast.",
      "Because of the storm, the police can't come until the morning. You are a detective. Find the killer!"
    ],
    ja: [
      "暗い嵐の夜。あなたの車は古い屋敷「ウィロウ館」の近くで止まってしまいました。夜10時半、あなたが扉をたたくと、執事のベンが開けてくれました。「助けてください! ウィロウ様が亡くなったのです!」",
      "ジョージ・ウィロウ氏は書斎のいすの上で亡くなっていました。机の上には紅茶のカップ。紅茶からは変なにおいがしました。だれかが毒を入れたのです! この毒は、飲むとすぐに効きます。",
      "嵐のせいで、警察は朝まで来られません。あなたは探偵です。犯人を見つけてください!"
    ],
    facts: [
      ["After dinner, at 8:00, Mr. Willow went to his study.", "夕食のあと、8時に、ウィロウ氏は書斎へ行った。"],
      ["At 9:00, Ben took tea to him. He was alive then.", "9時に、ベンが紅茶を運んだ。そのとき、ウィロウ氏は生きていた。"],
      ["At 10:00, Ben found him dead.", "10時に、ベンが亡くなっているウィロウ氏を見つけた。"]
    ],
    closing: ["Five people were in the house. Ask them questions. Read their answers carefully. Someone is lying!", "館には5人がいました。質問をして、答えをよく読みましょう。だれかがうそをついています!"]
  },

  /* 館の見取り図(1階)。図そのものは game.js の floorPlan() で描く。
     左の列:音楽室・書斎・図書室/まん中:廊下(上に2階への階段、下に玄関)/右の列:台所(地下室へのドア)・食堂・居間 */
  map: {
    title: "Ground floor",
    labels: {
      music: "Music room", study: "Study", library: "Library",
      kitchen: "Kitchen", dining: "Dining room", living: "Living room",
      hall: "Hall", stairs: "Stairs ↑", bedrooms: ["to the", "bedrooms"],
      cellar: "Cellar ↓", door: "Front door", crime: "Crime scene"
    },
    /* 「日本語訳を見る」を押したときだけ、図の下に出す */
    words: [
      ["Music room", "音楽室"], ["Study", "書斎"], ["Library", "図書室"],
      ["Kitchen", "台所"], ["Dining room", "食堂"], ["Living room", "居間"],
      ["Hall", "廊下"], ["Stairs", "階段(2階の寝室へ)"], ["Cellar", "地下室(台所からおりる)"],
      ["Front door", "玄関"], ["Crime scene", "事件現場"]
    ]
  },

  /* ---------- 答え合わせ ---------- */
  culprit: "lane",
  evidence: {
    sets: {
      L1: ["lane.at.930", "lane.with.930", "lane.go.library", "lane.hear.930"],
      L2: ["lane.go.study", "lane.see.george"],
      L3: ["lane.know.letter"],
      LM: ["lane.think.george", "lane.know.money"],
      P1: ["ben.go.library", "ben.with.930", "lucy.see.ben"],
      P2: ["emma.at.945", "ben.hear.930"],
      P3: ["ben.know.letter"],
      PM: ["lucy.know.money"]
    },
    /* 決め手の証言2つの点数(うそ+見破る証言の組)。kind: "motive" は動機を示す組。
       犯人と、この組のどれかが両方合っていたときだけ「解決」になる */
    pairs: [
      { lie: "L1", proof: "P1", points: 20 },
      { lie: "L1", proof: "P2", points: 20 },
      { lie: "L2", proof: "P2", points: 20 },
      { lie: "L3", proof: "P3", points: 20 },
      { lie: "LM", proof: "PM", points: 15, kind: "motive" }
    ]
  },

  solution: {
    summary: "犯人は、主治医のサラ・レーン先生(Dr. Sarah Lane)です。",
    motive: "レーン先生はウィロウ氏から大金を借りていて、返せずにいました。ウィロウ氏は「金曜までに返せ」とせまり、そのことを弁護士への手紙に書いていました。",
    how: "9時20分ごろ、レーン先生は図書室をぬけ出して書斎へ行きました。お金の話をしている間に、ウィロウ氏が目をはなしたすきに、紅茶へ毒(すぐに効く強い薬)を入れました。弁護士への手紙を持ち去り、9時40分に図書室へ戻りました。レーン先生が持ち去ったこの手紙は弁護士あてで、レーン先生の借金のことが書かれていたのです。",
    timeline: [
      ["8:00", "夕食が終わる。ウィロウ氏は書斎へ。エマ・トム・レーン先生は居間でコーヒー。"],
      ["8:30", "トムが書斎でお金をねだり、大げんか。みんなにどなり声が聞こえる。"],
      ["8:45", "トムが怒って自分の部屋へ。"],
      ["9:00", "ベンが紅茶を運ぶ。ウィロウ氏は少し飲んで「おいしいよ」。手紙を書いていた。エマは音楽室でピアノ、レーン先生は図書室へ。"],
      ["9:15", "エマが水を飲みに台所へ(ピアノが止まる)。トムも台所を通って地下室へ。ワインを盗みに行った。"],
      ["9:20", "エマが音楽室に戻り、またピアノをひく。レーン先生がこっそり書斎へ。お金の話になる。"],
      ["9:30", "ベンが書斎の前を通り「金曜までに金を返してくれ!」を聞く。図書室にはだれもいなかった。"],
      ["9:35", "ベンが台所へ。「図書室にだれもいない」とルーシーに話す。このころ、レーン先生が紅茶に毒を入れ、手紙を持ち去る。"],
      ["9:40", "レーン先生が書斎から図書室へ戻る。居間へ向かうエマが、暗い廊下でその姿を見る(だれかはわからなかった)。"],
      ["9:50", "トムがワインを持って地下室から上がり、部屋へ。"],
      ["10:00", "ベンが書斎でウィロウ氏を見つける。"]
    ],
    /* 食いちがい。lie のどれかと proof のどれかを両方聞けていたら「見つけた」になる。
       alsoLie は、ほかの食いちがいのうそのうち、この proof でも見破れるもの(evidence.pairs の L1+P2)。結果画面には、聞けたものだけ出す */
    clues: [
      {
        title: "9時半、図書室にはだれもいなかった",
        text: "レーン先生は「9時半は図書室で本を読んでいた」「一人だった」「9時から10時までずっと図書室にいた」と言いました。でもベンは9時半に窓を閉めに図書室へ行き、「だれもいなかった。ランプがついていて、いすの上に本があった」と話しています。ルーシーも、9時35分にベンが「図書室にはだれもいない」と言ったと証言しています。",
        lie: ["lane.at.930", "lane.with.930", "lane.go.library", "lane.hear.930"],
        proof: ["ben.go.library", "ben.with.930", "lucy.see.ben"]
      },
      {
        title: "書斎から出てきた人",
        text: "レーン先生は「夕食のあと書斎には行っていない」と言いました。でもエマは9時40分に、だれかが書斎から出て図書室へ入るのを見ています(暗くて、だれかはわかりませんでした)。館にいた5人のうち、エマは見た本人です。トムは9時15分から9時50分まで地下室から上がってきませんでした(ルーシー)。ベンとルーシーは9時35分から10時まで台所で一緒でした。残るのはレーン先生だけです。「9時から10時までずっと図書室にいた」という話とも合いません。ベンも9時半に、書斎でウィロウ氏がだれかに「金曜までに金を返してくれ!」と言うのを聞いています。",
        lie: ["lane.go.study", "lane.see.george"],
        alsoLie: ["lane.at.930", "lane.with.930", "lane.go.library", "lane.hear.930"],
        proof: ["emma.at.945", "ben.hear.930"]
      },
      {
        title: "だれも知らないはずの「弁護士」",
        text: "ベンは手紙を「読んでいない」と言い、10時には机から手紙が消えていました。だれも手紙の中身を知らないのに、レーン先生だけが「弁護士への手紙」と言ってしまいました。手紙を持ち去った本人だから知っていたのです。",
        lie: ["lane.know.letter"],
        proof: ["ben.know.letter"]
      },
      {
        title: "主治医の借金(動機)",
        text: "レーン先生は「けんかをしたことは一度もない」「ジョージのお金のことは何も知らない」と言いました。でもルーシーは、先週ウィロウ氏が「わしの主治医は、ちっとも金を返さん!」と怒っていたと話しています。ウィロウ氏の主治医はレーン先生です。9時半にベンが聞いた「金曜までに金を返してくれ!」も、この借金のことでした。",
        lie: ["lane.think.george", "lane.know.money"],
        proof: ["lucy.know.money"]
      }
    ],
    traps: [
      {
        who: "トム",
        text: "トムは「9時15分は部屋で音楽を聞いていた」「9時半は寝ていた」とうそをつきました。9時15分には、エマとルーシーが台所でトムを見ています。本当は、地下室でおじさんのワインを盗んでいたのです。ルーシーが「9時15分から9時50分まで地下室から上がってこなかった」と証言しています。地下室のドアは台所の中にあるので、トムは書斎へ行けませんでした。",
        keys: ["tom.at.915", "tom.at.930", "emma.with.915", "lucy.see.tom", "tom.go.cellar"]
      },
      {
        who: "エマ",
        text: "エマはお父さんのお金を受けつぐので怪しく見えます。ベンも、9時15分ごろピアノが止まり、廊下を歩く音がしたと話しています。でもそのときエマは台所で水を飲んでいて、9時20分にピアノへ戻りました(ルーシー)。9時半にも、ルーシーはピアノの音を聞いています。",
        keys: ["ben.hear.915", "emma.at.915", "lucy.see.emma", "lucy.hear.930"]
      },
      {
        who: "ベンとルーシー",
        text: "紅茶をいれたのはルーシー、運んだのはベンです。でも9時にウィロウ氏は紅茶を飲んで「おいしいよ、ベン」と言いました。この毒はすぐに効くので、そのときの紅茶には毒は入っていません。9時半にも、書斎でウィロウ氏の声がしています。9時35分から10時まで、ベンとルーシーは台所で一緒でした。",
        keys: ["ben.see.george", "ben.know.tea", "lucy.with.945"]
      }
    ],
    vocab: [
      ["storm", "嵐"], ["butler", "執事"], ["cook", "料理人"], ["study", "書斎"], ["cellar", "地下室"],
      ["nephew", "おい"], ["cousin", "いとこ"], ["poison", "毒"], ["work fast", "すぐに効く"], ["alive", "生きている"], ["dead", "死んでいる"],
      ["argue (argued)", "言い争う"], ["shout", "さけぶ"], ["pay back", "(お金を)返す"], ["lawyer", "弁護士"], ["strict", "厳しい"],
      ["lazy", "なまけ者の"], ["honest", "正直な"], ["expensive", "値段が高い"], ["worried", "心配そうな"],
      ["hall", "廊下、ホール"], ["magazine", "雑誌"], ["empty", "からっぽの、だれもいない"],
      ["strange", "変な、ふしぎな"], ["for a while", "しばらく"]
    ]
  }
};
