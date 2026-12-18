// 手順の中に「選んだメニューの手順」を差し込む印
const SELECTED = "__SELECTED__";
// 指定した項目(id)の手順だけを差し込む印  例: only("menu", "extra")
const only = (...ids) => SELECTED + ":" + ids.join(",");
// コールのセリフを表示する印（店の callPhrase 設定を使う）
const CALL_PHRASE = "__CALL_PHRASE__";

// ===== 好み選択の共通部品（麺の硬さ・味の濃さ・油の量・麺の種類） =====
// 手順は個別には出さず、PREF_LINE の1行にまとめて表示する
const PREF_LINE = "__PREF_LINE__";
// 選んだ項目をつなげて「ボタン名」1行にする印（店の orderLine 設定を使う）
const ORDER_LINE = "__ORDER_LINE__";

const makeRadio = (id, label, values, defaultValue) => ({
  id,
  type: "radio",
  label,
  options: values.map(v => ({
    value: v,
    label: v,
    steps: [],
    ...(v === defaultValue ? { checked: true } : {})
  }))
});

const prefHardness = () => makeRadio("noodleHard", "麺の硬さ", ["かため", "普通", "やわらかめ"], "普通");
const prefTaste    = () => makeRadio("taste",      "味の濃さ", ["濃いめ", "普通", "薄め"],       "普通");
const prefOil      = () => makeRadio("oil",        "油の量",   ["多い", "普通", "少なめ"],       "普通");
const prefNoodle   = () => makeRadio("noodleType", "麺の種類", ["中太麺", "細麺"],               "中太麺");

const prefChoices = () => [prefHardness(), prefTaste(), prefOil()];


// ★ 文章の中で [[ここ]] と書くと、その部分が赤く目立つ
//    例: "[[案内はない]]ので、客が出たらその席に座る"
//    文章全体を [[ ]] で囲むと、その行ごと目立つ（赤背景＋赤線）

const GUIDE = {
  1: {
    name: "とみ田　雷",
    prefLine: { names: "麺の硬さ・味の濃さ・油の量", ids: ["noodleHard", "taste", "oil"] },
    // ユーザーが選ぶ項目
    choices: [
      {
        id: "menu",
        type: "radio",
        label: "食べたいメニュー",
        options: [
          { value: "tsukemen", label: "つけ麺",   steps: ["券売機で「つけ麺」のボタンを押す"] },
          { value: "ramen",    label: "ラーメン", steps: ["券売機で「ラーメン」のボタンを押す"] }
        ]
      },
      {
        id: "extra",
        type: "checkbox",
        label: "追加したいもの",
        options: [
          { value: "egg",   label: "味玉",   steps: ["味玉のボタンも一緒に押す"] },
          { value: "large", label: "大盛り", steps: ["大盛りのボタンがあれば一緒に押す"] }
        ]
      },
      ...prefChoices() 
    ],
    // 順番に表示する手順（SELECTED の位置に選んだ項目の手順が入る）
    phases: [
      {
        title: "① 入店前",
        steps: [
          "行列の最後尾に並ぶ",
          "店頭の表示で支払い方法（現金のみかどうか）を確認しておく"
        ]
      },
      {
        title: "② 食券を買う",
        steps: [
          "券売機の前に進む",
          SELECTED,
          "表示された金額を確認して食券を購入する",
          "食券を取り忘れないようにする"
        ]
      },
      {
        title: "③ 席に着く",
        steps: [
          "食券を店員に渡す（カウンターに置く）",
          "案内された席に座る",
          PREF_LINE

        ]
      },
      {
        title: "④ 食べる",
        steps: [
          "スープや麺の食べ方は自由。周りの人の迷惑にならないよう静かに食べる",
          "食べ終わったら器を所定の場所に戻す（店のルールに従う）"
        ]
      },
      {
        title: "⑤ 退店",
        steps: [
          "店員に「ごちそうさまでした」と声をかける",
          "席を立つときは椅子を戻し、荷物を忘れないようにする",
          "入口付近の邪魔にならないところで会計や出口の案内を確認する"
        ]
      }
    ]
  },

  2: {
    name: "九十九",
    prefLine: { names: "麺の種類・麺の硬さ・味の濃さ", ids: ["noodleType", "noodleHard", "taste"] },
    choices: [
      {
        id: "menu",
        type: "radio",
        label: "食べたいメニュー",
        options: [
          { value: "九十九とんこつラーメン", label: "九十九とんこつラーメン", steps: ["券売機で「九十九とんこつラーメン」のボタンを押す"] },
          { value: "醤油とんこつラーメン", label: "醤油とんこつラーメン", steps: ["券売機で「醤油とんこつラーメン」のボタンを押す"] },
          { value: "味噌とんこつラーメン", label: "味噌とんこつラーメン", steps: ["券売機で「味噌とんこつラーメン」のボタンを押す"] },
          { value: "究チーズラーメン", label: "究チーズラーメン", steps: ["券売機で「究チーズラーメン」のボタンを押す"] },
          { value: "究トマトチーズラーメン", label: "究トマトチーズラーメン", steps: ["券売機で「究トマトチーズラーメン」のボタンを押す"] },
          { value: "究白いチーズラーメン", label: "究白いチーズラーメン", steps: ["券売機で「究白いチーズラーメン」のボタンを押す"] },
          { value: "白いチーズつけ麺", label: "白いチーズつけ麺", steps: ["券売機で「白いチーズつけ麺」のボタンを押す"] },
          { value: "九十九スペシャル", label: "九十九スペシャル", steps: ["券売機で「九十九スペシャル」のボタンを押す"] },
          { value: "得九十九ラーメン", label: "得九十九ラーメン", steps: ["券売機で「得九十九ラーメン」のボタンを押す"] },
          { value: "得醤油ラーメン", label: "得醤油ラーメン", steps: ["券売機で「得醤油ラーメン」のボタンを押す"] }
        ]
      },
      {
        id: "freeTopping",
        type: "radio",
        label: "無料トッピング（11:00〜15:00限定・1品のみ）",
        options: [
          { value: "none",   label: "つけない／時間外", steps: [] },
          { value: "egg",    label: "味玉",       steps: ["食券を渡すときに「味玉を無料トッピングで」と伝える（無料は1品のみ・11:00〜15:00限定）"] },
          { value: "nori",   label: "海苔",       steps: ["食券を渡すときに「海苔を無料トッピングで」と伝える（無料は1品のみ・11:00〜15:00限定）"] },
          { value: "rice",   label: "ライス",     steps: ["食券を渡すときに「ライスを無料トッピングで」と伝える（無料は1品のみ・11:00〜15:00限定）"] },
          { value: "corn",   label: "コーン",     steps: ["食券を渡すときに「コーンを無料トッピングで」と伝える（無料は1品のみ・11:00〜15:00限定）"] },
          { value: "takana", label: "ピリ辛高菜", steps: ["食券を渡すときに「ピリ辛高菜を無料トッピングで」と伝える（無料は1品のみ・11:00〜15:00限定）"] }
        ]
      },
      {
        id: "extra",
        type: "checkbox",
        label: "追加トッピング（食券で購入／無料の1品とは別・2品目以降はここ）",
        options: [
          { value: "egg",    label: "味玉",       steps: ["券売機で「味玉」のボタンも一緒に押す（有料・食券が必要）"] },
          { value: "nori",   label: "海苔",       steps: ["券売機で「海苔」のボタンも一緒に押す（有料・食券が必要）"] },
          { value: "rice",   label: "ライス",     steps: ["券売機で「ライス」のボタンも一緒に押す（有料・食券が必要）"] },
          { value: "corn",   label: "コーン",     steps: ["券売機で「コーン」のボタンも一緒に押す（有料・食券が必要）"] },
          { value: "takana", label: "ピリ辛高菜", steps: ["券売機で「ピリ辛高菜」のボタンも一緒に押す（有料・食券が必要）"] }
        ]
      },

      prefNoodle(),             // ← 追加（麺の種類）
      prefHardness(),           // ← 追加
      prefTaste()               // ← 追加
    ],
    phases: [
      {
        title: "① 入店前",
        steps: [
          "行列の最後尾に並ぶ（【要確認】待機場所・並び方）",
          "店頭の表示で支払い方法（現金のみかどうか）を確認しておく"
        ]
      },
      {
        title: "② 食券を買う",
        steps: [
          "券売機の前に進む（【要確認】並ぶ前に買うか、席に着く直前に買うか）",
          SELECTED,
          "トッピングは、11:00〜15:00の無料1品を除き、2品目以降は食券で購入する（口頭では追加できない）",
          "ネギとピリ辛もやしは卓上にあり無料。食券は不要",
          "表示された金額を確認して食券を購入する",
          "食券とお釣りを取り忘れないようにする"
        ]
      },
      {
        title: "③ 席に着く",
        steps: [
          "食券を店員に渡す（【要確認】カウンターに置くか、手渡しか）",
          "【11:00〜15:00限定】味玉・海苔・ライス・コーン・ピリ辛高菜のうち1品が無料。食券を渡すときに口頭で伝える",
          "案内された席に座る",
          PREF_LINE

        ]
      },
      {
        title: "④ 食べる",
        steps: [
          "卓上のネギとピリ辛もやしは無料。食券なしで、好みで自分で入れる",
          "周りの人の迷惑にならないよう、静かに食べる",
          "【要確認】水・その他の卓上調味料などセルフの作業があれば追記",
          "食べ終わったら器を所定の場所に戻す（【要確認】返却口の有無）"
        ]
      },
      {
        title: "⑤ 退店",
        steps: [
          "店員に「ごちそうさまでした」と声をかける",
          "席を立つときは椅子を戻し、荷物を忘れないようにする",
          "出口付近で立ち止まらず、次のお客さんの邪魔にならないように出る"
        ]
      }
    ]
  },

  3: {
    name: "栄昇",
    choices: [
      {
        id: "menu",
        type: "radio",
        label: "食べたいメニュー",
        options: [
          { value: "煮干しらーめん", label: "煮干しらーめん", steps: ["店員を呼んで「煮干しらーめん」を注文"] },
          { value: "あごだしらーめん", label: "あごだしらーめん", steps: ["店員を呼んで「あごだしらーめん」を注文"] },
          { value: "節仕込みらーめん", label: "節仕込みらーめん", steps: ["店員を呼んで「節仕込みらーめん」を注文"] }
        ]
      },
      {
        id: "extra",
        type: "checkbox",
        label: "追加したいもの",
        options: [
          { value: "麺　大盛り",   label: "麺　大盛り",   steps: ["注文の際に麺のサイズを大盛と伝える"] },
          { value: "麺　特盛り", label: "麺　特盛り", steps: ["注文の際に麺のサイズを特盛と伝える"] },
          { value: "味付け卵",   label: "味付玉子",   steps: ["注文の際にトッピングで味玉付けたいと伝える"] },
          { value: "メンマ盛り", label: "メンマ盛り", steps: ["注文の際にトッピングでメンマ盛りと伝える"] },
          { value: "チャーシュー",   label: "チャーシュー",   steps: ["注文の際にトッピングでチャーシュー付けたいと伝える"] }
        ]
      }
    ],
    phases: [
      {
        title: "① 入店前",
        steps: [
          "行列の最後尾に並ぶ（マップを参考に）",
          "現金払いであることを確認する"
        ]
      },
      {
        title: "② 食券を買う",
        steps: [
          "券売機の前に進む",
          SELECTED,
          "表示された金額を確認して食券を購入する",
          "食券とお釣りを取り忘れないようにする"
        ]
      },
      {
        title: "③ 席に着く",
        steps: [
　　　　　"座る前に給水機で水コップを用意",
          "空いている席に座る（上着を着てたら後ろのハンガーに掛ける",
          "食券をカウンター越しに店員に渡す",
          "「お好みは？」と聞かれたら調理場奥にある看板を参考にしながら味・麺・脂の好みを言う"
        ]
      },
      {
        title: "④ 食べる",
        steps: [
          "周りの人の迷惑にならないよう、静かに食べる",
          "ニンニクと豆板醤は卓上にある。水もカウンター上に設置",
          "食べ終わったら器をそのままにする"
        ]
      },
      {
        title: "⑤ 退店",
        steps: [
          "店員に「ごちそうさまでした」と声をかける",
          "席を立つときは椅子を戻し、荷物を忘れないようにする",
          "出口付近で立ち止まらず、次のお客さんの邪魔にならないように出る"
        ]
      }
    ]
  },

  4: {
    name: "武蔵家　本八幡店",
    prefLine: { names: "麺の硬さ・味の濃さ・油の量", ids: ["noodleHard", "taste", "oil"] },
    choices: [
      {
        id: "menu",
        type: "radio",
        label: "食べたいメニュー",
        options: [
          { value: "味玉ラーメン",     label: "味玉ラーメン",     steps: ["券売機で「味玉ラーメン」のボタンを押す"] },
          { value: "九条ネギラーメン", label: "九条ネギラーメン", steps: ["券売機で「九条ネギラーメン」のボタンを押す"] },
          { value: "岩のりラーメン",   label: "岩のりラーメン",   steps: ["券売機で「岩のりラーメン」のボタンを押す"] },
          { value: "ラーメン",         label: "ラーメン",         steps: ["券売機で「ラーメン」のボタンを押す"] },
          { value: "チャーシューメン", label: "チャーシューメン", steps: ["券売機で「チャーシューメン」のボタンを押す"] },
          { value: "MAXラーメン",      label: "MAXラーメン",      steps: ["券売機で「MAXラーメン」のボタンを押す"] }
        ]
      },
      {
        id: "size",
        type: "radio",
        label: "サイズ",
        options: [
          { value: "並", label: "並", steps: ["麺の量は券売機で「並」を選ぶ"] },
          { value: "中", label: "中", steps: ["麺の量は券売機で「中」を選ぶ"] },
          { value: "大", label: "大", steps: ["麺の量は券売機で「大」を選ぶ"] }
        ]
      },
      {
        id: "extra",
        type: "checkbox",
        label: "追加したいもの",
        options: [
          { value: "ほうれん草",       label: "ほうれん草",       steps: ["券売機で「ほうれん草」のボタンを押す"] },
          { value: "九条ネギ",         label: "九条ネギ",         steps: ["券売機で「九条ネギ」のボタンを押す"] },
          { value: "味付卵",           label: "味付卵",           steps: ["券売機で「味付卵」のボタンを押す"] },
          { value: "岩のり",           label: "岩のり",           steps: ["券売機で「岩のり」のボタンを押す"] },
          { value: "坂のり5枚",        label: "坂のり5枚",        steps: ["券売機で「坂のり5枚」のボタンを押す"] },
          { value: "チャーシュー",     label: "チャーシュー",     steps: ["券売機で「チャーシュー」のボタンを押す"] },
          { value: "キャベツ",         label: "キャベツ",         steps: ["食券を渡す際に別で料金を渡して「キャベツお願いします」と注文する"] },
          { value: "鶏チャーシュー3枚", label: "鶏チャーシュー3枚", steps: ["食券を渡す際に別で料金を渡して「鶏チャーシューお願いします」と注文する"] },
          { value: "味付け卵",         label: "味付玉子",         steps: ["食券を渡す際に別で料金を渡して「味付玉子お願いします」と注文する"] },
          { value: "メンマ盛り",       label: "メンマ盛り",       steps: ["食券を渡す際に別で料金を渡して「メンマ盛りお願いします」と注文する"] },
          { value: "バラチャーシュー", label: "バラチャーシュー", steps: ["食券を渡す際に別で料金を渡して「バラチャーシューお願いします」と注文する"] },
          { value: "白髪ネギ",         label: "白髪ネギ",         steps: ["食券を渡す際に別で料金を渡して「白髪ネギお願いします」と注文する"] },
          { value: "辛ネギ",           label: "辛ネギ",           steps: ["食券を渡す際に別で料金を渡して「辛ネギお願いします」と注文する"] },
          { value: "メンマ",           label: "メンマ",           steps: ["食券を渡す際に別で料金を渡して「メンマお願いします」と注文する"] }
        ]
      },
            ...prefChoices()   
    ],
    phases: [
      {
        title: "① 入店前",
        steps: [
          "現金の持ち合わせがあることを確認する",
          "行列の最後尾に並ぶ（マップを参考に)"
        ]
      },
      {
        title: "② 食券を買う",
        steps: [
          "券売機の前に進む",
          SELECTED,
          "表示された金額を確認して食券を購入する",
          "食券とお釣りを取り忘れないようにする"
        ]
      },
      {
        title: "③ 席に着く",
        steps: [
　　　　　"[[座る前に給水機で水コップを用意]]",
          "空いている席に座る（上着を着てたら後ろのハンガーに掛ける",
          "食券をカウンター越しに店員に渡す",
          "[[「お好みは？」と聞かれたら調理場奥にある看板を参考にしながら味・麺・脂の好みを言う]]",
          PREF_LINE
 
        ]
      },
      {
        title: "④ 食べる",
        steps: [
          "周りの人の迷惑にならないよう、静かに食べる",
          "ニンニクと豆板醤は卓上にある。水もカウンター上に設置",
          "[[食べ終わったら器をそのままにする]]"
        ]
      },
      {
        title: "⑤ 退店",
        steps: [
          "店員に「ごちそうさまでした」と声をかける",
          "席を立つときは椅子を戻し、荷物を忘れないようにする",
　　　　　"[[食事でチリ紙が出たら出口近くのごみ箱に捨てる]]",
          "出口付近で立ち止まらず、次のお客さんの邪魔にならないように出る"
        ]
      }
    ]
  },

5: {
    name: "戯拉戯拉 船橋本店",   // ← 既存の name に合わせてください

    // ボタン名の組み立て： こってり + 特製ら～麺 + 白 → 「こってり特製ら～麺白」
    orderLine: {
      ids: ["richness", "menu", "color", "colorTsuke"],
      separator: "",
      text: "券売機で「{name}」のボタンを押す"
    },

    choices: [
      {
        id: "menu",
        type: "radio",
        label: "食べたいメニュー",
        options: [
          { value: "tokusei",   label: "特製ら～麺",       steps: [] },
          { value: "ramen",     label: "ら～麺",           steps: [] },
          { value: "bara",      label: "バラら～麺",       steps: [] },
          { value: "shio",      label: "塩とんこつ",       steps: [] },
          { value: "akakuro",   label: "赤黒ら～麺",       steps: [] },
          { value: "tsuke",     label: "つけ麺",           steps: [] },
          { value: "tokuTsuke", label: "特製つけ麺",       steps: [] },
          { value: "baraTsuke", label: "極太バラつけ麺",   steps: [] }
        ]
      },
      {
        id: "richness",
        type: "radio",
        label: "こってり／あっさり",
        showIf: { menu: ["tokusei", "ramen", "bara", "shio", "akakuro"] },
        options: [
          { value: "こってり", label: "こってり", steps: [] },
          { value: "あっさり", label: "あっさり", steps: [] }
        ]
      },
      {
        id: "color",
        type: "radio",
        label: "味の種類（白・黒・赤・背脂）",
        showIf: { menu: ["tokusei", "ramen", "bara"] },
        options: [
          { value: "白",   label: "白",   steps: [] },
          { value: "黒",   label: "黒",   steps: [] },
          { value: "赤",   label: "赤",   steps: [] },
          { value: "背脂", label: "背脂", steps: [] }
        ]
      },
      {
        id: "colorTsuke",
        type: "radio",
        label: "味の種類（白・黒・赤）",
        showIf: { menu: ["tsuke", "tokuTsuke", "baraTsuke"] },
        options: [
          { value: "白", label: "白", steps: [] },
          { value: "黒", label: "黒", steps: [] },
          { value: "赤", label: "赤", steps: [] }
        ]
      },

      {
        id: "freeLarge",
        type: "radio",
        label: "麺の量（平日15時までのラーメンは無料で大盛りにできる）",
        showIf: { menu: ["tokusei", "ramen", "bara", "shio", "akakuro"] },
        options: [
          {
            value: "no",
            label: "普通盛り（15時以降・土日祝など）",
            checked: true,
            steps: ["[[麺の量を聞かれたら「普通で」と答える（聞かれるのは平日15時までのラーメンのみ）]]"]
          },
          {
            value: "yes",
            label: "無料で大盛りにする（平日15時まで）",
            steps: ["[[平日15時まで限定]] 麺の量を聞かれたら「大盛りで」と答える（無料）"]
          }
        ]
      },

      {
        id: "size",
        type: "radio",
        label: "麺の量",
        options: [
          { value: "普通", label: "普通", steps: [] },
          { value: "大盛", label: "大盛", steps: ["券売機で「大盛」のボタンも一緒に押す（有料）"] },
          { value: "特盛", label: "特盛", steps: ["券売機で「特盛」のボタンも一緒に押す（有料）"] }
        ]
      },
      {
        id: "extra",
        type: "checkbox",
        label: "追加トッピング",
        options: [
          { value: "味玉",             label: "味玉",               steps: ["券売機で「味玉」のボタンも一緒に押す（有料）"] },
          { value: "ほうれん草",       label: "ほうれん草",         steps: ["券売機で「ほうれん草」のボタンも一緒に押す（有料）"] },
          { value: "ネギ",             label: "ネギ",               steps: ["券売機で「ネギ」のボタンも一緒に押す（有料）"] },
          { value: "きくらげ",         label: "きくらげ",           steps: ["券売機で「きくらげ」のボタンも一緒に押す（有料）"] },
          { value: "のり5枚",          label: "のり5枚",            steps: ["券売機で「のり5枚」のボタンも一緒に押す（有料）"] },
          { value: "特製トッピング",   label: "特製トッピング",     steps: ["券売機で「特製トッピング」のボタンも一緒に押す（有料）"] },
          { value: "チャーシュー",     label: "チャーシュートッピング", steps: ["券売機で「チャーシュートッピング」のボタンも一緒に押す（有料）"] },
          { value: "極太バラ肉",       label: "極太バラ肉",         steps: ["券売機で「極太バラ肉」のボタンも一緒に押す（有料）"] }
        ]
      },
      {
        id: "side",
        type: "checkbox",
        label: "ご飯・ドリンク",
        options: [
          { value: "ご飯",             label: "ご飯",               steps: ["券売機で「ご飯」のボタンも一緒に押す"] },
          { value: "チャーシューご飯", label: "チャーシューのせご飯", steps: ["券売機で「チャーシューのせご飯」のボタンも一緒に押す"] },
          { value: "ビール",           label: "ビール",             steps: ["券売機で「ビール」のボタンも一緒に押す"] }
        ]
      }
    ],
    phases: [
      {
        title: "① 入店前",
        steps: [
          "現金の持ち合わせがあることを確認する",
          "行列の最後尾に並ぶ（マップを参考に）"
        ]
      },
      {
        title: "② 食券を買う",
        steps: [
          "券売機の前に進む",
          ORDER_LINE,
          only("size", "extra", "side"),
          "表示された金額を確認して食券を購入する",
          "食券とお釣りを取り忘れないようにする"
        ]
      },
      {
        title: "③ 席に着く",
        steps: [
          "案内された席に座る",
          "食券を店員に渡す",
         only("freeLarge")
        ]
      },
      {
        title: "④ 食べる",
        steps: [
          "周りの人の迷惑にならないよう、静かに食べる",
          "ニンニクとコショウは卓上にある。水もカウンター上に設置",
          "食べ終わったら器をカウンター上に出す"
        ]
      },
      {
        title: "⑤ 退店",
        steps: [
          "店員に「ごちそうさまでした」と声をかける",
          "席を立つときは椅子を戻し、荷物を忘れないようにする",
　　　　　"[[食事でチリ紙が出たら出口近くのごみ箱に捨てる]]",
          "出口付近で立ち止まらず、次のお客さんの邪魔にならないように出る"
        ]
      }
    ]
  },

  6: {
    name: "らぁめん豚　よしの",

    // コールのセリフの組み立て設定
    callPhrase: {
      order: ["callYasai", "callNinniku", "callAbura", "callKarame"], // 言う順番
      separator: "、",       // 項目のあいだの区切り（"" にすると続けて表示）
      omitValues: []         // 例: ["普通"] にすると「普通」の項目をセリフから省く
    },

    choices: [
      {
        id: "menu",
        type: "radio",
        label: "食べたいメニュー",
        options: [
          { value: "小らぁめん",   label: "小らぁめん",   steps: ["券売機で「小らぁめん」のボタンを押す"] },
          { value: "豚らぁめん",   label: "豚らぁめん",   steps: ["券売機で「豚らぁめん」のボタンを押す"] },
          { value: "大らぁめん",   label: "大らぁめん",   steps: ["券売機で「大らぁめん」のボタンを押す"] },
          { value: "豚大らぁめん", label: "豚大らぁめん", steps: ["券売機で「豚大らぁめん」のボタンを押す"] }
        ]
      },
      {
        id: "shirunashi",
        type: "checkbox",
        label: "汁なしに変更する",
        options: [
          { value: "shirunashi", label: "汁なし変更権", steps: ["券売機で「汁なし変更権」のボタンも一緒に押す（食券が必要）"] }
        ]
      },
      {
        id: "extra",
        type: "checkbox",
        label: "追加トッピング（食券で購入）",
        options: [
          { value: "生卵",  label: "生卵",  steps: ["券売機で「生卵」のボタンも一緒に押す（有料・食券が必要）"] },
          { value: "豚増し", label: "豚増し", steps: ["券売機で「豚増し」のボタンも一緒に押す（有料・食券が必要）"] }
        ]
      },
      // ↓ コール4項目：steps は空（セリフ欄にまとめて表示する）／say が実際に言う言葉
      {
        id: "callYasai",
        type: "radio",
        label: "コール①：野菜",
        options: [
          { value: "少なめ",  label: "少なめ",  say: "野菜少なめ",  steps: [] },
          { value: "普通",    label: "普通",    say: "野菜普通",    steps: [], checked: true },
          { value: "マシ",    label: "マシ",    say: "野菜マシ",    steps: [] },
          { value: "マシマシ", label: "マシマシ", say: "野菜マシマシ", steps: [] }
        ]
      },
      {
        id: "callNinniku",
        type: "radio",
        label: "コール②：ニンニク",
        options: [
          { value: "なし", label: "なし", say: "ニンニク抜き",  steps: [] },
          { value: "少し", label: "少し", say: "ニンニク少し",  steps: [] },
          { value: "普通", label: "普通", say: "ニンニク普通",  steps: [], checked: true },
          { value: "マシ", label: "マシ", say: "ニンニクマシ",  steps: [] }
        ]
      },
      {
        id: "callAbura",
        type: "radio",
        label: "コール③：アブラ",
        options: [
          { value: "なし", label: "なし", say: "アブラなし", steps: [] },
          { value: "少し", label: "少し", say: "アブラ少し", steps: [] },
          { value: "普通", label: "普通", say: "アブラ普通", steps: [], checked: true },
          { value: "マシ", label: "マシ", say: "アブラマシ", steps: [] }
        ]
      },
      {
        id: "callKarame",
        type: "radio",
        label: "コール④：カラメ",
        options: [
          { value: "なし",   label: "なし",   say: "カラメなし",   steps: [] },
          { value: "普通",   label: "普通",   say: "カラメ普通",   steps: [], checked: true },
          { value: "濃いめ", label: "濃いめ", say: "カラメ濃いめ", steps: [] }
        ]
      },
      {
        id: "katasa",
        type: "radio",
        label: "麺の硬さ（券売機では選べず、口頭で伝える）",
        options: [
          { value: "普通", label: "普通", steps: ["麺の硬さは普通（特に伝えなくてよい）"] },
          { value: "よしの硬め", label: "よしの硬め", steps: ["「よしの硬めで」と口頭で伝える【要確認：言うタイミング】"] }
        ]
      }
    ],
    phases: [
      {
        title: "① 入店前",
        steps: [
          "最初に食べたいラーメン、トッピングの食券を買う",
          only("menu", "shirunashi", "extra"),
          "購入したら店沿いに沿って行列の最後尾に並ぶ"
        ]
      },
      {
        title: "② 席に着く",
        steps: [
          "[[案内はない]]ので、客が出たらその席に座る",
          "食券をカウンター越し、もしくは手渡しで渡す",
          "麺の硬さや味の濃さを聞かれたら答える（聞かれなければそのまま）",
          only("katasa")
        ]
      },
      {
        title: "③ コール（麺が茹で上がる直前）",
        steps: [
          "店員が「〇〇の方、コールお願いします！」と声をかけてくる（小らぁめんなら「小の方」）",
          "下のセリフをそのまま店員に伝える",
          CALL_PHRASE,
          "[[　「普通」も省略せず言う（「野菜マシ、あとは普通で」は受け付けてもらえない）]]"
        ]
      },
      {
        title: "④ 食べる",
        steps: [
          "周りの人の迷惑にならないよう、静かに食べる",
          "【要確認】水・薬味・卓上調味料などセルフの作業があれば追記",
          "食べ終わったら器を所定の場所に戻す（【要確認】返却口の有無）"
        ]
      },
      {
        title: "⑤ 退店",
        steps: [
          "店員に「ごちそうさまでした」と声をかける",
          "席を立つときは椅子を戻し、荷物を忘れないようにする",
          "出口付近で立ち止まらず、次のお客さんの邪魔にならないように出る"
        ]
      }
    ]
  }
};

// 指定したidのガイドを mount の中に描画する
function renderGuide(storeId, mount) {
  const g = (typeof GUIDE !== "undefined") ? GUIDE[storeId] : null;
  mount.innerHTML = "";

  if (!g) {
    mount.innerHTML = '<p class="guide-empty">このお店のガイドは準備中です。</p>';
    return;
  }

  // ---- helpers ----
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  // 【要確認】をバッジ化、[[...]] を赤字化（textContentベースなので安全）
  const setRichText = (node, text) => {
    String(text).split(/(【要確認】|\[\[[\s\S]*?\]\])/).forEach(part => {
      if (!part) return;
      if (part === "【要確認】") {
        node.appendChild(el("span", "tag-confirm", "要確認"));
      } else if (part.startsWith("[[") && part.endsWith("]]")) {
        node.appendChild(el("span", "guide-warn", part.slice(2, -2)));
      } else {
        node.appendChild(document.createTextNode(part));
      }
    });
  };

  // 文章全体が [[ ... ]] で囲まれているか（行ごと目立たせる判定）
  const isWholeWarn = (text) => {
    const s = String(text);
    return s.startsWith("[[") && s.endsWith("]]") && s.indexOf("]]") === s.length - 2;
  };

  const done = new Set(); // チェック済み手順（選択を変えても保持）
  const root = el("div", "guide");

  // ---- 選択フォーム ----
  const form = el("div", "guide-form");
  const inputs = []; // { inp, steps, cid(項目id), opt(選択肢データ) }
  const choiceBoxes = []; 

  (g.choices || []).forEach((c, ci) => {
    const fs = el("fieldset", "guide-choice");
    const box = { fs, showIf: c.showIf, on: true };          // ← 追加
    choiceBoxes.push(box);  
    fs.appendChild(el("legend", "", c.label || ""));
    const wrap = el("div", "guide-options");
    const opts = c.options || [];
    const type = c.type === "checkbox" ? "checkbox" : "radio";
    // ラジオ：checked:true の選択肢があればそれを初期値に、無ければ先頭
    const hasDefault = opts.some(o => o.checked);

    opts.forEach((o, oi) => {
      const lab = el("label", "guide-opt");
      const inp = document.createElement("input");
      inp.type = type;
      inp.name = `choice-${storeId}-${ci}`;
      if (type === "radio") {
        inp.checked = hasDefault ? !!o.checked : oi === 0;
      } else {
        inp.checked = !!o.checked;
      }
      inputs.push({ inp, steps: o.steps || [], cid: c.id, opt: o, box });

      const span = el("span", "guide-opt-label");
      setRichText(span, o.label);

      lab.append(inp, span);
      wrap.appendChild(lab);
    });

    fs.appendChild(wrap);
    form.appendChild(fs);
  });
  root.appendChild(form);

  // ---- 進捗 ----
  const prog = el("div", "guide-progress");
  const progHead = el("div", "guide-progress-head");
  const progText = el("span", "guide-progress-text");
  const resetBtn = el("button", "guide-reset", "リセット");
  resetBtn.type = "button";
  progHead.append(progText, resetBtn);

  const bar = el("div", "guide-bar");
  const barFill = el("div", "guide-bar-fill");
  bar.appendChild(barFill);

  prog.append(progHead, bar);
  root.appendChild(prog);

  root.appendChild(
    el("p", "guide-howto", "できた項目は、枠のどこでもタップ！右の○にチェックが入るよ")
  );

  // ---- 手順 ----
  const result = el("div", "guide-result");
  root.appendChild(result);
  mount.appendChild(root);

  function updateProgress() {
    const total = result.querySelectorAll(".guide-step input").length;
    const n = result.querySelectorAll(".guide-step input:checked").length;
    progText.textContent = total ? `${n} / ${total} 完了` : "";
    barFill.style.width = total ? `${(n / total) * 100}%` : "0%";
    prog.hidden = total === 0;
  }

  // showIf の条件に合うか（例: { menu: ["tsuke","tokuTsuke"] }）
  function isShown(cond) {
    if (!cond) return true;
    return Object.keys(cond).every(cid => {
      const x = inputs.find(i => i.cid === cid && i.inp.checked);
      return !!x && cond[cid].includes(x.opt.value);
    });
  }

  // 条件に合わない項目を隠す
  function syncChoices() {
    choiceBoxes.forEach(b => {
      b.on = isShown(b.showIf);
      b.fs.style.display = b.on ? "" : "none";
    });
  }


  // 選択中の項目の手順を集める（ids を渡すとその項目だけ）
  function collectSteps(ids) {
    const out = [];
    inputs.forEach(x => {
      if (!x.inp.checked) return;
      if (!x.box.on) return;   
      if (ids && !ids.includes(x.cid)) return;
      out.push(...x.steps);
    });
    return out;
  }

  // コールのセリフを組み立てる
  function buildCallPhrase(cfg) {
    const omit = cfg.omitValues || [];
    const sep = cfg.separator != null ? cfg.separator : "、";
    const parts = [];
    (cfg.order || []).forEach(cid => {
      const x = inputs.find(i => i.cid === cid && i.inp.checked);
      if (!x) return;
      if (omit.includes(x.opt.value)) return;
      parts.push(x.opt.say || x.opt.label);
    });
    return parts.join(sep);
  }

  function update() {
    syncChoices();  
    result.innerHTML = "";

    // 手順1行を作る（チェックは key で保持）。boxes にその区間のチェックボックスを溜める
    const addStep = (ol, text, key, boxes) => {
      const li = el("li", isWholeWarn(text) ? "guide-step guide-step-warn" : "guide-step");
      const lab = document.createElement("label");
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = done.has(key);
      cb.addEventListener("change", () => {
        if (cb.checked) done.add(key);
        else done.delete(key);
        updateProgress();
      });
      boxes.push({ cb, key });
      const t = el("span", "guide-step-text");
      setRichText(t, text);
      lab.append(cb, t);
      li.appendChild(lab);
      ol.appendChild(li);
    };

    (g.phases || []).forEach((ph, pi) => {
      const sec = el("section", "guide-phase");
      const head = el("div", "guide-phase-head");
      head.appendChild(el("h3", "guide-phase-title", ph.title));
      sec.appendChild(head);

      const ol = el("ol", "guide-steps");
      const boxes = []; // この区間のチェックボックス

      (ph.steps || []).forEach(s => {
        // コールのセリフ欄
        if (s === CALL_PHRASE) {
          if (!g.callPhrase) return;
          const phrase = buildCallPhrase(g.callPhrase);
          const li = el("li", "guide-callphrase");
          li.appendChild(el("div", "guide-callphrase-label", "このまま言えばOK"));
          li.appendChild(
            el("div", "guide-callphrase-text", phrase ? `「${phrase}」` : "「すべて普通で」")
          );
          ol.appendChild(li);
          return;
        }

        // 好みの1行（麺の硬さ・味の濃さ・油の量など）
        if (s === PREF_LINE) {
          if (!g.prefLine) return;
          const vals = g.prefLine.ids.map(cid => {
            const x = inputs.find(i => i.cid === cid && i.inp.checked);
            return x ? `「${x.opt.value}」` : "";
          }).join("");
          addStep(ol, `${g.prefLine.names}を聞かれたら${vals}と答える`, `${pi}:pref`, boxes);
          return;
        }

        // 選んだ項目をつなげたボタン名の1行（orderLine の設定を使う）
        if (s === ORDER_LINE) {
          if (!g.orderLine) return;
          const name = g.orderLine.ids.map(cid => {
            const x = inputs.find(i => i.cid === cid && i.inp.checked && i.box.on);
            return x ? (x.opt.say || x.opt.label) : "";
          }).join(g.orderLine.separator || "");
          if (!name) return;
          const tpl = g.orderLine.text || "券売機で「{name}」のボタンを押す";
          addStep(ol, tpl.replace("{name}", name), `${pi}:order`, boxes);
          return;
        }


        // 選んだ項目の手順の差し込み
        const isSel = s.startsWith(SELECTED);
        let list;
        if (isSel) {
          const ids = s === SELECTED ? null : s.slice(SELECTED.length + 1).split(",");
          list = collectSteps(ids);
        } else {
          list = [s];
        }

        if (isSel && list.length === 0) {
          if (s === SELECTED) {
            ol.appendChild(el("li", "guide-hint", "上のメニュー/オプションを選ぶと、ここに手順が出ます"));
          }
          return;
        }

        list.forEach(text => addStep(ol, text, `${pi}:${text}`, boxes));
      });

      // ---- この区間を一括で○にするボタン ----
      if (boxes.length > 0) {
        const allBtn = el("button", "guide-phase-all");
        allBtn.type = "button";

        const refresh = () => {
          const all = boxes.every(b => b.cb.checked);
          allBtn.textContent = all ? "全部はずす" : "全部〇にする";
          allBtn.classList.toggle("is-all", all);
        };

        allBtn.addEventListener("click", () => {
          const all = boxes.every(b => b.cb.checked);
          boxes.forEach(b => {
            b.cb.checked = !all;
            if (!all) done.add(b.key);
            else done.delete(b.key);
          });
          refresh();
          updateProgress();
        });

        // 1つずつタップしたときもボタンの表示を合わせる
        boxes.forEach(b => b.cb.addEventListener("change", refresh));

        refresh();
        head.appendChild(allBtn);
      }

      sec.appendChild(ol);
      result.appendChild(sec);
    });

    updateProgress();
  }


  inputs.forEach(x => x.inp.addEventListener("change", update));
  resetBtn.addEventListener("click", () => {
    done.clear();
    update();
  });

  update();
}

// ===== 店ごとのお知らせ（赤い囲み） =====
// 店ID: ["1行目", "2行目", "3行目"]  ← 3行くらいを想定
// 空配列 [] や書かない店は、赤い囲み自体が表示されない
const NOTICES = {
  6: [
    "コールのときは「普通」も省略せず言う",
    "営業時間が変更になる場合あり。来店前に店頭の表示を確認"
  ],
  5: ["平日15時までのラーメンは、食券を渡すときに麺大盛り(無料)を選べる",
      "食事に出たチリ紙は出入口のゴミ箱に"
],
  4: ["味薄めでも普通のラーメン屋くらいの濃さ",
　　　　 "食事に出たチリ紙は出入口のゴミ箱に",
　　　　 "食べ終わったらカウンターの上に置かずそのまま"],
  // 2: [],
};

function renderNotice() {
  const box = document.getElementById("store-notice");
  if (!box) return;

  const id = new URLSearchParams(location.search).get("id");
  const items = (NOTICES[id] || []).filter(t => String(t).trim() !== "");

  box.innerHTML = "";
  if (items.length === 0) {       // 空ならそもそも表示しない
    box.hidden = true;
    return;
  }

  const inner = document.createElement("div");
  inner.className = "store-notice";

  const title = document.createElement("div");
  title.className = "store-notice-title";
  title.textContent = "⚠ お知らせ";

  const ul = document.createElement("ul");
  items.forEach(t => {
    const li = document.createElement("li");
    li.textContent = t;
    ul.appendChild(li);
  });

  inner.append(title, ul);
  box.appendChild(inner);
  box.hidden = false;
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", renderNotice);
} else {
  renderNotice();
}
