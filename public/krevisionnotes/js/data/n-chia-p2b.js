(function () {
  const U = "P2 · 玩偶之家 · 分析點與引文";
  const P = "PAPER 2 · 玩偶之家";
  const Q = (en, ref, zh) => "<div class='quote'>" + en + "<span class='ref'>" + ref + (zh ? "　譯：" + zh : "") + "</span></div>";
  IB.setNotes("chia", {
    pages: [
      {
        id: "chia-a07", after: "chia-a06", code: "A07", unit: U, paper: P,
        title: "分析點 7　意象：疾病與遺傳",
        summary: "蘭克醫生的病用美食暗語說出，海爾默的「遺傳」說則把道德問題疾病化；兩者都揭示社會的虛偽。",
        keypoints: [
          "蘭克把自己的病歸因於<strong>父親年輕時的放蕩</strong>——病是上一代的罪，由無辜的人承擔。",
          "他和諾拉用<strong>美食清單</strong>（蘆筍、鵝肝醬、松露、生蠔、波特酒、香檳）替代性病之名：<strong>委婉語</strong>反映中產階級不能直言醜事。",
          "「innocent spine」強調<strong>無辜的受害者</strong>：身體承擔了父輩的後果。",
          "海爾默同樣以「遺傳」解釋諾拉的缺點（見 A02、A04）：<strong>疾病隱喻</strong>貫穿全劇——社會把問題歸為個人血統，而不問制度。",
          "疾病＋遺傳＝全劇的<strong>因果鏈</strong>：上一代的選擇如何壓在下一代身上，與「玩偶」代代傳遞（A01）呼應。",
        ],
        concepts: [
          { h: "引文：蘭克談父親", b: Q("My poor innocent spine has to suffer for my father's youthful amusements.", "第二幕　蘭克", "我這可憐無辜的脊椎，要為父親年輕時的尋歡作樂受罪。") + "<p class='note'>手法：<strong>擬人</strong>（脊椎「受罪」）＋<strong>形容詞 innocent</strong>。身體被寫成獨立的受害者，強調責任與後果的錯位。</p>" },
          { h: "引文：以美食代替病名", b: Q("I suppose you mean that he was too partial to asparagus and pate de foie gras, don't you?", "第二幕　諾拉", "你是說他太愛吃蘆筍和鵝肝醬，是不是？") + Q("Yes, and to truffles.", "第二幕　蘭克", "對，還有松露。") + Q("Oysters, of course, that goes without saying.", "第二幕　蘭克", "當然還有生蠔，這不用說。") + Q("And heaps of port and champagne.", "第二幕　諾拉", "還有大量的波特酒和香檳。") + "<p class='note'>手法：<strong>列舉＋委婉語＋潛台詞</strong>。奢華珍饈暗指荒淫的生活；兩人接力補充的對話形式，顯示他們都明白不必明說。</p><p class='note'>效果：揭示中產階級的道德規範——醜陋的真相不能說，只能繞彎暗示（課堂 S13）。</p>" },
        ],
        tips: ["疾病題可分三層：<strong>字面（蘭克的病）→ 象徵（墮落與隱藏的罪）→ 社會批判（把問題歸為個人血統）</strong>。"],
      },
      {
        id: "chia-a08", after: "chia-a07", code: "A08", unit: U, paper: P,
        title: "分析點 8　林德太太、克洛斯塔與真相",
        summary: "林德太太與克洛斯塔的「坦白關係」既推動情節，也反襯海爾默夫婦的虛假。",
        keypoints: [
          "<strong>敘事功能</strong>：林德太太的到來讓諾拉有機會回溯往事（回溯法，S10）。",
          "<strong>決定性一句</strong>：她勸克洛斯塔別取回信，讓「海爾默必須知道一切」，促成第三幕的突轉。",
          "<strong>人物對照</strong>：獨立謀生、為家人犧牲的林德太太，對照活在保護下的諾拉。",
          "<strong>關係對照</strong>：林德與克洛斯塔以坦白為基礎重建關係，反襯海爾默夫婦的支配式婚姻。",
          "克洛斯塔既是威脅者，也是「被社會排擠」的人：他的處境提醒我們<strong>社會道德審判是選擇性的</strong>。",
        ],
        concepts: [
          { h: "引文：選擇讓真相發生", b: Q("Helmer must know all about it.", "第三幕　林德太太對克洛斯塔", "海爾默必須知道一切。") + "<p class='note'>分析：<strong>must</strong> 是堅決的語氣；她主張「真相」比保護更重要，與諾拉一直以來「保護丈夫」的做法形成對比。這一句也是推動全劇突轉的<strong>關鍵台詞</strong>（課堂 p.124）。</p>" },
          { h: "人物與關係的對照", b: "<div class='table-wrap'><table><tr><th></th><th>諾拉與海爾默</th><th>林德太太與克洛斯塔</th></tr><tr><td>溝通</td><td>隱瞞、遊戲式稱呼</td><td>坦白、平等對談</td></tr><tr><td>權力</td><td>丈夫支配、妻子取悅</td><td>各自經歷過苦難，彼此需要</td></tr><tr><td>結局</td><td>破裂、出走</td><td>重建關係</td></tr></table></div>" },
        ],
        tips: ["配角題的寫法：先說<strong>敘事功能</strong>（推動情節），再說<strong>對照功能</strong>（襯托主角），最後說<strong>主題功能</strong>。"],
      },
      {
        id: "chia-a09", after: "chia-a08", code: "A09", unit: U, paper: P,
        title: "分析點 9　突轉與發現：第三幕的三次轉折",
        summary: "第三幕以三次突轉推到高潮：保護者變施暴者、暴怒變虛偽原諒、玩偶變成人。",
        keypoints: [
          "<strong>突轉</strong>：劇情由順境轉入逆境（或相反）；<strong>發現</strong>：人物從無知到有知。",
          "第一次（好→壞）：讀第一封信，保護者變成指責者。",
          "第二次（壞→好）：讀第二封信，「我得救了」——但只是<strong>他</strong>得救。",
          "第三次（好→壞）：諾拉要求坐下談話，之後出走——「玩偶」變成「人」。",
          "<strong>舞台提示</strong>也在說話：鎖上前廳的門，把「禁錮」推到極致。",
          "「And I?」是全劇的<strong>最短也最有力的反問</strong>：用一個字母 I 對抗整個「my」的世界。",
        ],
        concepts: [
          { h: "引文：「我得救了」與「那我呢？」", b: Q("Yes, it is true! I am saved! Nora, I am saved!", "第三幕　海爾默", "對，是真的！我得救了！諾拉，我得救了！") + Q("And I?", "第三幕　諾拉", "那我呢？") + "<p class='note'>手法：<strong>重複與驚嘆</strong>（I am saved! … I am saved!）對照<strong>極簡的疑問</strong>（And I?）。海爾默的「得救」以自己為唯一主語，諾拉的提問把被忽略的主體重新拉回舞台。</p><p class='note'>效果：觀眾由期待「奇蹟」轉為看清<strong>海爾默的自私</strong>；諾拉的發現在這一句完成。</p>" },
          { h: "舞台提示：鎖門與坐下", b: Q("[Locks the hall door.]", "第三幕　舞台提示", "〔鎖上前廳的門〕") + Q("Here you shall stay and give me an explanation.", "第三幕　海爾默", "你就待在這裡，給我一個解釋。") + Q("Sit down here, Torvald. You and I have much to say to one another.", "第三幕　諾拉", "坐在這裡，托瓦德。你我有好多話要說。") + "<p class='note'>對照：海爾默以<strong>鎖門與命令</strong>留住諾拉；諾拉以<strong>邀請坐下</strong>開始平等對話。「門」與「坐」的動作把權力關係視覺化（S14、S24）。</p>" },
        ],
        tips: ["寫突轉時用「<strong>變化前 → 轉折點 → 變化後</strong>」框架，並指出每次轉折由哪句台詞或動作標誌。"],
      },
      {
        id: "chia-a10", after: "chia-a09", code: "A10", unit: U, paper: P,
        title: "分析點 10　覺醒：愛、公義與自我",
        summary: "第三幕的長談是諾拉的「發現」：她看清自己被當成玩偶，並決定去教育自己、尋找真相。",
        keypoints: [
          "<strong>愛的真相</strong>：「你只是覺得愛上我很愉快」——愛被降格為<strong>娛樂</strong>。",
          "<strong>冤屈的源頭</strong>：先是爸爸，後是丈夫——男性權威連續塑造並定義她（S26 三重發現）。",
          "<strong>自我的位置</strong>：首先是「有理性的人」，與丈夫平等，而非妻子或母親這些社會角色。",
          "<strong>必須獨自</strong>：理解自己和世界需要離開被安排的環境。",
          "<strong>質疑社會</strong>：「是世界對，還是我對」——把個人遭遇轉化為對社會規範的審問。",
          "語氣特徵：諾拉的句子<strong>短、直接、少修飾</strong>，與海爾默的華麗稱呼和說教形成對比。",
        ],
        concepts: [
          { h: "引文：愛與冤屈", b: Q("You have never loved me. You have only thought it pleasant to be in love with me.", "第三幕　諾拉", "你從來沒有愛過我，你只是覺得愛上我很愉快。") + Q("I have been greatly wronged, Torvald—first by papa and then by you.", "第三幕", "托瓦德，我受了很大的冤屈——先是爸爸，然後是你。") + "<p class='note'>手法：<strong>否定＋轉折</strong>（never… only…）；形容詞 pleasant 的輕描淡寫，反襯八年婚姻的空洞；<strong>先 … 後 …</strong>的結構把父權與夫權串成一條線。</p>" },
          { h: "引文：自我與理性", b: Q("I believe that before all else I am a reasonable human being, just as you are.", "第三幕　諾拉", "我相信，首先我是一個有理性的人，和你一樣。") + Q("I must stand quite alone, if I am to understand myself and everything about me.", "第三幕", "我必須完全獨自一人，才能了解自己和我周遭的一切。") + Q("I must try and educate myself—you are not the man to help me in that.", "第三幕", "我必須設法教育自己——你不是能在這件事上幫我的人。") + "<p class='note'>分析：<strong>just as you are</strong> 是平等宣言；連續的 <strong>must</strong> 取代以往的「順從」，顯出主體意志；「educate myself」把出走定義為學習，而非逃避。</p>" },
          { h: "引文：質疑世界", b: Q("I am going to see if I can make out who is right, the world or I.", "第三幕　諾拉", "我要弄清楚，到底是世界對，還是我對。") + "<p class='note'>效果：把個人與社會放在<strong>對等的位置</strong>——這在十九世紀是對家庭與社會規範的公開挑戰（連課堂 S24：「從來如此，便對麼？」）。</p>" },
        ],
        tips: ["分析諾拉的覺醒台詞，一定要與第一幕的語言對照：<strong>從「被稱呼」到「自己說話」</strong>。"],
      },
      {
        id: "chia-a11", after: "chia-a10", code: "A11", unit: U, paper: P,
        title: "分析點 11　結局：奇蹟與摔門",
        summary: "結尾的「最奇妙的事」和關門聲，是開放式結局：留下的不是答案，而是對平等婚姻的條件的追問。",
        keypoints: [
          "海爾默仍在期待「奇蹟」；諾拉則說<strong>不再相信會有奇妙的事</strong>——兩人對「愛」的理解已經分道。",
          "「最奇妙的事」的內容：<strong>共同生活成為真正的婚姻</strong>——平等、信賴與尊重，而非角色扮演。",
          "舞台提示：<strong>關門聲從樓下傳來</strong>——全劇最後一個「聲音」，把出走留給觀眾想像（S25）。",
          "<strong>開放式結局</strong>：沒有交代諾拉去哪、孩子如何；讀者要自行判斷，並思考社會如何回應。",
          "<strong>反高潮</strong>：觀眾期待的和解／悲劇沒有出現（S27）；平靜的關門聲比任何爆發更有力。",
        ],
        concepts: [
          { h: "引文：不再相信奇蹟", b: Q("Oh, Torvald, I don't believe any longer in wonderful things happening.", "第三幕　諾拉", "哦，托瓦德，我不再相信會有奇妙的事發生了。") + Q("The most wonderful thing of all—?", "第三幕　海爾默", "最奇妙的事——？") + Q("That our life together would be a real wedlock.", "第三幕　諾拉", "就是我們的共同生活會成為真正的婚姻。") + "<p class='note'>手法：<strong>以問帶答</strong>——海爾默的反問與破折號顯示他的茫然；諾拉的答案把「奇蹟」由魔法改寫為<strong>平等關係的條件</strong>。</p><p class='note'>效果：結尾把批判指向婚姻制度，而非個別的人。</p>" },
          { h: "舞台提示：關門聲", b: Q("[The sound of a door shutting is heard from below.]", "第三幕結尾　舞台提示", "〔從樓下傳來關門的聲音〕") + "<p class='note'>分析：<strong>聲音取代畫面</strong>——諾拉不再被觀賞，她已離開舞台。門的象徵：結束角色扮演，走進未知（課堂 S25：摔門聲＝對父權制最小單位「家」的否定）。</p>" },
        ],
        tips: ["結尾題可從三方面答：<strong>情節（出走）、形式（開放式、反高潮）、主題（平等婚姻與個人自由）</strong>。"],
      },
      {
        id: "chia-a12", after: "chia-a11", code: "A12", unit: U, paper: P,
        title: "分析點 12　比較論文怎樣用《玩偶之家》",
        summary: "把全劇濃縮成可比較的主題線、作者選擇與論點句式，方便與另一部作品作整合式比較。",
        keypoints: [
          "<strong>主題線一：身份與自我發現</strong>——玩偶 → 人；可比較「被定義的身份」與「自我定義」。",
          "<strong>主題線二：權力與性別</strong>——稱呼、金錢、法律、「原諒」的邏輯。",
          "<strong>主題線三：社會規範與個人意志</strong>——法律、名譽、婚姻制度 vs 良知與愛。",
          "<strong>主題線四：真相與偽裝</strong>——秘密、委婉語、表演。",
          "<strong>作者選擇清單</strong>：回溯法、舞台提示、意象（聖誕樹、疾病、鑰匙、門）、突轉與發現、反高潮與開放式結局。",
          "每個論點都要寫成：<strong>手法 → 引文（Act／頁碼）→ 效果 → 主題 →（與另一作品的相同或不同）</strong>。",
          "引文使用：背熟 8–10 句關鍵台詞；不同譯本措辭不同，<strong>以意思準確、標明出處為先</strong>。",
        ],
        concepts: [
          { h: "三個可直接套用的論點句式", b: "<ol><li>兩部作品都以〔手法〕呈現〔人物〕被〔制度／他人〕定義的處境，但《玩偶之家》通過〔例：聖誕樹的狀態變化〕把壓力<strong>視覺化</strong>，而〔另一作品〕則通過〔例：敘述視角〕<strong>內化</strong>。</li><li>在〔權力〕問題上，易卜生以〔稱呼／原諒的語言〕揭露控制的<strong>日常性</strong>；相較之下，〔另一作品〕更側重〔制度／暴力〕。</li><li>兩部作品的結尾都<strong>拒絕封閉的答案</strong>：〔玩偶之家的關門聲〕留給觀眾追問，而〔另一作品〕則……</li></ol>" },
          { h: "引文庫（建議背熟）", b: "<ul><li><strong>稱呼</strong>：“my little lark／squirrel／spendthrift”（第一幕）</li><li><strong>債務</strong>：“no freedom or beauty… borrowing and debt”（第一幕）</li><li><strong>法律</strong>：“a very foolish law”（第二幕）</li><li><strong>意象</strong>：“stripped of its ornaments… burnt-down candle-ends”（第二幕）</li><li><strong>名譽</strong>：“no man would sacrifice his honour…”／“hundreds of thousands of women”（第三幕）</li><li><strong>突轉</strong>：“I am saved!”／“And I?”（第三幕）</li><li><strong>覺醒</strong>：“doll-wife”、“a reasonable human being”、“who is right, the world or I”（第三幕）</li><li><strong>結局</strong>：“a real wedlock”、關門聲（第三幕）</li></ul>" },
          { h: "版本說明", b: "<p>本組「分析點」中的英文引文取自 R. Farquharson Sharp 的英譯本（公有領域，Project Gutenberg #2542）；「譯：」後的中文為本站自行翻譯，<strong>不是任何已出版中文譯本</strong>。課堂使用的中文版（頁碼 p.58–p.136）措辭可能不同，請在 S01–S27 頁以課堂版文字與頁碼為準，這裡的英文用作多語對照與備考時的核對。</p>" },
        ],
        tips: ["入場前準備 2–3 條跨作品主題線，題目出現後只需選線、配引文、寫比較。", "寫比較時多用連接：相比之下、與此相似、然而、反之。"],
      },
    ],
  });
})();
