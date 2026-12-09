(() => {
  'use strict';

  const activities = [
    { title: '초성 퀴즈 한 판', category: '놀이', emoji: '🔤', minutes: 5, people: '2명 이상', desc: '주제를 정하고 초성만 보고 단어를 맞혀봐요. 아는 단어가 생각보다 많을걸요?', steps: ['음식, 동물처럼 주제를 하나 골라요.', '한 사람이 단어를 정해 초성만 말해요.', '먼저 맞힌 사람이 다음 문제를 내요.'], tags: ['말 센스', '교실에서도 OK'] },
    { title: '손가락 그림 이어 그리기', category: '창작', emoji: '🖍️', minutes: 5, people: '혼자 또는 여럿', desc: '종이 한 장에 돌아가며 그림을 더해요. 마지막 그림이 어떻게 변할지 상상해봐요.', steps: ['종이에 간단한 선이나 모양을 그려요.', '차례대로 한 부분씩 더해 그림을 완성해요.', '완성된 그림에 제목을 붙여봐요.'], tags: ['준비물: 종이', '상상력 쑥쑥'] },
    { title: '주변의 초록색 찾기', category: '움직임', emoji: '🍀', minutes: 5, people: '혼자 또는 여럿', desc: '주변을 천천히 둘러보며 초록색 물건을 찾아봐요. 평소 못 보던 것도 눈에 띌 거예요.', steps: ['교실이나 안전한 실내 공간을 정해요.', '초록색 물건을 눈으로 찾아 개수를 세요.', '가장 신기했던 물건을 서로 이야기해요.'], tags: ['준비물 없음', '가볍게 몸풀기'] },
    { title: '오늘의 기분 날씨 말하기', category: '대화', emoji: '🌦️', minutes: 5, people: '혼자 또는 여럿', desc: '지금 기분을 날씨에 빗대어 표현해요. 이유를 나누면 서로를 더 잘 알게 돼요.', steps: ['지금 마음을 날씨 하나로 골라요.', '왜 그런 날씨인지 한 문장으로 말해요.', '친구의 이야기는 편하게 들어줘요.'], tags: ['준비물 없음', '마음 나누기'] },
    { title: '종이비행기 멀리 날리기', category: '창작', emoji: '🛩️', minutes: 15, people: '혼자 또는 여럿', desc: '종이비행기를 접어보고 날개 모양을 바꾸며 더 잘 나는 방법을 찾아요.', steps: ['종이를 반으로 접었다 펴고 양쪽 모서리를 접어요.', '양쪽 날개를 접고 날개 끝을 살짝 위로 올려요.', '안전한 빈 공간에서 날려보고 모양을 바꿔봐요.'], tags: ['준비물: 종이', '작은 실험'] },
    { title: '몸으로 설명하는 퀴즈', category: '놀이', emoji: '🎭', minutes: 15, people: '2명 이상', desc: '말없이 몸짓만으로 단어를 설명해요. 웃음이 터져도 괜찮아요!', steps: ['동물이나 직업처럼 주제를 정해요.', '한 명이 단어를 몸짓으로 표현해요.', '맞힌 사람이 다음 차례를 맡아요.'], tags: ['준비물 없음', '표현력 챌린지'] },
    { title: '나만의 캐릭터 만들기', category: '창작', emoji: '🐣', minutes: 15, people: '혼자 또는 여럿', desc: '동그라미와 선 몇 개로 새 친구를 만들어봐요. 이름과 특별한 능력도 지어줘요.', steps: ['종이에 얼굴이나 몸 모양을 그려요.', '이름, 좋아하는 것, 특별한 능력을 정해요.', '서로의 캐릭터를 소개해봐요.'], tags: ['준비물: 종이와 펜', '상상력 쑥쑥'] },
    { title: '책상 스트레칭 타임', category: '움직임', emoji: '🙆', minutes: 5, people: '혼자 또는 여럿', desc: '앉은 자리에서 어깨와 손목을 부드럽게 풀어요. 아프지 않은 범위에서 천천히 해요.', steps: ['어깨를 천천히 앞뒤로 다섯 번 돌려요.', '한쪽 팔을 가슴 앞으로 당겨 어깨를 풀어요.', '손목을 부드럽게 돌리고 깊게 숨을 쉬어요.'], tags: ['준비물 없음', '가볍게 몸풀기'] },
    { title: '취향 밸런스 게임', category: '대화', emoji: '⚖️', minutes: 15, people: '2명 이상', desc: '둘 중 하나를 고르는 질문을 주고받으며 서로의 취향을 알아봐요.', steps: ['재미있는 두 가지 선택지를 만들어요.', '하나를 고르고 이유도 말해봐요.', '다음 질문을 함께 만들어 이어가요.'], tags: ['준비물 없음', '서로 알아가기'] },
    { title: '종이 탑 높이 쌓기', category: '창작', emoji: '📐', minutes: 30, people: '혼자 또는 여럿', desc: '종이 몇 장으로 높고 튼튼한 탑을 만들어봐요. 어떤 모양이 가장 안정적일까요?', steps: ['종이를 몇 장 준비하고 세울 공간을 정해요.', '종이를 접거나 말아 탑의 밑부분을 만들어요.', '무너지지 않도록 구조를 바꾸며 높여봐요.'], tags: ['준비물: 종이', '만들기 도전'] },
    { title: '나만의 미니 만화', category: '창작', emoji: '💭', minutes: 30, people: '혼자 또는 여럿', desc: '세 칸짜리 만화로 짧고 재미있는 이야기를 만들어요. 주인공은 무엇이든 될 수 있어요.', steps: ['주인공과 이야깃거리를 하나 정해요.', '시작, 사건, 결말을 세 칸에 나눠 그려요.', '친구와 바꿔 읽고 마음에 든 장면을 말해요.'], tags: ['준비물: 종이와 펜', '이야기 만들기'] },
    { title: '주변 소리 빙고', category: '놀이', emoji: '🔔', minutes: 15, people: '혼자 또는 여럿', desc: '잠시 조용히 귀 기울여 주변의 작은 소리를 찾아봐요. 평소엔 지나쳤던 소리가 들릴 거예요.', steps: ['종이에 찾고 싶은 소리 세 가지를 적어요.', '잠깐 귀 기울이고 들리는 소리를 표시해요.', '어떤 소리였는지 서로 이야기해요.'], tags: ['준비물: 종이', '집중력 챌린지'] },
    { title: '추억 한 장면 나누기', category: '대화', emoji: '🌼', minutes: 30, people: '혼자 또는 여럿', desc: '최근 즐거웠던 순간을 떠올려 한 장면씩 이야기해요. 듣는 사람은 궁금한 점을 물어봐요.', steps: ['최근에 기분 좋았던 순간을 떠올려요.', '누구와 어디서 무엇을 했는지 나눠요.', '그 순간을 다시 떠올리며 고마웠던 것을 말해봐요.'], tags: ['준비물 없음', '마음 나누기'] },
    { title: '숨은 모양 찾기', category: '놀이', emoji: '🔎', minutes: 5, people: '혼자 또는 여럿', desc: '주변의 사물에서 동물이나 도형처럼 보이는 모양을 찾아봐요. 상상이 더해지면 새롭게 보여요.', steps: ['주변을 천천히 둘러봐요.', '구름, 나무결, 물건에서 모양을 찾아요.', '무엇처럼 보였는지 서로 소개해요.'], tags: ['준비물 없음', '관찰력 쑥쑥'] },
    { title: '한 줄 응원 메시지', category: '대화', emoji: '💌', minutes: 15, people: '혼자 또는 여럿', desc: '나 자신이나 친구에게 힘이 되는 짧은 문장을 써봐요. 따뜻한 말 한마디는 기분을 바꿔줘요.', steps: ['응원을 전하고 싶은 사람을 떠올려요.', '고마웠던 점이나 잘하고 있는 점을 한 줄로 적어요.', '원한다면 직접 건네거나 잘 보이는 곳에 둬요.'], tags: ['준비물: 종이와 펜', '기분 좋은 한마디'] },
    { title: '그림 이어 말하기', category: '놀이', emoji: '🎨', minutes: 15, people: '2명 이상', desc: '한 사람이 그린 그림을 보고 다음 사람이 이야기를 이어 만들어요. 예상 밖의 이야기가 탄생해요.', steps: ['첫 사람이 간단한 그림을 하나 그려요.', '다음 사람은 그림을 보고 이야기를 한 문장 보태요.', '돌아가며 이야기를 완성하고 제목을 지어요.'], tags: ['준비물: 종이와 펜', '상상력 쑥쑥'] },
    { title: '이모지 영화 맞히기', category: '놀이', emoji: '🎬', minutes: 5, people: '2명 이상', desc: '이모지 세 개로 영화나 애니메이션을 표현하고 친구가 맞혀봐요.', steps: ['영화나 애니 하나를 떠올려요.', '이름 대신 이모지 세 개로 표현해요.', '맞히면 출제자가 다음 문제를 내요.'], tags: ['준비물: 이모지', '덕력 테스트'] },
    { title: '3초 안에 말해!', category: '놀이', emoji: '⚡', minutes: 5, people: '2명 이상', desc: '주제가 나오면 3초 안에 답하기! 빠르게 떠올리는 재미가 있어요.', steps: ['과일, 게임 등 주제를 정해요.', '차례대로 3초 안에 답해요.', '막히면 주제를 바꿔 새 라운드를 시작해요.'], tags: ['스피드 챌린지', '탈락 없음'] },
    { title: '책상 위 미니 컬링', category: '놀이', emoji: '🥌', minutes: 5, people: '2명 이상', desc: '지우개를 살살 밀어 목표 지점에 가까이 보내봐요. 책상 위 안전한 범위에서 즐겨요.', steps: ['종이에 목표 원을 그려요.', '지우개를 손가락으로 부드럽게 밀어요.', '가장 가까운 사람에게 하이파이브!'], tags: ['준비물: 종이·지우개', '정밀 조준'] },
    { title: '랜덤 낙서 변신', category: '창작', emoji: '🌀', minutes: 5, people: '혼자 또는 여럿', desc: '아무렇게나 그은 선 하나를 멋진 캐릭터나 물건으로 바꿔봐요.', steps: ['종이에 눈을 감고 선을 그어요.', '종이를 돌려 무엇으로 바꿀지 찾아요.', '색칠하고 이름을 붙여요.'], tags: ['준비물: 종이·펜', '상상력 발동'] },
    { title: '나만의 밈 짤 문구', category: '창작', emoji: '😎', minutes: 15, people: '혼자 또는 여럿', desc: '직접 그린 표정에 공감 가는 짧은 문구를 붙여 나만의 밈을 만들어요.', steps: ['기분이나 상황을 하나 정해요.', '표정이나 장면을 간단히 그려요.', '친구와 문구를 공유하고 가장 공감된 걸 골라요.'], tags: ['준비물: 종이·펜', '공감력 만렙'] },
    { title: '방 안 보물찾기', category: '움직임', emoji: '🗺️', minutes: 15, people: '혼자 또는 여럿', desc: '안전한 실내에서 특정 색이나 모양의 물건을 찾아 미션을 완료해요.', steps: ['찾을 조건을 하나 정해요.', '뛰지 않고 주변에서 찾아요.', '발견한 물건의 재밌는 점을 말해요.'], tags: ['준비물 없음', '탐험 미션'] },
    { title: '1분 포즈 챌린지', category: '움직임', emoji: '🕺', minutes: 5, people: '혼자 또는 여럿', desc: '좋아하는 음악 한 소절에 맞춰 나만의 포즈 세 가지를 만들어봐요.', steps: ['안전하게 움직일 공간을 확보해요.', '포즈 세 개를 천천히 이어봐요.', '마지막 포즈에 별명을 붙여요.'], tags: ['준비물 없음', '몸풀기 챌린지'] },
    { title: '칭찬 릴레이', category: '대화', emoji: '🌟', minutes: 5, people: '2명 이상', desc: '서로의 좋은 점을 하나씩 발견해 말해주는 기분 좋은 릴레이예요.', steps: ['돌아가며 한 사람에게 구체적인 칭찬을 해요.', '듣는 사람은 고맙다고 답해요.', '원치 않으면 패스해도 괜찮아요.'], tags: ['준비물 없음', '기분 충전'] },
    { title: '만약에 밸런스 토크', category: '대화', emoji: '💫', minutes: 15, people: '2명 이상', desc: '만약에 내가 하루 동안 투명인간이라면? 상상 질문으로 이야기를 펼쳐봐요.', steps: ['재미있는 만약에 질문을 만들어요.', '정답 대신 상상한 이유를 나눠요.', '가장 웃긴 답에 박수를 보내요.'], tags: ['상상 토크', '정답 없음'] },
    { title: '30초 광고 만들기', category: '창작', emoji: '📣', minutes: 15, people: '2명 이상', desc: '평범한 물건 하나를 세상 최고의 발명품처럼 소개해봐요.', steps: ['주변의 안전한 물건을 하나 골라요.', '특별한 장점을 세 가지 상상해요.', '30초 광고를 발표하고 서로 박수쳐요.'], tags: ['준비물: 주변 물건', '발표력 업'] },
    { title: '종이 축구 결승전', category: '놀이', emoji: '⚽', minutes: 15, people: '2명 이상', desc: '접은 종이공을 손가락으로 튕겨 작은 골문에 넣는 미니 경기예요.', steps: ['종이를 작게 뭉쳐 공을 만들어요.', '책으로 골문을 만들고 순서를 정해요.', '책상 위에서 살살 튕겨 골을 노려요.'], tags: ['준비물: 종이·책', '미니 결승'] },
    { title: '비밀 요원 관찰 미션', category: '놀이', emoji: '🕵️', minutes: 5, people: '혼자 또는 여럿', desc: '주변에서 특정 모양이나 색을 조용히 세어 관찰력을 시험해봐요.', steps: ['찾을 색이나 모양을 정해요.', '정해진 자리에서 눈으로 찾아 세어요.', '서로 발견 개수를 비교해요.'], tags: ['준비물 없음', '관찰 레벨업'] },
    { title: '종이 손가락 농구', category: '놀이', emoji: '🏀', minutes: 15, people: '2명 이상', desc: '종이공을 책상 위 작은 골대에 넣어봐요. 가까운 거리부터 도전해요.', steps: ['휴지통이나 컵을 골대로 정해요.', '종이를 뭉쳐 공을 만들어요.', '가까운 곳에서 번갈아 던지고 응원해요.'], tags: ['준비물: 종이·컵', '슛 도전'] },
    { title: '랜덤 단어 3개 이야기', category: '창작', emoji: '📚', minutes: 15, people: '혼자 또는 여럿', desc: '서로 상관없어 보이는 단어 세 개를 이어 짧은 이야기를 만들어요.', steps: ['단어 세 개를 무작위로 골라요.', '세 단어가 모두 나오는 이야기를 만들어요.', '제목을 붙이고 서로 들려줘요.'], tags: ['준비물 없음', '스토리 퀘스트'] },
    { title: '슬라임 커스텀 연구소', category: '창작', emoji: '🫧', minutes: 30, people: '혼자 또는 여럿', desc: '준비된 슬라임에 색과 안전한 장식을 더해 나만의 촉감 아이템을 만들어요.', steps: ['완제품 슬라임과 안전한 장식을 준비해요.', '조금씩 섞으며 색과 촉감을 바꿔봐요.', '작품 이름을 짓고 사용 후 손을 씻어요.'], tags: ['준비물: 슬라임 키트', '보호자와 재료 확인'] },
    { title: '미니어처 방 꾸미기', category: '창작', emoji: '🏠', minutes: 30, people: '혼자 또는 여럿', desc: '작은 상자나 종이로 상상 속 방을 만들고 귀여운 소품으로 채워봐요.', steps: ['작은 상자와 종이, 안전한 풀을 준비해요.', '방의 테마와 색을 정해요.', '종이 가구를 만들고 방 이름을 붙여요.'], tags: ['준비물: 상자·종이', '미니 월드 만들기'] },
    { title: '초간단 노오븐 베이킹', category: '창작', emoji: '🧁', minutes: 30, people: '혼자 또는 여럿', desc: '불이나 오븐 없이 만들 수 있는 간식 레시피를 골라 플레이팅까지 해봐요.', steps: ['알레르기와 재료를 보호자와 확인해요.', '요거트·과일·시리얼 등 간단한 재료를 층층이 담아요.', '나만의 이름을 붙이고 함께 맛봐요.'], tags: ['보호자와 재료 확인', '플레이팅 챌린지'] },
    { title: '영화 한 편 + 별점 리뷰', category: '놀이', emoji: '🍿', minutes: 30, people: '혼자 또는 여럿', desc: '볼 수 있는 시간에 맞는 영화를 고르고 나만의 별점과 명장면 리뷰를 남겨요.', steps: ['이용 가능한 작품과 관람 등급을 확인해요.', '볼 수 있는 시간만큼 감상해요.', '스포일러 없이 별점과 한 줄 평을 적어요.'], tags: ['보호자와 작품 확인', '리뷰어 데뷔'] },
    { title: '드라마 파일럿 감상회', category: '놀이', emoji: '📺', minutes: 30, people: '혼자 또는 여럿', desc: '드라마 첫 회를 보고 가장 궁금한 캐릭터와 다음 화 예측을 이야기해요.', steps: ['관람 등급과 시청 시간을 확인해요.', '한 회 또는 가능한 만큼 감상해요.', '다음 이야기를 스포일러 없이 예측해요.'], tags: ['보호자와 작품 확인', '예측왕 도전'] },
    { title: '뜨개질 첫 코 도전', category: '창작', emoji: '🧶', minutes: 30, people: '혼자 또는 여럿', desc: '굵은 실과 안전한 도구로 코스터나 작은 팔찌처럼 쉬운 작품을 시작해봐요.', steps: ['초보용 굵은 실과 안전한 도구를 준비해요.', '기초 코 영상을 보호자와 함께 확인해요.', '천천히 몇 코 떠보고 작은 작품에 도전해요.'], tags: ['준비물: 실·도구', '차근차근 성장'] },
    { title: '퍼즐 타임어택', category: '놀이', emoji: '🧩', minutes: 30, people: '혼자 또는 여럿', desc: '퍼즐을 맞추며 기록을 세워봐요. 혼자 기록 갱신이나 팀 협동 모두 가능해요.', steps: ['맞출 퍼즐과 편한 제한 시간을 정해요.', '가장자리나 같은 색부터 함께 맞춰요.', '완성한 조각 수를 기록하고 다음 기록에 도전해요.'], tags: ['준비물: 퍼즐', '기록 갱신 도전'] },
    { title: '진실게임: 패스 가능한 질문', category: '대화', emoji: '🎤', minutes: 15, people: '2명 이상', desc: '가벼운 질문으로 서로를 알아봐요. 불편한 질문은 언제든 패스하고 비밀은 지켜줘요.', steps: ['놀리거나 사적인 정보가 아닌 질문만 정해요.', '차례로 답하고 답하기 싫으면 패스해요.', '들은 이야기는 허락 없이 퍼뜨리지 않아요.'], tags: ['패스 가능', '서로 존중하기'] },
    { title: '종이 별 접기', category: '창작', emoji: '⭐', minutes: 5, people: '혼자 또는 여럿', desc: '긴 종이띠 하나로 통통한 작은 별을 접어봐요. 여러 개 만들면 병이나 책상 장식으로도 예뻐요.', steps: ['폭 1cm 정도의 긴 종이띠를 준비해요.', '한쪽 끝을 매듭처럼 접고 오각형 모양으로 감아요.', '끝을 끼워 넣고 면을 살살 눌러 별을 부풀려요.'], tags: ['준비물: 종이띠', '별 하나 더!'] },
    { title: '학알 접기 첫 마리', category: '창작', emoji: '🕊️', minutes: 15, people: '혼자 또는 여럿', desc: '정사각형 색종이로 학알을 접어요. 첫 알을 완성하면 색을 바꿔 한 마리 더 도전!', steps: ['정사각형 색종이를 대각선으로 접어 중심선을 만들어요.', '학 접기 기본형을 만든 뒤 날개와 머리를 세워요.', '천천히 모양을 다듬고 완성 작품에 별명을 붙여요.'], tags: ['준비물: 색종이', '첫 작품 완성 쾌감'] },
    { title: '색종이 종이학', category: '창작', emoji: '🪽', minutes: 15, people: '혼자 또는 여럿', desc: '종이접기 대표작 종이학에 도전해요. 친구와 단계별로 알려주며 접어도 좋아요.', steps: ['정사각형 종이를 준비해 대각선과 가로세로 선을 접어요.', '기본 접기 모양을 만든 뒤 날개와 목을 접어요.', '날개를 펼쳐 완성하고 서로 작품을 구경해요.'], tags: ['준비물: 색종이', '종이접기 레벨업'] },
    { title: '종이 딱지 접고 한 판', category: '놀이', emoji: '🃏', minutes: 15, people: '2명 이상', desc: '색종이 두 장으로 딱지를 접어 안전한 바닥에서 뒤집기 한 판!', steps: ['색종이 두 장을 길게 접어 서로 끼워 딱지를 만들어요.', '평평한 바닥에 딱지를 놓아요.', '차례로 손바닥 바람을 보내 뒤집기를 도전해요.'], tags: ['준비물: 색종이', '친구와 한 판'] },
    { title: '점프 개구리 접기', category: '창작', emoji: '🐸', minutes: 5, people: '혼자 또는 여럿', desc: '뒤를 눌렀다 놓으면 폴짝 뛰는 개구리를 접어 누가 멀리 보내는지 해봐요.', steps: ['직사각형 종이를 반으로 접어 선을 만들어요.', '양쪽을 삼각형으로 접고 몸통을 여러 번 접어요.', '뒷부분을 눌렀다 놓아 점프 테스트!'], tags: ['준비물: 종이', '폴짝 점프 대결'] },
    { title: '종이 하트 책갈피', category: '창작', emoji: '💛', minutes: 5, people: '혼자 또는 여럿', desc: '색종이 한 장으로 책 모서리에 끼우는 하트 책갈피를 만들어요.', steps: ['정사각형 종이를 반 접어 중심을 표시해요.', '양쪽 모서리를 위로 접어 하트 윗부분을 만들어요.', '아래 모서리를 접어 책 모서리에 끼워봐요.'], tags: ['준비물: 색종이', '5분 선물 만들기'] },
    { title: '종이 손가락 인형', category: '창작', emoji: '🧤', minutes: 5, people: '혼자 또는 여럿', desc: '종이를 손가락에 맞게 말아 작은 캐릭터 인형으로 변신시켜요.', steps: ['종이를 손가락에 감아 맞는 크기로 말아요.', '풀이나 테이프로 고정하고 얼굴을 그려요.', '인형 이름과 첫 대사를 정해요.'], tags: ['준비물: 종이·펜', '캐릭터 즉석 탄생'] },
    { title: '행운의 종이 점괘', category: '놀이', emoji: '🔮', minutes: 5, people: '2명 이상', desc: '종이 딱지 점괘를 접고 안쪽에 귀여운 운세나 미션을 적어 친구와 뽑아요.', steps: ['색종이로 손가락 점괘를 접어요.', '안쪽에 좋은 말이나 웃긴 미션을 써요.', '친구가 고른 색으로 점괘를 읽어줘요.'], tags: ['준비물: 종이·펜', '랜덤 운세 뽑기'] },
    { title: '종이 바람개비', category: '창작', emoji: '🌬️', minutes: 15, people: '혼자 또는 여럿', desc: '색종이를 잘라 바람개비를 만들고 바람에 돌려봐요. 핀 사용은 어른에게 부탁해요.', steps: ['정사각형 종이에 대각선으로 선을 그어요.', '중심을 남기고 선을 따라 자른 뒤 모서리를 모아요.', '안전한 고정 도구를 사용해 바람에 돌려봐요.'], tags: ['준비물: 색종이', '가위·핀은 보호자와'] },
    { title: '종이배 경주', category: '창작', emoji: '⛵', minutes: 15, people: '혼자 또는 여럿', desc: '종이배를 접고 물 대신 책상 위에서 살살 불어 경주하거나 크기를 바꿔봐요.', steps: ['종이를 반 접고 모서리를 삼각형으로 접어요.', '아래쪽 날개를 위로 접어 모양을 만들어요.', '책상 위에서 부드럽게 불어 누가 멀리 보내는지 봐요.'], tags: ['준비물: 종이', '안전한 책상 경주'] },
    { title: '종이 셔틀콕 날리기', category: '창작', emoji: '🏸', minutes: 5, people: '혼자 또는 여럿', desc: '종이로 작은 셔틀콕을 만들어 손으로 톡톡 쳐보며 몇 번 이어가는지 세어요.', steps: ['종이를 작게 접어 끝부분을 여러 번 접어요.', '꼬리처럼 펼쳐 공기 저항을 만들어봐요.', '사람이나 물건에 닿지 않는 빈 공간에서 살살 쳐요.'], tags: ['준비물: 종이', '몇 번 이어갈까?'] },
    { title: '색종이 수리검 접기', category: '창작', emoji: '✴️', minutes: 15, people: '혼자 또는 여럿', desc: '뾰족한 장식용 종이 수리검을 접어 작품으로 꾸며요. 던지지 않고 전시하거나 손으로 돌려봐요.', steps: ['같은 크기 종이 두 장을 준비해 각각 길게 접어요.', '양끝을 반대 방향으로 접어 서로 끼워요.', '납작하게 눌러 모양을 다듬고 색을 꾸며요.'], tags: ['준비물: 종이', '던지지 않고 작품으로'] },
    { title: '종이 반지 디자인', category: '창작', emoji: '💍', minutes: 5, people: '혼자 또는 여럿', desc: '종이띠를 손가락에 맞게 접어 반지를 만들고 보석 무늬를 그려봐요.', steps: ['종이띠를 손가락에 둘러 크기를 맞춰요.', '끝을 끼워 고정하고 위쪽 장식 모양을 접어요.', '보석 색을 칠하고 반지 이름을 지어요.'], tags: ['준비물: 종이·펜', '나만의 액세서리'] },
    { title: '종이컵 전화기 꾸미기', category: '창작', emoji: '📞', minutes: 15, people: '2명 이상', desc: '종이컵 두 개와 실로 전화기를 만들고 장식해 짧은 비밀 메시지를 주고받아요.', steps: ['컵 바닥 작은 구멍에 실을 연결해요.', '실을 팽팽히 잡고 한 명씩 말해봐요.', '컵을 꾸미고 가장 잘 들린 문장을 나눠요.'], tags: ['준비물: 종이컵·실', '실험하고 꾸미기'] },
    { title: '미니 종이 상자 접기', category: '창작', emoji: '🎁', minutes: 15, people: '혼자 또는 여럿', desc: '색종이로 작은 상자를 접어 지우개나 작은 메모를 담아봐요.', steps: ['정사각형 종이를 가로세로로 접어 중심선을 만들어요.', '네 모서리를 가운데로 접고 양쪽을 세워 상자 모양을 잡아요.', '작은 메모를 담고 뚜껑도 만들어봐요.'], tags: ['준비물: 색종이', '작은 선물 상자'] },
    { title: '초성 스피드 릴레이', category: '놀이', emoji: '💨', minutes: 5, people: '2명 이상', desc: '초성을 하나 정하고 돌아가며 제한 시간 안에 단어를 말해요. 같은 단어는 안 돼요!', steps: ['ㄱㅅ처럼 초성을 하나 정해요.', '차례대로 3초 안에 단어를 말해요.', '막히면 새 초성으로 바로 다음 라운드!'], tags: ['준비물 없음', '빠른 두뇌 회전'] },
    { title: '종이비행기 디자인 배틀', category: '창작', emoji: '🚀', minutes: 15, people: '혼자 또는 여럿', desc: '비행기 모양을 두 가지로 바꿔 날려보고 더 오래 나는 디자인을 찾아요.', steps: ['종이비행기 기본형을 하나 접어요.', '날개 끝이나 폭을 조금 바꾼 새 버전을 만들어요.', '안전한 공간에서 번갈아 날려보고 차이를 관찰해요.'], tags: ['준비물: 종이', '업그레이드 실험'] },
    { title: '손가락 가위바위보 연승전', category: '놀이', emoji: '✊', minutes: 5, people: '2명 이상', desc: '連승 기록을 세우는 초간단 한 판! 진 사람도 바로 재도전해요.', steps: ['둘씩 짝을 지어 가위바위보를 해요.', '이긴 사람은 다음 도전자를 만나 연승을 이어가요.', '모두 한 번씩 이기면 새 라운드를 시작해요.'], tags: ['준비물 없음', '바로 한 판'] },
    { title: '끝말잇기 스피드전', category: '놀이', emoji: '🔗', minutes: 5, people: '2명 이상', desc: '주제를 정하고 3초 안에 끝말잇기! 막혀도 탈락 없이 새 단어로 이어가요.', steps: ['음식이나 동물처럼 주제를 골라요.', '앞 단어 끝 글자로 3초 안에 말해요.', '막히면 다른 주제로 갈아타요.'], tags: ['준비물 없음', '3초 스피드'] },
    { title: '눈치 숫자 박수', category: '놀이', emoji: '👏', minutes: 5, people: '2명 이상', desc: '돌아가며 숫자를 세다가 3의 배수에는 박수! 동시에 박수치면 다 같이 다시 시작해요.', steps: ['차례대로 1부터 숫자를 말해요.', '3의 배수와 3이 들어간 숫자는 박수만 쳐요.', '실수하면 웃고 1부터 다시 도전해요.'], tags: ['준비물 없음', '집중력 번쩍'] },
    { title: '5초 안에 세 개!', category: '놀이', emoji: '⏱️', minutes: 5, people: '2명 이상', desc: '“빨간 음식 세 개!” 같은 주제를 듣고 5초 안에 세 개를 외쳐요.', steps: ['한 사람이 주제를 말해요.', '다음 사람이 5초 안에 답 세 개를 말해요.', '성공하면 다음 사람에게 더 어려운 주제를 내요.'], tags: ['준비물 없음', '순간 두뇌 회전'] },
    { title: '가위바위보 포즈 대결', category: '움직임', emoji: '🕺', minutes: 5, people: '2명 이상', desc: '이긴 사람이 포즈를 정하고 모두 따라 해요. 가장 웃긴 포즈를 뽑아봐요.', steps: ['가위바위보로 포즈 대장을 정해요.', '대장이 포즈를 만들면 다 같이 따라 해요.', '다음 판에는 다른 사람이 대장이 돼요.'], tags: ['준비물 없음', '몸으로 빵 터지기'] },
    { title: '앉아서 손가락 스트레칭', category: '움직임', emoji: '🖐️', minutes: 5, people: '혼자 또는 여럿', desc: '손가락을 쫙 펴고 주먹을 쥐며 손과 어깨를 가볍게 풀어요.', steps: ['두 손을 펴고 손가락을 5초 쭉 늘려요.', '주먹을 쥐었다 펴기를 천천히 다섯 번 해요.', '어깨를 돌리고 손목을 부드럽게 풀어요.'], tags: ['준비물 없음', '자리에서 바로'] },
    { title: '한 발 균형 챌린지', category: '움직임', emoji: '🦩', minutes: 5, people: '혼자 또는 여럿', desc: '벽이나 책상 가까이에서 한 발로 균형을 잡아봐요. 무리 없이 안전하게!', steps: ['넘어지지 않도록 벽 가까이에 서요.', '한 발을 들고 편하게 균형을 잡아요.', '반대 발도 해보고 기록을 비교해요.'], tags: ['준비물 없음', '안전한 자리에서'] },
    { title: '거울 동작 따라 하기', category: '움직임', emoji: '🪞', minutes: 5, people: '2명 이상', desc: '한 명이 천천히 동작하면 친구가 거울처럼 따라 해요. 번갈아 리더가 돼요.', steps: ['서로 마주 보고 안전한 공간을 확인해요.', '리더가 손이나 표정으로 동작을 만들어요.', '30초마다 리더를 바꿔요.'], tags: ['준비물 없음', '친구와 싱크'] },
    { title: '지금 기분 이모지 하나', category: '대화', emoji: '🙂', minutes: 5, people: '혼자 또는 여럿', desc: '지금 기분을 이모지 하나로 고르고 이유를 짧게 나눠요. 말하고 싶지 않으면 이모지만 보여줘도 돼요.', steps: ['기분에 맞는 이모지 하나를 골라요.', '원하면 이유를 한 문장으로 말해요.', '서로의 기분을 평가하지 않고 들어줘요.'], tags: ['준비물 없음', '편하게 말하기'] },
    { title: '최애 월드컵 한 판', category: '대화', emoji: '🏆', minutes: 5, people: '2명 이상', desc: '간식·캐릭터·노래 중 하나를 골라 둘씩 붙여 최애를 정해봐요.', steps: ['주제를 하나 고르고 후보를 말해요.', '둘씩 비교해 더 좋아하는 쪽을 골라요.', '최종 우승과 이유를 발표해요.'], tags: ['준비물 없음', '취향 토크'] },
    { title: '칭찬 한마디 릴레이', category: '대화', emoji: '💚', minutes: 5, people: '2명 이상', desc: '친구에게 오늘 발견한 좋은 점을 한 가지씩 말해줘요. 부담스러우면 패스 가능!', steps: ['한 사람에게 구체적인 칭찬을 해요.', '들은 사람은 고맙다고 답해요.', '원하면 다음 사람에게 이어가요.'], tags: ['패스 가능', '기분 좋아지는 대화'] },
    { title: '오늘의 작은 감사 찾기', category: '대화', emoji: '🌱', minutes: 5, people: '혼자 또는 여럿', desc: '오늘 고마웠던 순간이나 마음에 든 일을 하나 찾아 짧게 적거나 말해봐요.', steps: ['오늘 있었던 일을 잠깐 떠올려요.', '마음에 남는 순간 하나를 골라요.', '나누고 싶으면 한 문장으로 말해요.'], tags: ['준비물 없음', '짧은 마음 정리'] },
    { title: '5분 낙서 챌린지', category: '창작', emoji: '✏️', minutes: 5, people: '혼자 또는 여럿', desc: '주제 하나를 정하고 5분 동안 생각나는 대로 낙서해요. 잘 그릴 필요 없어요!', steps: ['구름, 외계인 같은 주제를 골라요.', '종이에 5분 동안 자유롭게 그려요.', '그림에 엉뚱한 제목을 붙여요.'], tags: ['준비물: 종이·펜', '완성 즉시 뿌듯'] },
    { title: '색종이 네모 책갈피', category: '창작', emoji: '📖', minutes: 5, people: '혼자 또는 여럿', desc: '종이 모서리를 접어 책에 끼우는 간단 책갈피를 만들고 얼굴을 그려봐요.', steps: ['정사각형 종이를 대각선으로 접어요.', '양쪽 모서리를 가운데로 접어 주머니 모양을 만들어요.', '표정이나 무늬를 그려 책 모서리에 끼워요.'], tags: ['준비물: 색종이', '5분 완성'] },
    { title: '종이 별 한 개 접기', category: '창작', emoji: '🌟', minutes: 5, people: '혼자 또는 여럿', desc: '미리 잘라 둔 종이띠로 별 하나를 접어봐요. 처음이면 접는 선을 크게 만들어도 돼요.', steps: ['긴 종이띠 끝을 매듭처럼 접어요.', '오각형 모양을 따라 띠를 감아요.', '끝을 끼우고 모서리를 살짝 눌러 별을 만들어요.'], tags: ['준비물: 종이띠', '한 개부터 차근차근'] },
    { title: '미니 캐릭터 표정 4컷', category: '창작', emoji: '😆', minutes: 5, people: '혼자 또는 여럿', desc: '동그라미 네 개에 기쁨·놀람·졸림·억울함 표정을 그려 캐릭터를 완성해요.', steps: ['종이에 동그라미 네 개를 그려요.', '각각 다른 표정을 그려요.', '캐릭터 이름과 오늘의 대사를 적어요.'], tags: ['준비물: 종이·펜', '짧고 귀여운 창작'] },
    { title: '색종이 손가락 하트', category: '창작', emoji: '🫶', minutes: 5, people: '혼자 또는 여럿', desc: '작은 색종이 하트를 접어 친구에게 건네거나 필통에 넣어둬요.', steps: ['정사각형 종이를 반 접고 선을 만들어요.', '아래쪽 끝과 양옆을 접어 하트 모양을 만들어요.', '뒷면에 짧은 응원 말을 적어요.'], tags: ['준비물: 색종이', '작은 선물'] },
    { title: '학알 한 개 천천히 접기', category: '창작', emoji: '🕊️', minutes: 15, people: '혼자 또는 여럿', desc: '급하게 여러 개보다 한 개를 순서대로 접어 완성해봐요. 접는 선을 꾹 눌러야 모양이 잘 잡혀요.', steps: ['정사각형 종이로 기본 밑선을 만들어요.', '네 방향을 모아 기본형을 만든 뒤 날개와 머리를 접어요.', '천천히 모양을 펴서 학알 한 개를 완성해요.'], tags: ['준비물: 색종이', '한 개 완성에 집중'] },
    { title: '종이 딱지 튼튼하게 접기', category: '창작', emoji: '🟥', minutes: 15, people: '혼자 또는 여럿', desc: '색종이 두 장으로 딱지를 접고 모서리를 단단히 눌러봐요.', steps: ['종이를 길게 접어 두 조각을 만들어요.', '두 조각을 십자 모양으로 끼워 접어요.', '바닥에 놓고 손바닥으로 눌러 모양을 잡아요.'], tags: ['준비물: 색종이', '접고 바로 놀기'] },
    { title: '종이 하트 편지', category: '창작', emoji: '💌', minutes: 15, people: '혼자 또는 여럿', desc: '하트 모양 편지에 고마운 말이나 응원을 적어 나에게 또는 친구에게 선물해요.', steps: ['종이를 하트 편지 모양으로 접어요.', '안쪽에 짧고 진심 어린 말을 적어요.', '꾸미고 전하거나 나중에 열어봐요.'], tags: ['준비물: 종이·펜', '마음 선물'] },
    { title: '점프 개구리 멀리뛰기', category: '놀이', emoji: '🐸', minutes: 15, people: '2명 이상', desc: '종이 개구리를 접어 출발선에서 누가 더 멀리 뛰는지 해봐요. 얼굴이나 사람 쪽으로 튕기지 않아요.', steps: ['종이 개구리를 한 마리씩 접어요.', '바닥에 출발선을 정해요.', '등을 눌렀다 놓고 착지 지점을 비교해요.'], tags: ['준비물: 종이', '점프 대결'] },
    { title: '가위바위보 토너먼트', category: '놀이', emoji: '🥇', minutes: 15, people: '2명 이상', desc: '모두 참가하는 작은 토너먼트! 한 번 지면 끝이 아니라 패자전도 만들어봐요.', steps: ['짝을 지어 한 판씩 해요.', '이긴 사람끼리 결승을 해요.', '패자끼리도 재미있는 특별전을 열어요.'], tags: ['준비물 없음', '모두 참가'] },
    { title: '종이공 컵 골인', category: '놀이', emoji: '🥤', minutes: 15, people: '혼자 또는 여럿', desc: '종이공을 컵에 넣는 거리별 도전. 가까운 컵부터 시작해 난이도를 올려요.', steps: ['빈 컵을 가까운 곳에 놓아요.', '종이공을 던져 넣어봐요.', '성공하면 컵을 조금 멀리 옮겨요.'], tags: ['준비물: 종이·컵', '난이도 업'] },
    { title: '탁자 위 종이 컬링', category: '놀이', emoji: '🥌', minutes: 15, people: '2명 이상', desc: '지우개나 종이공을 밀어 목표 원에 가깝게 보내요. 세 번씩 던져 점수를 비교해요.', steps: ['종이에 큰 목표 원을 그려요.', '각자 종이공 세 개를 번갈아 밀어요.', '중심에 가장 가까운 공의 주인이 이겨요.'], tags: ['준비물: 종이·지우개', '정밀 조준'] },
    { title: '이모지 영화 퀴즈 릴레이', category: '놀이', emoji: '🎞️', minutes: 15, people: '2명 이상', desc: '영화·애니 제목을 이모지로 표현하고 팀끼리 제한 시간 안에 맞혀요.', steps: ['각자 문제 이모지 세 개를 만들어요.', '팀원이 20초 안에 제목을 맞혀요.', '맞히면 출제자와 역할을 바꿔요.'], tags: ['준비물: 이모지', '팀 대항 퀴즈'] },
    { title: '몸으로 말해요 미니전', category: '놀이', emoji: '🎭', minutes: 15, people: '2명 이상', desc: '동물·직업·음식 중 하나를 몸짓으로 설명하고 팀원이 맞혀요.', steps: ['주제를 하나 골라 단어를 정해요.', '말하지 않고 몸짓으로 표현해요.', '한 문제씩 돌아가며 출제해요.'], tags: ['준비물 없음', '웃음 보장'] },
    { title: '박자 따라 하기', category: '움직임', emoji: '🥁', minutes: 5, people: '혼자 또는 여럿', desc: '무릎과 손뼉으로 짧은 박자를 만들고 그대로 따라 해봐요.', steps: ['무릎·손뼉으로 세 번 박자를 만들어요.', '친구가 같은 박자를 따라 해요.', '한 번씩 박자를 더 길게 바꿔요.'], tags: ['준비물 없음', '자리에서 가능'] },
    { title: '슬로모션 걷기 대결', category: '움직임', emoji: '🐢', minutes: 5, people: '혼자 또는 여럿', desc: '안전한 짧은 거리에서 누가 가장 천천히 걷는지 해봐요. 뛰거나 밀지 않아요.', steps: ['미끄럽지 않은 짧은 거리를 정해요.', '출발선부터 천천히 걸어요.', '발을 멈추지 않고 가장 늦게 도착한 사람이 승리!'], tags: ['안전한 실내', '느림의 승부'] },
    { title: '손바닥 리듬 따라 하기', category: '움직임', emoji: '👏', minutes: 5, people: '2명 이상', desc: '박수와 무릎 치기를 섞어 만든 리듬을 친구가 그대로 따라 해요.', steps: ['간단한 박수 리듬을 세 번 만들어요.', '친구가 그대로 따라 해요.', '성공하면 리듬을 한 동작 더 추가해요.'], tags: ['준비물 없음', '점점 어려워져요'] },
    { title: '벽에 기대 종아리 풀기', category: '움직임', emoji: '🧘', minutes: 5, people: '혼자 또는 여럿', desc: '벽을 짚고 종아리와 어깨를 가볍게 풀어요. 아프면 바로 멈춰요.', steps: ['벽에 손을 가볍게 대고 한 발을 뒤로 둬요.', '뒤꿈치를 편하게 내리고 잠깐 유지해요.', '발을 바꾸고 어깨도 천천히 돌려요.'], tags: ['준비물 없음', '무리하지 않기'] },
    { title: '표정 복사 챌린지', category: '움직임', emoji: '😜', minutes: 5, people: '2명 이상', desc: '한 명이 표정을 만들면 다른 사람이 그대로 따라 해요. 무리한 표정은 패스!', steps: ['한 명이 재미있는 표정을 지어요.', '친구가 따라 하며 표정 이름을 붙여요.', '서로 번갈아 리더를 해요.'], tags: ['준비물 없음', '표정 싱크'] },
    { title: '나의 요즘 최애 이야기', category: '대화', emoji: '💬', minutes: 15, people: '혼자 또는 여럿', desc: '요즘 빠진 노래·캐릭터·취미를 소개하고 입덕 포인트를 나눠요.', steps: ['소개할 최애 하나를 정해요.', '좋아하게 된 이유를 한 가지 말해요.', '서로에게 궁금한 점을 물어봐요.'], tags: ['스포일러 배려', '취향 공유'] },
    { title: '질문 카드 즉석 토크', category: '대화', emoji: '🃏', minutes: 15, people: '2명 이상', desc: '“하루 동안 순간이동 가능하면?” 같은 가벼운 질문을 돌아가며 답해요.', steps: ['상상 질문을 하나씩 만들어요.', '답하고 싶은 만큼만 이야기해요.', '불편한 질문은 편하게 패스해요.'], tags: ['패스 가능', '상상 토크'] },
    { title: '나만의 별명 사전', category: '대화', emoji: '📔', minutes: 15, people: '혼자 또는 여럿', desc: '사물이나 기분에 엉뚱하고 귀여운 별명을 붙여 서로 소개해요.', steps: ['주변 물건이나 오늘 기분을 골라요.', '새 별명을 만들고 이유를 붙여요.', '마음에 드는 별명을 하나씩 공유해요.'], tags: ['준비물 없음', '엉뚱한 상상'] },
    { title: '우리 반 가상 급식 메뉴', category: '대화', emoji: '🍱', minutes: 15, people: '2명 이상', desc: '내가 급식 메뉴를 정한다면? 메인·간식·후식을 골라 최고의 조합을 만들어요.', steps: ['메인 메뉴를 하나씩 제안해요.', '간식과 후식을 추가해요.', '가장 먹고 싶은 조합을 투표로 골라요.'], tags: ['준비물 없음', '메뉴 월드컵'] },
    { title: '5분 캐릭터 낙서', category: '창작', emoji: '🐥', minutes: 5, people: '혼자 또는 여럿', desc: '동그라미와 선만 써서 새 캐릭터 하나를 만들어요.', steps: ['동그라미나 네모로 몸을 시작해요.', '특징 하나와 표정을 더해요.', '이름과 특별한 능력을 지어줘요.'], tags: ['준비물: 종이·펜', '초간단 캐릭터'] },
    { title: '접은 종이 손가락 점괘', category: '창작', emoji: '🍀', minutes: 5, people: '혼자 또는 여럿', desc: '색종이 한 장을 접어 손가락 점괘를 만들고 안쪽에 웃긴 운세를 적어요.', steps: ['정사각형 종이를 대각선으로 접어 선을 만들어요.', '모서리를 가운데로 접고 뒤집어 다시 접어요.', '손가락에 끼워 움직이며 운세를 적어요.'], tags: ['준비물: 색종이·펜', '랜덤 운세'] },
    { title: '색종이 나비 접기', category: '창작', emoji: '🦋', minutes: 15, people: '혼자 또는 여럿', desc: '접는 선을 여러 번 만들어 날개 무늬가 예쁜 나비를 접어요.', steps: ['색종이를 대각선과 가로세로로 접어요.', '아코디언처럼 접어 가운데를 모아요.', '날개를 펼치고 무늬를 그려요.'], tags: ['준비물: 색종이', '색 조합 고르기'] },
    { title: '종이 왕관 만들기', category: '창작', emoji: '👑', minutes: 15, people: '혼자 또는 여럿', desc: '종이를 이어 머리에 맞는 왕관을 만들고 오늘의 왕·여왕 역할을 정해요.', steps: ['종이띠를 여러 개 만들어 이어 붙여요.', '머리에 맞는 크기로 조절해요.', '별이나 하트로 꾸미고 역할 놀이를 해요.'], tags: ['준비물: 종이·테이프', '왕관 런웨이'] },
    { title: '미니 종이 가방 접기', category: '창작', emoji: '🛍️', minutes: 15, people: '혼자 또는 여럿', desc: '종이를 접어 작은 가방을 만들고 메모나 스티커를 담아봐요.', steps: ['종이 양옆을 가운데로 접어 붙여요.', '아래쪽을 접어 바닥을 만들어요.', '손잡이를 붙이고 겉을 꾸며요.'], tags: ['준비물: 종이·테이프', '작은 소품 만들기'] },
    { title: '종이 접기 색 조합 대회', category: '창작', emoji: '🎨', minutes: 15, people: '혼자 또는 여럿', desc: '같은 종이접기도 색 조합에 따라 분위기가 달라져요. 별이나 하트로 나만의 세트를 만들어요.', steps: ['색종이 두세 가지 색을 골라요.', '별·하트·학 중 쉬운 모양을 접어요.', '가장 마음에 드는 색 조합을 소개해요.'], tags: ['준비물: 색종이', '작은 컬렉션'] },
    { title: '종이 탁구 공 튕기기', category: '놀이', emoji: '🏓', minutes: 15, people: '2명 이상', desc: '말아 만든 종이공을 손가락으로 튕겨 컵 안에 넣는 협동 도전이에요.', steps: ['종이를 작게 뭉쳐 공을 만들어요.', '컵을 가까운 거리에 놓아요.', '세 번씩 번갈아 도전하고 거리를 조금 늘려요.'], tags: ['준비물: 종이·컵', '협동 도전'] },
    { title: '거꾸로 말하기 퀴즈', category: '놀이', emoji: '🔄', minutes: 15, people: '2명 이상', desc: '짧은 단어를 거꾸로 말하고 친구가 원래 단어를 맞혀요.', steps: ['세 글자 이하의 쉬운 단어를 정해요.', '글자 순서를 거꾸로 말해요.', '맞히면 다음 출제자가 돼요.'], tags: ['준비물 없음', '말장난 한 판'] },
    { title: '무음 입모양 맞히기', category: '놀이', emoji: '🤫', minutes: 15, people: '2명 이상', desc: '소리 없이 입모양으로 쉬운 단어를 표현하고 맞혀봐요.', steps: ['음식이나 동물 단어를 정해요.', '목소리 없이 입모양만 보여줘요.', '맞히면 역할을 바꿔요.'], tags: ['준비물 없음', '입모양 추리'] },
    { title: '랜덤 숫자 드로잉', category: '창작', emoji: '🔢', minutes: 15, people: '혼자 또는 여럿', desc: '숫자 하나를 그림의 시작 모양으로 삼아 전혀 다른 그림으로 바꿔요.', steps: ['0부터 9 중 숫자 하나를 골라요.', '숫자를 지우지 않고 그림에 포함해요.', '무엇으로 바뀌었는지 서로 맞혀요.'], tags: ['준비물: 종이·펜', '변신 그림'] },
    { title: '내 방 플레이리스트 만들기', category: '창작', emoji: '🎧', minutes: 15, people: '혼자 또는 여럿', desc: '기분이나 장면에 어울리는 노래 세 곡으로 짧은 플레이리스트를 골라요.', steps: ['테마를 정해요: 등굣길, 비 오는 날 등.', '어울리는 곡 세 곡을 골라요.', '첫 곡으로 고른 이유를 소개해요.'], tags: ['음악 취향', '짧은 큐레이션'] },
    { title: '몸으로 숫자 만들기', category: '움직임', emoji: '🔟', minutes: 15, people: '2명 이상', desc: '혼자 또는 친구와 함께 몸으로 숫자와 알파벳 모양을 만들어요.', steps: ['1부터 5까지 숫자를 정해요.', '몸이나 팔로 모양을 만들어 봐요.', '친구가 만든 모양을 맞혀요.'], tags: ['안전한 공간', '포즈 퀴즈'] },
    { title: '의자 스트레칭 3종', category: '움직임', emoji: '🪑', minutes: 5, people: '혼자 또는 여럿', desc: '의자에 앉아 목·어깨·손목을 무리 없이 천천히 풀어요.', steps: ['목을 좌우로 편하게 기울여요.', '어깨를 앞뒤로 천천히 돌려요.', '손목을 털고 손가락을 쭉 펴요.'], tags: ['준비물 없음', '앉은 자리에서'] },
    { title: '팔꿈치 무릎 터치', category: '움직임', emoji: '🤸', minutes: 5, people: '혼자 또는 여럿', desc: '제자리에서 천천히 팔꿈치와 반대 무릎을 번갈아 터치해 몸을 깨워요.', steps: ['좁은 공간에 부딪힐 물건이 없는지 확인해요.', '오른팔과 왼무릎을 가볍게 가까이 해요.', '반대쪽도 번갈아 천천히 해요.'], tags: ['준비물 없음', '가벼운 몸풀기'] },
    { title: '제자리 스텝 따라 하기', category: '움직임', emoji: '👟', minutes: 5, people: '혼자 또는 여럿', desc: '제자리에서 좌우 스텝을 만들고 친구의 동작을 따라 해요. 뛰지 않아도 충분히 재밌어요.', steps: ['좌우로 한 걸음씩 천천히 움직여요.', '리더가 팔 동작 하나를 추가해요.', '서로 리더를 바꾸며 따라 해요.'], tags: ['안전한 공간', '따라 하기 게임'] },
    { title: '오늘의 TMI 한 조각', category: '대화', emoji: '🗯️', minutes: 5, people: '2명 이상', desc: '요즘 새로 알게 된 사실이나 별것 아닌 취향을 하나씩 나눠요.', steps: ['가벼운 TMI 하나를 떠올려요.', '말하고 싶은 만큼만 공유해요.', '더 궁금한 점을 하나 물어봐요.'], tags: ['패스 가능', '가벼운 수다'] },
    { title: '간식 취향 토너먼트', category: '대화', emoji: '🍪', minutes: 15, people: '2명 이상', desc: '과자나 아이스크림 취향을 둘씩 비교해 나만의 우승 간식을 뽑아요.', steps: ['간식 후보를 네 개 이상 정해요.', '둘씩 붙여 더 좋아하는 쪽을 골라요.', '최종 우승 간식과 이유를 말해요.'], tags: ['준비물 없음', '취향 토너먼트'] },
    { title: '친구와 기억 퀴즈', category: '대화', emoji: '🧠', minutes: 15, people: '2명 이상', desc: '서로의 취향을 얼마나 아는지 가벼운 문제를 내봐요. 사적인 질문은 빼고 패스도 가능해요.', steps: ['좋아하는 색·간식처럼 편한 질문을 정해요.', '친구의 답을 예상해 말해요.', '정답을 듣고 바뀐 취향도 알아봐요.'], tags: ['패스 가능', '친구 취향 알기'] },
    { title: '만약에 초능력 토크', category: '대화', emoji: '🦸', minutes: 15, people: '2명 이상', desc: '초능력 하나를 고른다면? 능력의 장점과 웃긴 단점을 상상해봐요.', steps: ['초능력 하나를 골라요.', '그 능력으로 하고 싶은 일을 말해요.', '생길 수 있는 웃긴 단점도 상상해요.'], tags: ['상상 토크', '정답 없음'] },
    { title: '종이학 색깔 미션', category: '창작', emoji: '🌈', minutes: 30, people: '혼자 또는 여럿', desc: '종이학이나 학알을 여러 색으로 접어 작은 컬렉션을 만들어요. 급하게 많이 만들 필요 없이 천천히 완성해요.', steps: ['마음에 드는 색종이 세 장을 골라요.', '한 마리씩 종이학 또는 학알을 접어요.', '색 순서를 정해 나만의 전시를 만들어요.'], tags: ['준비물: 색종이', '천천히 컬렉션'] },
    { title: '미니어처 책상 소품 만들기', category: '창작', emoji: '🪴', minutes: 30, people: '혼자 또는 여럿', desc: '종이와 상자로 아주 작은 책·화분·액자를 만들어 미니 방을 꾸며요.', steps: ['작은 종이 조각과 상자 조각을 모아요.', '미니 소품 세 가지를 만들어요.', '배치하고 작은 공간의 테마를 정해요.'], tags: ['준비물: 종이·상자', '미니어처 꾸미기'] },
    { title: '퍼즐 30분 집중 타임', category: '놀이', emoji: '🧩', minutes: 30, people: '혼자 또는 여럿', desc: '맞출 수 있는 조각 수를 정해 퍼즐에 집중하고, 완성한 부분을 사진이나 메모로 남겨요.', steps: ['퍼즐과 편한 자리를 준비해요.', '가장자리나 같은 색 조각부터 맞춰요.', '완성한 구역을 살펴보고 다음 목표를 정해요.'], tags: ['준비물: 퍼즐', '집중 몰입'] },
    { title: '방 안 보물찾기: 쉬운 버전', category: '움직임', emoji: '🔍', minutes: 15, people: '혼자 또는 여럿', desc: '뛰거나 숨기지 않고 눈에 보이는 물건에서 색·모양 조건에 맞는 것을 찾아요.', steps: ['찾을 색이나 모양을 정해요.', '정해진 공간 안에서 걸으며 찾아요.', '찾은 물건을 제자리로 돌려놔요.'], tags: ['안전한 실내', '가볍게 찾기'] },
    { title: '짧은 플레이리스트 감상', category: '놀이', emoji: '🎵', minutes: 15, people: '혼자 또는 여럿', desc: '좋아하는 곡 몇 개를 들으며 가사나 분위기에서 마음에 든 부분을 찾아봐요.', steps: ['듣고 싶은 곡 두세 개를 골라요.', '볼륨을 편안하게 맞추고 감상해요.', '가장 마음에 든 곡과 이유를 나눠요.'], tags: ['이어폰 볼륨 적당히', '취향 공유'] },
    { title: '만화 한 편 감상하고 결말 상상', category: '놀이', emoji: '📚', minutes: 15, people: '혼자 또는 여럿', desc: '짧은 만화나 웹툰 한 편을 보고, 다음 장면을 스포일러 없이 상상해봐요.', steps: ['볼 수 있는 작품을 골라요.', '짧은 분량을 감상해요.', '다음 장면을 한 문장으로 상상해요.'], tags: ['이용 시간 확인', '상상 결말'] },
    { title: '미니 가방 정리 챌린지', category: '움직임', emoji: '🎒', minutes: 15, people: '혼자 또는 여럿', desc: '가방이나 필통에서 필요 없는 종이를 정리하고 필요한 물건을 다시 배치해요.', steps: ['정리할 가방이나 필통 하나를 골라요.', '필요한 것과 정리할 것을 나눠요.', '자주 쓰는 물건을 꺼내기 쉽게 넣어요.'], tags: ['준비물 없음', '정리 후 시원함'] },
    { title: '책상 한 구역 리셋', category: '움직임', emoji: '🧹', minutes: 15, people: '혼자 또는 여럿', desc: '책상 전체 말고 작은 한 구역만 정리하고, 좋아하는 물건 하나를 예쁘게 배치해요.', steps: ['정리할 구역을 하나 정해요.', '쓰레기와 필요한 물건을 나눠요.', '마음에 드는 물건 하나를 놓고 마무리해요.'], tags: ['작은 공간만', '바로 달라지는 책상'] }
  ];

  const storeKey = 'teumteum-memories-v1';
  const minutesInput = document.querySelector('#minutes');
  const resultPanel = document.querySelector('#result-panel');
  const memoryList = document.querySelector('#memory-list');
  const toast = document.querySelector('#toast');
  let people = 2;
  let category = 'all';
  let currentActivity = null;
  let recentIds = [];
  let selectedPhoto = '';
  const memoryDialog = document.querySelector('#memory-dialog');
  const photoInput = document.querySelector('#photo-input');

  function escapeHtml(value = '') {
    return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  }

  function readMemories() {
    try { const value = JSON.parse(localStorage.getItem(storeKey) || '[]'); return Array.isArray(value) ? value : []; }
    catch { return []; }
  }
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 2300);
  }
  function chooseActivity() {
    const maxTime = Number(minutesInput.value);
    const options = activities.filter(item => item.minutes <= maxTime && (category === 'all' || item.category === category) && (people > 1 || item.people !== '2명 이상'));
    const pool = options.length ? options : activities.filter(item => item.minutes <= maxTime);
    const fresh = pool.filter(item => !recentIds.includes(item.title));
    const choices = fresh.length ? fresh : pool;
    const result = choices[Math.floor(Math.random() * choices.length)];
    recentIds = [result.title, ...recentIds].slice(0, Math.max(2, pool.length - 1));
    currentActivity = result;
    renderResult(result);
  }
  function renderResult(item) {
    resultPanel.innerHTML = `<article class="result-card"><div class="result-topline"><span class="result-badge">${item.category} 추천</span><span class="result-time">⏱ 약 ${item.minutes}분</span></div><div class="activity-emoji" aria-hidden="true">${item.emoji}</div><h2>${item.title}</h2><p class="activity-desc">${item.desc}</p><div class="activity-meta">${item.tags.map(tag => `<span>${tag}</span>`).join('')}</div><div class="steps-box"><h3>이렇게 해봐요</h3><ol>${item.steps.map(step => `<li>${step}</li>`).join('')}</ol></div><div class="twist-box" id="twist-box"><div><strong>🎲 갑자기 룰 체인지!</strong><p>예상 못 한 규칙 하나로 더 웃기고 짜릿하게 해봐요.</p></div><button class="twist-button" id="twist-button" type="button">반전 뽑기</button></div><div class="result-actions"><button class="complete-button" id="complete-button" type="button">✓ 해봤어요! 기록하기</button><button class="again-button" id="again-button" type="button">다른 활동 보기 ↻</button></div></article>`;
    document.querySelector('#complete-button').addEventListener('click', () => openMemoryDialog(item));
    document.querySelector('#again-button').addEventListener('click', chooseActivity);
    document.querySelector('#twist-button').addEventListener('click', () => drawTwist(item));
  }
  function drawTwist(item) {
    const twists = {
      '놀이': ['다음 라운드는 10초 안에 답하기!', '말 대신 몸짓으로 설명하기!', '왼쪽 사람부터 거꾸로 순서 바꾸기!', '이번 판은 금지어 하나 정하고 시작!'],
      '대화': ['대답 전에 이유를 한 문장 더 붙이기!', '이번 라운드는 질문을 질문으로 받아치기!', '10초 안에 대답하고 다음 사람 지목!', '말 대신 표정으로 먼저 반응하기!'],
      '창작': ['주사위나 손가락으로 색 하나 뽑아 꼭 쓰기!', '1분 안에 새 버전 만들기!', '눈 감고 시작한 뒤 상상으로 완성하기!', '친구가 정한 엉뚱한 재료 하나 추가!'],
      '움직임': ['동작을 슬로모션으로 해보기!', '동작 세 개를 이어 나만의 시그니처 만들기!', '박수 리듬에 맞춰 동작 바꾸기!', '마지막 포즈를 5초 버티기!']
    };
    const options = twists[item.category] || twists['놀이'];
    const text = options[Math.floor(Math.random() * options.length)];
    const box = document.querySelector('#twist-box');
    box.classList.remove('twist-pop'); void box.offsetWidth; box.classList.add('twist-pop');
    box.querySelector('strong').textContent = '🎲 이번 판 반전 룰';
    box.querySelector('p').textContent = text;
    document.querySelector('#twist-button').textContent = '다시 뽑기 ↻';
  }
  function openMemoryDialog(activity = null) {
    document.querySelector('#memory-title').value = activity?.title || '';
    document.querySelector('#memory-note').value = '';
    selectedPhoto = '';
    photoInput.value = '';
    document.querySelector('#photo-preview').hidden = true;
    document.querySelector('#photo-placeholder').hidden = false;
    document.querySelector('#photo-label').textContent = '사진 찍기 또는 선택하기';
    memoryDialog.showModal();
  }
  function compressPhoto(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('사진을 읽지 못했어요.'));
      reader.onload = () => {
        const image = new Image();
        image.onerror = () => reject(new Error('사진 파일을 열지 못했어요.'));
        image.onload = () => {
          const scale = Math.min(1, 900 / Math.max(image.naturalWidth, image.naturalHeight));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
          canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
          canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.72));
        };
        image.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }
  async function saveMemory() {
    const title = document.querySelector('#memory-title').value.trim();
    if (!title) { showToast('활동 이름을 적어주세요.'); document.querySelector('#memory-title').focus(); return; }
    const memories = readMemories();
    const matchingActivity = activities.find(item => item.title === title);
    memories.unshift({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, title, emoji: matchingActivity?.emoji || '✨', category: matchingActivity?.category || '나만의 활동', note: document.querySelector('#memory-note').value.trim(), photo: selectedPhoto, date: new Date().toISOString() });
    try { localStorage.setItem(storeKey, JSON.stringify(memories.slice(0, 30))); }
    catch { showToast('기록을 저장할 수 없어요. 브라우저 저장 공간을 확인해 주세요.'); return; }
    memoryDialog.close();
    renderMemories();
    showToast('오늘의 순간을 앨범에 담았어요 📒');
  }
  function renderMemories() {
    const memories = readMemories();
    document.querySelector('#memory-count').textContent = memories.length;
    document.querySelector('#nav-count').textContent = memories.length;
    if (!memories.length) {
      memoryList.innerHTML = '<div class="memory-empty"><span>📒</span><p>아직 기록이 없어요.<br>재미있는 활동을 완료하고 첫 기록을 남겨보세요!</p></div>';
      return;
    }
    memoryList.innerHTML = `<div class="memory-cards">${memories.map(memory => { const date = new Date(memory.date); const label = Number.isNaN(date.getTime()) ? '' : new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' }).format(date); return `<article class="memory-card"><button class="memory-delete" type="button" data-delete="${escapeHtml(memory.id)}" aria-label="${escapeHtml(memory.title)} 기록 삭제">×</button>${memory.photo ? `<img class="memory-photo" src="${memory.photo}" alt="${escapeHtml(memory.title)} 활동 사진">` : ''}<span class="mem-emoji">${escapeHtml(memory.emoji || '📒')}</span><h3>${escapeHtml(memory.title)}</h3><p>${escapeHtml(memory.category || '활동')} 완료!</p>${memory.note ? `<p class="memory-note">${escapeHtml(memory.note)}</p>` : ''}<time>${label}</time></article>`; }).join('')}</div>`;
    memoryList.querySelectorAll('[data-delete]').forEach(button => button.addEventListener('click', () => {
      const next = readMemories().filter(memory => memory.id !== button.dataset.delete);
      localStorage.setItem(storeKey, JSON.stringify(next)); renderMemories(); showToast('기록을 삭제했어요.');
    }));
  }

  document.querySelector('#save-memory').addEventListener('click', saveMemory);
  photoInput.addEventListener('change', async () => {
    const file = photoInput.files?.[0];
    if (!file) return;
    try {
      selectedPhoto = await compressPhoto(file);
      const preview = document.querySelector('#photo-preview');
      preview.src = selectedPhoto;
      preview.hidden = false;
      document.querySelector('#photo-placeholder').hidden = true;
      document.querySelector('#photo-label').textContent = '사진이 준비됐어요!';
    } catch (error) {
      selectedPhoto = '';
      showToast(error.message || '사진을 불러오지 못했어요.');
    }
  });

  document.querySelectorAll('[data-time]').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('[data-time]').forEach(option => option.classList.remove('selected'));
    button.classList.add('selected'); minutesInput.value = button.dataset.time;
  }));
  document.querySelectorAll('[data-category]').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('[data-category]').forEach(option => option.classList.remove('selected'));
    button.classList.add('selected'); category = button.dataset.category;
  }));
  document.querySelector('#people-minus').addEventListener('click', () => { people = Math.max(1, people - 1); document.querySelector('#people-count').textContent = `${people}명`; });
  document.querySelector('#people-plus').addEventListener('click', () => { people = Math.min(12, people + 1); document.querySelector('#people-count').textContent = `${people}명`; });
  document.querySelector('#find-button').addEventListener('click', chooseActivity);
  document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => {
    document.querySelectorAll('.nav-link').forEach(item => item.classList.remove('active'));
    link.classList.add('active');
  }));
  renderMemories();
})();

