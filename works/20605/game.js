(() => {
  "use strict";

  const stages = [
    { place: "화홍문", animal: "🐟", npc: "고등어", photo: "https://www.swcf.or.kr/_File/swcfContent/1/files_1470034834_0.jpg", photoSource: "수원문화재단 사진 보기", photoLink: "https://www.swcf.or.kr/?idx=39&listGubun=list&p=59&page=5&viewMode=view", words: [
      { word: "수려하다", correctOption: "수려해", meaning: "경치나 모습이 빼어나고 아름답다", sentence: "화홍문의 풍경이 참 ___ .", options: ["수려해", "소란해", "궁핍해", "간결해", "막연해"] },
      { word: "유유히", meaning: "급하지 않고 느긋하게", sentence: "물고기가 물속을 ___ 헤엄쳤다.", options: ["유유히", "급급히", "간신히", "무심히", "꼼꼼히"] },
      { word: "장관", meaning: "크고 훌륭하여 볼 만한 광경", sentence: "성벽 위에서 바라본 노을은 정말 ___ 이었다.", options: ["장관", "실마리", "구실", "관습", "묘책"] }
    ]},
    { place: "방화수류정", animal: "🐸", npc: "수원 청개구리", photo: "https://www.swcf.or.kr/_File/swcfContent/1/files_1470035144_0.jpg", photoSource: "수원문화재단 사진 보기", photoLink: "https://www.swcf.or.kr/?idx=40&listGubun=list&p=59&page=1&viewMode=view", words: [
      { word: "정취", meaning: "깊은 느낌과 운치", sentence: "연못에 비친 정자가 고즈넉한 ___ 를 더한다.", options: ["정취", "재치", "요령", "기세", "수고"] },
      { word: "고즈넉하다", correctOption: "고즈넉해", meaning: "적막하고 아늑하다", sentence: "달빛 아래 정원이 ___ .", options: ["고즈넉해", "번잡해", "엄격해", "위태로워", "거창해"] },
      { word: "빼어나다", meaning: "여럿 가운데서 두드러지게 뛰어나다", sentence: "친구의 관찰력이 유난히 ___ .", options: ["빼어나다", "어설프다", "느슨하다", "희미하다", "고단하다"] }
    ]},
    { place: "서북공심돈", animal: "🐻", npc: "곰 장군", photo: "https://www.swcf.or.kr/_File/swcfContent/1/files_1470035463_1.jpg", photoSource: "수원문화재단 사진 보기", photoLink: "https://www.swcf.or.kr/?idx=41&listGubun=list&p=59&page=2&viewMode=view", words: [
      { word: "견고하다", meaning: "굳고 튼튼하다", sentence: "공심돈의 두꺼운 벽은 무척 ___ .", options: ["견고하다", "허술하다", "소박하다", "막연하다", "화려하다"] },
      { word: "경계", meaning: "적의 침입이나 사고를 살피어 조심함", sentence: "보초병은 성문 주변을 ___ 했다.", options: ["경계", "감탄", "양보", "동경", "망설임"] },
      { word: "요충지", meaning: "지리적으로 중요하여 군사상 필요한 곳", sentence: "이곳은 성을 지키는 중요한 ___ 였다.", options: ["요충지", "휴식처", "출발점", "쉼터", "오솔길"] }
    ]},
    { place: "화성행궁", animal: "🐯", npc: "호랑이 어사", photo: "https://www.swcf.or.kr/inc/img/sub/page62_visual01.jpg", photoSource: "수원문화재단 사진 보기", photoLink: "https://www.swcf.or.kr/?p=62", words: [
      { word: "위엄", meaning: "존경할 만한 위세와 엄숙한 태도", sentence: "임금의 행차에는 ___ 이 느껴졌다.", options: ["위엄", "익살", "불평", "호기심", "미련"] },
      { word: "성대하다", correctOption: "성대했다", meaning: "행사나 모임의 규모가 크고 분위기가 화려하다", sentence: "행궁에서 열린 잔치가 매우 ___ .", options: ["성대했다", "간소했다", "고요했다", "소홀했다", "막연했다"] },
      { word: "화합", meaning: "서로 뜻이 맞아 사이좋게 어울림", sentence: "사람들이 힘을 모아 ___ 을 이루었다.", options: ["화합", "경쟁", "갈등", "걱정", "후회"] }
    ]}
  ];
  const topicWords = {
    novel: [
      [
        { word: "서술", meaning: "사건이나 생각을 차례대로 말하거나 글로 씀", sentence: "이 소설은 주인공의 시점에서 사건을 ___ 하고 있다.", options: ["서술", "요약", "인용", "반박", "나열"] },
        { word: "묘사", meaning: "모양이나 상황을 그림 그리듯 자세히 표현함", sentence: "작가는 바닷가 풍경을 생생하게 ___ 했다.", options: ["묘사", "생략", "요약", "주장", "질문"] },
        { word: "복선", meaning: "뒤에 일어날 일을 미리 암시하는 장치", sentence: "초반에 깨진 시계가 결말을 암시하는 ___ 이었다.", options: ["복선", "결말", "배경", "갈등", "대화"] }
      ],
      [
        { word: "갈등", meaning: "인물의 마음이나 인물들 사이의 부딪침", sentence: "두 친구가 서로 다른 선택을 하며 ___ 이 깊어졌다.", options: ["갈등", "묘사", "배경", "여운", "상징"] },
        { word: "심리", meaning: "사람의 마음에 일어나는 여러 가지 생각과 느낌", sentence: "작가는 인물의 복잡한 ___ 를 섬세하게 그렸다.", options: ["심리", "문체", "장면", "사건", "주제"] },
        { word: "전개", meaning: "이야기나 사건이 진행되어 나아감", sentence: "이야기의 ___ 가 빨라지면서 긴장감이 높아졌다.", options: ["전개", "배경", "인용", "요약", "묘사"] }
      ],
      [
        { word: "절정", meaning: "이야기나 사건에서 긴장과 흥미가 가장 높은 부분", sentence: "주인공이 범인을 마주하는 장면이 이야기의 ___ 이다.", options: ["절정", "발단", "배경", "복선", "요약"] },
        { word: "반전", meaning: "예상과 다르게 상황이나 결과가 바뀜", sentence: "마지막에 범인의 정체가 밝혀지는 ___ 이 있었다.", options: ["반전", "갈등", "주제", "묘사", "서술"] },
        { word: "여운", meaning: "이야기가 끝난 뒤에도 마음에 남는 느낌", sentence: "열린 결말은 독자에게 긴 ___ 을 남겼다.", options: ["여운", "전개", "사건", "대사", "배경"] }
      ],
      [
        { word: "주제", meaning: "작품이 중심으로 다루는 생각이나 뜻", sentence: "이 소설은 우정의 소중함을 ___ 로 삼는다.", options: ["주제", "복선", "절정", "문체", "배경"] },
        { word: "상징", meaning: "어떤 사물이나 표현으로 다른 뜻을 나타냄", sentence: "작품 속 등불은 희망을 나타내는 ___ 이다.", options: ["상징", "갈등", "결말", "묘사", "서술"] },
        { word: "인물", meaning: "소설이나 이야기 속에 등장하는 사람", sentence: "작품의 중심 ___ 은 어려움 속에서도 포기하지 않는다.", options: ["인물", "주제", "배경", "복선", "문체"] }
      ]
    ],
    document: [
      [
        { word: "요지", meaning: "말이나 글에서 중요한 중심 내용", sentence: "긴 안내문을 읽고 핵심 ___ 를 한 문장으로 정리했다.", options: ["요지", "예시", "제목", "순서", "표현"] },
        { word: "근거", meaning: "주장이나 판단을 뒷받침하는 이유나 자료", sentence: "주장을 뒷받침할 통계 자료를 ___ 로 제시했다.", options: ["근거", "제목", "요약", "절차", "기한"] },
        { word: "요약", meaning: "글의 중요한 내용을 간추려 짧게 나타냄", sentence: "회의가 끝난 뒤 논의 내용을 짧게 ___ 했다.", options: ["요약", "인용", "수정", "강조", "비교"] }
      ],
      [
        { word: "명시", meaning: "내용이나 조건을 분명하게 드러내어 적음", sentence: "신청서에 연락처와 제출 날짜를 ___ 해 주세요.", options: ["명시", "생략", "비교", "요약", "추측"] },
        { word: "객관", meaning: "개인적인 생각을 섞지 않고 사실에 바탕을 둠", sentence: "보고서에는 개인의 느낌보다 ___ 적인 자료를 사용한다.", options: ["객관", "주관", "막연", "간결", "공식"] },
        { word: "간결", meaning: "군더더기 없이 간단하고 깔끔함", sentence: "안내 문장을 짧고 ___ 하게 다듬었다.", options: ["간결", "복잡", "주관", "모호", "엄격"] }
      ],
      [
        { word: "취지", meaning: "어떤 일이나 말이 이루고자 하는 기본 뜻", sentence: "공지문을 쓴 ___ 는 행사 일정을 알리는 것이다.", options: ["취지", "근거", "절차", "요지", "기한"] },
        { word: "조항", meaning: "법률이나 규정 따위의 항목으로 나눈 내용", sentence: "계약서의 환불 관련 ___ 을 꼼꼼히 읽었다.", options: ["조항", "요약", "표지", "주제", "근거"] },
        { word: "기한", meaning: "정해진 어느 때까지의 기간", sentence: "신청서 제출 ___ 은 이번 주 금요일이다.", options: ["기한", "절차", "취지", "항목", "근거"] }
      ],
      [
        { word: "정정", meaning: "잘못된 내용이나 글자를 바로잡음", sentence: "잘못 적힌 날짜를 확인해 공지문을 ___ 했다.", options: ["정정", "요약", "인용", "보관", "강조"] },
        { word: "안내", meaning: "어떤 내용을 알려 주거나 가르쳐 줌", sentence: "문서 첫 장에 이용 방법을 ___ 하는 문장이 있다.", options: ["안내", "반박", "생략", "추측", "비교"] },
        { word: "절차", meaning: "일을 해 나가는 순서나 방법", sentence: "신청서를 낸 뒤 심사를 받는 ___ 를 확인했다.", options: ["절차", "취지", "요지", "근거", "조항"] }
      ]
    ]
  };
  const $ = (selector) => document.querySelector(selector);
  const stageTag = $("#stage-tag"), placeName = $("#place-name"), stageStep = $("#stage-step");
  const npc = $("#npc"), npcName = $("#npc-name"), prompt = $("#prompt");
  const questionLabel = $("#question-label"), questionText = $("#question-text");
  const choices = $("#choices"), feedback = $("#feedback"), nextButton = $("#next-button");
  const scoreDisplay = $("#score"), progressFill = $("#progress-fill");
  const modal = $("#result-modal");
  const topicModal = $("#topic-modal");
  const scene = $("#scene");
  let stageIndex = 0, phase = "encounter", questionIndex = 0, examIndex = 0, examCorrect = 0, score = 0, locked = false, activeTopic = "current";
  let integratedQuestions = [], integratedIndex = 0, integratedCorrect = 0, gameFinished = false;

  function wordsAt(index) {
    return activeTopic === "current" ? stages[index].words : topicWords[activeTopic][index];
  }

  function stageWords() {
    return wordsAt(stageIndex);
  }

  const regularTopics = ["novel", "document", "current"];
  const passedTopics = (() => {
    try {
      const saved = JSON.parse(localStorage.getItem("koreanVillagePassedTopics") || "[]");
      return new Set(saved.filter((topic) => regularTopics.includes(topic)));
    } catch { return new Set(); }
  })();

  function allTopicQuestions() {
    return regularTopics.flatMap((topic) => stages.flatMap((_, index) =>
      topic === "current" ? stages[index].words : topicWords[topic][index]
    ));
  }

  function updateHiddenTopicButton() {
    const button = document.querySelector('[data-topic="hidden"]');
    const unlocked = regularTopics.every((topic) => passedTopics.has(topic));
    button.disabled = !unlocked;
    button.setAttribute("aria-disabled", String(!unlocked));
    button.classList.toggle("locked", !unlocked);
    button.classList.toggle("unlocked", unlocked);
    button.querySelector(".topic-icon").textContent = unlocked ? "🔓" : "🔒";
    button.querySelector(".lock-label").textContent = unlocked ? "열림" : "잠김";
    button.querySelector(".topic-arrow").textContent = unlocked ? "→" : "·";
  }

  function rememberTopicPass() {
    if (!regularTopics.includes(activeTopic)) return;
    passedTopics.add(activeTopic);
    try { localStorage.setItem("koreanVillagePassedTopics", JSON.stringify([...passedTopics])); } catch { /* 저장할 수 없는 브라우저에서는 현재 세션 동안만 유지 */ }
    updateHiddenTopicButton();
  }

  function integratedPool() {
    return activeTopic === "hidden" ? allTopicQuestions() : stages.flatMap((_, index) => wordsAt(index));
  }

  const knownMeanings = new Map([...stages.flatMap((stage) => stage.words), ...Object.values(topicWords).flat(2)].map((item) => [item.word, item.meaning]));
  const otherMeanings = {
    "소란해": "시끄럽고 떠들썩하다", "궁핍해": "몹시 가난하고 넉넉하지 않다", "간결해": "군더더기 없이 간단하고 깔끔하다", "막연해": "뚜렷한 내용이나 방향이 없어 어렴풋하다",
    "급급히": "한 가지 일에만 마음을 쏟아 서두르다", "간신히": "겨우 힘을 써서", "무심히": "아무런 생각이나 관심 없이", "꼼꼼히": "빈틈이 없이 자세하고 차분하게",
    "실마리": "일이나 문제를 풀어 나갈 수 있는 첫 단서", "구실": "핑계로 삼을 만한 이유", "관습": "오랫동안 이어져 온 사회의 풍습", "묘책": "매우 좋은 방책이나 꾀",
    "재치": "눈치 빠르고 능숙하게 대처하는 재주", "요령": "일을 잘해 나가는 방법이나 솜씨", "기세": "힘차게 뻗어 나가는 기운", "수고": "일을 하느라 애를 씀",
    "번잡해": "일이나 물건이 뒤섞여 복잡하다", "엄격해": "규칙이나 기준을 매우 엄하게 지키다", "위태로워": "어떤 일이 잘못될 듯하여 위험하다", "거창해": "일이나 규모가 매우 크고 요란하다",
    "어설프다": "익숙하지 않아 솜씨가 서투르다", "느슨하다": "꼭 맞거나 조이지 않고 헐겁다", "희미하다": "분명하지 않고 흐릿하다", "고단하다": "몸이나 마음이 지쳐 힘들다",
    "허술하다": "꼼꼼하지 못하고 빈틈이 있다", "소박하다": "꾸밈이나 욕심이 없이 수수하다", "화려하다": "빛나고 아름다우며 눈에 띄게 꾸며져 있다",
    "감탄": "마음에 깊이 느끼어 탄복함", "양보": "자기 생각이나 권리를 다른 사람에게 넘겨줌", "동경": "어떤 대상을 마음속으로 그리며 바람", "망설임": "이리저리 생각하며 결정을 못함",
    "휴식처": "편히 쉬는 장소", "출발점": "일이나 여정이 시작되는 지점", "쉼터": "잠시 쉬어 갈 수 있는 곳", "오솔길": "폭이 좁고 호젓한 길",
    "익살": "재미있고 우스운 말이나 행동", "불평": "마음에 들지 않는 점을 말함", "호기심": "새롭거나 신기한 것을 알고 싶어 하는 마음", "미련": "깨끗이 잊지 못하고 남아 있는 마음",
    "간소했다": "차림이나 규모가 간단하고 소박했다", "고요했다": "조용하고 평온했다", "소홀했다": "정성을 들이지 않고 가볍게 했다", "경쟁": "서로 앞서거나 이기려고 겨룸", "걱정": "좋지 않은 일이 생길까 마음을 씀", "후회": "이전에 한 일을 잘못했다고 느끼며 아쉬워함",
    "예시": "설명이나 주장을 돕기 위해 드는 보기", "제목": "글이나 작품의 내용을 대표하여 붙인 이름", "순서": "차례", "표현": "생각이나 느낌을 말이나 글로 나타냄", "인용": "다른 사람의 말이나 글을 가져다 씀", "반박": "상대방의 주장에 맞서 그릇됨을 말함", "나열": "여러 가지를 차례대로 늘어놓음", "생략": "일부를 빼고 줄임", "주장": "자기의 의견이나 생각을 내세움", "질문": "모르는 점을 묻는 말", "배경": "사건이 일어나는 시간과 장소", "대사": "극이나 이야기에서 인물이 주고받는 말", "대화": "둘 이상의 사람이 말을 주고받음", "장면": "어떤 일이 보이는 한 순간의 모습", "사건": "일어난 일", "문체": "글에 드러나는 글쓴이의 개성적인 표현 방식", "발단": "이야기가 시작되고 사건의 실마리가 나타나는 부분", "결말": "이야기나 사건이 마무리되는 부분", "비교": "둘 이상의 대상을 견주어 살펴봄", "수정": "잘못된 점을 고쳐 바로잡음", "강조": "어떤 점을 특별히 두드러지게 함", "추측": "확실하지 않은 것을 미루어 생각함", "주관": "자기만의 생각이나 관점", "공식": "규정에 맞거나 공적으로 정해진 방식", "모호": "말이나 태도가 분명하지 않음", "복잡": "여러 가지가 얽혀 단순하지 않음", "막연": "뚜렷한 내용이나 방향이 없어 어렴풋함", "엄격": "규칙이나 기준을 매우 엄하게 지킴", "표지": "책이나 문서의 겉면", "항목": "내용을 일정한 기준으로 나누어 놓은 하나하나", "보관": "물건이나 자료를 잘 간직하여 둠"
  };

  function meaningOf(option, item) {
    if (option === item.correctOption || option === item.word) return item.meaning;
    return knownMeanings.get(option) || otherMeanings[option] || "선택한 보기의 뜻이에요.";
  }

  function render() {
    const stage = stages[stageIndex];
    scene.style.setProperty("--stage-photo", `url("${stage.photo}")`);
    let credit = $("#photo-credit");
    if (!credit) {
      credit = document.createElement("a");
      credit.id = "photo-credit";
      credit.className = "photo-credit";
      credit.target = "_blank";
      credit.rel = "noopener noreferrer";
      scene.append(credit);
    }
    credit.href = stage.photoLink;
    credit.textContent = stage.photoSource;
    const inIntegratedExam = phase === "integrated";
    const inHiddenStage = inIntegratedExam && activeTopic === "hidden";
    stageTag.textContent = inHiddenStage ? "히든 스테이지" : inIntegratedExam ? "최종 시험" : `${stageIndex + 1} 스테이지`;
    placeName.textContent = inHiddenStage ? "히든 스테이지" : inIntegratedExam ? "통합 시험" : stage.place;
    $("#scene-place").textContent = inHiddenStage ? "히든 스테이지" : inIntegratedExam ? "통합 시험" : stage.place;
    npc.textContent = stage.animal;
    npcName.textContent = inHiddenStage ? "모든 주제의 어휘 도전" : inIntegratedExam ? "호랑이 어사의 통합 시험" : phase === "exam" ? `${stage.npc}의 시험` : stage.npc;
    scoreDisplay.textContent = `${score}점`;
    feedback.hidden = true;
    nextButton.hidden = true;
    locked = false;
    choices.replaceChildren();
    let item, options, correctAnswer;
    if (phase === "encounter") {
      stageStep.textContent = `NPC ${questionIndex + 1} / 3`;
      progressFill.style.width = `${(questionIndex / 4) * 100}%`;
      prompt.textContent = ["잠깐! 이 상황에 어울리는 말을 골라줄래?", "네 어휘 실력을 보여줘!", "이 문장에 딱 맞는 말은 뭘까?"][questionIndex % 3];
      item = stageWords()[questionIndex];
      questionLabel.textContent = "상황에 어울리는 단어를 골라 보세요";
      questionText.innerHTML = item.sentence.replace("___", `<strong class="blank">(　　　)</strong>`);
      options = item.options;
      correctAnswer = item.correctOption || item.word;
    } else if (phase === "exam") {
      stageStep.textContent = `스테이지 시험 · ${examIndex + 1} / 3`;
      progressFill.style.width = `${((3 + examIndex) / 4) * 100}%`;
      prompt.textContent = "이제 시험이야! 단어의 뜻을 맞혀봐.";
      item = stageWords()[examIndex];
      questionLabel.textContent = `‘${item.word}’의 뜻은 무엇일까요?`;
      questionText.textContent = "알맞은 뜻을 선택하세요.";
      const distractors = stageWords().filter((_, i) => i !== examIndex).map((word) => word.meaning);
      options = shuffle([item.meaning, ...distractors, "잘 모르겠어요.", "상황에 맞게 말을 바꾸어 쓰는 것", "소리나 모양을 흉내 내는 말"]);
      options = options.slice(0, 5);
      if (!options.includes(item.meaning)) options[4] = item.meaning;
      correctAnswer = item.meaning;
    } else {
      stageStep.textContent = `${inHiddenStage ? "히든 스테이지" : "통합 시험"} · ${integratedIndex + 1} / 10`;
      progressFill.style.width = `${(integratedIndex / 10) * 100}%`;
      prompt.textContent = inHiddenStage ? "소설·문서·수원 화성에서 배운 단어가 모두 나와!" : "지금까지 배운 단어를 떠올려 정답을 골라 봐!";
      item = integratedQuestions[integratedIndex];
      questionLabel.textContent = `‘${item.word}’의 뜻은 무엇일까요?`;
      questionText.textContent = inHiddenStage ? "모든 주제와 장소에서 배운 단어 중 무작위 10문제예요." : "NPC 문제에서 무작위로 뽑았어요. 70점 이상이면 스테이지를 정복해요!";
      const distractors = integratedQuestions.filter((word) => word.word !== item.word).map((word) => word.meaning);
      options = shuffle([item.meaning, ...distractors]).slice(0, 5);
      if (!options.includes(item.meaning)) options[4] = item.meaning;
      correctAnswer = item.meaning;
    }
    options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "choice";
      button.innerHTML = `<span class="choice-key">${index + 1}</span><span>${option}</span>`;
      button.addEventListener("click", () => answer(button, option, correctAnswer, item));
      choices.append(button);
    });
  }

  function answer(button, selected, correct, item) {
    if (locked) return;
    locked = true;
    [...choices.children].forEach((choice) => { choice.disabled = true; });
    if (selected === correct) {
      button.classList.add("correct");
      score += 10;
      scoreDisplay.textContent = `${score}점`;
      feedback.className = "feedback good";
      feedback.textContent = phase !== "encounter" ? `정답! ‘${item.word}’의 뜻을 잘 알고 있네요. +10점` : `정답! ‘${item.word}’는 ${item.meaning}. +10점`;
      if (phase === "exam") examCorrect++;
      if (phase === "integrated") integratedCorrect++;
      else prompt.textContent = "정확해! 정말 잘 골랐어.";
    } else {
      button.classList.add("wrong");
      [...choices.children].find((choice) => choice.textContent.trim().slice(1).trim() === correct)?.classList.add("correct");
      feedback.className = "feedback bad";
      feedback.textContent = phase !== "encounter"
        ? `고른 뜻: ${selected}\n정답: ‘${item.word}’ — ${item.meaning}`
        : `고른 답: ‘${selected}’ — ${meaningOf(selected, item)}\n정답: ‘${correct}’(기본형: ${item.word}) — ${item.meaning}`;
      if (phase !== "exam") prompt.textContent = "괜찮아! 설명을 읽고 다음 문제에 도전해 봐.";
    }
    feedback.hidden = false;
    nextButton.hidden = false;
    nextButton.textContent = phase === "exam" && examIndex === 2 ? "시험 결과 보기 →" : phase === "integrated" && integratedIndex === 9 ? activeTopic === "hidden" ? "히든 시험 결과 보기 →" : "통합 시험 결과 보기 →" : "다음으로 →";
  }

  function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [array[i], array[j]] = [array[j], array[i]]; }
    return array;
  }

  function showResult(title, description, emoji) {
    $("#result-title").textContent = title;
    $("#result-description").textContent = description;
    $("#result-emoji").textContent = emoji;
    $("#final-score").textContent = `${score}점`;
    modal.hidden = false;
    $("#play-again").focus();
  }

  nextButton.addEventListener("click", () => {
    if (gameFinished) return;
    if (phase === "encounter") {
      questionIndex++;
      if (questionIndex >= 3) { phase = "exam"; examIndex = 0; examCorrect = 0; }
      render();
    } else if (phase === "exam") {
      examIndex++;
      if (examIndex < 3) { render(); return; }
      if (examCorrect >= 2) {
        if (stageIndex === stages.length - 1) {
          integratedQuestions = shuffle(integratedPool()).slice(0, 10);
          integratedIndex = 0;
          integratedCorrect = 0;
          phase = "integrated";
          render();
          return;
        }
        showResult(`${stages[stageIndex].place} 통과!`, `시험에서 ${examCorrect}문제를 맞혔어요. 다음 장소로 출발해요!`, "🎉");
        $("#play-again").textContent = "다음 스테이지 →";
        $("#play-again").dataset.nextStage = "true";
      } else {
        showResult("한 번 더 도전해 볼까요?", `시험에서 ${examCorrect}문제를 맞혔어요. 2문제 이상 맞히면 통과할 수 있어요.`, "📚");
        $("#play-again").textContent = "시험 다시 보기";
        $("#play-again").dataset.retryExam = "true";
      }
    } else {
      integratedIndex++;
      if (integratedIndex < 10) { render(); return; }
      if (integratedCorrect >= 7) {
        gameFinished = true;
        if (activeTopic === "hidden") {
          showResult("히든 스테이지 정복!", `모든 주제의 문제로 치른 히든 시험에서 ${integratedCorrect * 10}점으로 통과했어요. 국어마을 여행을 마쳤습니다!`, "🏆");
        } else {
          rememberTopicPass();
          showResult("스테이지 정복!", `통합 시험 ${integratedCorrect * 10}점으로 최종 통과했어요. 국어마을 여행을 마쳤습니다!`, "🏆");
        }
        $("#play-again").textContent = "여행 마치기";
      } else {
        showResult(activeTopic === "hidden" ? "히든 시험 다시 도전" : "통합 시험 다시 도전", `시험에서 ${integratedCorrect * 10}점을 받았어요. 70점 이상이면 통과예요.`, "📚");
        $("#play-again").textContent = activeTopic === "hidden" ? "히든 시험 다시 보기" : "통합 시험 다시 보기";
        $("#play-again").dataset.retryIntegrated = "true";
      }
    }
  });

  function startHiddenStage() { stageIndex = stages.length - 1; phase = "integrated"; questionIndex = 0; examIndex = 0; examCorrect = 0; score = 0; integratedQuestions = shuffle(allTopicQuestions()).slice(0, 10); integratedIndex = 0; integratedCorrect = 0; gameFinished = false; modal.hidden = true; $("#play-again").textContent = "다시 모험하기 →"; delete $("#play-again").dataset.nextStage; delete $("#play-again").dataset.retryExam; delete $("#play-again").dataset.retryIntegrated; render(); }
  function restart() { if (activeTopic === "hidden") { startHiddenStage(); return; } stageIndex = 0; phase = "encounter"; questionIndex = 0; examIndex = 0; examCorrect = 0; score = 0; integratedQuestions = []; integratedIndex = 0; integratedCorrect = 0; gameFinished = false; modal.hidden = true; $("#play-again").textContent = "다시 모험하기 →"; delete $("#play-again").dataset.nextStage; delete $("#play-again").dataset.retryExam; delete $("#play-again").dataset.retryIntegrated; render(); }
  $("#play-again").addEventListener("click", () => {
    modal.hidden = true;
    if ($("#play-again").dataset.nextStage) { stageIndex++; phase = "encounter"; questionIndex = 0; examIndex = 0; examCorrect = 0; delete $("#play-again").dataset.nextStage; render(); }
    else if ($("#play-again").dataset.retryExam) { phase = "exam"; examIndex = 0; examCorrect = 0; delete $("#play-again").dataset.retryExam; render(); }
    else if ($("#play-again").dataset.retryIntegrated) { integratedQuestions = shuffle(integratedPool()).slice(0, 10); phase = "integrated"; integratedIndex = 0; integratedCorrect = 0; delete $("#play-again").dataset.retryIntegrated; render(); }
    else if (gameFinished) { return; }
    else restart();
  });
  $("#restart").addEventListener("click", restart);
  $("#result-modal .backdrop").addEventListener("click", () => { modal.hidden = true; });
  $("#change-topic").addEventListener("click", () => { modal.hidden = true; topicModal.hidden = false; });
  document.querySelectorAll(".topic-option").forEach((button) => button.addEventListener("click", () => {
    activeTopic = button.dataset.topic;
    const labels = { novel: "소설", document: "문서", current: "수원 화성 어휘 모험", hidden: "히든 스테이지" };
    $("#active-topic-label").textContent = labels[activeTopic];
    topicModal.hidden = true;
    if (activeTopic === "hidden") startHiddenStage();
    else restart();
  }));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") modal.hidden = true; });
  updateHiddenTopicButton();
  render();
})();
