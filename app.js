/* =====================================================
   北海道跨年五日遊 (26JHD28ITK-K) 完整行程與推薦攻略資料
   ===================================================== */

const STORAGE_KEY_RECS = "hokkaido_26JHD28ITK_recs_v1";
const STORAGE_KEY_PACK = "hokkaido_26JHD28ITK_pack_v2";

const ITINERARY_DATA = [
  {
    day: 1,
    date: "2026/12/28（一）",
    specialTag: "出發日・雪見溫泉首夜",
    bannerClass: "",
    title: "飛抵北海道・不凍湖支笏湖・登別溫泉極樂通之夜",
    route: "高雄小港機場 → 札幌新千歲機場 → 支笏湖 → 登別溫泉鄉、傳統溫泉商店街、極樂通閻魔王變臉秀",
    meals: {
      breakfast: "溫暖的家",
      lunch: "機上精緻簡餐",
      dinner: "飯店總匯自助餐＋螃蟹吃到飽",
      selfPayMeals: []
    },
    hotel: "★保證入住 登別 馬可波羅 溫泉飯店★",
    notice: "登別溫泉街「閻羅王變臉秀」有時會因氣候安全因素或緊急設備維修暫停演出，以現場公告為準。",
    stops: [
      {
        id: "d1-s1",
        name: "支笏湖（日本最北不凍湖）",
        visitType: "下車參觀",
        visitClass: "stop",
        subtitle: "以極高透明度聞名的「支笏湖藍」，隆冬時節湖面不結冰，與周邊積雪火山形成絕美反差。",
        mapQuery: "支笏湖 ビジターセンター 北海道",
        tip: "湖畔風勢較強，下遊覽車時先把毛帽、圍巾戴好，剛到北海道第一站最容易被冷風嚇到！",
        mustDo: [
          "走上百年歷史的「山線鐵橋」，近距離低頭欣賞清澈見底的支笏湖水與千歲川源頭",
          "在溫泉商店街試試支笏湖名物「現烤姬鱒」或來一支濃郁的北海道霜淇淋（冬天吃超香不融化！）",
          "若氣溫偏低，進「支笏湖遊客中心」吹暖氣並認識這座 4 萬年前形成的火山口湖生態"
        ],
        mustPhoto: [
          "紅色「山線鐵橋」搭上後方白雪靄靄的群山與深藍湖面，色彩對比超吸睛",
          "湖畔碼頭視角：以雪地前景帶出「惠庭岳 / 風不死岳」與澄澈湖水倒影",
          "抓拍飄雪中手拿熱飲或霜淇淋的「抵達北海道第一張紀念照」"
        ],
        mustVisit: [
          "山線鐵橋（支笏湖最具代表性的紅色鐵道橋）",
          "支笏湖遊客中心（免費入場、展示完整且有洗手間）",
          "支笏湖畔商店街（特色小店與湖畔觀景平台）"
        ]
      },
      {
        id: "d1-s2",
        name: "登別溫泉鄉・極樂通商店街・閻魔王變臉秀",
        visitType: "下車參觀",
        visitClass: "stop",
        subtitle: "北海道最具代表性的溫泉街，整條街充滿可愛又霸氣的「鬼」元素與蒸騰白煙。",
        mapQuery: "登別温泉 極楽通り商店街 閻魔堂",
        tip: "閻魔王變臉秀通常在 10:00、13:00、15:00、17:00、20:00、21:00 整點演出（約 2 分鐘，實際依現場公告），建議提早 5 分鐘卡位並開錄影！",
        mustDo: [
          "在「閻魔堂」看閻魔王從慈眉善目瞬間翻臉怒吼的變臉秀（一定要開聲音錄影！）",
          "去「泉源公園」感受每 3 小時噴發一次的天然間歇泉地鳴與滾燙白煙",
          "在商店街品嚐登別名物「閻魔拉麵」（微辣芝麻香）或買現蒸溫泉饅頭、北海道牛乳布丁"
        ],
        mustPhoto: [
          "閻魔堂前拍下閻魔王變臉發紅光的震撼瞬間",
          "「泉源公園」九根彩色許願金棒與冒著白煙的雪夜街景",
          "極樂通街頭各種招福赤鬼、青鬼、湯鬼神雕像合影（還有可愛的鬼臉人孔蓋！）"
        ],
        mustVisit: [
          "閻魔堂（極樂通正中央必看地標）",
          "泉源公園（距溫泉街步行 3 分鐘，夜晚打燈超有氛圍）",
          "杉養蜂園＆大黑屋民藝店（蜂蜜霜淇淋與登別限定鬼紀念品）"
        ]
      },
      {
        id: "d1-s3",
        name: "住宿體驗：登別 馬可波羅 溫泉飯店",
        visitType: "保證入住溫泉",
        visitClass: "stay",
        subtitle: "登別超人氣溫泉飯店，以「4 種不同泉質、多達 31 座浴池」與澎湃螃蟹自助晚餐聞名。",
        mapQuery: "登別温泉 ホテルまほろば",
        tip: "晚餐自助餐建議先拿蟹腳、現烤牛排與生魚片；泡湯建議晚餐前先泡一次，睡前或隔天清晨再去泡露天「雪見溫泉」！",
        mustDo: [
          "務必體驗露天溫泉池，在飄雪中感受頭涼身暖的「雪見風呂」極致享受",
          "輪流泡過硫磺泉、單純硫磺泉、食鹽泉、酸性鐵泉四種泉質，讓旅途疲勞全消",
          "晚餐大啖自助餐螃蟹吃到飽＋北海道鮮奶霜淇淋、熱呼呼現煮拉麵"
        ],
        mustPhoto: [
          "穿上飯店浴衣在和室房或大廳日式造景前拍張溫泉旅拍（大浴場內嚴禁攝影！）",
          "晚餐餐桌上滿滿蟹腳與北海道海鮮料理的豐盛開動照",
          "清晨從房間窗外拍下銀白色的登別溫泉山谷雪景"
        ],
        mustVisit: [
          "B1 / B2 大浴場與超寬敞露天溫泉區（男女湯早晚會互換，兩邊都泡得到！）",
          "飯店 1F 伴手禮賣店（可買登別溫泉入浴劑與北海道限定零食）"
        ]
      }
    ]
  },
  {
    day: 2,
    date: "2026/12/29（二）",
    specialTag: "企鵝雪地遊行・米其林三星夜景",
    bannerClass: "",
    title: "登別地獄谷・尼克斯企鵝遊行・金森紅磚倉庫・函館百萬夜景",
    route: "登別地獄谷 → 登別尼克斯海洋公園 → 金森倉庫群～明治館～海鮮市場 → 函館山空中纜車來回（百萬夜景）",
    meals: {
      breakfast: "飯店內早餐",
      lunch: "日式壽喜燒 或 日式燒肉 (¥2,000)",
      dinner: "飯店總匯自助餐／會席料理／日式料理",
      selfPayMeals: []
    },
    hotel: "★保證入住 函館 平成館 溫泉飯店★",
    notice: "① 企鵝遊行可能因企鵝狀況或風雪過大暫停。② 函館山夜晚寒風刺骨，務必備齊毛帽、圍巾、手套與暖暖包！若纜車遇不可抗力停駛將改搭巴士上山並依團規退費。",
    stops: [
      {
        id: "d2-s1",
        name: "登別地獄谷",
        visitType: "下車參觀",
        visitClass: "stop",
        subtitle: "一萬年前火山爆發形成的壯觀爆裂火口遺跡，終年湧出濃郁硫磺白煙，冬季白雪覆蓋如異世界。",
        mapQuery: "登別地獄谷 展望台",
        tip: "木棧道在冬天結冰較滑，走路務必放慢腳步、踩實防滑鞋底或加裝簡易冰爪！",
        mustDo: [
          "沿著整備完善的木棧道走到中央「鐵泉池」，近距離聽見滾燙泉水咕嚕沸騰的聲音",
          "在入口展望台深吸一口獨特硫磺香氣，感受冰天雪地與炙熱地熱的奇幻反差",
          "若時間充裕，可在入口旁的「藥師如來堂」祈求旅途健康平安"
        ],
        mustPhoto: [
          "「登別地獄谷」木牌地標＋後方整片白雪覆蓋的火山谷與裊裊白煙全景",
          "延伸進入白霧之中的雪白木棧道，人物背影走在步道上超有電影感",
          "入口處張開雙臂迎接旅客的「歡迎赤鬼像」合影"
        ],
        mustVisit: [
          "地獄谷展望台（俯瞰全谷最佳角度，步行 2 分鐘即達）",
          "鐵泉池（步行約 8–10 分鐘，近看間歇泉湧出）",
          "湯澤神社朱紅鳥居（白雪襯托下特別醒目）"
        ]
      },
      {
        id: "d2-s2",
        name: "登別尼克斯海洋公園（國王企鵝大遊行）",
        visitType: "入內參觀",
        visitClass: "enter",
        subtitle: "以丹麥古堡打造的北歐風海洋主題樂園，冬天看國王企鵝搖搖擺擺走在雪地裡是全團最萌亮點！",
        mapQuery: "登別マリンパークニクス",
        tip: "企鵝遊行前 10–15 分鐘就去黃線前卡第一排！拍照請務必「關閉閃光燈」且不可伸手觸碰企鵝。",
        mustDo: [
          "零距離觀賞超人氣「國王企鵝雪地大遊行」，看企鵝挺著肚子散步萌翻全場",
          "走進 4 層樓高「尼克斯城」水族館，搭電扶梯穿過 8 公尺水晶塔與 AQUA 水中隧道",
          "欣賞 1 萬隻沙丁魚伴隨音樂燈光共舞的「銀河水槽」與海豚、海獅趣味秀"
        ],
        mustPhoto: [
          "蹲低鏡頭與企鵝同高，拍出企鵝迎面走來的可愛特寫（錄影效果也超棒！）",
          "丹麥紅磚城堡「尼克斯城」正面搭配冬日白雪，彷彿一秒飛到北歐",
          "AQUA 海底隧道內由下往上拍魚群游過頭頂的夢幻藍光剪影"
        ],
        mustVisit: [
          "中央廣場（企鵝大遊行路線）",
          "尼克斯城水族館（水晶塔・水中隧道・觸摸池）",
          "銀河水槽＆海豚／海獅表演館"
        ]
      },
      {
        id: "d2-s3",
        name: "金森紅磚倉庫群・函館明治館・海鮮市場（波止場）",
        visitType: "下車參觀",
        visitClass: "stop",
        subtitle: "函館港灣最浪漫的百年紅磚歷史街區，集合特色伴手禮、起司蛋糕、玻璃工藝與超人氣漢堡。",
        mapQuery: "金森赤レンガ倉庫 函館",
        tip: "這裡停留時間很寶貴！建議先直奔金森洋物館吃 SNAFFLE'S 輕乳酪蛋糕，有餘裕再衝旁邊的「幸運小丑漢堡」外帶！",
        mustDo: [
          "必吃「SNAFFLE'S 輕乳酪蛋糕」：入口即化，金森洋物館內設有站食吧，銅板價就能嚐鮮配咖啡",
          "若排隊不長，強烈推薦買「幸運小丑漢堡」招牌中華雞腿堡（全日本只有函館吃得到！）",
          "走進「函館明治館」欣賞典雅復古郵局建築與精緻玻璃工藝、泰迪熊展示"
        ],
        mustPhoto: [
          "紅磚牆面上經典的「森」字標誌搭配積雪屋頂與函館海灣倒影",
          "掛滿冬季枯藤與白雪的「函館明治館」復古紅磚正面",
          "BAY 函館運河小橋與港邊停泊船隻、遠眺函館山的雪港風景"
        ],
        mustVisit: [
          "金森洋物館（SNAFFLE'S 起司蛋糕、文創雜貨）",
          "函館明治館（百年舊郵局改建，超好逛音樂盒與玻璃品）",
          "函館海鮮市場・西波止場（干貝糖、昆布、墨魚飯等伴手禮大本營）",
          "幸運小丑漢堡 海灣區本店 / 碼頭末廣店（就在倉庫群旁步行 2 分鐘）"
        ]
      },
      {
        id: "d2-s4",
        name: "函館山空中纜車來回・米其林三星千萬鑽石夜景",
        visitType: "特別安排",
        visitClass: "special",
        subtitle: "北海道三大夜景之首！左右兩側津輕海峽與函館灣勾勒出獨特「小蠻腰」璀璨燈海。",
        mapQuery: "函館山ロープウェイ 山麓駅",
        tip: "12 月底函館約 16:10 日落，16:30–17:10 的深藍「藍調時刻」最迷人！山頂體感常低於 -10°C，手機遇冷容易掉電，記得把備用暖暖包貼近手機袋。",
        mustDo: [
          "搭乘大型高速空中纜車，3 分鐘直上 334 公尺山頂，感受腳下城市燈火逐漸展開的震撼",
          "直奔 3F 戶外展望台欣賞無遮蔽 360 度海灣夜景，尋找傳說中藏在街燈裡的「ハート（愛心）」字樣",
          "拍完照到 2F 室內暖氣區取暖，順便逛山頂限定紀念品店買張函館夜景明信片"
        ],
        mustPhoto: [
          "必拍經典構圖：左右對稱雙弧線海灣「小蠻腰」全景（建議開夜景模式並把雙肘靠在欄杆穩定）",
          "剛入夜天空呈深寶藍色的「藍調時刻」夜景，畫面層次比全黑時更夢幻",
          "下山纜車時卡在靠車頭/下坡側窗邊，錄一段緩緩飛入百萬燈海的縮時影片"
        ],
        mustVisit: [
          "山頂 3F 戶外展望台（視野最開闊，必搶前排）",
          "2F 室內觀景廳（怕冷也能隔窗拍，鏡頭貼緊玻璃可大幅減少反光）",
          "函館山山頂伴手禮店（限定夜景點心與磁鐵）"
        ]
      },
      {
        id: "d2-s5",
        name: "住宿體驗：函館 平成館 溫泉飯店（湯之川溫泉）",
        visitType: "保證入住溫泉",
        visitClass: "stay",
        subtitle: "北海道三大溫泉鄉之一的「湯之川溫泉」，坐擁津輕海峽海景與療癒鹽化物溫泉。",
        mapQuery: "函館 湯の川温泉 平成館 しおさい亭",
        tip: "湯之川溫泉保溫效果極佳，下山吹完冷風回來泡一池熱湯簡直天堂！晚上運氣好還看得到海面上捕烏賊船的點點漁火。",
        mustDo: [
          "泡頂樓展望露天風呂，一邊吹著微涼海風一邊俯瞰津輕海峽冬日海浪",
          "大口品嚐函館特色海鮮晚餐（生魚片、烏賊、扇貝與北海道農產料理）",
          "泡完湯來一瓶冰涼的「函館牛乳」玻璃瓶鮮奶（販賣機必投！）"
        ],
        mustPhoto: [
          "從房間或大廳落地窗拍下冬季津輕海峽的藍白海岸線",
          "溫泉大廳日式燈籠與泡湯後的「牛奶乾杯」紀念照"
        ],
        mustVisit: [
          "頂樓展望大浴場與露天海景風呂",
          "飯店 1F 土產店（函館限定烤烏賊絲、牛奶糖）"
        ]
      }
    ]
  },
  {
    day: 3,
    date: "2026/12/30（三）",
    specialTag: "函館朝市・三大蟹暢飲夜",
    bannerClass: "",
    title: "百年女子修道院・函館朝市・大沼國定公園・洞爺湖・三大蟹吃到飽",
    route: "百年女子修道院 → 函館傳統朝市 → 大沼國定公園（月見橋・大沼湖畔）→ 洞爺湖美景 → 札幌三大蟹吃到飽",
    meals: {
      breakfast: "飯店內早餐",
      lunch: "日式陶板燒 或 日式海鮮小火鍋 (¥2,000)",
      dinner: "三大螃蟹吃到飽＋酒水無限暢飲 (¥7,500)",
      selfPayMeals: []
    },
    hotel: "APA HOTEL & RESORT SAPPORO（札幌南區川沿）",
    notice: "⚠️ 重要提醒：百年女子修道院預計每年 12/30～1/2 休園（恰逢今日），若遇休園將於原地欣賞歐式紅磚外觀與庭園雪景，不入資料館。",
    stops: [
      {
        id: "d3-s1",
        name: "百年女子修道院（特拉普派修道院）",
        visitType: "下車參觀",
        visitClass: "stop",
        subtitle: "日本第一座女子修道院，紅磚羅馬式與哥德式融合的莊嚴建築，在白雪襯托下如歐洲明信片。",
        mapQuery: "トラピスチヌ修道院 函館",
        tip: "12/30 適逢休園期，可能無法進入資料館，但外觀紅磚建築超好拍，而且停車場旁「市民之森」的傳奇牛奶霜淇淋千萬別錯過！",
        mustDo: [
          "必吃停車場旁「市民之森」賣店的超濃郁北海道牛奶霜淇淋（號稱函館必吃第一名！）",
          "保持輕聲細語，感受百年修道院在冬日白雪中寧靜祥和的氛圍",
          "若賣店有開，可買修女手工製作的瑪德蓮蛋糕或奶油糖當伴手禮"
        ],
        mustPhoto: [
          "大門斜坡往上拍：白雪松樹大道＋莊嚴的紅磚聖母與大天使聖米迦勒雕像",
          "歐式紅磚拱門與冬日藍天白雪的經典對稱構圖",
          "手舉「市民之森」牛奶霜淇淋以雪地修道院為背景打卡"
        ],
        mustVisit: [
          "修道院大門前庭與外觀步道",
          "市民之森賣店（就在停車場旁，必買霜淇淋與伴手禮）"
        ]
      },
      {
        id: "d3-s2",
        name: "函館傳統朝市",
        visitType: "下車參觀",
        visitClass: "stop",
        subtitle: "聚集超過 250 家海鮮攤商的北海道代表性早市，空氣中滿是炭烤扇貝與鮮甜海味。",
        mapQuery: "函館朝市 駅二市場",
        tip: "飯店剛吃完早餐別塞太飽，留點胃口來朝市吃現烤活扇貝、夕張哈密瓜或體驗超有趣的釣活烏賊！",
        mustDo: [
          "到「駅二市場」體驗超人氣【釣活烏賊】，釣上來立刻由師傅切絲做成透明脆甜生魚片！",
          "現點現吃炭烤活帆立貝（淋點奶油醬油超香）、現剖海膽或切片北海道哈密瓜",
          "採購高 CP 值的乾燥干貝、利尻昆布與魷魚絲（許多攤位可試吃）"
        ],
        mustPhoto: [
          "釣起透明活烏賊、小心被噴水瞬間的爆笑動態照／短片",
          "冒著熱氣的炭烤大干貝與色彩繽紛的海鮮攤位特寫",
          "「函館朝市」復古彩色看板街景"
        ],
        mustVisit: [
          "駅二市場（必去釣活烏賊池就在這裡！）",
          "蓋飯橫丁市場（どんぶり横丁，各式澎湃海膽鮭魚卵丼）",
          "函館朝市廣場（室內明亮乾淨、攤位集中好逛）"
        ]
      },
      {
        id: "d3-s3",
        name: "大沼國定公園（月見橋・大沼湖畔）",
        visitType: "下車參觀",
        visitClass: "stop",
        subtitle: "日本新三景之一，以雄偉活火山「駒岳」為背景，冬天湖面結冰覆雪，宛如水墨仙境。",
        mapQuery: "大沼国定公園 月見橋",
        tip: "大沼公園必吃百年名產「沼之家大沼糰子」，一盒很小巧分著吃剛剛好，因為不加防腐劑當天吃最 Q 彈！",
        mustDo: [
          "必買百年老店「沼之家」招牌【大沼糰子】（有「醬油＋紅豆」與「醬油＋芝麻」兩種組合）",
          "漫步橫跨湖畔小島的「月見橋」與島巡步道，感受被冰湖與雪林包圍的靜謐",
          "尋找公園內「千之風（化為千風）」名曲發源地紀念碑"
        ],
        mustPhoto: [
          "以白雪「秀峰駒岳」火山為背景，拍下冰封大沼湖與「月見橋」同框大片",
          "大沼國定公園木製地標牌與一整片銀白針葉林雪景",
          "一盒排得滿滿的大沼糰子近拍特寫"
        ],
        mustVisit: [
          "月見橋與大沼湖畔展望點（最經典拍攝位置）",
          "沼之家（大沼だんご，就在 JR 大沼公園站斜對面）",
          "大沼國際交流廣場（免費索取地圖、暖氣避寒）"
        ]
      },
      {
        id: "d3-s4",
        name: "洞爺湖美景",
        visitType: "下車參觀",
        visitClass: "stop",
        subtitle: "入選「日本百景」與世界地質公園的圓形破火山口湖，冬季依然不結冰，天氣晴朗時遠眺宛如富士山的羊蹄山！",
        mapQuery: "洞爺湖 サイロ展望台",
        tip: "天氣好時記得朝北方遠望，那座覆滿白雪、形狀極似富士山的山峰就是有「蝦夷富士」之稱的羊蹄山！",
        mustDo: [
          "從高處展望台或湖畔遠眺湖中央四座小島「中島」與對岸雪白羊蹄山",
          "品嚐洞爺湖名物「若狹芋（わかさいも）」或北海道布丁／起司點心",
          "若停留溫泉街湖畔，可伸手感受免費的天然溫泉手湯暖暖手"
        ],
        mustPhoto: [
          "洞爺湖＋湖心「中島」＋遠方雪白「羊蹄山」三層次明信片全景",
          "湖畔造型雕塑藝術品與冬季波光粼粼的深藍湖面"
        ],
        mustVisit: [
          "洞爺湖展望台（筒倉展望台或湖畔觀景台，視車程停靠點）",
          "洞爺湖特產小店（必看北海道布丁與若狹芋）"
        ]
      },
      {
        id: "d3-s5",
        name: "札幌晚餐：三大螃蟹吃到飽＋酒水暢飲 & APA 渡假飯店連泊",
        visitType: "特色美食＋連泊",
        visitClass: "special",
        subtitle: "全團最期待的味蕾盛宴！帝王蟹、松葉蟹、毛蟹一次滿足，晚上入住附大浴場與露天風呂的 APA Hotel & Resort Sapporo（連泊兩晚）。",
        mapQuery: "APA HOTEL & RESORT SAPPORO 北海道札幌市南区川沿4条2丁目",
        tip: "吃蟹小撇步：用剪刀沿蟹腳兩側各剪一刀，就能輕鬆拉出完整大塊蟹肉！APA 渡假飯店位於札幌南區川沿，館內就有寬敞大浴場可以泡湯，且連住兩晚不用天天收行李。",
        mustDo: [
          "主攻「帝王蟹（飽滿多汁）、松葉蟹（細緻鮮甜）、毛蟹（蟹膏濃郁）」三大名蟹吃到飽",
          "搭配北海道限定生啤酒（Sapporo Classic）或無酒精飲料無限暢飲舉杯慶祝",
          "回飯店後去 APA 館內大浴場＆露天風呂泡湯放鬆，或順路逛附近便利商店買宵夜／北海道哈密瓜霜淇淋"
        ],
        mustPhoto: [
          "滿盤堆高高的三大蟹腳霸氣開吃照＋全桌舉杯乾杯照",
          "札幌市區夜晚飄雪霓虹街景與飯店跨年裝飾"
        ],
        mustVisit: [
          "APA Hotel & Resort Sapporo 館內大浴場與飯店商店",
          "北海道限定超商 Seicomart / 飯店周邊便利商店（買宵夜與隔日飲品）"
        ]
      }
    ]
  },
  {
    day: 4,
    date: "2026/12/31（四）",
    specialTag: "🎉 跨年夜・小樽浪漫漫遊・Outlet 掃貨",
    bannerClass: "special-eve",
    title: "免稅店・小樽運河與堺町通甜點巡禮・三井 Outlet 購物跨年夜",
    route: "免稅店 → 小樽市浪漫遊（小樽運河・北一硝子館・歐風蒸氣鐘・小樽音樂盒堂・加贈不思議泡芙）→ 札幌北廣島三井 Outlet",
    meals: {
      breakfast: "飯店內早餐",
      lunch: "方便逛街・敬請自理（推薦小樽美食）",
      dinner: "方便逛街・敬請自理（推薦 Outlet 美食街）",
      selfPayMeals: ["lunch", "dinner"]
    },
    hotel: "APA HOTEL & RESORT SAPPORO（續住）",
    notice: "① 今日午、晚餐自理，已於下方精選小樽與三井 Outlet 必吃口袋名單！② 12/31 適逢日本除夕（大晦日），三井 Outlet 與部分店家可能提早打烊，請務必留意導遊集合時間。",
    stops: [
      {
        id: "d4-s1",
        name: "免稅店",
        visitType: "入內參觀",
        visitClass: "enter",
        subtitle: "停留約一小時，提供親切中文解說店員，方便一次選購北海道限定名產與日系商品。",
        mapQuery: "札幌 光伸真珠 免税店",
        tip: "選購前可先列好親友代購清單，結帳滿額免稅密封袋在離境前請勿拆封。",
        mustDo: [
          "快速比對親友託買清單，挑選北海道干貝糖、北海道馬油或長輩保健食品",
          "確認退稅單據與包裝是否密封完整，方便明天機場出境查驗"
        ],
        mustPhoto: [
          "拍下幫親友代購的商品包裝與價格，傳 LINE 即時確認最有效率"
        ],
        mustVisit: [
          "北海道限定土產專區與美妝馬油櫃位"
        ]
      },
      {
        id: "d4-s2",
        name: "小樽運河",
        visitType: "下車參觀",
        visitClass: "stop",
        subtitle: "北海道最經典浪漫地標！百年石造倉庫沿著運河排列，冬季積雪搭配復古煤氣燈美如童話。",
        mapQuery: "小樽運河 浅草橋観光案内所",
        tip: "最經典的運河角度就在「淺草橋」橋上！下遊覽車後跟著人群先搶拍淺草橋，再沿運河散步道漫步。",
        mustDo: [
          "沿著積雪的小樽運河石板散步道慢慢走，欣賞古老倉庫群倒映水面的靜謐畫面",
          "看看橋邊可愛的「小樽溫度計」，記錄下跨年這一天北海道零下的真實溫度"
        ],
        mustPhoto: [
          "「淺草橋」經典明信片視角：運河彎道＋整排石造倉庫＋復古路燈一次入鏡",
          "在淺草橋溫度計旁合影，留下「2026/12/31 零下小樽」跨年紀念照",
          "低角度沿運河欄杆拍攝延伸感雪景人像"
        ],
        mustVisit: [
          "淺草橋觀光案內所前廣場（No.1 必拍機位）",
          "小樽運河散步道＆出拔小路（復古木造美食街就在對面）"
        ]
      },
      {
        id: "d4-s3",
        name: "小樽堺町通：北一硝子館・北菓樓・LeTAO・六花亭",
        visitType: "下車參觀",
        visitClass: "stop",
        subtitle: "全北海道最邪惡的甜點與玻璃工藝一條街！★行程特別加贈「小樽不思議泡芙」每人一顆。",
        mapQuery: "堺町通り 小樽 北一硝子三号館",
        tip: "今日午餐自理！建議把胃留給小樽：正餐可吃「若雞時代半雞」或海鮮丼/政壽司，甜點必攻「北菓樓泡芙＋LeTAO 雙層起司蛋糕＋北一六段霜淇淋」！",
        mustDo: [
          "領取並趁新鮮咬下行程加贈的【北菓樓・夢不思議泡芙】，外皮酥脆、內餡卡士達大爆漿！",
          "走進「北一硝子三號館」北一廳，在 167 盞手工煤油燈點亮的浪漫空間喝杯奶茶或吃超浮誇六段霜淇淋",
          "必嚐「LeTAO 本館」招牌雙層起司蛋糕（Double Fromage），順便爬上本館頂樓免費展望台俯瞰小樽雪景",
          "解決午餐：推薦堺町通內「海鮮丼／烤帆立貝」、或人氣名店「若雞時代」酥脆炸半雞"
        ],
        mustPhoto: [
          "手拿超大顆「北菓樓夢不思議泡芙」與紅磚街景開心合影",
          "北一硝子三號館溫潤夢幻的煤油燈廳光影（請遵守館內勿用閃光燈規定）",
          "站在 LeTAO 本館鐘樓展望台，俯拍童話十字路口覆滿白雪的尖頂屋群"
        ],
        mustVisit: [
          "北菓樓小樽本館（不思議泡芙、妖精之森年輪蛋糕、北海道開拓米菓）",
          "六花亭小樽運河店（就在北菓樓隔壁！必買蘭姆葡萄夾心餅＆草莓巧克力）",
          "LeTAO 本館（雙層起司蛋糕、紅茶巧克力、免費頂樓鐘樓展望台）",
          "北一硝子三號館（夢幻煤油燈咖啡廳＆精緻手工玻璃杯）"
        ]
      },
      {
        id: "d4-s4",
        name: "歐風蒸氣鐘・小樽音樂盒堂本館及音樂工房",
        visitType: "下車參觀",
        visitClass: "stop",
        subtitle: "位於「童話十字路口」的百年紅磚地標，門口矗立世界少見的加拿大製蒸汽鐘，館內藏有數萬件夢幻音樂盒。",
        mapQuery: "小樽オルゴール堂 本館 蒸気時計",
        tip: "歐風蒸氣鐘「每 15 分鐘」會噴出白煙演奏簡易旋律，「整點」演奏最完整！想拍噴白煙記得看準時間在鐘前等候。",
        mustDo: [
          "在門口的「歐風蒸氣鐘」等整點或每 15 分鐘報時，看白色蒸汽在冷空氣中噴發、聽清脆汽笛音樂",
          "走進挑高三層樓木造「小樽音樂盒堂本館」，沉浸在水晶燈與數千種可愛音樂盒的療癒世界",
          "挑選一個刻有北海道元素（壽司、雪人、貓頭鷹或旋轉木馬）的精緻音樂盒留作跨年紀念"
        ],
        mustPhoto: [
          "歐風蒸氣鐘噴出濃濃白煙的那一秒＋後方紅磚音樂盒堂本館同框照",
          "音樂盒堂本館二樓迴廊往下俯拍，滿室金色暖燈與木造挑高大廳超震撼",
          "童話十字路口街景：一次拍到蒸氣鐘、音樂盒堂與 LeTAO 鐘樓"
        ],
        mustVisit: [
          "歐風蒸氣鐘（童話十字路口正前方）",
          "小樽音樂盒堂本館（1F–3F 夢幻展售區與古董音樂盒）",
          "小樽音樂盒堂 2 號館古董博物館（看百年大型管風琴）"
        ]
      },
      {
        id: "d4-s5",
        name: "札幌北廣島三井 Outlet 購物廣場（＋跨年夜提醒）",
        visitType: "入內參觀",
        visitClass: "enter",
        subtitle: "北海道最大全室內大型 Outlet！不怕下雪吹風，集結日系時尚、戶外運動品牌、藥妝與美食街。",
        mapQuery: "三井アウトレットパーク 札幌北広島",
        tip: "進場第一件事：帶護照去服務台領取「外國人專屬折價券」！今日晚餐自理，12/31 可能提早結束營業，記得先吃晚餐再衝最後掃貨。",
        mustDo: [
          "一入場先至綜合案內所出示護照兌換外國人折價券，直接享額外折扣＋免稅",
          "重點掃貨日系與戶外品牌（BEAMS、United Arrows、Mont-bell、Columbia、Nike、藥妝店）",
          "在 2F 美食街解決跨年晚餐：推薦「弟子屈拉麵」、「十勝豚丼 いっぴん」或北海道湯咖哩",
          "今晚回到札幌 APA 跨年，別忘了在超商買一碗「跨年蕎麥麵（年越しそば）」體驗道地日本跨年習俗！"
        ],
        mustPhoto: [
          "冬季中庭點燈裝飾前，拎著戰利品袋子拍張跨年大豐收合照",
          "美食街熱騰騰的北海道拉麵或炭烤豚丼開動照"
        ],
        mustVisit: [
          "1F 綜合案內所（領取外國人專屬 Coupon）",
          "Hokkaido Loco Farm Village（1F 北海道農產與伴手禮選物店，超好買！）",
          "Clover Mall 2F Food Court（聚集北海道人氣美食的寬敞美食街）"
        ]
      },
      {
        id: "d4-s6",
        name: "跨年夜加碼：前往大通／狸小路／薄野交通 ＆ APA 飯店周邊",
        visitType: "自由活動攻略",
        visitClass: "special",
        subtitle: "12/31 除夕晚間じょうてつ公車約 18:30 收班、地鐵無通宵，最推薦 3–4 人共乘計程車直達大通／薄野（約 16–20 分鐘、單趟約 ¥3,200–4,200）；若不想跑遠，飯店旁就有 24H 超商、超市、居酒屋與免費大浴場！",
        mapQuery: "大通公園 札幌",
        tip: "⚠️ 12/31 兩大提醒：① 白色燈樹節「大通公園主會場」12/25 已結束、電視塔 22:00 打烊，但旁邊「站前通／南一條通燈海」亮至 22:00–24:00，走 5 分鐘就能逛 24H MEGA 唐吉訶德狸小路店與薄野！② 超市（AEON／CO-OP／北海市場）除夕多提早於 18:00–20:00 打烊，僅 Lawson 等超商 24H；回程計程車建議 22:30–23:00 前叫車。",
        quickLinks: [
          { label: "大通公園", query: "大通公園 札幌" },
          { label: "MEGA 唐吉訶德 狸小路 (24H)", query: "MEGAドン・キホーテ 札幌狸小路本店" },
          { label: "薄野 Nikka 看板", query: "すすきの ニッカウヰスキー看板" },
          { label: "Lawson 川沿4条 (24H)", query: "ローソン 札幌川沿4条店" },
          { label: "北海市場 / CO-OP 超市", query: "コープさっぽろ ソシア店 川沿" },
          { label: "AEON 札幌藻岩店", query: "イオン札幌藻岩店" }
        ],
        mustDo: [
          "前往大通／薄野交通：去程請 APA 櫃檯代叫計程車最省事；回程用 GO 或 Uber App 輸入「アパホテル＆リゾート札幌（川沿4条2丁目）」，3–4 人分攤最划算不吹風",
          "順遊大通周邊：沿站前通／南一條通賞冬季燈海，再步行 5 分鐘逛 24 小時營業的 MEGA 唐吉訶德狸小路本店補貨藥妝零食",
          "留在飯店輕鬆跨年：先泡 APA 館內免費大浴場＆露天風呂，再到步行 2 分鐘的 Lawson 買碗「跨年蕎麥麵（年越しそば）」＋布丁應景跨年！",
          "想吃宵夜或小酌：入住時可先向櫃檯確認飯店 1F「海へ」海鮮居酒屋或鄰近「和食處 とんでん」除夕當晚打烊時間"
        ],
        mustPhoto: [
          "站前通／南一條通整排雪夜樹海點燈（12/31 晚上依然璀璨好拍）",
          "薄野路口招牌「Nikka 威士忌大叔」巨型霓虹看板與雪地夜景",
          "跨年夜戰利品大合照＋便利商店跨年蕎麥麵舉杯倒數紀念照"
        ],
        mustVisit: [
          "大通／薄野區：站前通＆南一條通燈飾、札幌電視塔（至 22:00）、MEGA 唐吉訶德札幌狸小路本店（24H）、薄野拉麵與居酒屋",
          "飯店館內＆步行 2–5 分鐘：APA 免費大浴場、飯店 1F「魚活鮮とあぶり焼 海へ」、Lawson 札幌川沿4条店（24H）、北海市場川沿店、CO-OP ソシア店、和食處 とんでん",
          "飯店步行 10–15 分鐘：AEON 札幌藻岩店（大型超市、藥妝、百元商店，12/31 請留意提早打烊時間）"
        ]
      }
    ]
  },
  {
    day: 5,
    date: "2027/01/01（五）",
    specialTag: "🎍 元旦初詣・新千歲機場最後採買",
    bannerClass: "special-newyear",
    title: "北海道神宮元旦初詣・札幌時計台＆舊道廳車遊・新千歲機場返台",
    route: "北海道神宮 → 札幌市內觀光（路過時計台、北海道舊道廳）→ 北海道新千歲機場 → 高雄小港機場",
    meals: {
      breakfast: "飯店內早餐",
      lunch: "機上精緻餐食",
      dinner: "溫暖的家",
      selfPayMeals: []
    },
    hotel: "溫暖的家",
    notice: "🎍 今日為 1/1 元旦，北海道神宮將湧入大批日本當地人進行新年「初詣」參拜，熱鬧非凡！請務必緊跟團體並留意集合時間。回程 IT261 13:55 起飛，機場伴手禮超好買但記得預留報到與出關時間！",
    stops: [
      {
        id: "d5-s1",
        name: "北海道神宮（2027 元旦初詣！）",
        visitType: "下車參觀",
        visitClass: "stop",
        subtitle: "北海道總鎮守，座落於圓山公園蒼鬱雪林中。元旦當天造訪，正好能親身參與日本最隆重的新年「初詣」參拜！",
        mapQuery: "北海道神宮 札幌",
        tip: "元旦參拜人潮較多，建議先排隊參拜祈福，再衝神宮內「六花亭神宮茶屋」買限定現烤判官餅！參拜禮儀口訣：「二禮、二拍手、一禮」。",
        mustDo: [
          "體驗 2027 年第一天的日本正統「初詣」參拜：投入 5 円硬幣（象徵好緣分）、二禮二拍手一禮許下新年願望",
          "抽 2027 年第一支「御神籤」（還有台灣繁體中文籤可抽！），並入手北海道神宮限定御守或拉拉熊繪馬",
          "必吃神宮境內「六花亭神宮茶屋」限定現烤【判官餅（判官さま）】——熱呼呼蕎麥麻糬包紅豆餡，全北海道只有這裡吃得到！",
          "逛逛元旦限定的神宮參道新年屋台（熱甜酒甘酒、章魚燒、烤團子超有日本過年味）"
        ],
        mustPhoto: [
          "覆滿白雪的壯觀「第二鳥居」與掛著新年巨型稻草繩（注連繩）的神門",
          "雪中莊嚴的北海道神宮正殿與 2027 羊年新年巨型「大繪馬」",
          "站在六花亭茶屋外，手拿冒熱氣的判官餅與免費熱茶特寫"
        ],
        mustVisit: [
          "北海道神宮正殿（新年祈福核心）",
          "授與所（購買限定開運御守、交通安全守、抽繁體中文籤）",
          "六花亭 神宮茶屋（必吃限定判官餅，免費奉茶超暖心！）"
        ]
      },
      {
        id: "d5-s2",
        name: "札幌市內觀光：時計台 & 北海道舊道廳",
        visitType: "路過參觀",
        visitClass: "pass",
        subtitle: "札幌最具代表性的兩座百年明治時期西洋歷史建築，為車上巡禮感受元旦早晨的銀白札幌街景。",
        mapQuery: "札幌市時計台",
        tip: "此站為「車行路過參觀」不下車！建議提前調好手機拍照模式，將鏡頭貼近車窗減少玻璃反光，巴士經過時連拍成功率最高！",
        mustDo: [
          "聽導遊介紹札幌開拓史故事，認識「紅磚舊道廳」與「百年木造時計台」的歷史淵源",
          "巴士接近大通公園周邊時提前準備好相機，專注盯緊窗外地標"
        ],
        mustPhoto: [
          "車窗連拍：高樓大廈之間潔白典雅的「札幌市時計台」大時鐘外牆",
          "車窗連拍：覆著白雪、氣勢恢宏的新巴洛克風格紅磚「北海道舊道廳（赤れんが庁舎）」"
        ],
        mustVisit: [
          "車窗巡禮：札幌市時計台（重要文化財）",
          "車窗巡禮：北海道廳舊紅磚廳舍＆大通公園雪景"
        ]
      },
      {
        id: "d5-s3",
        name: "北海道新千歲機場（最後衝刺採買天堂）",
        visitType: "搭機返台",
        visitClass: "special",
        subtitle: "全北海道最好買、最好逛的機場！國內線航廈 2F 簡直是甜點博物館，3F 還有巧克力世界與拉麵道場。",
        mapQuery: "新千歳空港 国内線ターミナル",
        tip: "虎航 IT261 13:55 起飛（起飛前 1 小時關櫃）。⚠️ 注意：布丁、果醬、起司塗醬、生巧克力冰袋保冷劑等屬於液體/凝膠類，若還沒托運請先放托運行李；已托運完只買常溫餅乾帶上機最安心！",
        mustDo: [
          "最後補齊北海道經典伴手禮：白色戀人、薯條三兄弟、六花亭奶油夾心餅、北菓樓開拓米菓、SNOWS 冬季限定夾心餅",
          "如果時間充裕衝國內線 2F 吃一支「KINOTOYA 極上牛乳霜淇淋」（連續多年機場第一名！）或現烤起司塔",
          "把身上剩餘日幣零錢在機場扭蛋機、販賣機或免稅店花光光"
        ],
        mustPhoto: [
          "3F「Royce' 巧克力世界」透明玻璃烘焙工廠與可愛巧克力模型牆",
          "登機門落地窗拍下停在雪白停機坪上的台灣虎航客機，完美收官！"
        ],
        mustVisit: [
          "國內線 2F 甜點王國＆伴手禮大道（幾乎所有北海道名店一次集齊）",
          "國內線 3F Royce' Chocolate World & 哆啦A夢／Hello Kitty 園區",
          "國內線 3F 北海道拉麵道場（一幻鮮蝦拉麵超人氣，視時間品嚐）"
        ]
      }
    ]
  }
];

const PACKING_GROUPS = [
  {
    group: "💳 證件與財務",
    items: [
      { id: "p01", text: "護照", bags: ["carry"], bagLabels: [{ type: "carry", label: "隨身包包" }] },
      { id: "p02", text: "日幣現鈔＋零錢包（另備台幣 NT$1,500 小費現金）", bags: ["carry"], bagLabels: [{ type: "carry", label: "隨身包包" }] },
      { id: "p03", text: "信用卡（不同銀行 2 張）", bags: ["carry"], bagLabels: [{ type: "carry", label: "隨身包包" }] },
      { id: "p04", text: "手機＋手機掛繩（綁 eSIM）", bags: ["carry"], bagLabels: [{ type: "carry", label: "隨身包包" }] }
    ]
  },
  {
    group: "🧥 衣物配件",
    items: [
      { id: "p05", text: "防風防水羽絨外套 / 大衣 × 1 件", bags: ["wear"], bagLabels: [{ type: "wear", label: "穿身上" }] },
      { id: "p06", text: "中層上衣（毛衣／大學 T）× 3 件", bags: ["checked"], bagLabels: [{ type: "checked", label: "行李箱" }] },
      { id: "p07", text: "一般款發熱衣 × 3～4 件", bags: ["checked"], bagLabels: [{ type: "checked", label: "行李箱" }] },
      { id: "p08", text: "下著（防風寬褲／長裙／褲襪）× 2～3 件", bags: ["checked"], bagLabels: [{ type: "checked", label: "行李箱" }] },
      { id: "p09", text: "貼身內衣褲 × 5 套", bags: ["checked"], bagLabels: [{ type: "checked", label: "行李箱" }] },
      { id: "p10", text: "一般厚度的棉襪／厚毛襪 × 4～5 雙", bags: ["checked"], bagLabels: [{ type: "checked", label: "行李箱" }] },
      {
        id: "p11",
        text: "迪卡儂 NH500 防水刷毛雪靴 × 1 雙（穿身上）＋輕便拖鞋（行李箱）",
        bags: ["wear", "checked"],
        bagLabels: [
          { type: "wear", label: "雪靴穿身上" },
          { type: "checked", label: "拖鞋行李箱" }
        ]
      },
      { id: "p12", text: "遮耳毛帽 × 1 頂、圍巾 × 1 條", bags: ["carry"], bagLabels: [{ type: "carry", label: "隨身包包" }] },
      { id: "p13", text: "防風防水觸控手套 × 1 雙", bags: ["carry"], bagLabels: [{ type: "carry", label: "隨身包包" }] }
    ]
  },
  {
    group: "🔌 3C 與抗寒",
    items: [
      { id: "p14", text: "充電線＋充電頭", bags: ["checked"], bagLabels: [{ type: "checked", label: "行李箱" }] },
      { id: "p15", text: "保溫瓶（過安檢前請先倒空）", bags: ["carry"], bagLabels: [{ type: "carry", label: "隨身包包" }] },
      {
        id: "p16",
        text: "行動電源（限帶 2 顆放隨身、機上禁用）＋暖暖包（少量隨身、大量放行李箱）",
        bags: ["carry", "checked"],
        bagLabels: [
          { type: "carry", label: "隨身包包" },
          { type: "checked", label: "大量暖暖包行李箱" }
        ]
      },
      { id: "p17", text: "眼鏡＋重複使用型防霧眼鏡布＋太陽眼鏡＋隱形眼鏡＋眼藥水", bags: ["carry"], bagLabels: [{ type: "carry", label: "隨身包包" }] }
    ]
  },
  {
    group: "🧴 保濕與藥品",
    items: [
      { id: "p18", text: "凡士林、護手霜（隨身單瓶須 100ml 以下）", bags: ["carry"], bagLabels: [{ type: "carry", label: "隨身包包" }] },
      { id: "p19", text: "盥洗用品（洗面乳、卸妝乳、牙刷膏、刮鬍刀、牙線棒、化妝水、棉花棒、髮夾、梳子、髮圈、面膜、搓澡巾、洗髮乳、髮膠）／適膚樂高保濕乳液／化妝包", bags: ["checked"], bagLabels: [{ type: "checked", label: "行李箱" }] },
      { id: "p20", text: "個人常備藥（感冒、止痛、腸胃、暈車藥、OK 繃）", bags: ["carry"], bagLabels: [{ type: "carry", label: "隨身包包" }] },
      { id: "p21", text: "口罩數個", bags: ["carry"], bagLabels: [{ type: "carry", label: "隨身包包" }] }
    ]
  },
  {
    group: "🎒 其他必備與收納",
    items: [
      { id: "p22", text: "隨身面紙＋護墊＋小垃圾袋＋折疊購物袋＋雨傘＋行李秤＋飲料提袋", bags: ["carry"], bagLabels: [{ type: "carry", label: "隨身包包" }] },
      { id: "p23", text: "衣物壓縮袋＋保冰袋＋汙衣袋", bags: ["checked"], bagLabels: [{ type: "checked", label: "行李箱" }] }
    ]
  },
  {
    group: "📸 拍照遊玩",
    items: [
      { id: "p24", text: "自拍棒＋路人魚（提醒：金屬大支或過長自拍棒建議改托運）", bags: ["carry"], bagLabels: [{ type: "carry", label: "隨身包包" }] },
      { id: "p25", text: "雪夾（做雪球／鴨鴨玩雪超好玩！）", bags: ["checked"], bagLabels: [{ type: "checked", label: "行李箱" }] }
    ]
  }
];

/* =====================================================
   State & Storage Helpers
   ===================================================== */
let activeDay = "all";
let activeCategory = "all";
let activeBagFilter = "all";
let searchQuery = "";
let snowEnabled = true;

function loadCheckedMap(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "{}");
  } catch {
    return {};
  }
}

function saveCheckedMap(key, map) {
  try {
    localStorage.setItem(key, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

let checkedRecs = loadCheckedMap(STORAGE_KEY_RECS);
let checkedPack = loadCheckedMap(STORAGE_KEY_PACK);

/* =====================================================
   Render Itinerary
   ===================================================== */
function getItemId(stopId, category, idx) {
  return `${stopId}-${category}-${idx}`;
}

function countAllRecs() {
  let total = 0;
  let done = 0;
  ITINERARY_DATA.forEach((day) => {
    day.stops.forEach((stop) => {
      ["mustDo", "mustPhoto", "mustVisit"].forEach((key) => {
        stop[key].forEach((_, idx) => {
          total += 1;
          if (checkedRecs[getItemId(stop.id, key, idx)]) {
            done += 1;
          }
        });
      });
    });
  });
  return { total, done };
}

function countDayRecs(dayObj) {
  let total = 0;
  let done = 0;
  dayObj.stops.forEach((stop) => {
    ["mustDo", "mustPhoto", "mustVisit"].forEach((key) => {
      stop[key].forEach((_, idx) => {
        total += 1;
        if (checkedRecs[getItemId(stop.id, key, idx)]) {
          done += 1;
        }
      });
    });
  });
  return { total, done };
}

function updateProgressUI() {
  const { total, done } = countAllRecs();
  const pct = total ? Math.round((done / total) * 100) : 0;
  const fillEl = document.getElementById("overall-progress-fill");
  const textEl = document.getElementById("overall-progress-text");
  if (fillEl) fillEl.style.width = `${pct}%`;
  if (textEl) textEl.textContent = `${done} / ${total}`;

  ITINERARY_DATA.forEach((dayObj) => {
    const badge = document.querySelector(`[data-day-progress="${dayObj.day}"]`);
    if (badge) {
      const stat = countDayRecs(dayObj);
      badge.textContent = `本日打卡 ${stat.done} / ${stat.total}`;
    }
  });
}

function matchesSearch(stop, dayObj, query) {
  if (!query) return true;
  const q = query.trim().toLowerCase();
  const haystack = [
    `day ${dayObj.day}`,
    `day${dayObj.day}`,
    dayObj.date,
    stop.name,
    stop.visitType,
    stop.subtitle,
    stop.tip || "",
    ...stop.mustDo,
    ...stop.mustPhoto,
    ...stop.mustVisit
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(q);
}

function renderRecBox(stopId, categoryKey, cssClass, titleHtml, items) {
  const listHtml = items
    .map((text, idx) => {
      const itemId = getItemId(stopId, categoryKey, idx);
      const isChecked = !!checkedRecs[itemId];
      return `
        <li class="rec-item ${isChecked ? "checked" : ""}">
          <label>
            <input type="checkbox" data-rec-id="${itemId}" ${isChecked ? "checked" : ""} />
            <span>${text}</span>
          </label>
        </li>
      `;
    })
    .join("");

  return `
    <div class="rec-box ${cssClass}">
      <h4 class="rec-heading">${titleHtml}</h4>
      <ul class="rec-items">${listHtml}</ul>
    </div>
  `;
}

function renderItinerary() {
  const container = document.getElementById("itinerary-container");
  if (!container) return;

  const filteredDays = ITINERARY_DATA.filter((d) =>
    activeDay === "all" ? true : String(d.day) === String(activeDay)
  );

  const htmlParts = [];

  filteredDays.forEach((dayObj) => {
    const matchingStops = dayObj.stops.filter((stop) =>
      matchesSearch(stop, dayObj, searchQuery)
    );

    if (matchingStops.length === 0) return;

    const dayStat = countDayRecs(dayObj);
    const isSelfLunch = dayObj.meals.selfPayMeals.includes("lunch");
    const isSelfDinner = dayObj.meals.selfPayMeals.includes("dinner");

    const stopsHtml = matchingStops
      .map((stop, idx) => {
        const showDo = activeCategory === "all" || activeCategory === "do";
        const showPhoto = activeCategory === "all" || activeCategory === "photo";
        const showVisit = activeCategory === "all" || activeCategory === "visit";

        const recBoxes = [
          showDo ? renderRecBox(stop.id, "mustDo", "rec-do", "🔥 一定要做", stop.mustDo) : "",
          showPhoto ? renderRecBox(stop.id, "mustPhoto", "rec-photo", "📸 一定要拍照", stop.mustPhoto) : "",
          showVisit ? renderRecBox(stop.id, "mustVisit", "rec-visit", "📍 一定要去", stop.mustVisit) : ""
        ]
          .filter(Boolean)
          .join("");

        const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stop.mapQuery)}`;
        const quickLinksHtml =
          stop.quickLinks && stop.quickLinks.length
            ? `<div class="quick-links-bar">
                <span class="quick-links-label">📍 一鍵地圖導航：</span>
                ${stop.quickLinks
                  .map(
                    (ql) =>
                      `<a class="quick-map-chip" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ql.query)}" target="_blank" rel="noopener noreferrer">🗺️ ${ql.label}</a>`
                  )
                  .join("")}
              </div>`
            : "";

        return `
          <article class="stop-card">
            <div class="stop-header">
              <div class="stop-title-group">
                <div class="stop-order">${idx + 1}</div>
                <div>
                  <h3 class="stop-name">
                    <span>${stop.name}</span>
                    <span class="visit-tag ${stop.visitClass}">${stop.visitType}</span>
                  </h3>
                  <p class="stop-subtitle">${stop.subtitle}</p>
                </div>
              </div>
              <a class="map-link" href="${mapUrl}" target="_blank" rel="noopener noreferrer">🗺️ Google 地圖</a>
            </div>
            ${stop.tip ? `<div class="stop-tip-banner"><strong>💡 在地小撇步：</strong>${stop.tip}</div>` : ""}
            ${quickLinksHtml}
            <div class="rec-grid ${activeCategory !== "all" ? "single-col" : ""}">
              ${recBoxes}
            </div>
          </article>
        `;
      })
      .join("");

    htmlParts.push(`
      <section class="day-section" id="day-${dayObj.day}">
        <div class="day-banner ${dayObj.bannerClass}">
          <div class="day-banner-top">
            <div class="day-number-wrap">
              <span class="day-pill">DAY ${dayObj.day}</span>
              <span class="day-date">${dayObj.date}</span>
              <span class="day-special-tag">${dayObj.specialTag}</span>
            </div>
            <span class="day-progress-pill" data-day-progress="${dayObj.day}">
              本日打卡 ${dayStat.done} / ${dayStat.total}
            </span>
          </div>
          <h3 class="day-title">${dayObj.title}</h3>
          <p class="day-route-text">🚌 路線：${dayObj.route}</p>
          <div class="day-logistics">
            <div class="logistics-box">
              <span class="logistics-label">🍳 早餐</span>
              <strong>${dayObj.meals.breakfast}</strong>
            </div>
            <div class="logistics-box ${isSelfLunch ? "self-pay" : ""}">
              <span class="logistics-label">🍱 午餐</span>
              <strong>${dayObj.meals.lunch}</strong>
            </div>
            <div class="logistics-box ${isSelfDinner ? "self-pay" : ""}">
              <span class="logistics-label">🦀 晚餐</span>
              <strong>${dayObj.meals.dinner}</strong>
            </div>
            <div class="logistics-box">
              <span class="logistics-label">🏨 住宿</span>
              <strong>${dayObj.hotel}</strong>
            </div>
          </div>
        </div>
        ${dayObj.notice ? `<p class="day-notice"><span>📣</span><span>${dayObj.notice}</span></p>` : ""}
        <div class="stops-list">
          ${stopsHtml}
        </div>
      </section>
    `);
  });

  if (htmlParts.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <p>找不到符合「<strong>${searchQuery}</strong>」的行程或攻略，換個關鍵字試試看吧！（例如：企鵝、夜景、泡芙、溫泉、螃蟹）</p>
      </div>
    `;
  } else {
    container.innerHTML = htmlParts.join("");
  }

  updateProgressUI();
}

/* =====================================================
   Render Packing Checklist
   ===================================================== */
function renderPackingList() {
  const listEl = document.getElementById("packing-list");
  const badgeEl = document.getElementById("packing-progress");
  if (!listEl) return;

  let totalAll = 0;
  let doneAll = 0;
  PACKING_GROUPS.forEach((g) => {
    g.items.forEach((item) => {
      totalAll += 1;
      if (checkedPack[item.id]) doneAll += 1;
    });
  });

  const sectionsHtml = PACKING_GROUPS.map((g) => {
    const filteredItems = g.items.filter((item) =>
      activeBagFilter === "all" ? true : item.bags.includes(activeBagFilter)
    );
    if (filteredItems.length === 0) return "";

    const itemsHtml = filteredItems
      .map((item) => {
        const isChecked = !!checkedPack[item.id];
        const tagsHtml = item.bagLabels
          .map((b) => `<span class="bag-tag ${b.type}">${b.label}</span>`)
          .join("");
        return `
          <label class="pack-item ${isChecked ? "checked" : ""}">
            <input type="checkbox" data-pack-id="${item.id}" ${isChecked ? "checked" : ""} />
            <span class="pack-item-body">
              <span class="pack-text">${item.text}</span>
              <span class="pack-tags">${tagsHtml}</span>
            </span>
          </label>
        `;
      })
      .join("");

    return `
      <div class="pack-group">
        <h4 class="pack-group-title">${g.group}</h4>
        <div class="pack-group-list">${itemsHtml}</div>
      </div>
    `;
  })
    .filter(Boolean)
    .join("");

  listEl.innerHTML = sectionsHtml;

  if (badgeEl) {
    badgeEl.textContent = `${doneAll} / ${totalAll} 已準備`;
  }
}

/* =====================================================
   Subtle Snow Effect
   ===================================================== */
function initSnow() {
  const layer = document.getElementById("snow-layer");
  if (!layer) return;
  const count = 26;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i += 1) {
    const flake = document.createElement("div");
    flake.className = "snowflake";
    const size = (Math.random() * 5 + 3).toFixed(1);
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.left = `${(Math.random() * 100).toFixed(2)}%`;
    flake.style.opacity = (Math.random() * 0.55 + 0.25).toFixed(2);
    flake.style.animationDuration = `${(Math.random() * 9 + 8).toFixed(1)}s`;
    flake.style.animationDelay = `${(Math.random() * -14).toFixed(1)}s`;
    frag.appendChild(flake);
  }
  layer.appendChild(frag);
}

/* =====================================================
   Event Bindings
   ===================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initSnow();
  renderItinerary();
  renderPackingList();

  // Day switcher
  document.querySelectorAll(".day-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".day-tab").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      activeDay = btn.dataset.day;
      renderItinerary();
      const target = document.getElementById("itinerary");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Category filter
  document.querySelectorAll(".cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".cat-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category;
      renderItinerary();
    });
  });

  // Search input
  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderItinerary();
    });
  }

  // Recommendation checkbox delegation
  const itineraryContainer = document.getElementById("itinerary-container");
  if (itineraryContainer) {
    itineraryContainer.addEventListener("change", (e) => {
      const cb = e.target;
      if (!cb.matches('input[type="checkbox"][data-rec-id]')) return;
      const id = cb.dataset.recId;
      checkedRecs[id] = cb.checked;
      saveCheckedMap(STORAGE_KEY_RECS, checkedRecs);
      const li = cb.closest(".rec-item");
      if (li) li.classList.toggle("checked", cb.checked);
      updateProgressUI();
    });
  }

  // Bag filter pills
  document.querySelectorAll(".bag-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".bag-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeBagFilter = btn.dataset.bag;
      renderPackingList();
    });
  });

  // Packing checkbox delegation
  const packingList = document.getElementById("packing-list");
  if (packingList) {
    packingList.addEventListener("change", (e) => {
      const cb = e.target;
      if (!cb.matches('input[type="checkbox"][data-pack-id]')) return;
      const id = cb.dataset.packId;
      checkedPack[id] = cb.checked;
      saveCheckedMap(STORAGE_KEY_PACK, checkedPack);
      renderPackingList();
    });
  }

  // Reset checklists
  const resetBtn = document.getElementById("reset-checklist-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (!window.confirm("確定要清除所有攻略打卡與行李清單的打勾紀錄嗎？")) return;
      checkedRecs = {};
      checkedPack = {};
      saveCheckedMap(STORAGE_KEY_RECS, checkedRecs);
      saveCheckedMap(STORAGE_KEY_PACK, checkedPack);
      renderItinerary();
      renderPackingList();
    });
  }

  // Toggle snow
  const snowBtn = document.getElementById("toggle-snow-btn");
  const snowLayer = document.getElementById("snow-layer");
  if (snowBtn && snowLayer) {
    snowBtn.addEventListener("click", () => {
      snowEnabled = !snowEnabled;
      snowLayer.classList.toggle("hidden", !snowEnabled);
      snowBtn.textContent = snowEnabled ? "❄️ 飄雪：開" : "❄️ 飄雪：關";
    });
  }

  // Share link button (native mobile share or copy URL)
  const shareBtn = document.getElementById("share-link-btn");
  if (shareBtn) {
    shareBtn.addEventListener("click", async () => {
      const shareData = {
        title: "❄️ 北海道跨年五日遊｜每日行程＆必做必拍攻略",
        text: "2026/12/28–2027/01/01 北海道五日遊行程手冊，點開即可看每日必做、必拍、必去與地圖導航！",
        url: window.location.href
      };
      try {
        if (navigator.share && window.location.protocol.startsWith("http")) {
          await navigator.share(shareData);
          return;
        }
        if (navigator.clipboard && window.location.href) {
          await navigator.clipboard.writeText(window.location.href);
          const orig = shareBtn.textContent;
          shareBtn.textContent = "✅ 已複製連結";
          setTimeout(() => {
            shareBtn.textContent = orig;
          }, 2200);
          return;
        }
      } catch {
        // Fallback below if user cancels share or clipboard unavailable
      }
      window.prompt("請複製以下網址傳給同行旅伴：", window.location.href);
    });
  }

  // Print button
  const printBtn = document.getElementById("print-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }
});
