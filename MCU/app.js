const films = [
  {
    id: "iron-man",
    title: "Iron Man",
    japaneseTitle: "アイアンマン",
    year: 2008,
    phase: 1,
    summary: "発明家で実業家のトニー・スタークは、人生を揺るがす出来事を経て、自ら開発したアーマーを身にまとい新たな道を歩み始める。",
    colors: ["#793d22", "#d18b3b", "#ffc36c"],
  },
  {
    id: "the-incredible-hulk",
    title: "The Incredible Hulk",
    japaneseTitle: "インクレディブル・ハルク",
    year: 2008,
    phase: 1,
    summary: "ブルース・バナーは、自身の体に起きた変化を解決する方法を探しながら、追跡を逃れて各地を移動する。",
    colors: ["#174b3a", "#277b50", "#8ce66e"],
  },
  {
    id: "iron-man-2",
    title: "Iron Man 2",
    japaneseTitle: "アイアンマン2",
    year: 2010,
    phase: 1,
    summary: "正体を公表したトニー・スタークの前に、新たな脅威とライバルが現れる。彼は仲間とともに次の一手を探る。",
    colors: ["#762b2d", "#bc3935", "#ff8b67"],
  },
  {
    id: "thor",
    title: "Thor",
    japaneseTitle: "マイティ・ソー",
    year: 2011,
    phase: 1,
    summary: "神々の国から地球へ送られたソーは、人々との出会いを通じて力と責任の意味を学んでいく。",
    colors: ["#38496c", "#747d99", "#c5d5ff"],
  },
  {
    id: "captain-america-the-first-avenger",
    title: "Captain America: The First Avenger",
    japaneseTitle: "キャプテン・アメリカ／ザ・ファースト・アベンジャー",
    year: 2011,
    phase: 1,
    summary: "第二次世界大戦下、スティーブ・ロジャースは特別な力を得て、世界を脅かす組織に立ち向かう。",
    colors: ["#273f71", "#496eaa", "#c2d7ff"],
  },
  {
    id: "the-avengers",
    title: "The Avengers",
    japaneseTitle: "アベンジャーズ",
    year: 2012,
    phase: 1,
    summary: "地球に迫る危機を前に、異なる力と個性を持つヒーローたちが集結し、初めてチームとして戦う。",
    colors: ["#3c3a69", "#7569a7", "#d3c4ff"],
  },
  {
    id: "iron-man-3",
    title: "Iron Man 3",
    japaneseTitle: "アイアンマン3",
    year: 2013,
    phase: 2,
    summary: "大きな戦いの後、トニー・スタークは自身の限界と向き合いながら、謎の敵に挑む。",
    colors: ["#71302f", "#c14c3a", "#ffab6c"],
  },
  {
    id: "thor-the-dark-world",
    title: "Thor: The Dark World",
    japaneseTitle: "マイティ・ソー／ダーク・ワールド",
    year: 2013,
    phase: 2,
    summary: "宇宙を覆う古代の脅威が目覚め、ソーは九つの世界と大切な人々を守るために戦う。",
    colors: ["#354158", "#5d718a", "#b8d2dc"],
  },
  {
    id: "captain-america-the-winter-soldier",
    title: "Captain America: The Winter Soldier",
    japaneseTitle: "キャプテン・アメリカ／ウィンター・ソルジャー",
    year: 2014,
    phase: 2,
    summary: "現代社会で活動するスティーブ・ロジャースは、組織の内部に潜む陰謀を追い、過去に関わる強敵と対峙する。",
    colors: ["#243752", "#526d83", "#9ac4d5"],
  },
  {
    id: "guardians-of-the-galaxy",
    title: "Guardians of the Galaxy",
    japaneseTitle: "ガーディアンズ・オブ・ギャラクシー",
    year: 2014,
    phase: 2,
    summary: "宇宙で出会った一癖ある仲間たちが、強大な力を秘めた品をめぐる騒動に巻き込まれていく。",
    colors: ["#49386c", "#8d477f", "#ed9cda"],
  },
  {
    id: "avengers-age-of-ultron",
    title: "Avengers: Age of Ultron",
    japaneseTitle: "アベンジャーズ／エイジ・オブ・ウルトロン",
    year: 2015,
    phase: 2,
    summary: "新たな脅威の出現を受け、アベンジャーズは世界を守るため再び集結する。",
    colors: ["#51352c", "#a4563c", "#f7bd78"],
  },
  {
    id: "ant-man",
    title: "Ant-Man",
    japaneseTitle: "アントマン",
    year: 2015,
    phase: 2,
    summary: "スコット・ラングは、体の大きさを自在に変えるスーツを託され、思いがけずヒーローへの一歩を踏み出す。",
    colors: ["#36534e", "#508c7b", "#9cf0c8"],
  },
  {
    id: "captain-america-civil-war",
    title: "Captain America: Civil War",
    japaneseTitle: "シビル・ウォー／キャプテン・アメリカ",
    year: 2016,
    phase: 3,
    summary: "ヒーローの活動をめぐる考え方の違いから、仲間たちの間に大きな対立が生まれる。",
    colors: ["#443451", "#8b435e", "#ef9ba5"],
  },
  {
    id: "doctor-strange",
    title: "Doctor Strange",
    japaneseTitle: "ドクター・ストレンジ",
    year: 2016,
    phase: 3,
    summary: "人生を大きく変える経験をした外科医スティーヴン・ストレンジは、神秘的な術と新たな世界に出会う。",
    colors: ["#3d356f", "#795ac2", "#c8a9ff"],
  },
  {
    id: "guardians-of-the-galaxy-vol-2",
    title: "Guardians of the Galaxy Vol. 2",
    japaneseTitle: "ガーディアンズ・オブ・ギャラクシー：リミックス",
    year: 2017,
    phase: 3,
    summary: "銀河を旅するガーディアンズは、ピーター・クイルの出自にまつわる謎を追いながら、仲間との絆を深めていく。",
    colors: ["#633655", "#b85780", "#ffc0c9"],
  },
  {
    id: "spider-man-homecoming",
    title: "Spider-Man: Homecoming",
    japaneseTitle: "スパイダーマン：ホームカミング",
    year: 2017,
    phase: 3,
    summary: "高校生ピーター・パーカーは、日常とヒーローとしての責任の両立に奮闘しながら、街の脅威に立ち向かう。",
    colors: ["#702d43", "#b94854", "#ffab8b"],
  },
  {
    id: "thor-ragnarok",
    title: "Thor: Ragnarok",
    japaneseTitle: "マイティ・ソー バトルロイヤル",
    year: 2017,
    phase: 3,
    summary: "故郷の危機に直面したソーは、遠く離れた場所で仲間を見つけ、故郷を守るための旅に出る。",
    colors: ["#31566a", "#4d9ba4", "#c4ffb2"],
  },
  {
    id: "black-panther",
    title: "Black Panther",
    japaneseTitle: "ブラックパンサー",
    year: 2018,
    phase: 3,
    summary: "ワカンダの王となったティ・チャラは、国の未来と自らの使命をめぐる試練に直面する。",
    colors: ["#242e4d", "#514687", "#b39cff"],
  },
  {
    id: "avengers-infinity-war",
    title: "Avengers: Infinity War",
    japaneseTitle: "アベンジャーズ／インフィニティ・ウォー",
    year: 2018,
    phase: 3,
    summary: "宇宙規模の脅威が迫るなか、各地のヒーローたちは力を合わせて立ち向かう。",
    colors: ["#443052", "#875078", "#e79ac7"],
  },
  {
    id: "ant-man-and-the-wasp",
    title: "Ant-Man and the Wasp",
    japaneseTitle: "アントマン＆ワスプ",
    year: 2018,
    phase: 3,
    summary: "スコット・ラングとホープ・ヴァン・ダインは、新たな任務を通じて量子世界の秘密に近づいていく。",
    colors: ["#28514e", "#44968b", "#9df1cc"],
  },
  {
    id: "captain-marvel",
    title: "Captain Marvel",
    japaneseTitle: "キャプテン・マーベル",
    year: 2019,
    phase: 3,
    summary: "自分の過去を探す空軍パイロット、キャロル・ダンヴァースは、地球で宇宙規模の争いに巻き込まれる。",
    colors: ["#41346b", "#6252a7", "#c2afff"],
  },
  {
    id: "avengers-endgame",
    title: "Avengers: Endgame",
    japaneseTitle: "アベンジャーズ／エンドゲーム",
    year: 2019,
    phase: 3,
    summary: "かつてない危機の後、残されたヒーローたちは未来を取り戻すための最後の作戦に挑む。",
    colors: ["#34343e", "#686673", "#dad6c9"],
  },
  {
    id: "spider-man-far-from-home",
    title: "Spider-Man: Far From Home",
    japaneseTitle: "スパイダーマン：ファー・フロム・ホーム",
    year: 2019,
    phase: 3,
    summary: "ヨーロッパへの旅行を楽しもうとするピーターの前に、新たな脅威と謎めいた協力者が現れる。",
    colors: ["#315267", "#3b83a0", "#a1e1ea"],
  },
  {
    id: "black-widow",
    title: "Black Widow",
    japaneseTitle: "ブラック・ウィドウ",
    year: 2021,
    phase: 4,
    summary: "ナターシャ・ロマノフは過去と向き合い、かつての仲間たちとともに危険な計画を追う。",
    colors: ["#4c3039", "#8a464c", "#e39789"],
  },
  {
    id: "shang-chi-and-the-legend-of-the-ten-rings",
    title: "Shang-Chi and the Legend of the Ten Rings",
    japaneseTitle: "シャン・チー／テン・リングスの伝説",
    year: 2021,
    phase: 4,
    summary: "サンフランシスコで暮らすシャン・チーは、家族と自身の過去に関わる秘密へ向き合うことになる。",
    colors: ["#6b332c", "#bd603b", "#ffd27a"],
  },
  {
    id: "eternals",
    title: "Eternals",
    japaneseTitle: "エターナルズ",
    year: 2021,
    phase: 4,
    summary: "長いあいだ地球を見守ってきた存在たちが、世界を揺るがす出来事を機に再び集う。",
    colors: ["#48422e", "#8f7547", "#e9cc83"],
  },
  {
    id: "spider-man-no-way-home",
    title: "Spider-Man: No Way Home",
    japaneseTitle: "スパイダーマン：ノー・ウェイ・ホーム",
    year: 2021,
    phase: 4,
    summary: "正体が明らかになったピーターは、状況を変える方法を求めてドクター・ストレンジに助けを求める。",
    colors: ["#542c3e", "#a14050", "#f2a58d"],
  },
  {
    id: "doctor-strange-in-the-multiverse-of-madness",
    title: "Doctor Strange in the Multiverse of Madness",
    japaneseTitle: "ドクター・ストレンジ／マルチバース・オブ・マッドネス",
    year: 2022,
    phase: 4,
    summary: "マルチバースに関わる危機に直面したドクター・ストレンジは、未知の世界をめぐる旅に出る。",
    colors: ["#4d315e", "#8554b2", "#d7aaff"],
  },
  {
    id: "thor-love-and-thunder",
    title: "Thor: Love and Thunder",
    japaneseTitle: "ソー：ラブ＆サンダー",
    year: 2022,
    phase: 4,
    summary: "新たな人生を模索するソーは、宇宙を脅かす敵の出現を受け、仲間とともに再び立ち上がる。",
    colors: ["#394d72", "#6c79bd", "#f4a8e8"],
  },
  {
    id: "black-panther-wakanda-forever",
    title: "Black Panther: Wakanda Forever",
    japaneseTitle: "ブラックパンサー／ワカンダ・フォーエバー",
    year: 2022,
    phase: 4,
    summary: "大きな喪失を経験したワカンダの人々は、国の未来を守るため新たな局面に向き合う。",
    colors: ["#203f4b", "#2f7b76", "#8de1c4"],
  },
  {
    id: "ant-man-and-the-wasp-quantumania",
    title: "Ant-Man and the Wasp: Quantumania",
    japaneseTitle: "アントマン＆ワスプ：クアントマニア",
    year: 2023,
    phase: 5,
    summary: "アントマンとワスプたちは量子世界へ引き込まれ、未知の領域で新たな脅威に遭遇する。",
    colors: ["#3b3e63", "#6257a7", "#aaa2ff"],
  },
  {
    id: "guardians-of-the-galaxy-vol-3",
    title: "Guardians of the Galaxy Vol. 3",
    japaneseTitle: "ガーディアンズ・オブ・ギャラクシー：VOLUME 3",
    year: 2023,
    phase: 5,
    summary: "ロケットの過去に関わる危機を受け、ガーディアンズは仲間を救うため力を合わせる。",
    colors: ["#384e3d", "#5e9d54", "#bcf38e"],
  },
  {
    id: "the-marvels",
    title: "The Marvels",
    japaneseTitle: "マーベルズ",
    year: 2023,
    phase: 5,
    summary: "キャプテン・マーベル、モニカ・ランボー、ミズ・マーベルの力が結びつき、三人は宇宙の危機に挑む。",
    colors: ["#333d70", "#5c68b7", "#b6c8ff"],
  },
  {
    id: "deadpool-and-wolverine",
    title: "Deadpool & Wolverine",
    japaneseTitle: "デッドプール＆ウルヴァリン",
    year: 2024,
    phase: 5,
    summary: "デッドプールは予想外の任務に巻き込まれ、ウルヴァリンとともに時空を越える冒険へ向かう。",
    colors: ["#692c37", "#b03f42", "#ffa47d"],
  },
  {
    id: "captain-america-brave-new-world",
    title: "Captain America: Brave New World",
    japaneseTitle: "キャプテン・アメリカ：ブレイブ・ニュー・ワールド",
    year: 2025,
    phase: 5,
    summary: "新たなキャプテン・アメリカとなったサム・ウィルソンは、国際的な事件の真相を追う。",
    colors: ["#2c4157", "#496d90", "#a6d9ed"],
  },
  {
    id: "thunderbolts",
    title: "Thunderbolts*",
    japaneseTitle: "サンダーボルツ*",
    year: 2025,
    phase: 5,
    summary: "それぞれ異なる過去を持つメンバーたちが集められ、危険な任務に挑むことになる。",
    colors: ["#424041", "#746c63", "#cfb99a"],
  },
  {
    id: "the-fantastic-four-first-steps",
    title: "The Fantastic Four: First Steps",
    japaneseTitle: "ファンタスティック４：ファースト・ステップ",
    year: 2025,
    phase: 6,
    summary: "異なる世界を舞台に、ファンタスティック・フォーの四人が家族として、そしてヒーローとして試練に立ち向かう。",
    colors: ["#344f79", "#507cb0", "#a7e4f0"],
  },
  {
    id: "spider-man-brand-new-day",
    title: "Spider-Man: Brand New Day",
    japaneseTitle: "スパイダーマン：ブランド・ニュー・デイ",
    year: 2026,
    phase: 6,
    summary: "ピーター・パーカーはニューヨークで新たな日々を歩み始め、スパイダーマンとして新たな脅威に向き合う。",
    colors: ["#263f57", "#3b7e91", "#a3f0d7"],
  },
];

const heroes = [
  {
    id: "iron-man",
    name: "Iron Man",
    japaneseName: "アイアンマン",
    alias: "トニー・スターク",
    identity: "発明家・実業家",
    team: "アベンジャーズ",
    powers: "高性能アーマーによる飛行、エネルギー兵器、防御機能。",
    trait: "発想力と技術力に優れ、状況に応じて装備や作戦を素早く組み立てる。",
    filmIds: ["iron-man", "iron-man-2", "the-avengers", "iron-man-3", "avengers-age-of-ultron", "captain-america-civil-war", "spider-man-homecoming", "avengers-infinity-war", "avengers-endgame"],
    colors: ["#793d22", "#d18b3b", "#ffc36c"],
  },
  {
    id: "captain-america-steve",
    name: "Captain America",
    japaneseName: "キャプテン・アメリカ",
    alias: "スティーブ・ロジャース",
    identity: "第二次世界大戦時代の兵士",
    team: "アベンジャーズ",
    powers: "強化された身体能力と、扱いに長けた盾。",
    trait: "信念を曲げず、仲間を守るために先頭に立つリーダー。",
    filmIds: ["captain-america-the-first-avenger", "the-avengers", "captain-america-the-winter-soldier", "avengers-age-of-ultron", "captain-america-civil-war", "avengers-infinity-war", "avengers-endgame"],
    colors: ["#273f71", "#496eaa", "#c2d7ff"],
  },
  {
    id: "thor",
    name: "Thor",
    japaneseName: "ソー",
    alias: "雷神",
    identity: "アスガルドの王族",
    team: "アベンジャーズ",
    powers: "雷を操る力と、ムジョルニアやストームブレイカーを扱う戦闘力。",
    trait: "豪快で仲間思い。経験を重ねるなかで責任と喪失に向き合う。",
    filmIds: ["thor", "the-avengers", "thor-the-dark-world", "avengers-age-of-ultron", "thor-ragnarok", "avengers-infinity-war", "avengers-endgame", "thor-love-and-thunder"],
    colors: ["#38496c", "#747d99", "#c5d5ff"],
  },
  {
    id: "hulk",
    name: "Hulk",
    japaneseName: "ハルク",
    alias: "ブルース・バナー",
    identity: "科学者",
    team: "アベンジャーズ",
    powers: "変身後の圧倒的な怪力と耐久力。怒りが力に影響する。",
    trait: "科学者としての冷静さと、ハルクの大きな力との折り合いを探る。",
    filmIds: ["the-incredible-hulk", "the-avengers", "avengers-age-of-ultron", "thor-ragnarok", "avengers-infinity-war", "avengers-endgame"],
    colors: ["#174b3a", "#277b50", "#8ce66e"],
  },
  {
    id: "black-widow",
    name: "Black Widow",
    japaneseName: "ブラック・ウィドウ",
    alias: "ナターシャ・ロマノフ",
    identity: "元スパイ",
    team: "アベンジャーズ",
    powers: "格闘術、潜入、情報収集、状況判断に長ける。",
    trait: "冷静で機転が利き、過去と向き合いながら仲間を支える。",
    filmIds: ["iron-man-2", "the-avengers", "captain-america-the-winter-soldier", "avengers-age-of-ultron", "captain-america-civil-war", "avengers-infinity-war", "avengers-endgame", "black-widow"],
    colors: ["#4c3039", "#8a464c", "#e39789"],
  },
  {
    id: "hawkeye",
    name: "Hawkeye",
    japaneseName: "ホークアイ",
    alias: "クリント・バートン",
    identity: "弓の名手",
    team: "アベンジャーズ",
    powers: "高い命中精度と、状況に合わせた多彩な矢の使い分け。",
    trait: "超人的な能力に頼らず、経験と判断力でチームを支える。",
    filmIds: ["the-avengers", "avengers-age-of-ultron", "captain-america-civil-war", "avengers-endgame"],
    colors: ["#3b3b43", "#6d5961", "#d1a26f"],
  },
  {
    id: "spider-man",
    name: "Spider-Man",
    japaneseName: "スパイダーマン",
    alias: "ピーター・パーカー",
    identity: "ニューヨークの高校生",
    team: "アベンジャーズの協力者",
    powers: "壁を登る力、危険を察知する感覚、ウェブを使った移動。",
    trait: "好奇心旺盛で親しみやすく、身近な人々を守ろうとする。",
    filmIds: ["captain-america-civil-war", "spider-man-homecoming", "avengers-infinity-war", "avengers-endgame", "spider-man-far-from-home", "spider-man-no-way-home"],
    colors: ["#702d43", "#b94854", "#ffab8b"],
  },
  {
    id: "black-panther",
    name: "Black Panther",
    japaneseName: "ブラックパンサー",
    alias: "ティ・チャラ",
    identity: "ワカンダの王",
    team: "ワカンダ",
    powers: "高い身体能力と、ヴィブラニウム製スーツの防御・戦闘性能。",
    trait: "王としての責任を重んじ、国の伝統と新しい可能性を考える。",
    filmIds: ["captain-america-civil-war", "black-panther", "avengers-infinity-war", "avengers-endgame"],
    colors: ["#242e4d", "#514687", "#b39cff"],
  },
  {
    id: "shuri",
    name: "Shuri",
    japaneseName: "シュリ",
    alias: "ワカンダの技術者",
    identity: "ワカンダ王族・科学者",
    team: "ワカンダ",
    powers: "先進的な科学技術とヴィブラニウム装備の開発・運用。",
    trait: "聡明で探究心が強く、独創的な発想で仲間を助ける。",
    filmIds: ["black-panther", "avengers-infinity-war", "avengers-endgame", "black-panther-wakanda-forever"],
    colors: ["#2f594f", "#468b79", "#a9e8c7"],
  },
  {
    id: "doctor-strange",
    name: "Doctor Strange",
    japaneseName: "ドクター・ストレンジ",
    alias: "スティーヴン・ストレンジ",
    identity: "元外科医・魔術師",
    team: "マスターズ・オブ・ミスティック・アーツ",
    powers: "魔術による結界、ポータル、エネルギー操作など。",
    trait: "分析的で自信家。複雑な危機でも複数の可能性を見極めようとする。",
    filmIds: ["doctor-strange", "thor-ragnarok", "avengers-infinity-war", "avengers-endgame", "spider-man-no-way-home", "doctor-strange-in-the-multiverse-of-madness"],
    colors: ["#3d356f", "#795ac2", "#c8a9ff"],
  },
  {
    id: "scarlet-witch",
    name: "Scarlet Witch",
    japaneseName: "スカーレット・ウィッチ",
    alias: "ワンダ・マキシモフ",
    identity: "強力な魔法の使い手",
    team: "アベンジャーズ（元メンバー）",
    powers: "エネルギー操作、念動力、強力な魔法。",
    trait: "深い感情と強い意志を持ち、自分の力とその影響に向き合う。",
    filmIds: ["avengers-age-of-ultron", "captain-america-civil-war", "avengers-infinity-war", "avengers-endgame", "doctor-strange-in-the-multiverse-of-madness"],
    colors: ["#642d45", "#a63e5b", "#ff9a9e"],
  },
  {
    id: "captain-marvel",
    name: "Captain Marvel",
    japaneseName: "キャプテン・マーベル",
    alias: "キャロル・ダンヴァース",
    identity: "元空軍パイロット",
    team: "宇宙をまたいで活動",
    powers: "飛行、強大なエネルギーの放出、宇宙空間での活動。",
    trait: "独立心が強く、困難な状況でも自分の判断で行動する。",
    filmIds: ["captain-marvel", "avengers-endgame", "the-marvels"],
    colors: ["#41346b", "#6252a7", "#c2afff"],
  },
  {
    id: "ant-man",
    name: "Ant-Man",
    japaneseName: "アントマン",
    alias: "スコット・ラング",
    identity: "元エンジニア",
    team: "アベンジャーズ",
    powers: "特殊スーツで体の大きさを変え、アリと連携する。",
    trait: "ユーモアがあり、家族を大切にする。型破りな作戦を思いつく。",
    filmIds: ["ant-man", "captain-america-civil-war", "ant-man-and-the-wasp", "avengers-endgame", "ant-man-and-the-wasp-quantumania"],
    colors: ["#36534e", "#508c7b", "#9cf0c8"],
  },
  {
    id: "wasp",
    name: "Wasp",
    japaneseName: "ワスプ",
    alias: "ホープ・ヴァン・ダイン",
    identity: "科学者・熟練の戦士",
    team: "アントマンと活動",
    powers: "飛行機能やエネルギー兵器を備えた、サイズ変更可能なスーツ。",
    trait: "判断が速く、戦闘でもチーム運営でも頼りになる。",
    filmIds: ["ant-man", "ant-man-and-the-wasp", "avengers-endgame", "ant-man-and-the-wasp-quantumania"],
    colors: ["#714e2c", "#bd893d", "#f7d47c"],
  },
  {
    id: "captain-america-sam",
    name: "Captain America",
    japaneseName: "キャプテン・アメリカ",
    alias: "サム・ウィルソン",
    identity: "元空軍パラレスキュー隊員",
    team: "アベンジャーズ",
    powers: "飛行用ウィングスーツと戦術的な飛行技術。盾を使った戦闘。",
    trait: "人の話に耳を傾け、仲間をつなぐ誠実なリーダー。",
    filmIds: ["captain-america-the-winter-soldier", "avengers-age-of-ultron", "captain-america-civil-war", "avengers-infinity-war", "avengers-endgame", "captain-america-brave-new-world"],
    colors: ["#2c4157", "#496d90", "#a6d9ed"],
  },
  {
    id: "winter-soldier",
    name: "Winter Soldier",
    japaneseName: "ウィンター・ソルジャー",
    alias: "バッキー・バーンズ",
    identity: "元兵士",
    team: "アベンジャーズの協力者",
    powers: "高度な戦闘訓練と、強化金属製の義手。",
    trait: "過去の経験を抱えながら、自分の意思で生き方を選び直そうとする。",
    filmIds: ["captain-america-the-first-avenger", "captain-america-the-winter-soldier", "captain-america-civil-war", "avengers-infinity-war", "avengers-endgame", "thunderbolts"],
    colors: ["#394657", "#68798c", "#b8cce0"],
  },
  {
    id: "shang-chi",
    name: "Shang-Chi",
    japaneseName: "シャン・チー",
    alias: "シャン・チー",
    identity: "格闘技の達人",
    team: "テン・リングスの仲間たち",
    powers: "多様な武術と、テン・リングスを用いた戦闘。",
    trait: "穏やかで仲間思い。過去や家族との関係に誠実に向き合う。",
    filmIds: ["shang-chi-and-the-legend-of-the-ten-rings"],
    colors: ["#6b332c", "#bd603b", "#ffd27a"],
  },
  {
    id: "ms-marvel",
    name: "Ms. Marvel",
    japaneseName: "ミズ・マーベル",
    alias: "カマラ・カーン",
    identity: "ジャージーシティの高校生",
    team: "マーベルズ",
    powers: "光のエネルギーを使って、足場や防御物を作り出す。",
    trait: "想像力豊かで前向き。憧れのヒーローに続こうと努力する。",
    filmIds: ["the-marvels"],
    colors: ["#365274", "#6489bc", "#f4d184"],
  },
  {
    id: "monica-rambeau",
    name: "Monica Rambeau",
    japaneseName: "モニカ・ランボー",
    alias: "モニカ・ランボー",
    identity: "S.W.O.R.D.のエージェント",
    team: "マーベルズ",
    powers: "エネルギーを感知・操作し、光を通した特殊な視覚を持つ。",
    trait: "責任感が強く、危険な任務でも人々を守るために行動する。",
    filmIds: ["captain-marvel", "the-marvels"],
    colors: ["#3a5270", "#668bb5", "#c1e0f6"],
  },
  {
    id: "star-lord",
    name: "Star-Lord",
    japaneseName: "スター・ロード",
    alias: "ピーター・クイル",
    identity: "地球出身の宇宙冒険家",
    team: "ガーディアンズ・オブ・ギャラクシー",
    powers: "宇宙での操縦や戦闘に長け、装備と機転を使って戦う。",
    trait: "軽口が多く型破りだが、仲間を家族のように大切にする。",
    filmIds: ["guardians-of-the-galaxy", "guardians-of-the-galaxy-vol-2", "avengers-infinity-war", "avengers-endgame", "guardians-of-the-galaxy-vol-3"],
    colors: ["#49386c", "#8d477f", "#ed9cda"],
  },
  {
    id: "gamora",
    name: "Gamora",
    japaneseName: "ガモーラ",
    alias: "ガモーラ",
    identity: "熟練の戦士",
    team: "ガーディアンズ・オブ・ギャラクシー",
    powers: "高度な身体能力、剣術、戦術的な判断力。",
    trait: "自立心が強く、厳しい過去を越えて自分の選択を重ねる。",
    filmIds: ["guardians-of-the-galaxy", "guardians-of-the-galaxy-vol-2", "avengers-infinity-war", "avengers-endgame", "guardians-of-the-galaxy-vol-3"],
    colors: ["#31544a", "#559377", "#a4e8b3"],
  },
  {
    id: "rocket",
    name: "Rocket",
    japaneseName: "ロケット",
    alias: "ロケット・ラクーン",
    identity: "エンジニア・パイロット",
    team: "ガーディアンズ・オブ・ギャラクシー",
    powers: "兵器や宇宙船の設計・修理、戦術立案、射撃。",
    trait: "皮肉屋で警戒心が強い一方、仲間への深い思いやりを持つ。",
    filmIds: ["guardians-of-the-galaxy", "guardians-of-the-galaxy-vol-2", "avengers-infinity-war", "avengers-endgame", "thor-love-and-thunder", "guardians-of-the-galaxy-vol-3"],
    colors: ["#59402f", "#a16b3f", "#e6b874"],
  },
  {
    id: "groot",
    name: "Groot",
    japaneseName: "グルート",
    alias: "グルート",
    identity: "植物型の生命体",
    team: "ガーディアンズ・オブ・ギャラクシー",
    powers: "枝や根を伸ばして攻撃・防御し、体の一部を再生する。",
    trait: "言葉は限られるが、仲間を守る強い意志と優しさを持つ。",
    filmIds: ["guardians-of-the-galaxy", "guardians-of-the-galaxy-vol-2", "avengers-infinity-war", "avengers-endgame", "thor-love-and-thunder", "guardians-of-the-galaxy-vol-3"],
    colors: ["#4e4b32", "#85804a", "#d6c77e"],
  },
  {
    id: "drax",
    name: "Drax",
    japaneseName: "ドラックス",
    alias: "ドラックス・ザ・デストロイヤー",
    identity: "屈強な戦士",
    team: "ガーディアンズ・オブ・ギャラクシー",
    powers: "優れた身体能力と、近接戦闘での強さ。",
    trait: "率直で言葉を文字通りに受け取ることが多いが、仲間への忠誠心は厚い。",
    filmIds: ["guardians-of-the-galaxy", "guardians-of-the-galaxy-vol-2", "avengers-infinity-war", "avengers-endgame", "thor-love-and-thunder", "guardians-of-the-galaxy-vol-3"],
    colors: ["#4f3c3b", "#9b5b4a", "#e1a174"],
  },
  {
    id: "mantis",
    name: "Mantis",
    japaneseName: "マンティス",
    alias: "マンティス",
    identity: "感情を感じ取る能力者",
    team: "ガーディアンズ・オブ・ギャラクシー",
    powers: "相手に触れることで感情や意識に働きかける。",
    trait: "率直で共感力が高く、仲間の気持ちを受け止める。",
    filmIds: ["guardians-of-the-galaxy-vol-2", "avengers-infinity-war", "avengers-endgame", "thor-love-and-thunder", "guardians-of-the-galaxy-vol-3"],
    colors: ["#426153", "#75a17b", "#c3e6a3"],
  },
  {
    id: "loki",
    name: "Loki",
    japaneseName: "ロキ",
    alias: "ロキ・オーディンソン",
    identity: "アスガルドに関わる魔術師",
    team: "時期により変化",
    powers: "幻影や変身を含む魔術と、策略を活かした立ち回り。",
    trait: "機知に富み予測しにくい。自身の居場所や選択を模索する。",
    filmIds: ["thor", "the-avengers", "thor-the-dark-world", "thor-ragnarok", "avengers-infinity-war"],
    colors: ["#24453c", "#477b5c", "#a4d76e"],
  },
  {
    id: "deadpool",
    name: "Deadpool",
    japaneseName: "デッドプール",
    alias: "ウェイド・ウィルソン",
    identity: "傭兵・アンチヒーロー",
    team: "固定の所属なし",
    powers: "高い回復能力と戦闘技術。さまざまな武器を使いこなす。",
    trait: "冗談や型破りな行動が多いが、自分なりの目的を持って動く。",
    filmIds: ["deadpool-and-wolverine"],
    colors: ["#692c37", "#b03f42", "#ffa47d"],
  },
  {
    id: "wolverine",
    name: "Wolverine",
    japaneseName: "ウルヴァリン",
    alias: "ローガン",
    identity: "長い過去を持つ戦士",
    team: "時期により変化",
    powers: "高い回復能力、鋭い感覚、金属の爪。",
    trait: "ぶっきらぼうで孤独を好むが、仲間を守るために戦う。",
    filmIds: ["deadpool-and-wolverine"],
    colors: ["#5d5033", "#a47d46", "#ead08a"],
  },
  {
    id: "mr-fantastic",
    name: "Mister Fantastic",
    japaneseName: "ミスター・ファンタスティック",
    alias: "リード・リチャーズ",
    identity: "科学者",
    team: "ファンタスティック・フォー",
    powers: "体を自在に伸縮させる能力と、卓越した科学知識。",
    trait: "知的好奇心が強く、科学的な視点から問題の解決策を探す。",
    filmIds: ["the-fantastic-four-first-steps"],
    colors: ["#344f79", "#507cb0", "#a7e4f0"],
  },
  {
    id: "invisible-woman",
    name: "Invisible Woman",
    japaneseName: "インビジブル・ウーマン",
    alias: "スー・ストーム",
    identity: "ファンタスティック・フォーの一員",
    team: "ファンタスティック・フォー",
    powers: "姿を見えなくする力と、目に見えない力場の形成。",
    trait: "洞察力があり、家族やチームを支える頼もしい存在。",
    filmIds: ["the-fantastic-four-first-steps"],
    colors: ["#416286", "#6a9dc0", "#c1e7f2"],
  },
  {
    id: "human-torch",
    name: "Human Torch",
    japaneseName: "ヒューマン・トーチ",
    alias: "ジョニー・ストーム",
    identity: "ファンタスティック・フォーの一員",
    team: "ファンタスティック・フォー",
    powers: "全身を炎に包み、飛行や火炎の操作を行う。",
    trait: "自信家で行動的。仲間とのやり取りを楽しむ明るさがある。",
    filmIds: ["the-fantastic-four-first-steps"],
    colors: ["#743b2d", "#d56a36", "#ffc56d"],
  },
  {
    id: "the-thing",
    name: "The Thing",
    japaneseName: "ザ・シング",
    alias: "ベン・グリム",
    identity: "ファンタスティック・フォーの一員",
    team: "ファンタスティック・フォー",
    powers: "岩のような体による怪力と高い耐久力。",
    trait: "仲間思いで、率直な言葉と頼れる行動でチームを支える。",
    filmIds: ["the-fantastic-four-first-steps"],
    colors: ["#62533e", "#a78c5d", "#e5cb91"],
  },
];

const filmGrid = document.querySelector("#film-grid");
const searchInput = document.querySelector("#film-search");
const phaseFilter = document.querySelector("#phase-filter");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const heroGrid = document.querySelector("#hero-grid");
const heroSearchInput = document.querySelector("#hero-search");
const heroResultsCount = document.querySelector("#hero-results-count");
const heroEmptyState = document.querySelector("#hero-empty-state");

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function setFilmColors(element, film) {
  element.style.setProperty("--film-primary", film.colors[0]);
  element.style.setProperty("--film-secondary", film.colors[1]);
  element.style.setProperty("--film-glow", film.colors[2]);
}

function makeFilmCard(film, index) {
  const article = makeElement("article", "film-card");
  const link = makeElement("a", "film-link");
  link.href = `?film=${encodeURIComponent(film.id)}`;
  link.setAttribute("aria-label", `${film.title} (${film.year}) の作品紹介`);

  const art = makeElement("div", "film-art");
  setFilmColors(art, film);
  art.append(makeElement("span", "film-art-index", String(index + 1).padStart(2, "0")));
  art.append(makeElement("span", "film-art-title", film.title));

  const meta = makeElement("div", "film-meta");
  meta.append(makeElement("span", "film-year", String(film.year)));
  meta.append(makeElement("span", "phase-tag", `PHASE ${film.phase}`));
  link.append(art, meta);
  article.append(link);
  return article;
}

function renderFilms() {
  const searchTerm = searchInput.value.trim().toLocaleLowerCase("ja");
  const selectedPhase = phaseFilter.value;
  const filteredFilms = films.filter((film) => {
    const matchesSearch = `${film.title} ${film.japaneseTitle} ${film.year}`
      .toLocaleLowerCase("ja")
      .includes(searchTerm);
    const matchesPhase = selectedPhase === "all" || String(film.phase) === selectedPhase;
    return matchesSearch && matchesPhase;
  });

  filmGrid.replaceChildren(
    ...filteredFilms.map((film) => makeFilmCard(film, films.indexOf(film))),
  );
  resultsCount.textContent = `${filteredFilms.length} FILMS`;
  emptyState.hidden = filteredFilms.length > 0;
}

function makeHeroCard(hero, index) {
  const article = makeElement("article", "hero-card");
  const link = makeElement("a", "hero-link");
  link.href = `?hero=${encodeURIComponent(hero.id)}`;
  link.setAttribute("aria-label", `${hero.japaneseName}（${hero.name}）の特徴`);

  const art = makeElement("div", "hero-card-art");
  setFilmColors(art, { colors: hero.colors });
  art.append(makeElement("span", "hero-card-index", String(index + 1).padStart(2, "0")));
  art.append(makeElement("span", "hero-card-symbol", hero.name.slice(0, 1)));

  const info = makeElement("div", "hero-card-info");
  info.append(makeElement("span", "hero-card-name", hero.japaneseName));
  info.append(makeElement("span", "hero-card-alias", hero.alias));
  link.append(art, info);
  article.append(link);
  return article;
}

function renderHeroes() {
  const searchTerm = heroSearchInput.value.trim().toLocaleLowerCase("ja");
  const filteredHeroes = heroes.filter((hero) =>
    `${hero.name} ${hero.japaneseName} ${hero.alias} ${hero.identity} ${hero.team} ${hero.powers} ${hero.trait}`
      .toLocaleLowerCase("ja")
      .includes(searchTerm),
  );

  heroGrid.replaceChildren(
    ...filteredHeroes.map((hero) => makeHeroCard(hero, heroes.indexOf(hero))),
  );
  heroResultsCount.textContent = `${filteredHeroes.length} HEROES`;
  heroEmptyState.hidden = filteredHeroes.length > 0;
}

function renderFilmDetail(film) {
  const main = document.querySelector("#main-content");
  const section = makeElement("section", "detail-section");
  section.setAttribute("aria-labelledby", "detail-title");

  const backLink = makeElement("a", "back-link", "← 作品一覧に戻る");
  backLink.href = "index.html#films";

  const layout = makeElement("div", "detail-layout");
  const art = makeElement("div", "detail-art");
  art.setAttribute("aria-hidden", "true");
  setFilmColors(art, film);
  art.append(makeElement("span", "detail-art-number", String(films.indexOf(film) + 1).padStart(2, "0")));

  const copy = makeElement("div", "detail-copy");
  copy.append(makeElement("p", "eyebrow", `MARVEL CINEMATIC UNIVERSE  /  FILM ${String(films.indexOf(film) + 1).padStart(2, "0")}`));

  const title = makeElement("h1", "", film.title);
  title.id = "detail-title";
  copy.append(title);
  copy.append(makeElement("p", "detail-japanese-title", film.japaneseTitle));

  const facts = makeElement("div", "detail-facts");
  facts.append(makeElement("span", "", `${film.year}年公開`));
  facts.append(makeElement("span", "", `フェーズ ${film.phase}`));
  facts.append(makeElement("span", "", `公開順 ${films.indexOf(film) + 1}作目`));
  copy.append(facts);
  copy.append(makeElement("p", "detail-summary", film.summary));
  copy.append(makeElement("p", "detail-note", "※本ページはファン向けの非公式ガイドです。作品の詳細情報は公式情報もあわせてご確認ください。"));

  layout.append(art, copy);
  section.append(backLink, layout);
  main.replaceChildren(section);
  document.title = `${film.title} | MCU FILM ARCHIVE`;
}

function makeProfileBlock(title, text) {
  const block = makeElement("section", "profile-block");
  block.append(makeElement("h2", "", title));
  block.append(makeElement("p", "", text));
  return block;
}

function renderHeroDetail(hero) {
  const main = document.querySelector("#main-content");
  const section = makeElement("section", "detail-section");
  section.setAttribute("aria-labelledby", "detail-title");

  const backLink = makeElement("a", "back-link", "← ヒーロー一覧に戻る");
  backLink.href = "index.html#heroes";

  const layout = makeElement("div", "detail-layout");
  const art = makeElement("div", "hero-detail-art");
  art.setAttribute("aria-hidden", "true");
  setFilmColors(art, { colors: hero.colors });
  art.append(makeElement("span", "hero-detail-symbol", hero.name.slice(0, 1)));

  const copy = makeElement("div", "detail-copy hero-detail-copy");
  copy.append(makeElement("p", "eyebrow", `HERO PROFILE  /  ${hero.alias.toUpperCase()}`));

  const title = makeElement("h1", "", hero.japaneseName);
  title.id = "detail-title";
  copy.append(title);
  copy.append(makeElement("p", "detail-japanese-title", hero.name));

  const facts = makeElement("div", "detail-facts");
  facts.append(makeElement("span", "", hero.identity));
  facts.append(makeElement("span", "", hero.team));
  copy.append(facts);
  copy.append(makeProfileBlock("能力・特徴", hero.powers));
  copy.append(makeProfileBlock("人物像", hero.trait));

  const appearances = makeElement("section", "profile-block");
  appearances.append(makeElement("h2", "", "登場する映画"));
  const movieLinks = makeElement("div", "movie-links");
  const featuredFilms = films.filter((film) => hero.filmIds.includes(film.id));
  for (const film of featuredFilms) {
    const link = makeElement("a", "movie-chip", `${film.japaneseTitle} (${film.year})`);
    link.href = `?film=${encodeURIComponent(film.id)}`;
    movieLinks.append(link);
  }
  appearances.append(movieLinks);
  copy.append(appearances);
  copy.append(makeElement("p", "detail-note", "※本ページはファン向けの非公式ガイドです。作品の詳細情報は公式情報もあわせてご確認ください。"));

  layout.append(art, copy);
  section.append(backLink, layout);
  main.replaceChildren(section);
  document.title = `${hero.japaneseName} | MCU HERO GUIDE`;
}

function renderNotFound(subject) {
  const main = document.querySelector("#main-content");
  const section = makeElement("section", "not-found");
  section.append(makeElement("h1", "", `${subject}が見つかりません`));
  section.append(makeElement("p", "", "一覧から選び直してください。"));
  const link = makeElement("a", "primary-link", "一覧へ戻る");
  link.href = "index.html";
  section.append(link);
  main.replaceChildren(section);
  document.title = `${subject}が見つかりません | MCU FILM ARCHIVE`;
}

function updateDoomsdayPromo(now = new Date()) {
  const releaseDay = Date.UTC(2026, 11, 18);
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const daysUntilRelease = Math.round((releaseDay - today) / 86_400_000);
  let message;

  if (daysUntilRelease > 1) {
    message = `公開まであと${daysUntilRelease}日`;
  } else if (daysUntilRelease === 1) {
    message = "明日公開";
  } else if (daysUntilRelease === 0) {
    message = "本日公開";
  } else {
    message = "公開中";
  }

  document.querySelector("#doomsday-status").textContent = message;
}

const searchParams = new URLSearchParams(window.location.search);
const selectedFilmId = searchParams.get("film");
const selectedHeroId = searchParams.get("hero");
if (selectedFilmId !== null) {
  const selectedFilm = films.find((film) => film.id === selectedFilmId);
  if (selectedFilm) {
    renderFilmDetail(selectedFilm);
  } else {
    renderNotFound("作品");
  }
} else if (selectedHeroId !== null) {
  const selectedHero = heroes.find((hero) => hero.id === selectedHeroId);
  if (selectedHero) {
    renderHeroDetail(selectedHero);
  } else {
    renderNotFound("ヒーロー");
  }
} else {
  searchInput.addEventListener("input", renderFilms);
  phaseFilter.addEventListener("change", renderFilms);
  heroSearchInput.addEventListener("input", renderHeroes);
  renderFilms();
  renderHeroes();
  updateDoomsdayPromo();
}
