import * as THREE from "three";
window.WEB=true;window.ASSETS={"bell.mp3": "bell.mp3", "chair.mp3": "chair.mp3", "cough1.mp3": "cough1.mp3", "cough2.mp3": "cough2.mp3", "cough3.mp3": "cough3.mp3", "heart.mp3": "heart.mp3", "murmur.mp3": "murmur.mp3", "piano.mp3": "piano.mp3", "shutter.mp3": "shutter.mp3", "shutter_muffled.mp3": "shutter_muffled.mp3"};window.LECTURES=[{"day": "月", "subject": "行列文化論", "prof": "大槻 名誉教授", "tag": "ゆっくり話し、耳が遠い\nときどき前のページに戻る", "slide": [11.5, 14.5], "away": [3.2, 5.0], "face": [2.0, 3.0], "tell": 0.75, "grace": 1.0, "deaf": 0.45, "gain": 32, "decay": 1.6, "walk": 60, "front": 0.14, "special": "back", "look": {"hair": [226, 224, 216], "suit": [112, 92, 70], "tie": [120, 40, 40], "glasses": true, "style": "bald"}, "voice": 92, "talk": ["えー、つまりですな……", "これは昔から、そうなのです", "ふむ、次の点ですが……", "人は、並ぶ生き物です"], "turn": ["さて、皆さん", "ここまで、よろしいかな"], "key": ["ここは大事ですぞ", "ここは、よう覚えておきなさい"], "low": ["……何か鳴りましたかな", "……気のせいか", "……空耳かのう"], "mid": ["全く、最近の若いのは……", "私の頃は、全部\n手で書き写したものです"], "high": ["誰ですかな、\n勝手に撮っているのは", "撮影は禁止と\n最初に言いましたぞ"], "final": ["次に鳴らした者は、\n出ていってもらいます"], "out": ["……君。\nそう、君ですよ"], "slides": [{"title": "行列とは何か", "lines": ["・行列とは「順番の約束」である", "・3人目が並んだとき、列は成立する", "・2人までは「たまたま近い人」と呼ぶ"], "q": "行列が成立するのは、\n何人目が並んだときか", "choices": ["3人目", "2人目", "5人目", "10人目"]}, {"title": "並ぶ動機の分類", "lines": ["・目的型：商品がほしくて並ぶ", "・追随型：列があるので並ぶ", "・惰性型：離れる理由がなくて並ぶ"], "q": "離れる理由がなくて並ぶのは、\nどの型か", "choices": ["惰性型", "追随型", "目的型", "受動型"]}, {"title": "割り込みの許容条件", "lines": ["・同伴者の合流は、2名まで許容される", "・3名を超えると、不満は後方ほど強い", "・この境目を「合流の限界」と呼ぶ"], "q": "「合流の限界」を超えたとき、\n不満が最も強いのはどこか", "choices": ["列の後方", "列の先頭", "列の中央", "列の外側"]}, {"title": "列の間隔", "lines": ["・前の人との間隔は、平均62cmである", "・傘を持つと、約1.4倍に広がる", "・間隔が狭いほど、会話は減る"], "q": "前の人との間隔は、\n平均で何cmか", "choices": ["62cm", "45cm", "80cm", "110cm"]}, {"title": "最後尾の心理", "lines": ["・最後尾の人は、平均9秒に1回ふり返る", "・後ろに1人来ると、回数は半分になる", "・この安堵を「後尾解放」という"], "q": "後ろに人が来たときの\n安堵を何というか", "choices": ["後尾解放", "最後尾効果", "列尾緩和", "背面充足"]}, {"title": "列の選択", "lines": ["・人は、速い列より短い列を選ぶ", "・選んだ直後に、隣の列を見る", "・隣が進むと、後悔は約3倍になる"], "q": "人が選びやすいのは、\nどのような列か", "choices": ["短い列", "速い列", "静かな列", "右側の列"]}, {"title": "整列用の床の印", "lines": ["・足形の印は、まっすぐな線より守られる", "・黄色の印は、慣れるのが早い", "・効果が続くのは、約6週間である"], "q": "床の印の効果は、\nどのくらい続くか", "choices": ["約6週間", "約3日", "約6か月", "約2年"]}, {"title": "並ばない人々", "lines": ["・列を見て帰る人を「離列者」という", "・離列者の4割は、後日もう一度来る", "・そのとき、列はさらに長い"], "q": "離列者のうち、\n後日もう一度来る割合は", "choices": ["4割", "1割", "6割", "8割"]}, {"title": "会計時の行動", "lines": ["・財布を出す時期は、残り2人が最も多い", "・早すぎる準備は、周囲を急がせる", "・これを「準備の伝染」と呼ぶ"], "q": "財布を出す人が最も多いのは、\n残り何人のときか", "choices": ["残り2人", "残り1人", "残り4人", "自分の番"]}, {"title": "まとめ：列の終わり", "lines": ["・先頭に立つと、待った時間は短く感じる", "・記憶に残るのは、列の角である", "・次回は「列の角」を詳しく扱う"], "q": "行列の記憶で、\n残りやすいのはどこか", "choices": ["列の角", "列の先頭", "列の最後", "列の看板"]}]}, {"day": "火", "subject": "沈黙コミュニケーション論", "prof": "三枝 准教授", "tag": "話の区切りで必ずめくる\nほどほどに耳がよい", "slide": [9.5, 12.0], "away": [2.6, 4.2], "face": [1.8, 2.8], "tell": 0.6, "grace": 0.85, "deaf": 0.25, "gain": 30, "decay": 1.8, "walk": 80, "front": 0.2, "special": "beat", "look": {"hair": [58, 44, 40], "suit": [70, 92, 124], "tie": [214, 178, 92], "glasses": false, "style": "bob"}, "voice": 165, "talk": ["ここで少し考えてみましょう", "沈黙にも、種類があるわけです", "……はい、今のが「間」ですね", "例を見ていきましょう"], "turn": ["皆さんはどうですか？", "少し手を止めてくださいね"], "key": ["ここ、大事なところです", "ここは試験でも聞きますよ"], "low": ["……気のせいかな", "今、何か聞こえました？"], "mid": ["最近の学生さんは、\n書くのを嫌がるんですよね……", "資料に頼ると、\n覚えないんですよね……"], "high": ["えー、撮影は\nご遠慮くださいね", "誰ですか、\n勝手に撮っているのは"], "final": ["次は、お名前を\n聞くことになります"], "out": ["……そこの方。\n今日はもう結構です"], "slides": [{"title": "沈黙の定義", "lines": ["・会話が1.8秒途切れると、沈黙である", "・それ未満は「息継ぎ」と呼ぶ", "・電話では、1.1秒に短くなる"], "q": "対面の会話で、沈黙とされるのは\n何秒途切れたときか", "choices": ["1.8秒", "0.5秒", "3.0秒", "5.0秒"]}, {"title": "沈黙の3分類", "lines": ["・休む沈黙：互いに困っていない", "・探す沈黙：話題を探している", "・待つ沈黙：相手の番だと思っている"], "q": "相手の番だと\n思っている沈黙はどれか", "choices": ["待つ沈黙", "探す沈黙", "休む沈黙", "譲る沈黙"]}, {"title": "気まずさの三段階", "lines": ["・第一段階：視線が外れる", "・第二段階：持ち物を確認する", "・第三段階：天気の話が始まる"], "q": "気まずさの第二段階で、\n人は何をするか", "choices": ["持ち物を確認する", "視線を外す", "天気の話をする", "席を立つ"]}, {"title": "エレベーター内の会話", "lines": ["・会話は、扉が閉まる直前に減る", "・階数表示を見る人は、全体の7割", "・無言の負担は、4階分で最大となる"], "q": "エレベーターで、\n無言の負担が最大になるのは", "choices": ["4階分", "1階分", "10階分", "20階分"]}, {"title": "相づちの機能", "lines": ["・相づちは、沈黙を小さく分ける働きをもつ", "・同じ相づちは、3回で効果を失う", "・4回目は「聞いていない」と解釈される"], "q": "同じ相づちが\n効果を失うのは何回か", "choices": ["3回", "2回", "5回", "7回"]}, {"title": "再会の沈黙", "lines": ["・別れの挨拶の後、同じ道を歩く現象", "・これを「余剰同行」という", "・解決策の1位は、靴ひもを結ぶこと"], "q": "挨拶の後に同じ道を歩く\n現象を何というか", "choices": ["余剰同行", "残存会話", "再会歩行", "並走沈黙"]}, {"title": "沈黙と飲み物", "lines": ["・飲み物があると、沈黙は1.5倍もつ", "・氷の音は、発言とみなされやすい", "・空のグラスは、逆に負担を増やす"], "q": "発言と\nみなされやすいものは何か", "choices": ["氷の音", "椅子の音", "足音", "紙の音"]}, {"title": "会議における沈黙", "lines": ["・「質問は？」の後は、平均7秒続く", "・破るのは、議長の左の人が多い", "・内容の多くは、質問ではなく感想である"], "q": "会議の沈黙を\n破ることが多いのは誰か", "choices": ["議長の左の人", "議長の右の人", "最も若い人", "議長本人"]}, {"title": "文字の沈黙", "lines": ["・返信の空白は、3時間で意味をもつ", "・句点は、沈黙を重く見せる", "・絵文字は、空白を約2割軽くする"], "q": "返信の空白が\n意味をもつのは何時間からか", "choices": ["3時間", "30分", "12時間", "24時間"]}, {"title": "まとめ：よい沈黙", "lines": ["・よい沈黙は、後から思い出せない", "・悪い沈黙は、平均2年記憶に残る", "・目標は「忘れられる沈黙」である"], "q": "悪い沈黙は、\n平均でどのくらい記憶に残るか", "choices": ["2年", "3日", "2か月", "10年"]}]}, {"day": "水", "subject": "余白デザイン概論", "prof": "早乙女 講師", "tag": "文字が1行ずつ出てくる\n出そろうと、すぐにめくる", "slide": [9.5, 11.5], "away": [2.2, 3.6], "face": [1.5, 2.5], "tell": 0.55, "grace": 0.8, "deaf": 0.28, "gain": 30, "decay": 1.8, "walk": 95, "front": 0.2, "special": "anim", "look": {"hair": [122, 74, 40], "suit": [196, 92, 74], "tie": [250, 236, 190], "glasses": true, "style": "wave"}, "voice": 140, "talk": ["はい、ここで動きます", "余白が語りますね", "次の行が、出ます", "あえて、何も置きません"], "turn": ["どうですか、この動き", "皆さん、見えていますか？"], "key": ["ここ、大事です。光らせます", "これは覚えてほしいですね"], "low": ["今の音……パソコンかな", "効果音は\n入れていないはずですが……"], "mid": ["写真では、動きが\n伝わらないんですよね……", "全く、最近の人は\nすぐに画面で残したがる……"], "high": ["今、撮りましたよね？\n誰ですか", "勝手に撮るのは\nやめてください"], "final": ["次に音がしたら、\n本当に退室してもらいます"], "out": ["……はい、そこの人。\n退室のアニメーションです"], "slides": [{"title": "余白とは", "lines": ["・余白とは「置かなかった判断」である", "・紙面の38%が、最も安定する", "・20%を切ると、読者は息を止める"], "q": "最も安定するとされる\n余白の割合はどれか", "choices": ["38%", "20%", "50%", "62%"]}, {"title": "余白の4つの役割", "lines": ["・分ける、休ませる、導く、黙らせる", "・最も難しいのは「黙らせる」である", "・初心者は「分ける」ばかり使う"], "q": "余白の役割で、\n最も難しいものはどれか", "choices": ["黙らせる", "分ける", "休ませる", "導く"]}, {"title": "右下の法則", "lines": ["・視線は、最後に右下で止まる", "・右下の余白を「出口」と呼ぶ", "・出口をふさぐと、再読率が下がる"], "q": "右下の余白を\n何と呼ぶか", "choices": ["出口", "終点", "休憩所", "落とし"]}, {"title": "窮屈さの測定", "lines": ["・窮屈さは「ギュ」という単位で表す", "・1ギュは、満員の掲示板1枚分", "・快適な上限は、0.3ギュである"], "q": "窮屈さの\n快適な上限はどれか", "choices": ["0.3ギュ", "0.1ギュ", "1ギュ", "3ギュ"]}, {"title": "埋めたくなる心理", "lines": ["・空白を埋める衝動を「充填欲」という", "・会議の人数に比例して強まる", "・5人を超えると、必ずロゴが増える"], "q": "会議が5人を超えると、\n必ず増えるものは何か", "choices": ["ロゴ", "注意書き", "写真", "矢印"]}, {"title": "注意書きの余白", "lines": ["・貼り紙は、3枚目から読まれない", "・余白を広げると、5枚目まで回復する", "・赤字は、余白の代わりにならない"], "q": "貼り紙が\n読まれなくなるのは何枚目か", "choices": ["3枚目", "2枚目", "5枚目", "8枚目"]}, {"title": "名刺の余白", "lines": ["・余白の広い名刺は、役職が高く見える", "・差は、平均で1.5階級である", "・ただし、裏が白いと効果は消える"], "q": "余白の広い名刺の\n効果が消えるのはどんなときか", "choices": ["裏が白い", "角が丸い", "紙が薄い", "字が大きい"]}, {"title": "時間の余白", "lines": ["・動きの前の0.4秒を「前余白」という", "・前余白が長いと、期待が高まる", "・1秒を超えると、故障と思われる"], "q": "動きの前の0.4秒を\n何というか", "choices": ["前余白", "予備動作", "待機間", "先白"]}, {"title": "音の余白", "lines": ["・無音は、見えない余白である", "・拍手の前の無音は、平均0.9秒", "・これより短い拍手は、義理とみなす"], "q": "拍手の前の無音は、\n平均で何秒か", "choices": ["0.9秒", "0.2秒", "1.8秒", "3.0秒"]}, {"title": "まとめ：引き算", "lines": ["・迷ったら、2つ消して1つ戻す", "・これを「二消一戻」という", "・この授業では、まだ実践されていない"], "q": "迷ったときの\n正しい手順はどれか", "choices": ["2つ消し1つ戻す", "1つ消し2つ戻す", "3つ消す", "全部消す"]}]}, {"day": "木", "subject": "待ち時間の経済学", "prof": "速水 非常勤講師", "tag": "とにかく速い\n大事なページほど速い", "slide": [4.8, 6.4], "away": [1.5, 2.6], "face": [1.1, 1.8], "tell": 0.45, "grace": 0.65, "deaf": 0.28, "gain": 26, "decay": 2.4, "walk": 150, "front": 0.35, "special": "rush", "look": {"hair": [30, 30, 34], "suit": [54, 60, 66], "tie": [66, 150, 160], "glasses": false, "style": "short"}, "voice": 150, "talk": ["はい次いきます", "時間がないので要点だけ", "ここは読めば分かります", "待つのは損失ですからね"], "turn": ["いいですね？", "質問ないですね？"], "key": ["ここ大事です、はい", "試験に出ます、次"], "low": ["何か鳴りました？\nいいです、次", "気のせいですね"], "mid": ["最近の人は、\n待てば資料が出ると思って……", "撮る時間があるなら\n聞けばいいのに……"], "high": ["撮らないでくださいね", "誰ですか、\n撮っているのは"], "final": ["次は退室です。\n待ちませんよ"], "out": ["あなた、退室。\n30秒でお願いします"], "slides": [{"title": "待ち時間の費用", "lines": ["・待つ1分は、働く40秒に等しい", "・この比を「待機換算率」という", "・換算率は、空腹時に上がる"], "q": "待つ1分は、\n働く何秒に等しいか", "choices": ["40秒", "10秒", "60秒", "90秒"]}, {"title": "体感時間", "lines": ["・理由のない待ちは、1.6倍に感じる", "・理由が嘘でも、1.2倍で済む", "・謝罪があると、1.1倍まで下がる"], "q": "理由が嘘の場合、\n体感時間は何倍か", "choices": ["1.2倍", "1.1倍", "1.6倍", "2.0倍"]}, {"title": "進捗表示の経済", "lines": ["・99%で止まる表示は、最も損が大きい", "・途中で戻る表示は、信用を失う", "・最適な初速は、最初の2秒で30%"], "q": "進捗表示の最適な初速は、\n最初の2秒で何%か", "choices": ["30%", "5%", "50%", "90%"]}, {"title": "待合室の設備", "lines": ["・時計を外すと、不満は2割減る", "・雑誌は、古いほど時間が延びる", "・最も効果が高いのは、窓である"], "q": "待合室で、\n最も効果が高い設備は何か", "choices": ["窓", "雑誌", "時計", "観葉植物"]}, {"title": "信号待ちの市場", "lines": ["・歩行者の損益分岐点は、28秒である", "・押しボタンは、1回で十分効く", "・2回目以降を「気分投資」という"], "q": "押しボタンを2回以上押す\n行為を何というか", "choices": ["気分投資", "重複需要", "連打費用", "期待押下"]}, {"title": "待ち合わせの均衡", "lines": ["・両者が5分遅れると、損失は0になる", "・片方だけ早いと、差額が生じる", "・差額は、飲み物1杯で清算される"], "q": "待ち合わせの差額は、\n何で清算されるか", "choices": ["飲み物1杯", "昼食1回", "謝罪1回", "次回の遅刻"]}, {"title": "湯を待つ3分", "lines": ["・3分のうち、2分は何もできない", "・この2分を「不動時間」という", "・人は、残り40秒でふたを開ける"], "q": "湯を待つ人は、\n残り何秒でふたを開けるか", "choices": ["40秒", "5秒", "20秒", "90秒"]}, {"title": "電話の保留音", "lines": ["・曲が1周すると、期待は半減する", "・2周目で、3割が電話を切る", "・最も長くもつ曲調は、三拍子である"], "q": "保留音で、\n最も長くもつ曲調はどれか", "choices": ["三拍子", "二拍子", "四拍子", "五拍子"]}, {"title": "先延ばしの利息", "lines": ["・先延ばしの利息は、夜に発生する", "・年利にすると、約14%である", "・返済は、主に日曜の夕方に集中する"], "q": "先延ばしの利息は、\n年利にすると約何%か", "choices": ["14%", "3%", "7%", "28%"]}, {"title": "まとめ：待たない技術", "lines": ["・待ち時間の6割は、確認で減らせる", "・残りの4割は「待つしかない」", "・本講義は、予定より早く終わる"], "q": "待ち時間のうち、\n確認で減らせる割合は", "choices": ["6割", "2割", "4割", "9割"]}]}, {"day": "金", "subject": "環境音響学", "prof": "音羽 教授", "tag": "音の専門家\n小さな漏れも聞き逃さない", "slide": [8.0, 10.0], "away": [1.9, 3.1], "face": [1.5, 2.4], "tell": 0.5, "grace": 0.55, "deaf": 0.12, "gain": 70, "decay": 1.0, "walk": 60, "front": 0.2, "special": "ear", "look": {"hair": [92, 92, 98], "suit": [44, 42, 60], "tie": [150, 60, 90], "glasses": true, "style": "slick"}, "voice": 110, "talk": ["音は、嘘をつきません", "静けさにも、音があります", "耳を澄ませてください", "この部屋は、よく響きます"], "turn": ["……静かですね", "……今、息を止めた人がいます"], "key": ["ここは重要です", "これを、必ず出題します"], "low": ["……電子音ではないな", "……衣ずれ、か"], "mid": ["全く、最近の若いのは……\n音への敬意がない", "録るなら、\n音にすればいいものを……"], "high": ["誰だ、\n勝手に撮っているのは", "……後ろの方ですね。\n一度だけ言います"], "final": ["次の音で、\n席まで特定します"], "out": ["……後ろから3列目、中央。\n出なさい"], "slides": [{"title": "音に気づくとき", "lines": ["・人は、大きな音より変わる音に気づく", "・これを「差分聴取」という", "・気づくまでの時間は、平均0.3秒"], "q": "変わる音に気づく\n性質を何というか", "choices": ["差分聴取", "変音知覚", "選択傾聴", "局所聴覚"]}, {"title": "教室の響き", "lines": ["・教室の残響は、平均0.6秒である", "・最もよく響くのは、後方の中央", "・満席になると、残響は3割減る"], "q": "教室で、\n最もよく響く場所はどこか", "choices": ["後方の中央", "前方の中央", "後方の窓側", "前方の廊下側"]}, {"title": "小さな音の分類", "lines": ["・硬い音：ペン、鍵、爪", "・柔らかい音：紙、布、ため息", "・乾いた音：シャッター、枯れ葉"], "q": "シャッターの音は、\nどの音に分類されるか", "choices": ["乾いた音", "硬い音", "柔らかい音", "湿った音"]}, {"title": "指による遮音", "lines": ["・指1本で、音は約11デシベル下がる", "・すき間が1mmあると、効果は半減する", "・押す力は、あまり関係しない"], "q": "指1本で、音は\n約何デシベル下がるか", "choices": ["11デシベル", "3デシベル", "20デシベル", "40デシベル"]}, {"title": "音を隠す音", "lines": ["・似た高さの音ほど、よく隠れる", "・咳が隠せるのは、前後0.2秒まで", "・遅れた咳は、かえって目立つ"], "q": "咳で隠せるのは、\n前後何秒までか", "choices": ["0.2秒", "0.5秒", "1秒", "2秒"]}, {"title": "方向の知覚", "lines": ["・左右の聞き分けは、1度まで可能", "・前後の聞き分けは、20度が限界", "・首をかしげると、精度は2倍になる"], "q": "方向を聞き分ける精度を\n2倍にする動作は何か", "choices": ["首をかしげる", "目を閉じる", "息を止める", "手を耳に当てる"]}, {"title": "静寂の単位", "lines": ["・静寂の深さは「シン」で表す", "・図書館は4シン、試験会場は7シン", "・9シンでは、自分の鼓動が聞こえる"], "q": "試験会場の静寂は、\n何シンか", "choices": ["7シン", "4シン", "5シン", "9シン"]}, {"title": "鼓動の可聴性", "lines": ["・緊張時の鼓動は、本人に8倍響く", "・隣の席には、ほとんど届かない", "・だが、呼吸の乱れは届く"], "q": "緊張したとき、\n隣の席に届くものは何か", "choices": ["呼吸の乱れ", "鼓動", "まばたき", "唾を飲む音"]}, {"title": "音の記憶", "lines": ["・聞き慣れない音は、5分間残る", "・2回目は、1回目より近く感じる", "・3回目で、音源の位置が確定する"], "q": "音源の位置が\n確定するのは何回目か", "choices": ["3回目", "1回目", "2回目", "5回目"]}, {"title": "まとめ：聞こえない音", "lines": ["・完全な無音は、不自然に聞こえる", "・自然な静けさは、約3割が生活音", "・無音を作る者は、無音で見つかる"], "q": "自然な静けさのうち、\n生活音が占める割合は", "choices": ["約3割", "約1割", "約5割", "約8割"]}]}];
// 授業と試験のルール(画面と無関係)。rules.py と同じ内容。片方だけ変えない。
const N_SLIDES = 10, WATCHING = ['watch', 'face', 'scold', 'double', 'riot'];
const RAISE_T = 0.35, DROP_T = 0.22, COVER_T = 1.0;
function rng(seed) {
  let a = (seed ?? (Math.random() * 2 ** 32)) >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const shuffle = (a, r) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

class Lesson {
  constructor(lec, seed) {
    this.L = lec; this.r = rng(seed); this.t = 0;
    this.idx = 0; this.slideT = 0;
    this.keys = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9], this.r).slice(0, 3).sort((a, b) => a - b);
    this.backLeft = 0; this.backFrom = null;
    this.mode = 'away'; this.modeT = this.uni(lec.away) + 1;
    this.sus = 0; this.up = 0; this.settle = 0; this.cover = 0; this.tired = 0; this.cool = 0;
    this.px = this.ptarget = 960; this.walkWait = 3;
    this.noise = null; this.noiseWait = this.uni([4, 7]);
    this.seenT = 0; this.line = ''; this.lineT = 0; this.lineKind = '';
    this.finalSaid = false; this.over = null; this.alarm = false;
    this.ev = []; this.startSlide();
  }
  uni([a, b]) { return a + (b - a) * this.r(); }
  say(text, t = 2.2, kind = '') { this.line = text; this.lineT = t; this.lineKind = kind; }
  pick(k) { const a = this.L[k]; return a[Math.floor(this.r() * a.length)]; }
  startSlide() {
    this.slideT = 0; this.dur = this.uni(this.L.slide);
    if (this.L.special === 'rush' && this.keys.includes(this.idx)) this.dur *= 0.8;
    this.keySaid = false; this.ev.push(['slide', this.idx]);
  }
  revealed() {
    const n = this.L.slides[this.idx].lines.length;
    if (this.L.special !== 'anim' || this.backFrom !== null) return n;
    return Math.min(n, Math.floor(this.slideT / (this.dur * 0.62 / n)) + 1);
  }
  slides(dt) {
    this.slideT += dt;
    if (this.backFrom !== null) {
      this.backLeft -= dt;
      if (this.backLeft <= 0) {
        this.idx = this.backFrom + 1; this.backFrom = null;
        if (this.idx >= N_SLIDES) { this.idx = N_SLIDES - 1; this.over = 'end'; } else this.startSlide();
      }
      return;
    }
    if (!this.keySaid && this.slideT > 0.9 && this.keys.includes(this.idx) && !this.alarm) {
      this.keySaid = true; this.say(this.pick('key'), 2.4, 'key');
    }
    if (this.slideT >= this.dur) {
      if (this.L.special === 'back' && this.idx >= 2 && this.r() < 0.22) {
        this.backFrom = this.idx; this.idx -= this.r() < .5 ? 1 : 2; this.backLeft = 4.5; this.slideT = 0;
        this.say('おっと、\n戻ってしまいましたな', 2.4); this.ev.push(['slide', this.idx]);
      } else if (this.idx + 1 >= N_SLIDES) this.over = 'end';
      else {
        if (this.L.special === 'beat' && !this.alarm) this.say('……はい、では次です', 1.4);
        this.idx++; this.startSlide();
      }
    }
  }
  go(m, t) { this.mode = m; this.modeT = t; this.ev.push(['mode', m]); }
  away() { this.alarm = false; this.go('away', this.uni(this.L.away) * (this.sus >= 70 ? 0.8 : 1)); }
  prof(dt) {
    const L = this.L; this.modeT -= dt;
    if (this.modeT <= 0) {
      const m = this.mode;
      if (m === 'away') { this.go('tell', L.tell * (this.sus >= 70 ? 0.65 : 1)); if (this.lineT <= 0) this.say(this.pick('turn'), 1.6); }
      else if (m === 'tell') this.go('face', this.uni(L.face));
      else if (m === 'face') { this.away(); if (this.r() < 0.6) this.say(this.pick('talk')); }
      else if (m === 'freeze') this.go('watch', 2 + (this.sus >= 35 ? 0.8 : 0));
      else if (m === 'watch') {
        if (this.sus >= 100) { this.finalSaid = true; this.say(this.pick('final'), 3, 'hot'); this.go('scold', 3.2); }
        else if (this.sus >= 70) { this.say(this.pick('high'), 2.8, 'hot'); this.go('scold', 3.2); }
        else if (this.sus >= 35) {
          if (this.r() < 0.18) { this.say('そこの君、\n起きなさい', 2.4, 'hot'); this.sus -= 12; this.ev.push(['nap']); this.go('scold', 2.2); }
          else { this.say(this.pick('mid'), 3.2); this.go('grumble', 3.4); }
        } else { this.say(this.pick('low'), 1.8); this.away(); }
      } else if (m === 'grumble') { if (this.r() < 0.45) this.go('tell2', Math.max(0.4, L.tell * 0.8)); else this.away(); }
      else if (m === 'tell2') this.go('double', 1.3);
      else this.away();
    }
    this.moving = 0;
    if (['away', 'grumble', 'tell'].includes(this.mode)) {
      this.walkWait -= dt;
      if (this.walkWait <= 0) {
        this.walkWait = this.uni([3, 6]);
        this.ptarget = this.r() < L.front ? this.uni([400, 760]) : this.r() < .5 ? this.uni([930, 1060]) : this.uni([120, 190]);
      }
      const s = L.walk * dt, d = Math.max(-s, Math.min(s, this.ptarget - this.px));
      this.px += d; this.moving = Math.abs(d) > 1e-4 ? Math.sign(d) : 0;
    }
  }
  noises(dt) {
    const n = this.noise;
    if (n) {
      if (n.warn > 0) { n.warn -= dt; if (n.warn <= 0) this.ev.push(['noise', n.k]); }
      else { n.left -= dt; if (n.left <= 0) { this.noise = null; this.noiseWait = this.uni([6, 11]); } }
    } else if (!this.alarm) {
      this.noiseWait -= dt;
      if (this.noiseWait <= 0) this.noise = { k: ['cough1', 'cough2', 'cough3', 'chair'][Math.floor(this.r() * 4)], warn: 0.8, left: 1 };
    }
  }
  mask() {
    let m = this.noise && this.noise.warn <= 0 ? (this.noise.k === 'chair' ? 0.8 : 0.95) : 0;
    return this.mode === 'grumble' ? Math.max(m, 0.55) : m;
  }
  blur() { return 5 * Math.max(0, 1 - this.settle / 0.3) + 9 * this.tired; }
  loud() { return Math.max(0, 1 - this.cover - this.mask()); }
  shoot() {
    this.cool = 0.7; this.ev.push(['photo', { idx: this.idx, rev: this.revealed(), blur: this.blur() }], ['shutter', 1 - this.cover]);
    if (WATCHING.includes(this.mode)) return;
    const loud = this.loud();
    if (loud > this.L.deaf) {
      if (this.finalSaid) { this.out(); return; }
      this.sus = Math.min(100, this.sus + this.L.gain * (0.5 + 0.5 * loud));
      this.alarm = true; this.lineT = 0; this.ev.push(['heard', loud]);
      this.go('freeze', this.L.grace * (this.sus >= 35 ? 0.75 : 1));
    }
  }
  out() { this.over = 'out'; this.say(this.pick('out'), 9, 'hot'); this.go('watch', 99); this.ev.push(['out']); }
  update(dt, hold, cover, shoot) {
    this.ev = this.t === 0 ? this.ev : [];
    if (this.over) return [];
    this.t += dt; this.lineT -= dt; this.cool -= dt;
    this.up = hold ? Math.min(1, this.up + dt / RAISE_T) : Math.max(0, this.up - dt / DROP_T);
    const ready = this.up >= 1;
    this.settle = ready ? this.settle + dt : 0;
    if (ready && cover) {
      this.cover = Math.min(1, this.cover + dt / COVER_T);
      if (this.cover >= 1) this.tired = Math.min(1, this.tired + dt / 3.2);
    } else { this.cover = Math.max(0, this.cover - dt * 4); this.tired = Math.max(0, this.tired - dt / 1.5); }
    if (!this.alarm) this.sus = Math.max(0, this.sus - this.L.decay * dt);
    if (this.mode === 'riot') { this.moving = 0; } else { this.prof(dt); this.noises(dt); }
    if (shoot && ready && this.cool <= 0) this.shoot();
    if (!this.over) {
      if (WATCHING.includes(this.mode) && this.up > 0.3) { this.seenT += dt; if (this.seenT > 0.18) this.out(); } else this.seenT = 0;
    }
    if (!this.over && this.mode !== 'riot') this.slides(dt);
    return this.ev;
  }
}
// 前の席で、こっそり撮っている学生。怒り(rage)は日をまたいで残る(JS版だけ。rules.py には無い)
const RIOT = [[0, 'r', 'さっきから、\n何なんですか！'], [2.4, 'r', '写真が全部、\nぶれてるんです！'], [4.9, 'p', '……写真？'], [6.6, 'r', 'あ'], [7.8, 'o', ''], [10.2, 'r', ''], [12.6, 'p', '……では、続けます']];
class Rival {
  constructor(st) { this.s = st; this.mode = 'idle'; this.t = 3 + Math.random() * 3; this.cool = 0; this.ev = []; this.say = ''; this.sayT = 0; this.lookT = 5 + Math.random() * 5; this.blur = 0; this.riotT = 0; this.ri = 0; this.up = 0; }
  go(m, t) { this.mode = m; this.t = t; }
  talk(a, t = 1.4) { this.say = a[Math.floor(Math.random() * a.length)]; this.sayT = t; }
  update(dt, g) {
    this.ev = []; this.cool -= dt; this.sayT -= dt; this.blur = Math.max(0, this.blur - dt);
    const safe = g.mode === 'away' || g.mode === 'grumble';
    this.up = Math.max(0, Math.min(1, this.up + (this.mode === 'up' || this.mode === 'aim' ? dt / .5 : -dt / .3)));
    if (this.mode === 'gone' || g.over) return this.ev;
    if (this.mode === 'riot') { this.riot(dt, g); return this.ev; }
    this.t -= dt; this.lookT -= dt;
    if (!safe && (this.mode === 'up' || this.mode === 'aim')) this.go('idle', 2 + Math.random() * 3);
    if (this.mode === 'idle') {
      // 一度退場した後は警戒して、ときどき振り返る
      if (this.s.outs > 0 && this.lookT <= 0) { this.lookT = 6 + Math.random() * 5; this.go('look', 1.5); }
      else if (this.t <= 0 && safe && !g.alarm) this.go('up', .6);
    } else if (this.t <= 0) {
      if (this.mode === 'up') this.go('aim', .9 + Math.random() * .7);
      else if (this.mode === 'aim') { this.ev.push('shot'); this.go('idle', 3 + Math.random() * 3.5); }
      else this.go('idle', 2 + Math.random() * 3);
    }
    return this.ev;
  }
  poke(g) {
    if (this.cool > 0 || this.mode === 'gone' || this.mode === 'riot' || g.over) return false;
    this.cool = .55; const st = this.s;
    if (this.mode === 'up' || this.mode === 'aim') {
      st.rage += 5; st.spoil++; this.blur = .9; this.ev.push('hit'); this.go('idle', 2.5 + Math.random() * 2.5);
      this.talk(st.rage > 70 ? ['……もう！', 'いい加減に……', '……本当に怒りますよ'] : st.rage > 35 ? ['また……', 'やめてください', 'ちょっと'] : ['あっ', 'ぶれた……', 'え？']);
    } else if (this.mode === 'look') { st.rage += 6; this.talk(['見てますよ', '……何ですか']); }
    else { st.rage += 2; this.talk(['？', '……何か？']); }
    st.rage = Math.min(100, st.rage);
    // 教授が見ている間につつくと叱られる(それだけで退場にはならない)
    if (['face', 'watch', 'scold', 'double'].includes(g.mode)) { g.sus = Math.min(95, g.sus + 14); g.say('後ろの方、\n静かに', 1.8, 'hot'); }
    if (st.rage >= 100) { this.mode = 'riot'; this.riotT = 0; this.ri = 0; this.sayT = 0; g.lineT = 0; g.noise = null; g.alarm = true; g.go('riot', 99); this.ev.push('riot'); }
    return true;
  }
  riot(dt, g) {
    const b = this.riotT; this.riotT += dt;
    while (this.ri < RIOT.length && this.riotT >= RIOT[this.ri][0]) {
      const [, who, s] = RIOT[this.ri++];
      if (who === 'r') { this.say = s; this.sayT = s ? 2.2 : 0; } else if (who === 'o') g.say(g.pick('out'), 2.3, 'hot'); else g.say(s, 1.9);
    }
    if (b < 10.2 && this.riotT >= 10.2) this.ev.push('leave');
    if (this.riotT > 14.4) { this.s.outs++; this.s.rage = 35; this.mode = 'gone'; g.away(); this.ev.push('gone'); }
  }
}
function makeExam(lec, keys, r = Math.random) {
  const rest = shuffle([...Array(N_SLIDES).keys()].filter(i => !keys.includes(i)), r).slice(0, 2);
  return shuffle([...keys, ...rest], r).map(i => {
    const s = lec.slides[i], o = shuffle([0, 1, 2, 3], r);
    return { slide: i, q: s.q, choices: o.map(k => s.choices[k]), ans: o.indexOf(0) };
  });
}
const gradeOf = n => ({ 5: '秀', 4: '優', 3: '可' })[n] || '不可';

// 箱の教室と箱の人間。単位: スクリーンは幅6.4×高さ3.6。2D版の横位置 px は (px-560)/100 で x になる
const C = { cream: 0xf6e6c4, wall: 0xf4e2c0, board: 0x2f6a52, wood: 0xb97f4b, woodD: 0x8a5a34, floor: 0xdcb888, skin: 0xf0c8a0, ink: 0x3a3038, paper: 0xfcf6e6, sun: 0xffb36b };
const mats = new Map();
const mat = c => { if (!mats.has(c)) mats.set(c, new THREE.MeshStandardMaterial({ color: c, roughness: 1 })); return mats.get(c); };
const cube = new THREE.BoxGeometry(1, 1, 1);
function box(par, w, h, d, x, y, z, c, o = {}) {
  const m = new THREE.Mesh(cube, typeof c === 'number' ? mat(c) : c);
  m.scale.set(w, h, d); m.position.set(x, y, z); m.castShadow = o.cast ?? true; m.receiveShadow = true;
  par.add(m); return m;
}
const grp = (par, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); par.add(g); return g; };

// ---- 先生
const LOOKS = [
  { hair: 0xe9e6dc, suit: 0x7c6146, shirt: 0xf6f0de, tie: 0x9c3a36, pants: 0x4f4238, skin: 0xf0cda8, style: 'bald', glasses: true, w: 1, h: .95, hunch: .16, turn: 5 },
  { hair: 0x46322c, suit: 0x35507c, shirt: 0xfaf6ee, tie: 0xd9b25c, pants: 0x2d3648, skin: 0xf3cfa9, style: 'bob', w: .92, h: .96, hunch: 0, turn: 8 },
  { hair: 0xc77a35, suit: 0xd85f4c, shirt: 0xffe9a6, tie: 0x3fa39a, pants: 0x3f5f78, skin: 0xf1caa2, style: 'wave', glasses: true, w: .96, h: .97, hunch: 0, turn: 8 },
  { hair: 0x26242a, suit: 0x4b5560, shirt: 0xf2f4f4, tie: 0x2fa3ad, pants: 0x2d3238, skin: 0xeac29a, style: 'short', w: .82, h: 1.08, hunch: 0, turn: 13 },
  { hair: 0x8e8e96, suit: 0x35324c, shirt: 0xf4f1ea, tie: 0x9a3c5c, pants: 0x26242f, skin: 0xe9c19c, style: 'beard', w: 1.16, h: 1.05, hunch: 0, turn: 4 },
];
class Prof {
  constructor(scene, i) {
    const k = LOOKS[i], R = this.root = grp(scene, 0, .25, 1.3); this.k = k; R.scale.set(k.w, k.h, k.w);
    this.legs = [-.23, .23].map(x => { const g = grp(R, x, 1.1); box(g, .36, 1.02, .4, 0, -.5, 0, k.pants); box(g, .38, .16, .56, 0, -1.02, .07, 0x2a2426); return g; });
    const B = this.body = grp(R, 0, 1.08); B.rotation.x = k.hunch;
    box(B, 1.06, 1.22, .56, 0, .6, 0, k.suit);
    box(B, .34, .74, .04, 0, .825, .28, k.shirt); box(B, .13, .62, .05, 0, .82, .3, k.tie);
    box(B, .18, .7, .05, -.2, .82, .295, k.suit).rotation.z = -.2; box(B, .18, .7, .05, .2, .82, .295, k.suit).rotation.z = .2;
    box(B, .06, .06, .05, 0, .32, .29, 0x2a2426);
    this.arms = [-1, 1].map(s => {
      const g = grp(B, s * .67, 1.12); box(g, .3, .86, .36, 0, -.4, 0, k.suit); box(g, .24, .2, .28, 0, -.92, 0, k.skin);
      if (k.style === 'short' && s > 0) box(g, .33, .1, .39, 0, -.8, 0, 0xe0c050);
      return g;
    });
    const N = this.neck = grp(B, 0, 1.22); const H = this.head = grp(N, 0, .02, k.hunch * .6);
    N.rotation.x = -k.hunch;
    box(H, .3, .14, .3, 0, 0, 0, k.skin);
    box(H, .86, .84, .78, 0, .46, 0, k.skin);
    // 耳(z -0.06〜0.06)。髪の箱はこの範囲を避ける。耳が隠れる髪型には付けない
    if (!['bob', 'wave'].includes(k.style)) for (const s of [-1, 1]) box(H, .1, .16, .12, s * .46, .44, 0, k.skin);
    const z = .4;
    this.eyes = [-.2, .2].map(x => box(H, .17, .05, .03, x, .5, z, C.ink, { cast: false }));
    const bc = k.style === 'bald' ? 0xc9c4b6 : k.hair;
    this.brows = [-.2, .2].map(x => box(H, .24, .06, .08, x, .64, z + .01, bc));
    box(H, .11, .18, .14, 0, .39, z + .04, new THREE.Color(k.skin).multiplyScalar(.92).getHex());
    this.mouth = box(H, .22, .04, .03, 0, .2, z, 0x9a4a42, { cast: false });
    if (k.glasses) for (const x of [-.2, .2]) {
      for (const [w, h, dx, dy] of [[.34, .035, 0, .115], [.34, .035, 0, -.13], [.035, .26, -.155, 0], [.035, .26, .155, 0]]) box(H, w, h, .05, x + dx, .5 + dy, z + .07, 0x4a4046);
    }
    if (k.glasses) { box(H, .08, .035, .05, 0, .52, z + .07, 0x4a4046); for (const s of [-1, 1]) { box(H, .04, .04, .5, s * .45, .56, .23, 0x4a4046); box(H, .11, .04, .05, s * .415, .56, z + .07, 0x4a4046); } }
    const h = k.hair, hb = (...a) => box(H, ...a);
    if (k.style === 'bald') { for (const s of [-1, 1]) hb(.14, .42, .36, s * .46, .5, -.27, h); hb(.9, .36, .12, 0, .46, -.4, h); hb(.36, .1, .04, 0, .27, z + .03, h); }
    if (k.style === 'bob') { hb(.98, .26, .9, 0, .92, -.02, h); hb(.98, 1.1, .16, 0, .4, -.42, h); hb(.14, 1.06, .52, -.48, .42, -.12, h); hb(.14, 1.06, .52, .48, .42, -.12, h); hb(.56, .16, .1, -.2, .83, .4, h); hb(.26, .1, .1, .28, .86, .4, h); }
    if (k.style === 'wave') { hb(1.04, .3, .92, 0, .95, -.04, h); hb(.6, .3, .6, .2, 1.16, .06, h).rotation.z = -.2; hb(1.06, .74, .2, 0, .56, -.42, h); hb(.18, .5, .5, -.5, .66, -.16, h); hb(.18, .5, .5, .5, .66, -.16, h); hb(.4, .22, .16, -.28, .86, .38, h).rotation.z = .25; }
    if (k.style === 'short') { hb(.94, .2, .86, 0, .93, 0, h); hb(.94, .5, .14, 0, .66, -.38, h); hb(.1, .3, .5, -.45, .76, -.1, h); hb(.1, .3, .5, .45, .76, -.1, h); hb(.9, .1, .12, 0, .84, .36, h); }
    if (k.style === 'beard') { hb(.94, .2, .94, 0, .94, -.01, h); hb(.94, .6, .16, 0, .6, -.38, h); for (const s of [-1, 1]) { hb(.12, .62, .34, s * .45, .42, -.26, h); hb(.1, .5, .2, s * .45, .3, .19, h); hb(.1, .28, .6, s * .45, .72, -.1, h); } hb(.9, .2, .16, 0, .06, .36, h); hb(.44, .09, .06, 0, .28, z + .03, h); }
    this.by = this.hy = 0; this.t = 0; this.tilt = 0; this.arm = 0;
  }
  // face: 体の向き(0=学生 π=スクリーン) head: 頭の向き
  pose(dt, { x, body, head, stare = 0, talk = false, walk = 0, point = 0, accuse = 0, nod = 0, tap = 0, smile = 0, clap = 0 }) {
    const k = this.k, e = s => 1 - Math.exp(-dt * s); this.t += dt;
    this.root.position.x = x;
    this.hy += (head - this.hy) * e(k.turn * 2.6); this.by += (body - this.by) * e(k.turn);
    let d = Math.max(-1.9, Math.min(1.9, this.hy - this.by));
    this.root.rotation.y = this.by; this.neck.rotation.y = d; this.neck.rotation.x = -k.hunch + nod;
    this.tilt += (stare - this.tilt) * e(8);
    this.brows.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * .42 * this.tilt; b.position.y = .64 - .05 * this.tilt + .03 * smile; if (smile) b.rotation.z += (i ? -1 : 1) * .1; });
    this.mouth.scale.x = .22 + .08 * smile;
    const blink = !stare && this.t % 3.7 < .12 ? .3 : 1;
    this.eyes.forEach(b => { b.scale.y = (.05 + .05 * this.tilt) * blink; b.scale.x = .17 - .03 * this.tilt; });
    this.mouth.scale.y = talk ? .04 + .1 * Math.abs(Math.sin(this.t * 13)) : .04;
    const w = walk ? Math.sin(this.t * (k.style === 'short' ? 16 : 9)) * .45 : 0;
    this.legs[0].rotation.x = w; this.legs[1].rotation.x = -w;
    this.root.position.y = .25 + (walk ? Math.abs(w) * .06 : 0);
    this.arm += (Math.max(point, accuse) - this.arm) * e(9);
    this.arms[0].rotation.x = -w * .6 + (talk && !point ? Math.sin(this.t * 3) * .08 : 0) - tap;
    this.arms[1].rotation.x = w * .6 * (1 - this.arm) - (accuse ? 1.5 : 2.1) * this.arm;
    if (clap) { const c = Math.sin(this.t * 14 + k.w * 9) * .16; this.arms.forEach((a, i) => { a.rotation.x = -1.25; a.rotation.z = (i ? -1 : 1) * (.42 + c); }); } else this.arms.forEach(a => { a.rotation.z = 0; });
    this.body.rotation.x = k.hunch + (stare ? .05 : Math.sin(this.t * 1.7) * .012);
    this.head.rotation.z = stare ? 0 : Math.sin(this.t * 1.3) * .03;
    if (k.style === 'beard' && stare) this.head.rotation.z = .12;   // 耳を澄ませて首をかしげる
  }
}

// ---- 学生(後ろ姿)
class Student {
  constructor(scene, x, y, z, hair, shirt, skin, kind) {
    const g = this.g = grp(scene, x, y, z); this.kind = kind; this.y = y;
    this.up = grp(g); box(this.up, .95, 1, .55, 0, .5, 0, shirt);
    this.arms = [-1, 1].map(s => { const a = box(this.up, .26, .7, .3, s * .56, .62, -.18, shirt); a.rotation.x = .5; return a; });
    const H = this.head = grp(this.up, 0, 1.02);
    box(H, .7, .66, .66, 0, .34, 0, skin); box(H, .76, .22, .72, 0, .68, 0, hair); box(H, .76, kind === 'long' ? .9 : .5, .16, 0, kind === 'long' ? .3 : .46, .33, hair);
    for (const s of [-1, 1]) box(H, .08, .4, .4, s * .37, .52, .12, hair);
    for (const s of [-1, 1]) box(H, .14, .05, .03, s * .16, .4, -.34, C.ink, { cast: false });
    box(H, .14, .035, .03, 0, .16, -.34, 0x9a4a42, { cast: false });
    this.ph = x * 7 + z; this.yaw = 0; this.nap = kind === 'nap'; this.pitch = 0;
  }
  // 拍手: 腕を体の前(-z)へ寄せて打つ
  clap(k, ph = 0) { this.arms.forEach((a, i) => { const s = i ? 1 : -1, c = Math.abs(Math.sin(ph)) * .14; a.position.set(s * (.56 - k * (.4 - c)), .62 + k * .12, -.18 - k * .34); a.rotation.set(.5 + k * .75, 0, 0); }); }
  // 顔は -z(前)向き。look=1 で、こちらをふり返る
  pose(dt, t, { look = 0, warn = false, still = false, note = 0 }) {
    const e = 1 - Math.exp(-dt * 7);
    this.yaw += ((look ? (this.g.position.x > .8 ? 1 : -1) * 2.5 : still ? 0 : Math.sin(t * .4 + this.ph) * .18) - this.yaw) * e;
    const n = this.nap && !look;
    this.pitch += ((n ? -1.05 : still ? -.12 : note ? -.26 : Math.sin(t * .8 + this.ph) > .3 ? -.22 : 0) - this.pitch) * e;
    this.head.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
    this.up.rotation.x = n ? -.35 : 0;
    this.up.position.y = warn ? .12 * Math.abs(Math.sin(t * 12)) : n ? Math.sin(t * 1.6) * .015 : 0;
  }
}

function canvasTex(w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return { c, t, g: c.getContext('2d') };
}

class World {
  constructor() {
    const S = this.scene = new THREE.Scene(); S.background = new THREE.Color(0xf3d9a8);
    S.add(new THREE.HemisphereLight(0xfffaf2, 0xe6cdb0, 2.5));
    const sun = this.sun = new THREE.DirectionalLight(0xffe2c0, 1.7); sun.position.set(8, 9, 9); sun.target.position.set(0, 1, 2); S.add(sun, sun.target);
    sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 5; sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
    Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 9, bottom: -8, near: 1, far: 34 });
    // 部屋
    box(S, 30, .2, 26, 0, -.1, 8, C.floor, { cast: false });
    for (let i = -7; i < 8; i++) box(S, .03, .01, 16, i * 1.3, .01, 6, 0xbd9058, { cast: false });
    box(S, 30, 9, .3, 0, 4, -.75, C.wall, { cast: false });
    box(S, 30, .34, .1, 0, .2, -.58, C.woodD, { cast: false });
    box(S, 13.4, .25, 3.1, 0, .12, .75, C.wood);                              // 教壇
    box(S, 10.7, 4.75, .1, .15, 3.15, -.58, C.woodD); box(S, 10.7, .12, .4, .15, .86, -.4, C.wood);
    for (const [x, c] of [[-4.3, 0xfaf6e2], [-3.9, 0xf0beaa], [4.4, 0xfaf6e2]]) box(S, .26, .07, .07, x, .96, -.34, c);
    box(S, .5, .16, .2, 3.6, 1, -.34, 0x5a6a8a);
    this.board = canvasTex(1212, 528);
    const bm = new THREE.Mesh(new THREE.PlaneGeometry(10.3, 4.4), new THREE.MeshStandardMaterial({ map: this.board.t, roughness: 1 })); bm.position.set(.15, 3.15, -.52); bm.receiveShadow = true; S.add(bm);
    // スクリーン
    const sc = this.screenG = grp(S); box(sc, 6.62, .16, .16, 0, 4.98, -.3, 0x55505a); box(sc, 6.56, .08, .08, 0, 1.22, -.3, 0x55505a);
    this.slide = canvasTex(1280, 720);
    const sm = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 3.6), new THREE.MeshBasicMaterial({ map: this.slide.t })); sm.position.set(0, 3.1, -.28); sc.add(sm);
    box(sc, 6.56, 3.76, .04, 0, 3.1, -.33, 0xdfe6ea);
    // 窓(右の壁)
    const w = grp(S, 7.3, 3.4, -.55);
    box(w, 2.9, 3.7, .1, 0, 0, 0, C.woodD);
    box(w, 2.6, 3.4, .06, 0, 0, .04, new THREE.MeshBasicMaterial({ color: 0xffc27e }));
    box(w, .66, .66, .04, .5, .35, .08, new THREE.MeshBasicMaterial({ color: 0xfff0c0 }), { cast: false });
    [[-.95, 1, 0xd08a70], [-.2, 1.6, 0xc07a68], [.75, .8, 0xd08a70]].forEach(([x, h, c]) => box(w, .72, h, .04, x, -1.7 + h / 2, .1, new THREE.MeshBasicMaterial({ color: c }), { cast: false }));
    box(w, .1, 3.5, .12, 0, 0, .12, C.woodD); box(w, 2.7, .1, .12, 0, 0, .12, C.woodD);
    // 左: 時計と掲示
    const ck = grp(S, -6.3, 4.3, -.55); box(ck, .9, .9, .1, 0, 0, 0, C.woodD); box(ck, .74, .74, .12, 0, 0, .01, C.paper); box(ck, .05, .28, .06, 0, .1, .06, C.ink); box(ck, .2, .05, .06, .08, 0, .06, C.ink);
    box(S, 1.3, 1.1, .06, -6.3, 2.4, -.58, 0xd8b078); [[-.3, .2, 0xfcf6e6], [.28, .1, 0xcfe3d8], [-.2, -.25, 0xf6d0c0]].forEach(([x, y, c]) => box(S, .42, .34, .04, -6.3 + x, 2.4 + y, -.53, c));
    // 教卓
    box(S, 1.7, 1.1, .8, 4.0, .8, 1.9, C.woodD); box(S, 1.9, .12, .95, 4.0, 1.4, 1.9, C.wood); box(S, .6, .04, .4, 3.8, 1.48, 1.9, 0x5a5660); box(S, .6, .4, .04, 3.8, 1.67, 2.08, 0x6a6670);
    // 学生と机
    this.students = []; const r = rng(11);
    const hairs = [0x3c2a26, 0x26242c, 0x7a4a2a, 0x3a3040, 0xb07a44], shirts = [0x6f8fb0, 0xc0685a, 0x78946a, 0xd8b46a, 0x8a78a8, 0xe8dcc8, 0x4f7f86];
    const rows = [[4.6, 0, 9, 1.65], [7.2, .12, 7, 1.75]];
    rows.forEach(([z, y, n, gap], ri) => {
      box(S, 18, .12, .75, .8, y + .78, z - .75, ri ? 0xc08a52 : 0xb58048); box(S, 18, .5, .08, .8, y + .5, z - .45, 0x9a6a3c);
      if (y) box(S, 20, y, 2.2, .8, y / 2, z, 0xc49660, { cast: false });
      for (let i = 0; i < n; i++) {
        const x = .8 + (i - (n - 1) / 2) * gap + (r() - .5) * .22;
        const kind = ri === 0 && i === 2 ? 'nap' : r() < .35 ? 'long' : 'n';
        const s = new Student(S, x, y - .18, z, hairs[(i * 3 + ri * 2) % 5], shirts[(i * 3 + ri * 4) % 7], r() < .5 ? 0xf0c8a0 : 0xe6b98e, kind);
        s.row = ri; s.i = i; this.students.push(s);
        if (r() < .7) box(S, .5, .03, .36, x + .1, y + .86, z - .75, r() < .5 ? 0xfcf6e6 : 0xbcd4e0).rotation.y = (r() - .5) * .4;
      }
    });
    // 前の席の撮影者: 頭の上に掲げるスマホ(画面がこちらに見える)と、怒りの印
    const rv = this.rival = this.students.find(s => s.row === 1 && s.i === 3); rv.kind = 'n'; rv.nap = false; rv.home = rv.g.position.clone();
    const ph = rv.phone = grp(rv.g, .1, 1.9, -.5); box(ph, .78, .46, .05, 0, 0, 0, 0x2a2830); rv.scr = new THREE.Mesh(new THREE.PlaneGeometry(.7, .39), new THREE.MeshBasicMaterial({ map: this.slide.t })); rv.scr.position.z = .03; ph.add(rv.scr);
    for (const s of [-1, 1]) { box(ph, .13, .2, .14, s * .4, -.1, 0, 0xf0c8a0); box(ph, .18, .9, .18, s * .44, -.62, .02, rv.arms[0].material); }
    const an = rv.anger = grp(rv.g, .42, 2.0, .45); for (const sx of [-1, 1]) for (const sy of [-1, 1]) { box(an, .05, .15, .04, sx * .065, sy * .115, 0, 0xd83a2c, { cast: false }); box(an, .15, .05, .04, sx * .115, sy * .065, 0, 0xd83a2c, { cast: false }); } an.rotation.z = .18;
    const hd = this.hand = grp(S, 0, 0, 0); box(hd, .15, .14, .5, 0, 0, -.3, C.skin); box(hd, .26, .22, .3, 0, 0, .08, C.skin); box(hd, .34, .3, 1.2, 0, 0, .8, 0x6f8fb0); hd.visible = false;
    this.resetRival();
    this.noisy = this.students.find(s => s.row === 0 && s.i === 3);
    this.noisy2 = this.students.find(s => s.row === 1 && s.i === 2);
    this.profs = LOOKS.map((_, i) => { const p = new Prof(S, i); p.root.visible = false; return p; });
    // カメラ
    this.cam = new THREE.PerspectiveCamera(32, 16 / 9, .1, 80); this.home = new THREE.Vector3(.8, 3.55, 12.4);
    this.cam.position.copy(this.home); this.look = new THREE.Vector3(.8, 2.45, 0); this.cam.lookAt(this.look);
    this.pcam = new THREE.PerspectiveCamera(19.4, 760 / 428, .1, 80);
    this.zoom = 0;
  }
  resetRival() { const r = this.rival; r.g.position.copy(r.home); r.g.visible = true; r.phone.visible = r.anger.visible = this.hand.visible = false; r.arms.forEach(a => { a.visible = true; }); r.up.rotation.y = 0; r.tw = 0; }
  // v: Rival  poke: つつく動き 0..1
  poseRival(v, t, dt, poke) {
    const r = this.rival, ph = r.phone, st = v.mode === 'riot', e = 1 - Math.exp(-dt * 8);
    ph.visible = v.up > .05; ph.position.y = 1.05 + .95 * v.up; ph.rotation.z = v.blur > 0 ? Math.sin(t * 60) * .25 * v.blur : 0; ph.position.x = .1 + (v.blur > 0 ? Math.sin(t * 47) * .1 * v.blur : 0); r.arms.forEach(a => { a.visible = !ph.visible; });
    r.anger.visible = v.s.rage > 60 && v.mode !== 'gone'; r.anger.position.y = 2.0 + (st ? .55 : 0) * Math.min(1, v.riotT * 4); r.anger.scale.setScalar((.9 + .12 * Math.sin(t * 9)) * (v.s.rage > 85 ? 1.5 : 1));
    const leave = st && v.riotT > 10.2, want = v.mode === 'look' || (st && v.riotT < 4.6) ? 2.7 : leave ? -1.57 : 0;
    r.tw = (r.tw || 0) + (want - (r.tw || 0)) * e; r.up.rotation.y = r.tw; r.up.position.y += (st ? .55 : 0) * Math.min(1, v.riotT * 4);
    if (st) { r.head.rotation.set(v.riotT > 6.6 && v.riotT < 10 ? -.35 : 0, 0, 0); if (v.riotT < 4.6) r.up.position.x = Math.sin(t * 34) * .025; else r.up.position.x = 0; }
    if (leave) { r.g.position.x = r.home.x + (v.riotT - 10.2) * 3; r.up.position.y += Math.abs(Math.sin(t * 9)) * .08; }
    r.g.visible = v.mode !== 'gone';
    const k = Math.sin(Math.min(1, poke) * Math.PI); this.hand.visible = poke > 0 && poke < 1; this.hand.position.set(r.home.x + .62 - .12 * k, 1.45 + .1 * k, 10.2 - 1.75 * k); this.hand.rotation.set(.1, .06, 0);
  }
  useProf(i) { this.profs.forEach((p, j) => p.root.visible = i === j); return this.prof = this.profs[i]; }
  // 黒板: [文字, x, y, 大きさ, 色, 書体] の一覧(座標は 1010×440)
  drawBoard(items = [], under) {
    const { g, t } = this.board; g.setTransform(1.2, 0, 0, 1.2, 0, 0); g.fillStyle = '#2f6a52'; g.fillRect(0, 0, 1010, 440);
    const r = rng(4); g.strokeStyle = '#ffffff0c'; g.lineWidth = 5;
    for (let i = 0; i < 80; i++) { const x = r() * 1000, y = r() * 440; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 30 + r() * 90, y + r() * 24 - 12); g.stroke(); }
    g.textBaseline = 'top';
    for (const [s, x, y, size, col] of items) { g.font = `${size}px Kure`; g.fillStyle = col; g.fillText(s, x, y); }
    if (under) { g.strokeStyle = '#f0b0a0'; g.lineWidth = 6; g.beginPath(); g.moveTo(under[0], under[1]); g.lineTo(under[2], under[3]); g.stroke(); }
    t.needsUpdate = true;
  }
  drawSlide(li, idx, rev, flash = 0) {
    const key = [li, idx, rev, flash > 0].join(); if (key === this.sk) return; this.sk = key;
    const L = window.LECTURES[li], sd = L.slides[idx], { g, t } = this.slide;
    g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = flash > 0 ? '#ffffff' : '#ecf5fc'; g.fillRect(0, 0, 640, 360);
    if (flash <= 0) {
      if (li === 2) { [['#ffd678', 620, 330, 60], ['#a0dcd2', 574, 340, 52], ['#fab4b4', 528, 350, 44]].forEach(([c, x, y, s]) => { g.fillStyle = c; g.fillRect(x - s, y - s, s * 2, s * 2); }); g.fillStyle = '#ffecaa'; g.fillRect(0, 8, 120, 24); }
      g.textBaseline = 'top'; g.textAlign = 'left'; g.fillStyle = '#244270'; g.fillRect(0, 0, 640, 8);
      g.font = '18px ZenKaku'; g.fillStyle = '#60748c'; g.fillText(`第${idx + 1}節`, 30, 24);
      g.font = 'bold 34px ZenKaku'; g.fillStyle = '#244270'; g.fillText(sd.title, 30, 50);
      g.fillStyle = '#82a0be'; g.fillRect(30, 104, 580, 2);
      g.font = '25px ZenKaku'; g.fillStyle = '#36303c'; sd.lines.slice(0, rev).forEach((l, i) => g.fillText(l, 28, 134 + i * 62));
      g.font = '15px ZenKaku'; g.fillStyle = '#78889c'; g.textAlign = li === 2 ? 'left' : 'right';
      g.fillText(`${L.subject}　${idx + 1} / ${N_SLIDES}`, li === 2 ? 30 : 612, 332); g.textAlign = 'left';
    }
    t.needsUpdate = true;
  }
  // aim は 2D版の座標(px)
  aimCam(x, y) { this.pcam.position.copy(this.home); this.pcam.lookAt((x - 560) / 100, 4.9 - (y - 44) / 100, 0); }
}

// ---- 手前のスマホと手(別の場面を重ねて描く)
class Phone {
  constructor() {
    const S = this.scene = new THREE.Scene(); S.add(new THREE.HemisphereLight(0xfff4e0, 0xc89a78, 2)); const d = new THREE.DirectionalLight(0xffe0b8, 1.6); d.position.set(300, 500, 600); S.add(d);
    this.cam = new THREE.OrthographicCamera(0, 1280, 720, 0, -800, 800);
    this.rt = new THREE.WebGLRenderTarget(840, 472, { type: THREE.HalfFloatType, samples: 4 });
    const G = this.g = grp(S, 1012, 0, 0);
    const pb = grp(G); pb.rotation.set(.05, -.06, 0);
    box(pb, 456, 280, 26, 0, 0, 0, 0x2a2830); box(pb, 460, 272, 18, 0, 0, 0, 0x55505c);
    this.sm = new THREE.ShaderMaterial({
      uniforms: { map: { value: this.rt.texture }, blur: { value: 0 }, dark: { value: 0 } },
      vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform sampler2D map;uniform float blur,dark;varying vec2 v;
        void main(){vec4 c=vec4(0.);for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++)c+=texture2D(map,v+vec2(float(i)*1.5,float(j))*blur*.0011);gl_FragColor=vec4(c.rgb/25.*(1.-dark),1.);
        #include <colorspace_fragment>
        }`
    });
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(424, 238), this.sm); scr.position.set(0, 8, 15); pb.add(scr);
    for (const [sx, sy] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const m = new THREE.MeshBasicMaterial({ color: 0xfaf6e2 }); box(pb, 24, 3, 2, sx * 190, 8 + sy * 104, 17, m); box(pb, 3, 24, 2, sx * 201, 8 + sy * 94, 17, m); }
    for (let i = 0; i < 6; i++) box(pb, 6, 6, 4, -166 + i * 11, -125, 13, 0x9a96a0);
    this.bars = [0, 1, 2, 3].map(i => box(pb, 10, 6 + i * 4, 4, 150 + i * 14, -131 + (6 + i * 4) / 2, 14, new THREE.MeshBasicMaterial({ color: 0x46444c })));
    // 右手: 裏から支える指と親指
    const rh = grp(G, 238, -60, 0); box(rh, 70, 250, 60, 34, -70, -30, 0x6f8fb0).position.y = -150; box(rh, 78, 130, 50, 26, -20, -20, C.skin);
    const th = box(rh, 84, 34, 34, -20, 24, 34, C.skin); th.rotation.z = -.15;
    // 左手: スピーカーを塞ぐ指
    const f = this.finger = grp(G, 0, -126, 40); box(f, 92, 40, 40, -46, 0, 0, C.skin); box(f, 74, 42, 42, -122, -2, 0, 0xe4b88e); box(f, 12, 20, 6, -8, 4, 20, 0xfbe2cc); box(f, 100, 78, 60, -196, -14, -4, C.skin); box(f, 190, 96, 70, -320, -22, -6, 0x6f8fb0);
    this.y = -400;
  }
  pose(g, t, flash) {
    this.g.visible = g.up > 0; this.g.position.y = 155 - (1 - g.up) ** 2 * 340;
    this.finger.position.x = -96 - (1 - g.cover) * 150 + Math.sin(t * 50) * 4 * g.tired;
    const n = Math.round((1 - g.cover) * 4);
    this.bars.forEach((b, i) => b.material.color.setHex(i < n ? (n > 1 ? 0xe04a3a : 0xf6a85c) : 0x46444c));
    this.sm.uniforms.blur.value = g.blur(); this.sm.uniforms.dark.value = Math.max(0, flash / .18);
  }
}

// 写真を1枚も撮らずに5科目合格したときの演出。ここだけはふざけない
const PRAISE = ['よう聞いておられた', '目が合いましたね', '余白、伝わりました', '待っていてくれて、\nどうも', '静かでした。\nとても'];
const END_LINES = [[11.2, 14.4, '……一度も、音がしなかった'], [22, 24.6, '資料は配りません'], [25.4, 28.8, '聞いてくれる人が、\nいなくなるので'], [30, 33, '……一冊だけ、\n作ってあります']];
const END_POS = [-3.6, -1.8, 1.8, 3.2, 0], END_ORDER = [0, 1, 2, 3, 4];
const ss = (t, a, b) => { const k = Math.max(0, Math.min(1, (t - a) / (b - a))); return k * k * (3 - 2 * k); };

class Ending {
  constructor() {
    const S = W.scene, D = this.desk = grp(S); D.visible = false;
    box(D, 5.2, .14, 1.7, .8, 2.3, 10.75, 0xc08a52); box(D, 5.2, .5, .1, .8, 2.0, 9.95, 0x9a6a3c);
    const B = this.book = grp(D, .8, 2.375, 10.72); box(B, 1.66, .07, .98, 0, .035, 0, 0xf4ead2); box(B, 1.68, .02, .05, 0, .08, -.475, 0x35507c);
    const page = () => { const x = canvasTex(1024, 576), m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .9), new THREE.MeshBasicMaterial({ map: x.t, side: THREE.DoubleSide })); return { ...x, m }; };
    this.cur = page(); this.cur.m.rotation.x = -Math.PI / 2; this.cur.m.position.y = .078; B.add(this.cur.m);
    this.flip = page(); const pv = this.pivot = grp(B, 0, .084, -.45); this.flip.m.rotation.x = -Math.PI / 2; this.flip.m.position.z = .45; pv.add(this.flip.m);
    // めくる時刻: はじめゆっくり、だんだん速く、最後にまたゆっくり
    this.times = []; let t = 38.2; for (let i = 0; i <= 50; i++) { this.times.push(t); t += i < 4 ? .5 - i * .07 : i > 45 ? .16 + (i - 45) * .08 : .15; } this.tEnd = t;
  }
  start() {
    this.t = 0; this.page = -1; this.bk = ''; this.steps = 0; this.mus = null; this.px = END_POS.map(() => -10.5); this.desk.visible = false; this.book.visible = false;
    W.students.forEach(s => { s.g.visible = false; }); W.screenG.visible = false; W.profs.forEach(p => { p.root.visible = false; p.by = p.hy = 1.57; p.tilt = 0; });
    W.sun.color.setHex(0xffb878); W.sun.intensity = 2.1; AU.quiet(); this.board(1, 0);
    this.drawPage(this.cur, -1); this.pivot.visible = false; go('end');
  }
  stop(sec = .6) {
    this.desk.visible = false; W.students.forEach(s => { s.g.visible = true; }); W.sun.color.setHex(0xffe2c0); W.sun.intensity = 1.7;
    W.profs.forEach(p => { p.root.position.z = 1.3; p.root.position.y = .25; }); this.music(0, sec);
  }
  music(v, sec = 2) {
    if (!AU.c || !AU.buf.piano) return;
    if (v > 0 && !this.mus) { const s = AU.c.createBufferSource(), g = AU.c.createGain(); s.buffer = AU.buf.piano; s.loop = true; g.gain.value = 0; s.connect(g).connect(AU.out); s.start(); this.mus = { s, g }; }
    if (this.mus) { this.mus.g.gain.setTargetAtTime(v, AU.c.currentTime, sec / 3); if (v <= 0) { this.mus.s.stop(AU.c.currentTime + sec * 2); this.mus = null; } }
  }
  board(a, b) {
    const k = a.toFixed(1) + b.toFixed(1); if (k === this.bk) return; this.bk = k;
    W.drawBoard([['資料は配り', 170, 52, 84, '#faf6e2'], ['ません', 590, 52, 84, `rgba(250,246,226,${a})`], ['ました', 590, 52, 84, `rgba(255,232,150,${b})`]]);
  }
  drawPage(p, i) {
    const g = p.g; g.setTransform(1, 0, 0, 1, 0, 0); g.textAlign = 'left'; g.textBaseline = 'top';
    if (i >= 0 && i < 50) { W.sk = ''; W.drawSlide(Math.floor(i / 10), i % 10, 4, 0); g.drawImage(W.slide.c, 0, 0, 1024, 576); }
    else {
      g.fillStyle = '#fbf4e2'; g.fillRect(0, 0, 1024, 576);
      if (i < 0) { g.fillStyle = '#35507c'; g.fillRect(0, 0, 1024, 26); g.font = '110px Kure'; g.fillStyle = '#36303c'; g.fillText('授業資料', 90, 90); g.font = '34px Kure'; LEC.forEach((L, n) => { g.fillStyle = '#5a5260'; g.fillText(L.subject, 96, 262 + n * 52); }); g.fillStyle = '#9a4a42'; g.fillText('一部のみ', 800, 500); }
      else {
        g.fillStyle = '#36303c'; g.font = '46px Kure'; g.fillText('聞いてくれて、ありがとう', 90, 70);
        const sig = [[110, 200, -.05], [560, 176, .04], [130, 326, .03], [590, 316, -.04], [350, 440, -.02]], col = ['#5f4a36', '#2f4a78', '#b04a3a', '#2a6f78', '#4a3450'];
        LEC.forEach((L, n) => { g.save(); g.translate(sig[n][0], sig[n][1]); g.rotate(sig[n][2]); g.fillStyle = col[n]; g.font = '58px Kure'; g.fillText(L.prof.split(' ')[0], 0, 0); g.font = '24px Kure'; g.fillText(L.subject, 8, 66); g.restore(); });
      }
    }
    p.t.needsUpdate = true;
  }
  update(dt) {
    const t = this.t += dt, cam = W.cam, near = t > 20 && t < 53.2;
    if (t >= 3 && t - dt < 3) AU.tone([[95, .18], [70, .25]], .3);
    if (t > 17.4 && t < 20 && t > 17.4 + this.steps * .56) { this.steps++; AU.tone([[82, .09]], .34); }
    if (t > 32 && t - dt <= 32) this.music(3, 1.2);
    // 先生
    W.profs.forEach((p, i) => {
      const go0 = 3.6 + END_ORDER[i] * .95; p.root.visible = near ? i === 4 : t > go0; if (!p.root.visible) return;
      let x = this.px[i], z = 1.0, y = .25, walk = 0, body = 0, head = 0;
      if (t < 20) {
        if (x < END_POS[i]) { x = Math.min(END_POS[i], x + dt * 2.7); walk = 1; body = head = 1.57; } this.px[i] = x;
        if (i === 4 && t > 15) { z = 1 + 3 * ss(t, 15, 18); y = z > 2.3 ? 0 : .25; walk = t < 18 ? 1 : 0; } else if (t > 15) head = (END_POS[4] - x) * .12;
      } else if (near) { x = .8; z = 8.1; y = .3; if (t > 33.5) head = 0; } else { x = END_POS[i]; this.px[i] = x; }
      const sp = END_LINES.some(([a, b], n) => i === 4 && t > a && t < b - .6);
      p.pose(dt, { x, body, head, talk: sp, walk, accuse: near && t > 31.2 && t < 34 ? 1 : 0, smile: t > 33 ? 1 : 0, nod: near ? 0 : .16 * ss(t, 60, 61) * (1 - ss(t, 62, 63)) });
      p.root.position.z = z; p.root.position.y += y - .25;
    });
    // 冊子
    this.desk.visible = near; this.book.visible = t > 31.4;
    const bs = ss(t, 31.4, 33.4); this.book.position.set(.8, 2.375 + (1 - bs) * .5, 10.72 - (1 - bs) * .9);
    let n = -1; while (n < 50 && t >= this.times[n + 1]) n++;
    if (n !== this.page) { for (let k = this.page + 1; k <= n; k++) if (k === n) { this.flip.g.setTransform(1, 0, 0, 1, 0, 0); this.flip.g.drawImage(this.cur.c, 0, 0); this.flip.t.needsUpdate = true; this.drawPage(this.cur, n); AU.tone([[420 + Math.random() * 120, .03]], .035); } this.page = n; }
    if (n >= 0) { const d = (n < 50 ? this.times[n + 1] : this.tEnd) - this.times[n], k = Math.min(1, (t - this.times[n]) / Math.min(d, .5)); this.pivot.visible = k < 1; this.pivot.rotation.x = -k * Math.PI * .98; }
    // カメラ
    if (!near) {
      const z = t < 20 ? 1 - .06 * ss(t, 8, 16) : 1 - .1 * ss(t, 54, 64); cam.fov = 32 * z; cam.position.copy(W.home); cam.lookAt(.8 - .6 * (1 - z) * 6, 2.45 + (t > 53 ? .2 : 0), 0);
    } else {
      const k = ss(t, 34, 37); cam.fov = 38 - 4 * k; cam.position.set(.8, 3.75 + .85 * k, 12.4 - .75 * k); cam.lookAt(.8, 2.95 - .52 * k, 8.2 + 2.52 * k);
    }
    cam.updateProjectionMatrix();
    if (t > 55) this.board(1 - ss(t, 55.5, 57.5), ss(t, 58, 60));
    // 文字と明暗
    const L = END_LINES.find(([a, b]) => t > a && t < b), es = $('endSay'); show(es, !!L); if (L && es.textContent !== L[2]) es.textContent = L[2];
    const bl = Math.max(1 - ss(t, .2, 3), ss(t, 17, 18.2) * (1 - ss(t, 20.2, 21.6))), wh = Math.max(ss(t, 51.6, 53.1) * (1 - ss(t, 53.3, 55)), ss(t, 65, 68)), f = $('endFade');
    f.style.background = wh > bl ? '#fff6e2' : '#0e0a10'; f.style.opacity = Math.max(bl, wh);
    if (t > 68.6) endDone();
  }
}

// 5科目すべて満点(秀)のときの演出「首席の表彰」。写真のことには触れず、満点をまっすぐ称える
const AW_LINES = [[2.6, 5.8, 4, '今年度、全科目満点は、\nただ一人です'], [6.3, 8.7, 0, 'よう励まれましたな'], [9.1, 11.3, 1, '文句なしの満点です'], [11.7, 14, 2, '余すところなく、\n全部正解でした'], [14.4, 16.6, 3, '待った甲斐がありました'], [17.2, 19.6, 4, '首席、おめでとう']];
const AW_POS = [-3.6, -1.8, 1.8, 3.2, 0];
class Award {
  constructor() {
    // 紙吹雪も箱
    const cols = [0xe0584a, 0xf2c14e, 0x4f9e8f, 0x4a72b0, 0xf4ead6, 0xd98aa0], r = rng(21); this.conf = grp(W.scene); this.conf.visible = false;
    this.bits = [...Array(150)].map((_, i) => { const m = box(this.conf, .13, .02, .09, 0, 0, 0, cols[i % 6], { cast: false }); return { m, x: (r() - .5) * 13 + .6, z: -.2 + r() * 8.5, d: r() * 5, v: .9 + r() * .7, s: r() * 6, w: 1 + r() * 4 }; });
  }
  start() {
    this.t = 0; this.bk = ''; W.screenG.visible = false; W.profs.forEach(p => { p.root.visible = true; p.by = p.hy = 0; p.tilt = 0; }); W.students.forEach(s => { s.yaw = s.turn = 0; });
    this.conf.visible = false; W.sun.color.setHex(0xffe2c0); AU.quiet(); this.board(false); $('endSay').style.left = '640px'; show($('cert'), false); go('end');
  }
  stop() {
    this.conf.visible = false; show($('cert'), false); W.students.forEach(s => { s.turn = 0; s.up.rotation.y = 0; s.clap(0); }); W.profs.forEach(p => { p.root.position.z = 1.3; p.arms.forEach(a => { a.rotation.z = 0; }); });
    $('endSay').style.left = '640px';
  }
  board(b) { if (this.bk === b) return; this.bk = b; W.drawBoard(b ? [['首席', 400, 36, 104, '#ffe896']] : [['成績優秀者　発表', 236, 60, 66, '#faf6e2']]); }
  update(dt) {
    const t0 = this.t, t = this.t += dt, cam = W.cam, hit = x => t0 < x && t >= x, big = t > 19.4;
    this.board(big);
    if (hit(.4)) AU.play('bell', .3);
    if (hit(19.4)) { AU.tone([[523, .16], [659, .16], [784, .16], [1047, .7]], .22); AU.tone([[392, .16], [523, .16], [659, .16], [784, .7]], .14); }
    for (const x of [19.7, 21.6, 23.5, 25.4]) if (hit(x)) AU.clap(2.2, .3);
    W.profs.forEach((p, i) => {
      const L = AW_LINES.find(([a, b, k]) => k === i && t > a && t < b), x = AW_POS[i];
      p.pose(dt, { x, body: 0, head: L || big ? Math.atan2(W.home.x - x, W.home.z - 1) : 0, talk: !!L && t < L[1] - .5, smile: big || L ? 1 : 0, clap: big && t < 28 ? 1 : 0, nod: L ? .1 * Math.max(0, Math.sin((t - L[0]) * 4)) * (t - L[0] < .8 ? 1 : 0) : 0 }); p.root.position.z = 1;
    });
    const tr = ss(t, 19.8, 20.9);
    W.students.forEach((s, n) => { s.nap = s.kind === 'nap' && t < 18; s.pose(dt, G.t, { still: !big }); const k = ss(t, 19.6 + (n % 5) * .12, 20.7 + (n % 5) * .12); s.up.rotation.y = (s.g.position.x > .8 ? -1 : 1) * 2.75 * k; s.clap(big && t < 28 ? k : 0, G.t * 15 + s.ph); });
    this.conf.visible = t > 19.5;
    if (t > 19.5) for (const b of this.bits) { const u = t - 19.5 - b.d * .55; b.m.visible = u > 0; if (u > 0) { const y = 6.4 - u * b.v; b.m.position.set(b.x + Math.sin(u * 2 + b.s) * .3, Math.max(.3, y), b.z); if (y > .3) b.m.rotation.set(u * b.w, b.s, u * b.w * .7); } }
    const z = ss(t, 16.8, 19.2) * (1 - ss(t, 19.3, 20.6)); cam.fov = 32 - 12 * z - 1.2 * ss(t, 21, 28); cam.position.copy(W.home); cam.lookAt(.8 - .75 * z, 2.45 + .4 * z, 0); cam.updateProjectionMatrix();
    const L = AW_LINES.find(([a, b]) => t > a && t < b), es = $('endSay'); show(es, !!L);
    if (L) { if (es.textContent !== L[3]) es.textContent = L[3]; V3.set(AW_POS[L[2]], 2, 1).project(cam); const w = es.offsetWidth / 2 + 20; es.style.left = Math.max(w, Math.min(1280 - w, (V3.x + 1) * 640)) + 'px'; }
    const c = $('cert'); show(c, t > 23.4); if (t > 23.4) { const k = ss(t, 23.4, 24.4); c.style.opacity = k; c.style.transform = `translate(-50%,${(1 - k) * 60}px) rotate(-1.2deg)`; }
    const f = $('endFade'), bl = 1 - ss(t, .1, 1.8), wh = ss(t, 31, 32.6); f.style.background = wh > bl ? '#fff6e2' : '#0e0a10'; f.style.opacity = Math.max(bl, wh);
    if (t > 32.9) endDone();
  }
}

// 画面・音・入力
const $ = id => document.getElementById(id), LEC = window.LECTURES, stage = $('stage');
const KEY = 'shiryou_haran_grades', EXAM_T = 60;

// ---- 音
const AU = {
  c: null, buf: {}, mute: false, vol: 1, amb: {},
  init() {
    if (this.c) { if (this.c.state !== 'running') this.c.resume(); return; }
    try {
      this.c = new AudioContext(); this.out = this.c.createGain(); this.out.gain.value = this.mute ? 0 : 1; this.out.connect(this.c.destination);
      for (const n in window.ASSETS) (window.WEB ? fetch(window.ASSETS[n]).then(r => r.arrayBuffer()) : Promise.resolve(Uint8Array.from(atob(window.ASSETS[n]), c => c.charCodeAt(0)).buffer)).then(d => this.c.decodeAudioData(d)).then(b => { this.buf[n.split('.')[0]] = b; }).catch(() => {});
    } catch (e) { this.c = null; }
  },
  play(n, v = 1) {
    if (!this.c || !this.buf[n]) return;
    const s = this.c.createBufferSource(), g = this.c.createGain(); s.buffer = this.buf[n]; g.gain.value = v; s.connect(g).connect(this.out); s.start();
  },
  tone(parts, v = .2) {
    if (!this.c) return; let t = this.c.currentTime;
    for (const [f, d] of parts) { const o = this.c.createOscillator(), g = this.c.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(this.out); o.start(t); o.stop(t + d); t += d; }
  },
  tick() { this.tone([[900, .05]], .15); }, good() { this.tone([[660, .1], [880, .25]], .25); }, bad() { this.tone([[220, .15], [165, .4]], .3); }, flip() { this.tone([[300, .04], [240, .05]], .14); },
  clap(sec, v) {
    if (!this.c) return; const n = Math.floor(this.c.sampleRate * sec), b = this.c.createBuffer(1, n, this.c.sampleRate), d = b.getChannelData(0);
    for (let k = 0; k < sec * 95; k++) { const at = Math.floor(Math.random() * n), l = 300 + Math.random() * 500, a = .25 + Math.random() * .75; for (let i = 0; i < l && at + i < n; i++) d[at + i] += (Math.random() * 2 - 1) * a * Math.exp(-i / (l * .22)) * .35; }
    const s = this.c.createBufferSource(), g = this.c.createGain(), f = this.c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1500; f.Q.value = .6; s.buffer = b; g.gain.value = v; s.connect(f).connect(g).connect(this.out); s.start();
  },
  loop(n, v) {
    if (!this.c || !this.buf[n]) return; let a = this.amb[n];
    if (v > 0 && !a) { a = this.amb[n] = { s: this.c.createBufferSource(), g: this.c.createGain() }; a.s.buffer = this.buf[n]; a.s.loop = true; a.g.gain.value = 0; a.s.connect(a.g).connect(this.out); a.s.start(); }
    if (a) { if (v <= 0 && n === 'heart') { a.s.stop(); delete this.amb[n]; } else a.g.gain.setTargetAtTime(v, this.c.currentTime, .05); }
  },
  quiet() { this.loop('murmur', 0); this.loop('heart', 0); },
  setMute(m) { this.mute = m; if (this.c) this.out.gain.value = m ? 0 : 1; }
};

// ---- 描画
const W = new World(), P = new Phone();
const R = new THREE.WebGLRenderer({ canvas: $('gl'), antialias: true });
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.autoClear = false; R.shadowMap.autoUpdate = false;   // 影は1コマに1回だけ描く
let scale = 1;
const touchOn = () => document.documentElement.classList.contains('touch');
function fit() {
  // スマホの授業中は、左右に親指のボタンの場所をあける
  const T = touchOn(); scale = Math.min((innerWidth - (T && stage.dataset.sc === 'lesson' ? 120 : 0)) / 1280, innerHeight / 720);
  stage.style.transform = `translate(${(innerWidth - 1280 * scale) / 2}px,${(innerHeight - 720 * scale) / 2}px) scale(${scale})`;
  R.setPixelRatio(Math.min(T ? 1.25 : 2, Math.max(1, scale * (devicePixelRatio || 1)))); R.setSize(1280, 720, false);
}
addEventListener('resize', fit); fit();

const G = { sc: 'load', t: 0, st: 0, li: 0, grades: [], focus: 0, kbd: false, g: null, photos: [], aim: [560, 226], aimTo: [560, 226], flash: 0, shake: 0, snapT: 0, vt: 0, endT: 0, shoot: false, hold: false, tHold: false, tCover: false, held: new Set() };
try { const a = JSON.parse(localStorage.getItem(KEY) || '[]'); if (Array.isArray(a)) G.grades = a.filter(x => ['秀', '優', '可', '不可'].includes(x)).slice(0, 5); } catch (e) {}
// zero: その日、写真0枚で合格したか。clear: 5科目すべて0枚で終えたことがあるか
G.zero = []; G.clear = false;
// 前の席の学生: 怒り・退場した回数・ぶらした枚数(学期の間、日をまたいで残る)
const newRival = () => ({ rage: 0, outs: 0, spoil: 0 }); G.rs = newRival();
try { const r = JSON.parse(localStorage.getItem(KEY + '_rival') || 'null'); if (r) for (const k of ['rage', 'outs', 'spoil']) if (Number.isFinite(r[k]) && r[k] >= 0) G.rs[k] = r[k]; G.rs.rage = Math.min(99, G.rs.rage); } catch (e) {}
const saveRival = () => { try { localStorage.setItem(KEY + '_rival', JSON.stringify(G.rs)); } catch (e) {} };
try { const z = JSON.parse(localStorage.getItem(KEY + '_zero') || '{}'); if (Array.isArray(z.z)) G.zero = z.z.slice(0, 5).map(x => x === true); G.clear = z.clear === true; } catch (e) {}
const allZero = () => G.grades.length === 5 && G.zero.length === 5 && G.zero.every(x => x);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(G.grades)); localStorage.setItem(KEY + '_zero', JSON.stringify({ z: G.zero, clear: G.clear })); } catch (e) {} };
const allTop = () => G.grades.length === 5 && G.grades.every(x => x === '秀');
let END = new Ending(); const E_ZERO = END, E_TOP = new Award();
// 写真0枚の演出が優先。満点なら首席の表彰
function startEnd(e) { E_ZERO.stop(); E_TOP.stop(); END = e; W.resetRival(); $('endSay').style.left = '640px'; e.start(); }
G.top = false; try { G.top = localStorage.getItem(KEY + '_top') === '1'; } catch (e) {}
// 確認用(preview.htm → #end): 記録を変えずに演出だけ見る
G.keep = null;
function previewEnd(zero) { G.keep = [G.grades, G.zero]; G.grades = Array(5).fill('秀'); G.zero = Array(5).fill(zero); startEnd(zero ? E_ZERO : E_TOP); }
function previewOff() { if (G.keep) { [G.grades, G.zero] = G.keep; G.keep = null; } }
function endDone() { if (!G.keep) { if (END === E_ZERO) G.clear = true; else { G.top = true; try { localStorage.setItem(KEY + '_top', '1'); } catch (e) {} } save(); } END.stop(4); final(); }
function go(sc) { G.sc = sc; G.st = 0; stage.dataset.sc = sc; if (touchOn()) { padRelease(); fit(); } }

// ---- 題名
function notes() {
  const n = G.grades.length, a = [];
  if (n > 0 && n < 5) a.push(['履修登録', 'つづきから', `${LEC[n].day}曜　${LEC[n].subject}`, 'cont']);
  if (location.hash === '#end' && !window.WEB) a.push(['演出を見る', '写真0枚の演出', '資料を、配ります', 'peek'], ['演出を見る', '満点の演出', '首席の表彰', 'peek2']);
  if (allZero() || allTop()) a.push(allZero() ? ['教室', '授業のあと', '夕方', 'end'] : ['教室', '成績優秀者の発表', '首席', 'end']);
  a.push(['教務課', '新学期をはじめる', '月曜　' + LEC[0].subject, 'new'], ['メモ', '遊び方', '撮る前に読む', 'help'], ['サウンド', AU.mute ? '音を出す' : '音を消す', 'ゲームの音のこと', 'mute']);
  return a.slice(0, 4);
}
function drawNotes() {
  $('date').textContent = `${LEC[Math.min(G.grades.length, 4)].day}曜日　授業まで 1分`;
  const a = notes(); G.focus = Math.min(G.focus, a.length - 1); $('notes').replaceChildren(...a.map((x, i) => {
    const b = document.createElement('button'); b.className = 'note' + (G.kbd && i === G.focus ? ' on' : ''); b.style.top = 206 + i * 92 + 'px'; b.tabIndex = -1;
    const s = document.createElement('small'), t = document.createElement('b'); s.textContent = x[0]; t.textContent = x[1]; b.append(s, t, x[2]); b.onclick = () => pickNote(x[3]); return b;
  }));
}
function pickNote(a) {
  AU.init(); AU.tick();
  if (a === 'mute') { AU.setMute(!AU.mute); drawNotes(); } else if (a === 'help') go('help');
  else if (a === 'peek' || a === 'peek2') previewEnd(a === 'peek');
  else if (a === 'end') startEnd(allZero() ? E_ZERO : E_TOP);
  else { if (a === 'new') { G.grades = []; G.zero = []; G.rs = newRival(); saveRival(); } startDay(); }
}
function toTitle() {
  previewOff(); W.resetRival(); AU.quiet(); E_ZERO.stop(); E_TOP.stop(); $('endFade').style.opacity = 0; go('title'); W.screenG.visible = false; W.useProf(4); W.prof.by = W.prof.hy = 0;
  W.drawBoard([['資料は', 40, 24, 92, '#faf6e2'], [G.clear ? '配りました' : '配りません', 60, 150, 94, '#faf6e2'], [G.clear ? '一枚も、撮らなかった人へ' : '五科目分の、静かな攻防', 50, 320, 32, '#f2d890']], [66, 274, 552, 264]);
  drawNotes();
}
// ---- 遊び方
// 文は touch.js の CARDS と TIPS(キーボード用とスマホ用)
// ---- 授業前
function startDay() {
  W.resetRival();
  if (G.grades.length >= 5) { G.grades = []; G.zero = []; G.rs = newRival(); }
  G.li = G.grades.length; const L = LEC[G.li], tag = L.tag.split('\n'); go('intro'); W.screenG.visible = false; W.useProf(G.li); W.prof.by = W.prof.hy = 0;
  W.drawBoard([[L.day + '曜　1限', 40, 24, 34, '#f2d890'], [L.subject, 38, 74, 58, '#faf6e2'], [L.prof, 40, 168, 38, '#faf6e2'], ...tag.map((t, i) => [t, 40, 250 + i * 46, 31, '#d8ecd8'])]);
}
function beginLesson() {
  W.resetRival(); AU.init(); Object.assign(G, { rv: new Rival(G.rs), poke: 9, pokeHint: 0, g: new Lesson(LEC[G.li]), photos: [], aim: [560, 226], aimTo: [560, 226], flash: 0, shake: 0, snapT: 0, endT: 0, shoot: false, outT: 0 });
  W.sk = ''; W.screenG.visible = true; W.drawBoard(); go('lesson'); AU.play('bell', .4);
}
function stepLesson(dt, hold, cover, shoot) {
  const g = G.g, rv = G.rv; G.poke += dt / .28;
  rv.update(dt, g);
  // スマホを下ろしているときの決定は、前の席をつつく
  if (shoot && g.up === 0 && !hold && rv.poke(g)) { G.poke = 0; AU.tone([[180, .05]], .22); }
  for (const e of rv.ev) {
    if (e === 'hit') AU.tone([[520, .05], [390, .09]], .16); else if (e === 'shot') AU.play('shutter_muffled', .35);
    else if (e === 'riot') { G.shake = .4; AU.bad(); } else if (e === 'leave') AU.play('chair', .7);
    saveRival();
  }
  for (const [e, v] of g.update(dt, hold, cover, shoot)) {
    if (e === 'photo') { takePhoto(v); G.flash = .18; }
    else if (e === 'shutter') { if (v > .02) { AU.play('shutter', Math.max(.12, v)); $('snap').textContent = v > .5 ? 'カシャッ' : 'カシャ'; G.snapT = .7; } else AU.play('shutter_muffled', .5); }
    else if (e === 'noise') AU.play(v, .9);
    else if (e === 'slide') AU.flip();
    else if (e === 'heard') G.shake = .25;
    else if (e === 'nap') G.napScold = 2.2;
    else if (e === 'out') { G.shake = .4; AU.bad(); }
  }
  for (const k of ['flash', 'shake', 'snapT', 'napScold']) G[k] = Math.max(0, (G[k] || 0) - dt);
  const quiet = g.alarm || g.over === 'out';
  AU.loop('murmur', quiet ? 0 : .14); AU.loop('heart', quiet ? .9 : 0);
  G.vt -= dt;
  if (G.vt <= 0 && !g.over && ['away', 'face', 'grumble', 'scold'].includes(g.mode)) { G.vt = .16 + Math.random() * .14; AU.tone([[LEC[G.li].voice * (.9 + Math.random() * .3), .09]], .07); }
  if (g.over) {
    G.endT += dt;
    if (G.endT > (g.over === 'out' ? 4.4 : 1.7)) { AU.quiet(); if (g.over === 'out') finish(0, 'out'); else { AU.play('bell', .4); beginExam(); } }
  }
}
function viewAim() {
  const g = G.g, k = 2 + 10 * g.tired + 10 * Math.max(0, 1 - g.settle / .3), t = G.t;
  W.aimCam(G.aim[0] + (Math.sin(t * 9) * .5 + Math.sin(t * 23) * .4) * k, G.aim[1] + Math.cos(t * 11) * k * .5);
}
function blurCanvas(src, r) {
  const c = document.createElement('canvas'); c.width = 1140; c.height = 642; const x = c.getContext('2d');
  if (r < .8) { x.drawImage(src, 0, 0, 1140, 642); return c; }
  const k = 1 + r * .55, s = document.createElement('canvas'); s.width = Math.max(1, Math.round(760 / k)); s.height = Math.max(1, Math.round(428 / k));
  const y = s.getContext('2d'); y.imageSmoothingQuality = 'high'; y.drawImage(src, 0, 0, s.width, s.height);
  x.imageSmoothingQuality = 'high'; x.drawImage(s, 0, 0, 1140, 642); x.globalAlpha = .47; x.drawImage(s, r * 1.8, r * .6, 1140, 642); return c;
}
function takePhoto(v) {
  // 3Dの画面を、スマホのカメラで描いてそのまま切り取る
  pose(0); viewAim(); W.drawSlide(G.li, v.idx, v.rev); R.setRenderTarget(null); R.clear(); R.render(W.scene, W.pcam);
  G.photos.push({ im: blurCanvas(R.domElement, v.blur), idx: v.idx });
}
// ---- 人の動き
function pose(dt) {
  const t = G.t, p = W.prof;
  if (G.sc === 'lesson' && G.g) {
    const g = G.g, m = g.mode, x = (g.px - 560) / 100;
    let body = Math.PI, head = Math.PI, stare = 0;
    if (m === 'away' || m === 'grumble') { body = Math.PI + (g.moving ? -g.moving * .7 : 0); head = body; }
    if (m === 'tell' || m === 'tell2') { head = 1.5; body = 2.5; }
    if (m === 'freeze') { head = g.modeT < .22 ? 2 : Math.PI; }
    if (m === 'face') { body = .25; head = Math.sin(t * 1.5) * .35; }
    if (m === 'riot') { body = 0; head = Math.atan2(W.rival.g.position.x - x, 5.9); stare = G.rv.riotT > 4.6 && G.rv.riotT < 12.4 ? 1 : 0; }
    if (['watch', 'scold', 'double'].includes(m)) { body = .1; head = m === 'watch' && !g.over ? Math.sin((t - 0) * 1.8) * .3 : 0; stare = 1; }
    if (g.over === 'out') { body = head = Math.atan2(W.home.x - x, W.home.z - 1.3); stare = 1; }
    const calm = g.up === 0 && !g.alarm && !g.over, key = calm && g.lineKind === 'key' && g.lineT > 0, u = 2.4 - g.lineT;
    const nod = key && u > .4 && u < 1.6 ? .075 * Math.abs(Math.sin((u - .4) * 5.2)) : 0;
    const tap = calm && g.slideT > 2.2 && g.slideT < 3 && /[0-9]/.test(g.L.slides[g.idx].lines.join('')) ? .2 * Math.sin((g.slideT - 2.2) / .8 * Math.PI) : 0;
    if (m === 'face' && calm && !G.photos.length && g.modeT < .9) head = Math.atan2(W.home.x - x, W.home.z - 1.3);
    const talk = !g.over ? (g.lineT > 0 || ((m === 'away' || m === 'face') && Math.sin(t * 3) > -.6)) && m !== 'freeze' && m !== 'watch' : g.over === 'out' && G.endT < 2.2;
    p.pose(dt, { x, body, head, stare, talk, walk: g.moving || 0, nod, tap, point: m === 'away' && !g.moving && Math.sin(t * .9) > .1 ? 1 : 0, accuse: g.over === 'out' || m === 'scold' || (m === 'riot' && G.rv.riotT > 7.8 && G.rv.riotT < 10.4) ? 1 : 0 });
    const warn = g.noise && g.noise.warn > 0, ns = g.noise && g.noise.k === 'chair' ? W.noisy2 : W.noisy;
    for (const s of W.students) s.pose(dt, t, { look: g.over === 'out' && G.endT > .15 || (s.row === 1 && g.mode === 'freeze' && (s.i === 3)), warn: (warn || g.noise) && s === ns, still: g.alarm, note: key && u > .5 && (s.i + s.row) % 3 === 0 });
    W.poseRival(G.rv, t, dt, G.poke);
    W.students.forEach(s => { if (s.kind === 'nap') s.nap = !(G.napScold > 0) && g.over !== 'out'; });
    const z = g.over === 'out' ? Math.min(1, Math.max(0, (G.endT - 1.1) / 1.4)) : 0, k = z * z * (3 - 2 * z);
    W.cam.fov = 32 - 17 * k; W.cam.position.copy(W.home); W.cam.lookAt(.8 + (x - .8) * k, 2.45 + .35 * k, 0); W.cam.updateProjectionMatrix();
    if (G.shake > 0) { W.cam.rotation.x += (Math.random() - .5) * .01; W.cam.rotation.y += (Math.random() - .5) * .012; }
  } else if (p) {
    const ti = G.sc === 'title';
    p.pose(dt, { x: ti ? 1.72 : 4, body: 0, head: ti ? Math.sin(t * .5) * .15 : -.1, stare: ti && !G.clear ? 1 : 0, smile: ti && G.clear ? 1 : 0, talk: G.sc === 'intro' && G.st < 2.6 });
    for (const s of W.students) s.pose(dt, t, {});
    W.cam.fov = 32; W.cam.position.copy(W.home); W.cam.lookAt(W.look); W.cam.updateProjectionMatrix();
  }
}
const V3 = new THREE.Vector3();
function at(el, x, y, z) { V3.set(x, y, z).project(W.cam); el.style.left = (V3.x + 1) * 640 + 'px'; el.style.top = (1 - V3.y) * 360 + 'px'; }
const show = (el, b) => { const d = b ? 'block' : 'none'; if (el.style.display !== d) el.style.display = d; };
function hud() {
  const g = G.g, x = (g.px - 560) / 100;
  $('cnt').textContent = `${g.idx + 1} / ${N_SLIDES} 枚目　写真 ${G.photos.length}`;
  const b = $('susBar').firstChild; b.style.width = g.sus + '%'; b.style.background = g.sus >= 70 ? '#ce4234' : '#f6a85c';
  show($('lastW'), g.finalSaid); show($('guide'), g.t < 6 && G.li === 0 && !G.photos.length); show($('endB'), g.over === 'end');
  const sy = $('say'), on = g.lineT > 0 || g.over === 'out'; show(sy, on && g.over !== 'end');
  if (on) {
    if (sy.textContent !== g.line) sy.textContent = g.line;
    sy.className = g.lineKind; const w = sy.offsetWidth / 2 + 16;
    const base = g.over === 'out' ? 640 : (V3.set(x, 2, 1.3).project(W.cam).x + 1) * 640; sy.style.left = Math.max(w, Math.min((g.over === 'out' ? 1280 : 750) - w, base)) + 'px';
  }
  show($('dots'), g.mode === 'freeze'); if (g.mode === 'freeze') at($('dots'), x, 4.1, 1.3);
  const nb = $('nb'), n = g.noise; show(nb, !!n && !g.over);
  if (n) { const s = n.k === 'chair' ? W.noisy2 : W.noisy; nb.textContent = n.warn > 0 ? (n.k === 'chair' ? 'よいしょ……' : 'すうっ……') : (n.k === 'chair' ? 'ギギッ' : 'ゴホッ'); at(nb, s.g.position.x, s.y + 2.35, s.g.position.z); }
  const rv = G.rv, rs = $('rv'), on2 = rv.sayT > 0 && rv.say && !g.over; show(rs, on2); if (on2) { rs.textContent = rv.say; rs.style.color = rv.mode === 'riot' || rv.s.rage > 70 ? '#ce4234' : ''; at(rs, W.rival.g.position.x, 2.75 + (rv.mode === 'riot' ? .5 : 0), 7.2); }
  show($('rageC'), G.rs.rage > 0 && rv.mode !== 'gone'); const rb = $('rageBar').firstChild; rb.style.width = G.rs.rage + '%'; rb.style.background = G.rs.rage >= 70 ? '#ce4234' : '#f6a85c';
  if (rv.mode === 'aim' && G.li === 0 && !G.rs.spoil && G.pokeHint < 2) G.pokeHint += 1 / 60; show($('pokeG'), rv.mode === 'aim' && g.up === 0 && G.pokeHint > 0 && G.pokeHint < 2 && !G.rs.spoil && !g.over);
  show($('snap'), G.snapT > 0 && g.over !== 'out'); show($('mute0'), g.up >= 1 && g.cover > .99 && !g.over);
  $('hush').style.opacity = g.alarm || g.over === 'out' ? .2 + .1 * Math.abs(Math.sin(G.t * 5)) : 0;
}
function render() {
  R.setRenderTarget(null); R.shadowMap.needsUpdate = true;
  if (['help', 'exam', 'result', 'final'].includes(G.sc)) return;
  if (G.sc === 'end') { R.clear(); R.render(W.scene, W.cam); return; }
  const g = G.sc === 'lesson' ? G.g : null, ph = g && g.up > 0 && g.over !== 'out';
  if (g) W.drawSlide(G.li, g.idx, g.revealed(), g.slideT < .1 ? 1 : 0);
  if (ph) { viewAim(); R.setRenderTarget(P.rt); R.clear(); R.render(W.scene, W.pcam); R.setRenderTarget(null); }
  R.clear(); R.render(W.scene, W.cam);
  if (ph) { P.pose(g, G.t, G.flash); R.clearDepth(); const bg = P.scene.background; R.render(P.scene, P.cam); P.scene.background = bg; }
  if (g) hud();
}
// ---- 試験
function beginExam() {
  G.exam = makeExam(LEC[G.li], G.g.keys); G.ans = Array(5).fill(null); G.qi = G.ph = 0; G.exT = EXAM_T; G.exGo = false;
  $('cvS').textContent = LEC[G.li].subject; $('cvP').textContent = `撮れた写真　${G.photos.length}枚`; $('examName').textContent = LEC[G.li].subject + '　期末試験';
  show($('coverBg'), true); go('exam');
}
function drawExam() {
  const n = G.photos.length, cv = document.querySelector('#photoBox canvas'); show($('none'), !n); cv.style.display = n ? 'block' : 'none';
  if (n) cv.getContext('2d').drawImage(G.photos[G.ph].im, 0, 0);
  const f = Math.max(0, Math.min(G.ph - 3, n - 7));
  $('ths').replaceChildren(...G.photos.slice(f, f + 7).map((p, i) => { const c = document.createElement('canvas'); c.width = 204; c.height = 116; c.className = 'th' + (f + i === G.ph ? ' on' : ''); c.style.left = 30 + i * 109 + 'px'; c.getContext('2d').drawImage(p.im, 0, 0, 204, 116); c.onclick = () => { G.ph = f + i; drawExam(); }; return c; }));
  $('phN').textContent = n ? `写真　${G.ph + 1} / ${n}` : '';
  $('nos').replaceChildren(...G.exam.map((_, i) => { const d = document.createElement('div'); d.className = 'no' + (G.ans[i] !== null ? ' done' : '') + (i === G.qi ? ' on' : ''); d.style.left = 22 + i * 46 + 'px'; d.textContent = i + 1; d.onclick = () => { G.qi = i; drawExam(); }; return d; }));
  const q = G.exam[G.qi]; $('qn').textContent = `問${G.qi + 1}`; $('q').textContent = q.q;
  $('chs').replaceChildren(...q.choices.map((c, i) => { const d = document.createElement('div'); d.className = 'ch' + (G.ans[G.qi] === i ? ' on' : ''); d.style.top = 222 + i * 74 + 'px'; d.textContent = '①②③④'[i] + '　' + c; d.onclick = () => answer(i); return d; }));
  $('nextQ').textContent = G.qi < 4 ? '次の問題へ' : '最初の問題へ';
}
function answer(i) { G.ans[G.qi] = i; AU.tick(); drawExam(); }
function startExam() { G.exGo = true; show($('coverBg'), false); AU.tick(); drawExam(); }
function nextQ(d = 1) { G.qi = (G.qi + d + 5) % 5; drawExam(); }
function movePh(d) { if (G.photos.length) { G.ph = Math.max(0, Math.min(G.photos.length - 1, G.ph + d)); drawExam(); } }
const endExam = () => { if (G.sc === 'exam' && G.exGo) finish(G.exam.filter((q, i) => q.ans === G.ans[i]).length, 'exam'); };
// ---- 結果
function finish(n, how) {
  G.resN = n; G.resHow = how; const gr = how === 'exam' ? gradeOf(n) : '不可'; G.zero[G.grades.length] = how === 'exam' && gr !== '不可' && !G.photos.length; for (let i = 0; i < G.grades.length; i++) G.zero[i] = G.zero[i] === true; G.grades.push(gr); save(); AU.quiet(); gr === '不可' ? AU.bad() : AU.good();
  const L = LEC[G.li]; let h = `<div class="abs hand" style="left:50px;top:22px;font-size:42px">${L.subject}</div>`;
  if (how === 'out') h += `<div class="abs hand" style="left:170px;top:150px;font-size:120px;color:#ce4234">退場</div><div class="abs" style="left:110px;top:340px;font-size:26px;line-height:1.6">授業の途中で退場となったため、\n試験は受けられませんでした</div>`;
  else G.exam.forEach((q, i) => {
    const y = 100 + i * 88, ok = q.ans === G.ans[i];
    h += `<div class="abs hand" style="left:46px;top:${y}px;font-size:52px;color:${ok ? '#ce4234' : '#244270'}">${ok ? '○' : '×'}</div><div class="abs" style="left:120px;top:${y + 6}px;font-size:18px">${q.q}</div><div class="abs" style="left:440px;top:${y + 6}px;font-size:19px;font-weight:bold;color:#ce4234">正解　${q.choices[q.ans]}</div>` + (ok ? '' : `<div class="abs" style="left:440px;top:${y + 33}px;font-size:18px;color:#6e6464">解答　${G.ans[i] === null ? '無回答' : q.choices[G.ans[i]]}</div>`);
  });
  h += `<div class="stamp" style="left:790px;top:140px;width:210px;height:210px;font-size:${gr.length > 1 ? 80 : 120}px;padding-top:${gr.length > 1 ? 44 : 18}px">${gr}</div>` + (how === 'exam' ? `<div class="abs" style="left:790px;top:400px;width:210px;text-align:center;font-size:27px;font-weight:bold">${n} / 5 問正解</div>` : '');
  if (G.zero[G.li]) h += `<div class="abs hand" style="left:745px;top:458px;width:280px;text-align:center;font-size:29px;color:#244270;transform:rotate(-3deg)">${PRAISE[G.li]}</div>`;
  $('rp').innerHTML = h; $('rp').className = ''; void $('rp').offsetWidth; $('rp').className = 'pop';
  $('nextDay').textContent = G.grades.length < 5 ? '次の日へ' : '成績表を見る'; go('result');
}
function nextDay() { if (G.grades.length < 5) startDay(); else if (allZero()) startEnd(E_ZERO); else if (allTop()) startEnd(E_TOP); else final(); }
function final() {
  const ok = G.grades.filter(g => g !== '不可').length;
  let h = '<div class="abs hand" style="left:0;right:0;top:34px;text-align:center;font-size:52px">成績通知書</div>';
  LEC.forEach((L, i) => { const y = 116 + i * 62, g = G.grades[i]; h += `<div class="abs hand" style="left:70px;top:${y}px;font-size:30px;color:#244270">${L.day}</div><div class="abs hand" style="left:130px;top:${y}px;font-size:32px">${L.subject}</div><div class="abs hand" style="right:70px;top:${y - 2}px;font-size:36px;color:${g === '不可' ? '#244270' : '#ce4234'}">${g}</div><div class="abs" style="left:60px;right:60px;top:${y + 50}px;height:2px;background:#d2c4aa"></div>`; });
  h += `<div class="abs hand" style="left:70px;top:452px;font-size:28px">${ok === 5 ? (allZero() ? '全科目合格。\n写真は、一枚もない' : allTop() ? '全科目満点。\n首席での進級' : '全科目合格。\nノートは一冊も使わなかった') : ok >= 3 ? '来年も、\n資料は配られない' : '同じ授業を、\n来年もう一度'}</div><div class="stamp" style="left:510px;top:440px;width:260px;height:110px;font-size:72px">${ok >= 3 ? '進級' : '留年'}</div>`;
  if (G.rs.spoil) h += `<div class="abs" style="left:70px;top:528px;font-size:16px;color:#8a7a68">前の席の写真をぶらした数　${G.rs.spoil}枚${G.rs.outs ? `　　退場　${G.rs.outs}回` : ''}</div>`;
  $('fp').innerHTML = h; $('fp').className = 'pop'; go('final');
}
// ---- X で共有(投稿画面を開くだけ。送るのは本人)
const postX = text => window.open(`https://x.com/intent/post?text=${encodeURIComponent(text + '\n#CrabClub #資料は配りません')}&url=${encodeURIComponent('https://crabclub-games.github.io/shiryou/')}`, '_blank', 'noopener');
function shareText() {
  const L = LEC[G.li], ng = G.grades.filter(x => x === '不可').length;
  if (G.sc !== 'final') return `${L.day}曜の「${L.subject}」\n` + (G.resHow === 'out' ? 'スライドを撮ろうとして、退場になりました' : `試験は${G.resN}/5問正解で「${gradeOf(G.resN)}」` + (G.resN === 5 ? '\n資料がなくても、なんとかなりました' : gradeOf(G.resN) === '不可' ? '\n資料さえ、配ってくれれば' : ''));
  // 結末ごとの文。写真0枚の結末は、条件も中身も明かさない(気づいた人だけの楽しみ)
  const s = allZero() ? '五科目の授業が終わりました\n「聞いてくれて、ありがとう」と書いてありました' : allTop() ? '全科目満点、首席で進級しました\n先生方が祝ってくれました　資料はくれません'
    : ng === 0 ? '五科目すべて合格、進級しました\n資料は、最後まで配られませんでした' : ng <= 2 ? `不可を${ng}つ抱えて、なんとか進級しました\n来年も、資料は配られません`
    : ng < 5 ? `受かったのは${5 - ng}科目だけ、留年しました\n同じ授業を、来年もう一度` : '五科目すべて不可、留年しました\n資料さえ、配ってくれれば';
  return `${s}\n${LEC.map((l, i) => `${l.day} ${G.grades[i]}`).join('　')}` + (G.rs.outs && !allZero() ? `\n前の席の学生は、${G.rs.outs}回退場しました` : '');
}
// ---- 入力
const btn = (id, f) => { $(id).tabIndex = -1; $(id).onclick = () => { AU.init(); f(); }; };
btn('helpBack', toTitle); btn('goLesson', beginLesson); btn('startEx', startExam); btn('nextQ', () => nextQ()); btn('submit', endExam); btn('nextDay', nextDay); btn('toTitle', toTitle); for (const id of ['shareDay', 'shareAll']) btn(id, () => postX(shareText()));
const isOk = k => k === 'Enter' || k === 'NumpadEnter';
function key(c) {
  const ok = isOk(c) || (c === 'Space' && G.sc !== 'lesson');
  if (G.sc === 'lesson') { if (ok) G.shoot = true; return; }
  // 撮影の連打が次の画面のボタンを押さないように、出た直後の決定は受けない
  if (ok && G.st < .8 && ['exam', 'result', 'final'].includes(G.sc)) return;
  const U = c === 'ArrowUp' || c === 'KeyW', D = c === 'ArrowDown' || c === 'KeyS', L = c === 'ArrowLeft' || c === 'KeyA', Ri = c === 'ArrowRight' || c === 'KeyD';
  if (G.sc === 'title') { const a = notes(); if (U || D) { G.focus = (G.focus + (D ? 1 : -1) + a.length) % a.length; drawNotes(); } else if (ok) pickNote(a[G.focus][3]); else drawNotes(); }
  else if (G.sc === 'exam') {
    if (!G.exGo) { if (ok) startExam(); return; }
    const m = /^(?:Digit|Numpad)([1-4])$/.exec(c);
    if (m) answer(m[1] - 1); else if (L || Ri) movePh(Ri ? 1 : -1); else if (U) nextQ(-1); else if (D || ok) nextQ(); else if (c === 'KeyE') endExam();
  } else if (ok) ({ help: toTitle, intro: beginLesson, result: nextDay, final: toTitle, end: () => { if ((G.keep || (END === E_ZERO ? G.clear : G.top)) && G.st > 1.5) endDone(); } })[G.sc]?.();
}
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (['Space', 'Enter', 'NumpadEnter', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  if (e.repeat) { if (G.sc === 'exam' && /Arrow/.test(e.code)) key(e.code); return; }
  AU.init(); G.held.add(e.code); G.kbd = true;
  if (e.code === 'KeyM') { AU.setMute(!AU.mute); if (G.sc === 'title') drawNotes(); }
  else if (e.code === 'Escape') { if (G.sc !== 'load') toTitle(); } else key(e.code);
});
addEventListener('keyup', e => { G.held.delete(e.code); if (e.code === 'Space') e.preventDefault(); });
const release = () => { G.held.clear(); G.hold = false; padRelease(); };
addEventListener('blur', release);
document.addEventListener('visibilitychange', () => { release(); if (AU.c) document.hidden ? AU.c.suspend() : AU.c.resume(); });
addEventListener('contextmenu', e => e.preventDefault());
addEventListener('mousemove', e => {
  if (G.kbd && (e.movementX || e.movementY)) { G.kbd = false; if (G.sc === 'title') drawNotes(); }
  if ((!e.movementX && !e.movementY) || fakeMouse()) return;
  const r = stage.getBoundingClientRect(), x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), y = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
  G.aimTo = [380 + x * 400, 214 + y * 110];
});
addEventListener('mousedown', e => { if (fakeMouse()) return; AU.init(); if (e.button === 2) G.hold = true; else if (e.button === 0 && G.sc === 'lesson') G.shoot = true; });
addEventListener('mouseup', e => { if (e.button === 2) G.hold = false; });
addEventListener('wheel', e => { if (G.sc === 'exam' && G.exGo) movePh(Math.sign(e.deltaY)); });

function update(dt, inp) {
  G.t += dt; G.st += dt;
  if (G.sc === 'lesson') {
    const h = c => G.held.has(c) ? 1 : 0, sp = 260 * dt;
    G.aimTo[0] = Math.max(380, Math.min(780, G.aimTo[0] + sp * ((h('ArrowRight') || h('KeyD')) - (h('ArrowLeft') || h('KeyA')))));
    G.aimTo[1] = Math.max(214, Math.min(324, G.aimTo[1] + sp * ((h('ArrowDown') || h('KeyS')) - (h('ArrowUp') || h('KeyW')))));
    for (const i of [0, 1]) G.aim[i] += (G.aimTo[i] - G.aim[i]) * Math.min(1, dt * 12);
    const s = G.shoot; G.shoot = false;
    inp ? stepLesson(dt, ...inp) : stepLesson(dt, G.hold || G.tHold || h('KeyF'), G.tCover || h('Space'), s);
    if (touchOn()) padDraw();
  } else if (G.sc === 'exam' && G.exGo) {
    const o = Math.ceil(G.exT); G.exT -= dt; const n = Math.max(0, Math.ceil(G.exT));
    $('left').textContent = `残り ${n}秒`; $('left').style.color = n < 10 ? '#ce4234' : ''; if (n < 10 && n !== o) AU.tick();
    if (G.exT <= 0) endExam();
  }
  if (G.sc === 'end') END.update(dt);
  if (['title', 'intro', 'lesson'].includes(G.sc)) pose(dt);
}
let last = 0;
function loop(now) { const dt = Math.min(.05, (now - last) / 1000); last = now; if (!G.manual && !portrait()) update(dt); render(); requestAnimationFrame(loop); }


// スマホ・タブレットの操作。左の親指で「構える」を押し、上へずらすと「塞ぐ」。右の親指で「撮る」。教室をなぞると狙いが動く
const TOUCH = { aim: null, raise: null, quitT: 0, last: -9999 };
const portrait = () => touchOn() && innerHeight > innerWidth;

// 画面の言葉を、キーボード用とスマホ用で入れ替える
const CARDS = [
  [['構える', 'F 長押し', '右クリック長押しでもよい。\n離すと下ろす'], ['塞ぐ', 'Space 長押し', 'スピーカーを指で塞ぐ。\n約1秒で完全に音が消える'], ['撮る', 'Enter', '左クリックでもよい。\n塞ぎ足りないと「カシャッ」と鳴る']],
  [['構える', '左下を長押し', '左の親指で押し続ける。\n離すと下ろす'], ['塞ぐ', '上へずらす', '押したまま、指を上へずらす。\n約1秒で完全に音が消える'], ['撮る', '右のボタン', '右の親指で押す。\n塞ぎ足りないと「カシャッ」と鳴る']]];
const TIPS = ['教授がこちらを見ている間に構えていると、その場で退場', '音が聞こえると疑いが増え、話が止まる。振り返る前にスマホを下ろす', '咳や椅子の音が鳴っている間は、シャッターの音が紛れる', '教授が背を向けて文句を言う間も、音が紛れやすい',
  ['狙いは矢印キー、WASD、マウスで動かす。塞ぎ続けると手が震えてぶれる', '狙いは教室の中を指でなぞって動かす。塞ぎ続けると手が震えてぶれる'], '「ここ大事」と言われた3枚は、必ず試験に出る', '試験は写真の持ち込み可。5問中3問で合格、5科目中3科目で進級',
  ['スマホを下ろして Enter か左クリックで、前の席の撮影者をつつける', 'スマホを下ろしている間は、右のボタンで前の席の撮影者をつつける'], ['試験　1〜4：解答　←→：写真　↑↓：問題　E：提出　　　M：音　Esc：タイトル', '試験は答えを指で押す。写真は、左右の端か下の小さな写真を押して替える']];
function setTouch(on) {
  document.documentElement.classList.toggle('touch', on); const k = on ? 1 : 0;
  $('cards').innerHTML = CARDS[k].map(([a, b, d], i) => `<div class="card" style="left:${120 + i * 375}px"><div class="a">${a}</div><div class="k">${b}</div><div class="d">${d}</div></div>`).join('');
  $('tips').innerHTML = TIPS.map(t => `<div style="height:35px">・${Array.isArray(t) ? t[k] : t}</div>`).join('');
  $('guide').textContent = on ? '左下：構える　　上へずらす：塞ぐ　　右：撮る' : 'F：構える　　Space：塞ぐ　　Enter：撮る';
  $('pokeG').textContent = on ? '右のボタン：前の人をつつく' : 'Enter：前の人をつつく';
  $('keyHint').textContent = on ? '写真の左右の端を押すと、前後の写真に替わる' : '1〜4：解答　　←→：写真　　↑↓：問題　　E：提出';
  fit();
}
function padDraw() {
  $('pHold').classList.toggle('on', G.tHold); $('pCover').classList.toggle('on', G.tCover);
  const t = G.tHold || (G.g && G.g.up > 0) ? '撮る' : 'つつく'; if ($('padR').textContent !== t) $('padR').textContent = t;
  if (TOUCH.quitT && performance.now() - TOUCH.quitT > 2500) { TOUCH.quitT = 0; $('padQ').textContent = 'やめる'; }
}
// ---- 全画面。iPhone はページから全画面にできないので、ホーム画面に追加する方法を案内する
const FS_IPHONE = 'iPhone で全画面にする方法\n\n1　Safari でこのページを開き、共有ボタンを押す\n2　「ホーム画面に追加」を選ぶ\n3　ホーム画面にできたアイコンから開く\n\n成績は、今の画面とは別に記録されます';
const FS_OTHER = 'このブラウザでは全画面にできませんでした\n\nChrome か Safari で開くと\n全画面にできることがあります';
const isFull = () => !!(document.fullscreenElement || document.webkitFullscreenElement || navigator.standalone || matchMedia('(display-mode: fullscreen)').matches || matchMedia('(display-mode: standalone)').matches);
async function goFull() {
  if (!isFull()) { const d = document.documentElement, f = d.requestFullscreen || d.webkitRequestFullscreen; if (!f) return false; try { await f.call(d, { navigationUI: 'hide' }); } catch (x) { return false; } if (!d.requestFullscreen) { await new Promise(r => setTimeout(r, 600)); if (!isFull()) return false; } }
  try { await screen.orientation.lock('landscape'); } catch (x) {}
  return true;
}
// 向きや全画面が変わった直後は、古い大きさが返る機種があるので、少し後にも合わせ直す
function refit() { document.documentElement.classList.toggle('full', isFull()); fit(); for (const t of [120, 450]) setTimeout(fit, t); }
function padRelease() { TOUCH.raise = TOUCH.aim = null; G.tHold = G.tCover = false; }
{
  const L = $('padL'), zone = e => { const r = L.getBoundingClientRect(); G.tHold = true; G.tCover = e.clientY < r.top + r.height * .5; };
  L.addEventListener('pointerdown', e => { e.preventDefault(); AU.init(); if (TOUCH.raise !== null) return; TOUCH.raise = e.pointerId; try { L.setPointerCapture(e.pointerId); } catch (x) {} zone(e); });
  L.addEventListener('pointermove', e => { if (e.pointerId === TOUCH.raise) zone(e); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) L.addEventListener(n, e => { if (e.pointerId === TOUCH.raise) { TOUCH.raise = null; G.tHold = G.tCover = false; } });
  $('padR').addEventListener('pointerdown', e => { e.preventDefault(); AU.init(); if (G.sc === 'lesson') G.shoot = true; });
  // まちがえて押しても終わらないように、2回で題名へ戻る
  $('padQ').onclick = () => { if (TOUCH.quitT) { TOUCH.quitT = 0; $('padQ').textContent = 'やめる'; toTitle(); } else { TOUCH.quitT = performance.now(); $('padQ').textContent = 'もう一度'; } };
  stage.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' && G.sc === 'lesson' && !TOUCH.aim) TOUCH.aim = { id: e.pointerId, x: e.clientX, y: e.clientY }; });
  addEventListener('pointermove', e => {
    const a = TOUCH.aim; if (!a || a.id !== e.pointerId) return;
    G.aimTo = [Math.max(380, Math.min(780, G.aimTo[0] + (e.clientX - a.x) / scale * .6)), Math.max(214, Math.min(324, G.aimTo[1] + (e.clientY - a.y) / scale * .6))]; a.x = e.clientX; a.y = e.clientY;
  });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (TOUCH.aim && TOUCH.aim.id === e.pointerId) TOUCH.aim = null; });
  // 指で触ったらスマホ用、マウスを押したらPC用の表示にする
  addEventListener('pointerdown', e => { const m = e.pointerType === 'mouse'; if (!m) { TOUCH.last = performance.now(); G.kbd = false; } if (m === touchOn()) setTouch(!m); }, true);
  addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') { TOUCH.last = performance.now(); AU.init(); } }, true);
  addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  $('photoBox').onclick = e => { if (!G.exGo) return; const r = $('photoBox').getBoundingClientRect(), x = (e.clientX - r.left) / r.width; if (x < .3) movePh(-1); else if (x > .7) movePh(1); };
  $('end').addEventListener('click', () => { if (touchOn()) key('Enter'); });
  // 縦向きの案内を押すと、できる機種では全画面の横向きにする(iPhone は自分で横にする)
  $('turn').onclick = () => goFull();
  // 題名や授業の始まりを押したときにも、自動で全画面にする
  document.addEventListener('click', e => { if (touchOn() && e.target.closest('.note,#goLesson,#startEx,#nextDay')) goFull(); }, true);
  $('fs').onclick = async () => { if (!await goFull()) { $('fsText').textContent = /iPhone|iPod/.test(navigator.userAgent) ? FS_IPHONE : FS_OTHER; $('fsHelp').classList.add('on'); } };
  $('fsHelp').onclick = () => $('fsHelp').classList.remove('on');
  for (const n of ['fullscreenchange', 'webkitfullscreenchange', 'orientationchange']) document.addEventListener(n, refit);
  addEventListener('orientationchange', refit); if (window.visualViewport) visualViewport.addEventListener('resize', refit); refit();

  // 画面の拡大を止める(続けて押す・2本の指でつまむ)。CSS の touch-action が効かない機種のため、ここでも止める
  const opt = { passive: false }; let lastT = -9999;
  for (const n of ['gesturestart', 'gesturechange', 'dblclick']) document.addEventListener(n, e => e.preventDefault(), opt);
  document.addEventListener('touchstart', e => { if (e.cancelable && (e.touches.length > 1 || G.sc === 'lesson') && !e.target.closest('#padQ,#turn')) e.preventDefault(); }, opt);
  document.addEventListener('touchend', e => {
    const t = performance.now(), quick = t - lastT < 400; lastT = t; if (!quick || !e.cancelable || e.defaultPrevented) return;
    e.preventDefault(); if (G.sc === 'lesson' && !e.target.closest('#padQ')) return;
    // 止めると「押した」ことにもならないので、代わりに知らせる
    const c = e.changedTouches[0], at = document.elementFromPoint(c.clientX, c.clientY); if (at && at === e.target) at.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: c.clientX, clientY: c.clientY }));
  }, opt);
}
// 指で押した直後に、ブラウザがまねて出すマウスの合図は無視する
const fakeMouse = () => performance.now() - TOUCH.last < 900;

setTouch(matchMedia('(pointer: coarse)').matches && !/Windows NT/.test(navigator.userAgent));   // 画面に触れる Windows は、指で触ったときに切り替わる
Promise.all(['18px ZenKaku', 'bold 18px ZenKaku', '18px Kure'].map(f => document.fonts.load(f, 'あ資'))).then(() => { toTitle(); requestAnimationFrame(t => { last = t; loop(t); }); });
window.__dev = { shareText, G, W, P, R, AU, Lesson, makeExam, update, render, go, startDay, beginLesson, beginExam, startExam, finish, final, toTitle, drawExam, key, pose, E_ZERO, E_TOP, startEnd, allZero, allTop, get END() { return END; } };