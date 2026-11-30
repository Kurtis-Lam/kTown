(function () {
  const U = "P2 · 玩偶之家 · 分析點與引文";
  const P = "PAPER 2 · 玩偶之家";
  const Q = (en, ref, zh) => "<div class='quote'>" + en + "<span class='ref'>" + ref + (zh ? "　譯：" + zh : "") + "</span></div>";
  IB.setNotes("chia", {
    pages: [
      {
        id: "chia-a01", after: "chia-dh-00", code: "A01", unit: U, paper: P,
        title: "分析點 1　書名與核心隱喻：玩偶與遊戲間",
        summary: "「玩偶」與「家」兩個詞合起來，把婚姻寫成一場被安排好的遊戲；第三幕諾拉自己說破這個隱喻。",
        keypoints: [
          "書名把「家」寫成<strong>玩具房</strong>：看似溫暖，實為被規訓的舞台；挪威原題直譯即「一個玩偶之家」。",
          "諾拉在第三幕才說破：她是父親的「玩偶孩子」，之後是丈夫的「玩偶妻子」——<strong>同一個遊戲由父權傳到夫權</strong>。",
          "<strong>重複的 doll 句式</strong>（doll-child → doll-wife → my dolls）說明這是一種代代相傳的結構，而非個別人的過錯。",
          "「遊戲間」把婚姻從平等的伙伴關係<strong>降格為表演與玩耍</strong>；玩偶沒有選擇，只能被擺弄。",
          "全劇意象推進：甜食、聖誕樹、暱稱（第一幕）→ 舞蹈與焦慮（第二幕）→ 卸下舞衣、坐下談話（第三幕）：<strong>玩偶逐步脫去道具而成為人</strong>。",
        ],
        concepts: [
          { h: "引文：「玩偶孩子」——父權的第一代", b: Q("He called me his doll-child, and he played with me just as I used to play with my dolls.", "第三幕　諾拉談父親", "他叫我他的玩偶孩子，像我從前玩洋娃娃那樣玩我。") + "<p class='note'>手法：<strong>比喻＋對稱句式</strong>——「他玩我」對應「我玩洋娃娃」，被玩者與玩者的位置被一句話翻轉，令讀者看見權力關係的複製。</p><p class='note'>主題：父親給了她一個「討人喜歡的孩子」身份，這個身份後來由丈夫繼承（見課堂 S20：父權 → 夫權）。</p>" },
          { h: "引文：「玩偶妻子」與「遊戲室」", b: Q("I have been your doll-wife, just as at home I was papa's doll-child.", "第三幕　諾拉對海爾默", "我是你的玩偶妻子，就像我在家時是爸爸的玩偶孩子。") + Q("Our home has been nothing but a playroom.", "第三幕", "我們的家不過是一間遊戲室。") + "<p class='note'>手法：<strong>平行結構</strong>（your doll-wife / papa's doll-child）＋<strong>限定詞 nothing but</strong>，以否定一切的語氣收束八年婚姻。</p><p class='note'>效果：「家」由溫馨的避風港變成<strong>舞台佈景</strong>；孩子們也成了她的「玩偶」，說明她也在重複同一套角色分配。</p>" },
          { h: "怎樣放大：由書名推到主題", b: "<p>「玩偶」→ 被他人擺弄、沒有自主（身份）；「家」→ 封閉的室內空間（權力的場所）；「之」→ 屬於誰（所有權）。三個詞可分別連到<strong>身份、空間、權力</strong>，是比較論文的好起點。</p>" },
        ],
        tips: ["引用「doll」句式時，點出它的<strong>重複</strong>：重複本身就說明這是結構而非偶發。", "把書名放在引言和結論呼應，顯示你把握全劇的整體意義。"],
      },
      {
        id: "chia-a02", after: "chia-a01", code: "A02", unit: U, paper: P,
        title: "分析點 2　稱呼與語氣：寵物式暱稱",
        summary: "海爾默開場的一連串暱稱把諾拉寫成寵物；語言本身就是控制的工具。",
        keypoints: [
          "第一幕開場，海爾默連用<strong>雲雀、松鼠、浪費鬼</strong>稱呼諾拉；全是小動物或孩子式的暱稱。",
          "稱呼的結構：<strong>my little ＋ 動物</strong>——「my」表示佔有，「little」表示幼化，兩者合起來是<strong>物化與矮化</strong>。",
          "動詞也屬於動物：<strong>twittering（啁啾）、bustling（忙碌）</strong>，不是人類說話與行動的詞。",
          "暱稱以「用處」定義她：唱歌討喜、忙碌可愛、花錢任性——她的價值就是<strong>取悅與消費</strong>。",
          "「That is like a woman!」把個別行為歸為<strong>女性的共性</strong>，是刻板印象的語言形式（見 S03）。",
          "「Very like your father」把諾拉的缺點歸到<strong>遺傳</strong>，預告第三幕「父親的毛病」之說（見 A04）。",
        ],
        concepts: [
          { h: "引文：開場的三個「my little」", b: Q("Is that my little lark twittering out there?", "第一幕　海爾默", "是我的小雲雀在外面嘰嘰喳喳嗎？") + Q("Is it my little squirrel bustling about?", "第一幕", "是我的小松鼠在忙來忙去嗎？") + Q("Has my little spendthrift been wasting money again?", "第一幕", "我的小浪費鬼又在亂花錢了嗎？") + "<p class='note'>手法：<strong>排比式疑問句</strong>——連續三問，語氣寵溺，卻不期待回答；問句形式把諾拉放在「被檢視」的位置。</p><p class='note'>效果：開場即建立<strong>權力不對等</strong>；與第三幕「不幸的東西、偽君子、罪犯」的稱呼形成鮮明對照（S23）。</p>" },
          { h: "引文：「像女人」與「像爸爸」", b: Q("That is like a woman!", "第一幕　海爾默談諾拉不節制花錢", "這就是女人啊！") + Q("You are an odd little soul. Very like your father.", "第一幕　海爾默", "你這個古怪的小東西，真像你爸爸。") + "<p class='note'>分析：兩句都把個人行為<strong>歸因於類別</strong>（女人、父親的血統），使批評看似「自然」而無須論證。這與課堂 S03「你真是個女人」同類。</p>" },
        ],
        tips: ["寫稱呼時，先列出詞語，再分析「結構（my little）→ 動詞 → 用處」，最後連到<strong>權力關係</strong>。", "與結局的稱呼對比，是展示「變化前—轉折點—變化後」的現成材料。"],
      },
      {
        id: "chia-a03", after: "chia-a02", code: "A03", unit: U, paper: P,
        title: "分析點 3　金錢、債務與法律",
        summary: "海爾默說教「債務使家不自由不美」，而諾拉的借款卻救了他；法律只問行為、不問動機，令她的愛成為罪。",
        keypoints: [
          "海爾默的道德說教：<strong>債務＝不自由、不美</strong>；諷刺的是，他的命正是靠妻子的借款救回。",
          "諾拉的秘密是<strong>愛的行動</strong>，在法律面前卻是罪——個人道德與社會制度的衝突。",
          "<strong>「It was I who saved…」</strong>的強調句顯示她是行動的主體，與「小雲雀」的形象相反。",
          "法律「不問動機」：諾拉直覺地判斷這種法律<strong>很愚蠢</strong>——對制度的質疑由此開始（S17）。",
          "女性在法律與經濟上沒有自主地位（借款需丈夫同意，課堂 p.69）；金錢權力與性別權力互相纏繞。",
        ],
        concepts: [
          { h: "引文：債務的道德說教", b: Q("There can be no freedom or beauty about a home life that depends on borrowing and debt.", "第一幕　海爾默", "靠借貸過日子的家，既談不上自由，也談不上美。") + "<p class='note'>手法：<strong>絕對化的否定句式</strong>（There can be no…）——語氣權威，毫無商量餘地；並把金錢問題上升到<strong>自由與美</strong>的審美和道德層面。</p><p class='note'>戲劇反諷：觀眾已知（或即將知道）這個「自由、美的家」正建立在諾拉的借款之上。</p>" },
          { h: "引文：「是我」", b: Q("It was I who saved Torvald's life.", "第一幕　諾拉對林德太太", "是我救了托瓦德的命。") + Q("Papa didn't give us a shilling. It was I who procured the money.", "第一幕", "爸爸一分錢也沒給我們，錢是我弄來的。") + "<p class='note'>手法：<strong>分裂句（cleft sentence）</strong>——It was I who… 把主語推到句首強調。</p><p class='note'>效果：諾拉在人前扮演的「玩偶」與她私下的<strong>行動力與責任感</strong>形成對比，為後來的覺醒埋下伏筆。</p>" },
          { h: "引文：法律與動機", b: Q("The law cares nothing about motives.", "第二幕　克洛斯塔", "法律不管動機。") + Q("Then it must be a very foolish law.", "第二幕　諾拉", "那一定是條非常愚蠢的法律。") + "<p class='note'>分析：諾拉的回應短而直接，顯出她<strong>單純、缺乏法律知識</strong>，卻本能地以「公道」衡量法律；這與課堂 S17 的「想讓我尊重法律，就讓法律值得尊重」相通。</p>" },
        ],
        tips: ["把「金錢」連到三個層面：經濟權力（誰掌管錢）、法律地位（誰能簽名借款）、道德話語（誰有資格說教）。"],
      },
      {
        id: "chia-a04", after: "chia-a03", code: "A04", unit: U, paper: P,
        title: "分析點 4　海爾默：原諒、遺傳與名譽",
        summary: "第三幕海爾默的反應揭露「愛」的條件：名譽受威脅時，保護者立刻變成審判者；原諒也只是佔有的升級。",
        keypoints: [
          "讀信後，海爾默先想到的是<strong>自己的幸福與前途</strong>——「my」重複，自我中心暴露無遺。",
          "他把諾拉的行為歸因於<strong>父親的遺傳</strong>：「沒有宗教，沒有道德，沒有責任感」。",
          "第二封信到來後，他立即「原諒」：但原諒的邏輯是<strong>「加倍屬於他」</strong>——寬恕＝佔有的升級。",
          "「名譽」高於愛：他說男人不會為愛人犧牲名譽；諾拉反駁，女人<strong>一直在這樣做</strong>。",
          "前後反差：保護者 → 施暴者 → 虛偽的恩賜者；他的「愛」是有條件的表演（S22–S24）。",
        ],
        concepts: [
          { h: "引文：讀第一封信後", b: Q("Now you have destroyed all my happiness. You have ruined all my future.", "第三幕　海爾默", "你毀了我所有的幸福，毀了我整個前途。") + Q("No religion, no morality, no sense of duty—.", "第三幕", "沒有宗教，沒有道德，沒有責任感——") + "<p class='note'>手法：<strong>排比的指責</strong>（no… no… no…）＋破折號的中斷，顯示情緒失控；動詞 destroyed／ruined 誇張而絕對。</p><p class='note'>主題：他以「我的」為中心計算損失，完全沒有問過諾拉為何這樣做。</p>" },
          { h: "引文：原諒的邏輯", b: Q("It seems as if that had made her, as it were, doubly his own; he has given her a new life, so to speak.", "第三幕　海爾默", "彷彿這使她可以說加倍屬於他；他給了她一次新生，姑且這麼說。") + "<p class='note'>手法：<strong>含糊語</strong>（as it were、so to speak）與<strong>所有格</strong>（his own）。含糊語顯出他自我欣賞的姿態，所有格則暴露「妻子是他的所有物」。</p><p class='note'>效果：原諒被寫成<strong>恩賜</strong>，再一次把諾拉放在被動、被擁有的位置（連 S18 煤氣燈效應）。</p>" },
          { h: "引文：名譽與犧牲", b: Q("But no man would sacrifice his honour for the one he loves.", "第三幕　海爾默", "可是沒有一個男人會為所愛的人犧牲名譽。") + Q("It is a thing hundreds of thousands of women have done.", "第三幕　諾拉", "成千上萬的女人都這樣做過。") + "<p class='note'>分析：兩句的對比把<strong>性別不對等</strong>概括為社會事實：男人的「榮譽」可以凌駕愛，女人的犧牲則被視為理所當然。諾拉由個人遭遇推到普遍的女性處境。</p>" },
        ],
        tips: ["分析海爾默的語言時，區分三種聲音：<strong>寵溺</strong>（第一幕）、<strong>暴怒</strong>（讀第一封信）、<strong>虛偽的寬容</strong>（讀第二封信）。"],
      },
      {
        id: "chia-a05", after: "chia-a04", code: "A05", unit: U, paper: P,
        title: "分析點 5　秘密與偽裝：蛋白杏仁餅與借款",
        summary: "小謊（甜食）與大謊（借款）形成「隱瞞」的雙重呼應：撒謊成為玩偶突破角色的最初練習。",
        keypoints: [
          "<strong>蛋白杏仁餅</strong>是小秘密，<strong>借款</strong>是大秘密；兩者都是「不能讓丈夫知道的事」。",
          "海爾默的禁令控制的是諾拉的<strong>身體與慾望</strong>（S15）；偷吃是對控制的微小反抗。",
          "對話形式：海爾默用問句「檢查」，諾拉以「<strong>I assure you…</strong>」過度保證——越強調，越顯得心虛。",
          "破折號中斷（really—）顯示<strong>欲言又止</strong>：台詞裡的停頓比內容更有戲。",
          "第二幕的核心台詞「丈夫絕不能知道」揭示動機：她要保護的是<strong>丈夫的自尊與兩人的完美婚姻</strong>。",
        ],
        concepts: [
          { h: "引文：蛋白杏仁餅的盤問", b: Q("Not even taken a bite at a macaroon or two?", "第一幕　海爾默", "連一兩塊蛋白杏仁餅也沒偷咬一口？") + Q("No, Torvald, I assure you really—", "第一幕　諾拉", "沒有，托瓦德，我向你保證——") + "<p class='note'>手法：<strong>反問式盤問</strong>與<strong>未完成句</strong>。海爾默的「Not even…?」語氣像對孩子問話；諾拉的破折號顯示她在撒謊，也顯示她對這種控制已經學會敷衍。</p>" },
          { h: "引文：真正的秘密", b: Q("My husband must never get to know anything about it.", "第二幕　諾拉", "我丈夫絕不能知道這件事。") + "<p class='note'>分析：must never 的強烈禁止語氣顯示這個秘密對她而言<strong>既是驕傲也是恐懼</strong>；同時說明她把婚姻的「完美」當成必須維護的表演（見課堂 S17：引以為傲的秘密）。</p>" },
        ],
        tips: ["把小謊與大謊並置分析：說明<strong>隱瞞如何由玩偶的小反抗，發展成改變命運的決定</strong>。"],
      },
      {
        id: "chia-a06", after: "chia-a05", code: "A06", unit: U, paper: P,
        title: "分析點 6　意象：聖誕樹",
        summary: "聖誕樹與諾拉同樣被裝飾、被觀賞；它在三幕中的狀態與諾拉的心理歷程完全同步。",
        keypoints: [
          "第一幕：樹要「藏好」，<strong>裝飾好之後</strong>才讓孩子看見——如同諾拉要盛裝打扮後才示人（課堂 p.56、p.115）。",
          "第二幕舞台提示：樹被<strong>拔光裝飾</strong>、枝椏<strong>凌亂</strong>、蠟燭<strong>燒盡</strong>——對應她的焦慮與秘密將暴露的恐慌。",
          "第三幕：樹被完全遺忘（課堂 S12）——對應她決定拋棄舊身份。",
          "<strong>三個形容語</strong>（stripped、burnt-down、dishevelled）全是殘破的狀態詞，舞台提示就是主題的視覺化。",
          "意象要<strong>放大</strong>：樹 → 諾拉 → 被裝飾的女性 → 社會對女性的要求。",
        ],
        concepts: [
          { h: "引文：第一幕的「藏好」", b: Q("Be sure the children do not see it until this evening, when it is dressed.", "第一幕　諾拉對女僕", "千萬別讓孩子們看見，要等到今晚裝飾好之後。") + "<p class='note'>分析：重點在 <strong>dressed</strong>——「裝飾」與「穿衣打扮」是同一個詞。樹與人都需要被「打扮」好，才合乎被觀賞的標準。</p>" },
          { h: "舞台提示：第二幕的殘樹", b: Q("stripped of its ornaments and with burnt-down candle-ends on its dishevelled branches", "第二幕開場　舞台提示", "聖誕樹被拔光裝飾，凌亂的枝椏上只剩燒盡的蠟燭頭") + "<p class='note'>手法：<strong>舞台提示的象徵功能</strong>——不寫人物心情，只寫物件，讓觀眾自行把物的狀態與人的心理對應（回扣 S11）。</p><p class='note'>效果：由第一幕的「準備」變成第二幕的「殘破」，製造時間流逝與壓力累積的視覺證據。</p>" },
          { h: "三幕對照", b: "<div class='table-wrap'><table><tr><th>幕</th><th>聖誕樹</th><th>諾拉</th></tr><tr><td>第一</td><td>嶄新、被藏好、等待裝飾</td><td>努力扮演快樂小妻子</td></tr><tr><td>第二</td><td>拔光裝飾、燭盡、凌亂</td><td>秘密將暴露、焦慮恐慌</td></tr><tr><td>第三</td><td>被遺忘（課堂版）</td><td>決定拋棄舊身份</td></tr></table></div>" },
        ],
        tips: ["意象題的標準段落：<strong>物（樹）→ 狀態變化 → 對應人物心理 → 擴大到社會對女性的要求</strong>。"],
      },
    ],
  });
})();
