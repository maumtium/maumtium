
/****************************************************
 * 마음틔움 홈페이지 기능
 * 1. 모바일 메뉴
 * 2. 부모를 위한 마음 안내서 / 자료실 / 기관 안내 / 기관 찾기
 * 3. 상담여정·마음 이야기 게시글
 * 4. 글 읽기 모달
 * 5. 문의하기 (구글 시트 저장 또는 이메일)
 *
 * 안내서·자료실·기관 정보 데이터는 data.js에 있습니다.
 ****************************************************/

/*
  [문의 받기 설정]

  APPS_SCRIPT_URL
    구글 앱스 스크립트 웹 앱 주소를 넣으면 문의가 구글 시트에 저장됩니다.
    (설정 방법은 apps-script/README.md 참고)
    비워 두면 기존처럼 이메일 프로그램을 여는 방식으로 작동합니다.

  CONTACT_EMAIL
    이메일 방식으로 문의를 받을 때, 그리고 전송에 실패했을 때 안내할 주소입니다.
*/

const APPS_SCRIPT_URL = "";

const CONTACT_EMAIL = "jh0118gm@naver.com";

/****************************************************
 * 게시글 데이터
 ****************************************************/

const journeyArticles = [
  {
    id: "journey-1",
    title: "상담이라는 길을 걷기로 했다",
    category: "상담여정",
    icon: "🌱",
    date: "상담여정 기록",
    summary:
      "사람을 이해하려는 마음을 지켜가며 상담교사가 되기 위한 여정을 시작합니다.",
    content: `
누군가의 마음을 이해한다는 것은 생각보다 쉽지 않은 일이다. 겉으로 드러나는 말과 행동만으로 그 사람을 온전히 이해할 수 없고, 때로는 자신조차 설명하기 어려운 마음을 가지고 살아가기도 한다.

상담을 공부하면서 가장 많이 생각하게 된 것은 사람을 바라보는 시선이었다. 누군가의 행동을 문제라고 판단하기 전에, 그 행동이 어떤 마음에서 시작되었는지 궁금해하는 것. 그리고 그 마음을 충분히 들여다볼 수 있도록 기다려주는 것.

앞으로 상담교사가 되기까지 많은 것을 배우고 경험하게 될 것이다. 때로는 자신이 부족하다고 느끼고, 어떤 말을 건네야 할지 고민하는 순간도 있을 것이다. 그럼에도 사람을 이해하려는 마음만큼은 꾸준히 지켜가고 싶다.

이 공간은 그 마음을 잊지 않기 위한 기록의 시작이다.
`
  },

  {
    id: "journey-2",
    title: "좋은 상담자가 되기 위해 필요한 것은 무엇일까?",
    category: "상담여정",
    icon: "🤍",
    date: "상담여정 기록",
    summary:
      "상담 이론과 기법을 넘어, 한 사람의 이야기를 어떤 태도로 듣고 있는지 돌아봅니다.",
    content: `
상담을 공부할수록 좋은 상담자가 되는 데 정답이 하나만 있는 것은 아니라는 생각이 든다. 상담 이론을 이해하고 다양한 기법을 배우는 것도 중요하지만, 그보다 먼저 한 사람의 이야기를 어떤 태도로 듣고 있는지를 돌아보게 된다.

내가 생각하는 좋은 상담자는 자신의 기준으로 상대를 쉽게 판단하지 않는 사람이다. 상대가 나와 다른 생각을 가지고 있더라도 그 생각이 형성된 이유를 궁금해하고, 당장 변화시키려 하기보다 스스로 자신의 마음을 이해할 수 있도록 함께하는 사람.

물론 공감만으로 모든 문제가 해결되는 것은 아니다. 때로는 현실적인 도움과 구체적인 방향을 제시해야 하고, 적절한 경계와 책임도 필요하다. 그래서 따뜻함과 전문성을 함께 갖춘 상담자가 되고 싶다.

아직 배워가는 과정이지만, 내가 어떤 상담자가 되고 싶은지 계속 질문하며 그 답을 조금씩 찾아가고 있다.
`
  },

  {
    id: "journey-3",
    title: "아이의 행동 뒤에 있는 마음을 바라보기",
    category: "상담여정",
    icon: "🌿",
    date: "상담여정 기록",
    summary:
      "아이의 행동을 지도하는 것과 아이의 마음을 이해하는 일은 함께 이루어져야 한다고 생각합니다.",
    content: `
아이들과 함께하는 시간을 통해 행동만으로 아이를 이해해서는 안 된다는 것을 배워가고 있다. 어떤 아이는 자신의 마음을 말로 표현하는 대신 짜증을 내거나, 장난을 치거나, 조용히 자리를 피하기도 한다.

처음에는 그 행동을 어떻게 지도해야 할지 고민하지만, 시간이 지나면서 그 행동 뒤에 어떤 마음이 있을지 생각하게 된다. 관심이 필요했을 수도 있고, 자신의 감정을 표현하는 방법을 몰랐을 수도 있고, 누군가에게 이해받고 싶은 마음이 있었을지도 모른다.

아이의 행동을 무조건 허용하는 것이 이해는 아니다. 필요한 규칙과 경계를 알려주면서도 아이의 마음을 함께 살펴볼 수 있어야 한다고 생각한다.

아이를 바꾸려고 하기 전에 아이를 이해하려는 시선. 앞으로 내가 상담교사로 살아가면서 잊지 않고 싶은 태도이다.
`
  }
];


/****************************************************
 * 세상과 나누는 이야기
 ****************************************************/

const storyArticles = [
  {
    id: "story-8",
    title: "집은 눈치 보지 않아도 되는 곳이어야 한다",
    category: "관계",
    icon: "🏡",
    date: "마음에 관한 이야기",
    summary:
      "애착이론에서 배운 '안전기지'. 아이에게 집과 부모가 돌아와 쉴 수 있는 곳이 되어 주는 일에 대해 생각해 봅니다.",
    content: `
애착이론을 배우면서 '안전기지'라는 말을 알게 되었다. 아이는 세상을 탐험하다가 불안하거나 힘들어지면 보호자에게 돌아와 위로를 받고, 마음이 채워지면 다시 세상으로 나아간다. 보호자는 아이가 안심하고 떠날 수 있는 출발점이자, 언제든 돌아올 수 있는 곳이 되어 준다. 이 개념은 존 볼비의 애착이론과 메리 에인스워스의 연구에서 중요하게 다루어진다.

이 말을 배우고 나서 오래 머문 생각이 있다. 아이들이 적어도 집과 엄마 아빠에게서만큼은 안전기지를 느꼈으면 좋겠다는 마음이다.

그리고 나는 이렇게 생각한다. 집에서 눈치를 보게 된다면, 그곳은 안전기지가 아니다.

부모의 표정을 먼저 살피고, 오늘 기분이 어떤지 가늠하고, 말을 꺼내도 괜찮은 때를 고르는 아이는 늘 긴장해 있다. 마음의 에너지를 부모의 기분을 살피는 데 쓰고 나면 놀고, 도전하고, 실수하는 데 쓸 힘이 줄어든다. 아이에게 집은 가장 편안해야 하는 곳인데, 가장 조심해야 하는 곳이 되어 버리는 것이다.

나는 어린 시절 집에서 안전기지를 충분히 느끼지 못했던 것 같다. 그래서인지 이 주제가 더 오래 마음에 남는다. 지금의 나는 그것을 탓하기보다, 아이들에게는 다른 경험을 건네고 싶다는 마음으로 이 글을 쓴다.

안전기지가 되어 준다는 것이 늘 다정하고 완벽한 부모가 되어야 한다는 뜻은 아닐 것이다. 일상에서 이런 작은 모습들이 쌓일 때 아이는 집을 안전한 곳으로 느끼지 않을까 생각한다.

· 아이가 울거나 화를 내거나 실수했을 때도 "그래도 여기 있어도 돼"라는 마음을 전하기
· 부모의 기분에 따라 규칙이 달라지지 않고, 예측할 수 있는 하루를 만들어 주기
· 아이가 집에 돌아왔을 때 무엇을 잘했는지 묻기 전에 반갑게 맞이하기
· 크게 화를 낸 날에는 시간이 지난 뒤 "아까 크게 화내서 미안해"라고 말하며 관계를 다시 이어가기

부모도 사람이기에 지치고 실수한다. 중요한 것은 실수하지 않는 부모가 아니라, 실수한 뒤에도 아이에게 돌아와 관계를 회복하려는 부모라고 생각한다.

어린 시절에 충분히 느끼지 못했더라도, 어른이 된 이후 안전한 관계 안에서 안전기지의 경험을 쌓아 갈 수 있다고 배웠다. 그래서 나는 앞으로 아이들이 학교에서도 눈치를 보지 않고 마음을 꺼내 놓을 수 있는, 안전하다고 느끼는 어른이 되고 싶다.
`
  },

  {
    id: "story-9",
    title: "사랑한다면 접촉하라",
    category: "아이",
    icon: "🤗",
    date: "마음에 관한 이야기",
    summary:
      "근접성, 안전기지, 그리고 접촉. 아이에게 안아주기와 따뜻한 환경이 왜 필요한지 생각해 봅니다.",
    content: `
애착이 형성되는 과정을 이야기할 때 자주 등장하는 요소들이 있다. 아이가 보호자 가까이 있으려는 근접성, 힘들 때 달려가 위로받는 안전한 피난처, 세상으로 나아갈 수 있게 해 주는 안전기지, 그리고 보호자와 떨어질 때 느끼는 불안이다.

이 요소들을 배우면서 나는 여기에 하나를 더하고 싶어졌다. 바로 접촉이다.

심리학자 해리 할로우의 원숭이 실험은 접촉이 얼마나 중요한지를 보여 주는 유명한 연구다. 새끼 원숭이에게 우유를 주는 철사 엄마와, 우유는 없지만 부드러운 천으로 감싼 엄마를 함께 두었더니 새끼는 대부분의 시간을 천으로 된 엄마에게 매달려 보냈다. 배를 채우는 것만큼이나 따뜻하고 부드러운 접촉이 중요하다는 것을 보여 준 결과다. (지금의 연구 윤리로는 쉽지 않은 실험이라는 점도 함께 기억하고 싶다.)

사람의 아이도 다르지 않다고 생각한다. 먹이고, 입히고, 공부를 챙기는 것은 중요하다. 그런데 아이가 정말 안전하다고 느끼는 순간은 누군가의 품에 안겼을 때, 등을 쓸어 주는 손길을 느꼈을 때가 아닐까.

말은 때로 아이에게 어렵다. "괜찮아", "엄마 아빠는 네 편이야"라는 말보다 꼭 안아 주는 품이 먼저 전하는 안전 신호가 있다. 아이가 울고 있을 때, 속상해서 말이 나오지 않을 때, 해결책이나 훈계를 건네기 전에 안아 주는 것만으로 아이의 몸이 먼저 긴장을 내려놓기도 한다.

물론 접촉은 아이의 마음을 존중하는 방식이어야 한다. 아이가 원하지 않을 때 억지로 안는 것은 안전한 접촉이 아니다. 특히 자라면서 안기를 쑥스러워하는 시기에는 어깨에 가만히 손을 얹기, 등을 토닥이기, 나란히 앉아 있기처럼 아이가 받아들일 수 있는 방식으로 전하면 된다. 눈을 맞추고 부드러운 목소리로 이야기하는 것도 아이에게 닿는 접촉이다.

그리고 접촉은 안아 주는 순간만이 아니라, 아이를 둘러싼 환경과도 이어져 있다고 생각한다. 집이라는 공간이 아이에게 따뜻하고 안전한 곳으로 느껴질 때 안아 주는 손길도 더 깊이 닿는다. 눈치 보지 않아도 되는 곳, 돌아오면 누군가 반겨 주는 곳. 그런 환경 위에서 안아 주기가 이루어질 때 아이는 비로소 안전기지를 몸으로 느끼지 않을까.

사랑한다면 표현하고, 표현한다면 접촉하자. 오늘 아이에게 건네는 짧은 포옹 하나가 아이가 세상으로 나아가는 데 가장 든든한 힘이 될 수 있다.
`
  },

  {
    id: "story-1",
    title: "아이는 문제가 없다. 다만, 이해받지 못한 마음이 있을 뿐이다.",
    category: "아이",
    icon: "🌱",
    date: "마음에 관한 이야기",
    summary:
      "아이의 행동을 고치기 전에, 그 행동이 어떤 마음에서 시작되었는지 생각해 봅니다.",
    content: `
우리는 아이의 행동을 마주하면 먼저 그 행동을 바로잡으려고 한다. 수업 시간에 집중하지 못하거나, 친구와 다투거나, 갑자기 화를 내는 모습을 보면 왜 그런 행동을 했는지 묻기보다 어떻게 하면 행동을 바꿀 수 있을지 고민하게 된다.

물론 아이에게 규칙을 알려주고 책임 있는 행동을 가르치는 일은 중요하다. 하지만 행동만 바라보면 그 행동이 나타나게 된 마음을 놓칠 수 있다.

어떤 아이는 자신의 감정을 표현하는 방법을 배우는 중일 수 있다. 속상한 마음을 말로 설명하지 못해 화를 내기도 하고, 불안한 마음을 감추기 위해 괜찮은 척하기도 한다. 누군가 자신을 알아봐 주기를 바라는 마음이 장난이나 관심을 끄는 행동으로 나타날 수도 있다.

그래서 아이의 행동을 마주할 때 한 번쯤 질문해 보고 싶다.

'이 아이는 지금 어떤 마음일까?'

아이의 행동을 이해한다는 것은 모든 행동을 허용한다는 의미가 아니다. 필요한 규칙과 경계를 알려주되, 아이를 문제라고 부르지 않는 것. 행동을 지도하면서도 아이의 마음을 함께 살펴보는 것.

아이에게 필요한 것은 자신의 행동을 돌아볼 기회와, 그 과정에서 자신을 이해하려고 노력하는 어른일지도 모른다.
`
  },

  {
    id: "story-2",
    title: "공감은 해결책을 주는 것보다 먼저 시작된다",
    category: "공감",
    icon: "🤍",
    date: "마음에 관한 이야기",
    summary:
      "누군가의 고민을 들었을 때 해결책을 서두르기보다 먼저 마음을 듣는 일이 중요합니다.",
    content: `
누군가 고민을 이야기하면 우리는 자연스럽게 해결책을 생각하게 된다. 어떻게 하면 나아질 수 있을지, 무엇을 해야 할지, 어떤 방법이 도움이 될지 고민하고 조언을 건넨다.

하지만 고민을 이야기하는 사람이 항상 해결책을 원하는 것은 아닐 수 있다. 때로는 자신의 이야기를 충분히 들어주기를 바라고, 그때 느꼈던 감정을 이해받고 싶어 한다.

'그럴 수 있겠다.'
'그때 많이 속상했겠구나.'
'네가 그렇게 느낀 이유가 궁금해.'

이러한 말들은 문제를 해결해 주지는 않지만, 자신의 마음을 안전하게 표현할 수 있는 공간을 만들어 줄 수 있다.

공감은 상대방의 모든 생각에 동의하는 것이 아니다. 상대가 어떤 경험을 했고, 그 경험 속에서 어떤 마음을 느꼈는지 이해하려고 노력하는 것이다.

상대의 이야기를 들으며 해결책을 서두르지 않는 것. 충분히 듣고 난 뒤 함께 방법을 찾아가는 것. 어쩌면 그것이 상담의 시작일 수 있다.
`
  },

  {
    id: "story-3",
    title: "아이를 이해하기 위해서는 부모의 마음도 함께 살펴야 한다",
    category: "관계",
    icon: "🌳",
    date: "마음에 관한 이야기",
    summary:
      "아이의 성장과 변화는 아이 혼자만의 일이 아니라 관계 속에서 함께 이루어집니다.",
    content: `
아이를 이해하기 위해서는 아이가 살아가는 환경과 관계도 함께 살펴볼 필요가 있다. 특히 부모와 아이의 관계는 아이가 자신의 감정을 표현하고 세상을 이해하는 데 많은 영향을 준다.

부모 역시 처음부터 모든 것을 알고 있는 완벽한 어른은 아니다. 부모도 자신의 경험과 감정, 삶의 어려움 속에서 아이를 키우고 있다. 때로는 자신이 자라면서 경험했던 방식대로 아이를 대하기도 하고, 지친 마음 때문에 아이의 행동을 여유 있게 바라보기 어려울 수도 있다.

그래서 부모의 행동을 비판하거나 책임을 묻는 것만으로는 충분하지 않다고 생각한다. 부모가 자신의 마음을 돌아보고 아이를 조금 더 이해할 수 있도록 돕는 과정도 필요하다.

아이에게 이해와 지지가 필요하듯 부모에게도 이해와 지지가 필요할 수 있다. 아이와 부모를 서로 떨어진 대상으로 바라보기보다, 함께 살아가고 성장하는 관계로 바라보고 싶다.

아이를 돕는 일은 아이만을 바라보는 데서 끝나지 않는다. 아이가 살아가는 관계와 환경을 함께 이해하는 것, 그것도 상담에서 중요하게 생각해야 할 부분이다.
`
  },

  {
    id: "story-4",
    title: "괜찮다는 말 뒤에 숨겨진 마음",
    category: "공감",
    icon: "☁️",
    date: "마음에 관한 이야기",
    summary:
      "괜찮다는 말이 언제나 괜찮다는 의미는 아닐 수 있습니다.",
    content: `
누군가에게 무슨 일이 있냐고 물었을 때 돌아오는 대답은 생각보다 간단하다.

'괜찮아.'

하지만 그 말이 정말 괜찮다는 의미인지, 더 이야기하고 싶지 않다는 의미인지, 혹은 자신의 마음을 어떻게 설명해야 할지 모르겠다는 의미인지는 알기 어렵다.

우리는 때때로 다른 사람에게 걱정을 끼치고 싶지 않아서 괜찮다고 말한다. 자신의 감정을 드러내는 것이 익숙하지 않아서, 혹은 그 감정을 말로 표현하는 것이 어려워서 그렇게 대답하기도 한다.

괜찮다는 말에 무조건 더 묻는 것이 좋은 것은 아닐 수 있다. 하지만 그 말 뒤에 다른 마음이 있을 가능성을 기억하고, 언제든 이야기할 수 있다는 마음을 전해주는 것은 의미가 있을 것이다.

'지금 이야기하지 않아도 괜찮아. 혹시 나중에 이야기하고 싶으면 들어줄게.'

마음을 표현할 수 있는 시간과 공간을 기다려주는 것. 때로는 그것만으로도 충분한 시작이 될 수 있다.
`
  },

  {
    id: "story-5",
    title: "아이에게 필요한 것은 완벽한 어른일까?",
    category: "아이",
    icon: "🌼",
    date: "마음에 관한 이야기",
    summary:
      "완벽한 어른보다 자신의 실수를 인정하고 다시 관계를 이어가는 어른에 대해 생각합니다.",
    content: `
아이들을 만나다 보면 늘 좋은 모습만 보여주고 싶다는 생각이 들 때가 있다. 아이에게 친절하고, 이해심 있고, 언제나 적절한 말을 건네는 어른이 되고 싶다.

하지만 실제로 아이들과 함께하는 시간에는 예상하지 못한 상황이 생기고, 때로는 나 역시 지치거나 판단이 앞설 때가 있다.

그럴 때 좋은 어른이란 한 번도 실수하지 않는 사람이 아니라, 자신의 실수를 돌아보고 아이에게 필요한 방식으로 관계를 회복하려고 노력하는 사람일 수 있다는 생각이 든다.

잘못된 행동을 했을 때 인정하고 사과하는 것, 아이의 이야기를 다시 듣는 것, 다음에는 어떻게 할 수 있을지 함께 생각하는 것.

아이에게 완벽한 어른을 보여주는 것보다, 부족함을 인정하고 성장하는 모습을 보여주는 것도 중요한 배움이 될 수 있다.

나 역시 아이들과 함께 성장하는 어른이 되고 싶다.
`
  },

  {
    id: "story-6",
    title: "기다려주는 것도 상담의 한 과정이다",
    category: "관계",
    icon: "🍃",
    date: "마음에 관한 이야기",
    summary:
      "변화를 재촉하지 않고 각자의 속도를 존중하는 기다림의 의미를 생각합니다.",
    content: `
누군가의 변화를 돕고 싶을 때 우리는 그 사람이 조금 더 빨리 나아지기를 바라곤 한다. 고민이 줄어들기를, 마음이 편안해지기를, 새로운 행동을 시작하기를 기대한다.

하지만 사람마다 자신의 마음을 이해하고 변화를 받아들이는 속도는 다르다. 어떤 사람은 자신의 감정을 바로 이야기할 수 있지만, 어떤 사람은 오랜 시간이 필요할 수도 있다.

기다림은 아무것도 하지 않는 것과 다르다. 상대가 준비될 때까지 관심을 유지하고, 필요할 때 도움을 건넬 수 있도록 곁에 있는 것이다.

상담에서도 모든 순간에 질문을 하거나 방향을 제시해야 하는 것은 아닐 수 있다. 때로는 침묵 속에서 자신의 마음을 정리할 시간을 주는 것이 필요하다.

변화를 재촉하기보다 그 사람의 속도를 존중하는 것. 기다림 역시 사람을 이해하는 하나의 태도라고 생각한다.
`
  }
];


/****************************************************
 * DOM 요소
 ****************************************************/

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const journeyPosts = document.getElementById("journeyPosts");
const storyPosts = document.getElementById("storyPosts");
const storyFilters = document.getElementById("storyFilters");
const storySearch = document.getElementById("storySearch");
const storyMore = document.getElementById("storyMore");
const storyEmpty = document.getElementById("storyEmpty");
const contactForm = document.getElementById("contactForm");

let currentStoryFilter = "all";
let currentSearchTerm = "";
let showAllStories = false;

const INITIAL_STORY_COUNT = 3;


/****************************************************
 * 작은 도우미 함수
 ****************************************************/

// 요소를 안전하게 만들기 (데이터는 항상 textContent로 넣습니다)
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function externalLink(url, label, className) {
  const a = el("a", className, label);
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  return a;
}


/****************************************************
 * 모바일 메뉴
 ****************************************************/

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}


/****************************************************
 * 상단바 '더보기' 메뉴
 ****************************************************/

const navMore = document.getElementById("navMore");
const navMoreBtn = document.getElementById("navMoreBtn");

if (navMore && navMoreBtn) {
  function setNavMore(open) {
    navMore.classList.toggle("open", open);
    navMoreBtn.setAttribute("aria-expanded", String(open));
  }

  navMoreBtn.addEventListener("click", () => {
    setNavMore(!navMore.classList.contains("open"));
  });

  // 메뉴 안의 링크를 누르면 닫기
  navMore.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setNavMore(false));
  });

  // 바깥을 누르거나 Esc를 누르면 닫기
  document.addEventListener("click", event => {
    if (!navMore.contains(event.target)) setNavMore(false);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") setNavMore(false);
  });
}


/****************************************************
 * 게시글 카드 생성
 ****************************************************/

function createPostCard(article, index) {
  const card = document.createElement("article");
  card.className = "post-card";

  const coverClass = `cover-${(index % 6) + 1}`;

  const cover = document.createElement("div");
  cover.className = `post-cover ${coverClass}`;
  cover.textContent = article.icon || "🌱";

  const content = document.createElement("div");
  content.className = "post-content";

  const category = document.createElement("span");
  category.className = "post-category";
  category.textContent = article.category;

  const title = document.createElement("h3");
  title.textContent = article.title;

  const summary = document.createElement("p");
  summary.textContent = article.summary;

  const readButton = document.createElement("button");
  readButton.className = "post-read";
  readButton.type = "button";
  readButton.textContent = "글 읽어보기 →";

  const date = document.createElement("span");
  date.className = "post-date";
  date.textContent = article.date || "";

  content.append(category, title, summary, readButton, date);
  card.append(cover, content);

  readButton.addEventListener("click", () => {
    openArticle(article);
  });

  card.addEventListener("click", event => {
    if (event.target.closest(".post-read")) return;
    openArticle(article);
  });

  card.style.cursor = "pointer";

  return card;
}


/****************************************************
 * 부모를 위한 마음 안내서
 ****************************************************/

function renderGuidePosts() {
  const grid = document.getElementById("guidePosts");
  if (!grid) return;

  grid.innerHTML = "";

  guideArticles.forEach((article, index) => {
    grid.appendChild(createPostCard(article, index));
  });
}


/****************************************************
 * 상담여정 게시글 표시
 ****************************************************/

function renderJourneyPosts() {
  if (!journeyPosts) return;

  journeyPosts.innerHTML = "";

  journeyArticles.forEach((article, index) => {
    journeyPosts.appendChild(createPostCard(article, index));
  });
}


/****************************************************
 * 마음 이야기 필터링 및 검색
 ****************************************************/

function getFilteredStories() {
  return storyArticles.filter(article => {
    const matchesCategory =
      currentStoryFilter === "all" ||
      article.category === currentStoryFilter;

    const searchText = [
      article.title,
      article.summary,
      article.content,
      article.category
    ].join(" ").toLowerCase();

    const matchesSearch =
      !currentSearchTerm ||
      searchText.includes(currentSearchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });
}


/****************************************************
 * 마음 이야기 게시글 표시
 ****************************************************/

function renderStoryPosts() {
  if (!storyPosts) return;

  const filtered = getFilteredStories();

  storyPosts.innerHTML = "";

  const visibleArticles = showAllStories
    ? filtered
    : filtered.slice(0, INITIAL_STORY_COUNT);

  visibleArticles.forEach((article, index) => {
    storyPosts.appendChild(createPostCard(article, index));
  });

  // 검색 결과가 없을 때
  if (storyEmpty) {
    storyEmpty.hidden = filtered.length !== 0;
  }

  // 더보기 버튼 표시 여부
  if (storyMore) {
    const hasMore = filtered.length > INITIAL_STORY_COUNT;

    storyMore.hidden = !hasMore;

    if (showAllStories && hasMore) {
      storyMore.innerHTML = '접기 <span>−</span>';
    } else {
      storyMore.innerHTML = '더보기 <span>＋</span>';
    }
  }
}


/****************************************************
 * 마음 이야기 카테고리 필터
 ****************************************************/

if (storyFilters) {
  storyFilters.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
      storyFilters.querySelectorAll(".filter-btn")
        .forEach(btn => btn.classList.remove("active"));

      button.classList.add("active");

      currentStoryFilter = button.dataset.filter;
      showAllStories = false;

      renderStoryPosts();
    });
  });
}


/****************************************************
 * 마음 이야기 검색 기능
 ****************************************************/

if (storySearch) {
  storySearch.addEventListener("input", () => {
    currentSearchTerm = storySearch.value.trim();
    showAllStories = false;

    renderStoryPosts();
  });
}


/****************************************************
 * 마음 이야기 더보기 / 접기
 ****************************************************/

if (storyMore) {
  storyMore.addEventListener("click", () => {
    showAllStories = !showAllStories;
    renderStoryPosts();

    if (showAllStories) {
      storyMore.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    }
  });
}


/****************************************************
 * 글 읽기 모달
 ****************************************************/

function openArticle(article) {
  const oldModal = document.querySelector(".article-modal");

  if (oldModal) {
    oldModal.remove();
  }

  const modal = document.createElement("div");
  modal.className = "article-modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");

  const modalContent = document.createElement("div");
  modalContent.className = "article-modal-content";

  const closeButton = document.createElement("button");
  closeButton.className = "article-modal-close";
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", "닫기");
  closeButton.textContent = "×";

  const category = document.createElement("p");
  category.className = "post-category";
  category.textContent = article.category;

  const title = document.createElement("h2");
  title.textContent = article.title;

  const date = document.createElement("p");
  date.className = "post-date";
  date.textContent = article.date || "";

  const body = document.createElement("div");
  body.className = "article-modal-body";
  body.textContent = article.content.trim();

  modalContent.append(closeButton, category, title, date, body);

  // 공식 사이트 바로가기 링크가 있는 글
  if (Array.isArray(article.links) && article.links.length) {
    const linkBox = el("div", "article-modal-links");
    article.links.forEach(item => {
      linkBox.appendChild(externalLink(item.url, item.label + " ↗", "modal-link"));
    });
    modalContent.appendChild(linkBox);
  }

  modal.appendChild(modalContent);
  document.body.appendChild(modal);

  document.body.style.overflow = "hidden";
  closeButton.focus();

  function closeModal() {
    modal.remove();
    document.body.style.overflow = "";
    document.removeEventListener("keydown", escHandler);
  }

  function escHandler(event) {
    if (event.key === "Escape") {
      closeModal();
    }
  }

  closeButton.addEventListener("click", closeModal);

  modal.addEventListener("click", event => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", escHandler);
}


/****************************************************
 * 아이의 마음을 이해하는 자료실
 ****************************************************/

let currentResourceFilter = "all";

function createResourceCard(item) {
  const card = el("article", "resource-card");

  const cover = el("div", "resource-cover", item.icon);
  cover.setAttribute("aria-hidden", "true");

  const body = el("div", "resource-body");

  const tag = el("span", "post-category", item.categoryLabel);
  const title = el("h3", "", item.title);

  const meta = el("dl", "resource-meta");

  const dt1 = el("dt", "", "활용 대상");
  const dd1 = el("dd", "", item.target);
  const dt2 = el("dt", "", "사용 방법");
  const dd2 = el("dd", "", item.usage);
  meta.append(dt1, dd1, dt2, dd2);

  const actions = el("div", "resource-actions");

  if (item.file) {
    const download = el("a", "resource-btn primary", "PDF 내려받기");
    download.href = item.file;
    download.setAttribute("download", "");
    actions.appendChild(download);

    const open = externalLink(item.file, "미리보기", "resource-btn resource-preview");
    actions.appendChild(open);

    if (item.pages) {
      actions.appendChild(el("span", "resource-pages", item.pages));
    }
  }

  if (item.links) {
    item.links.forEach(link => {
      actions.appendChild(externalLink(link.url, link.label + " ↗", "resource-btn"));
    });
    actions.classList.add("resource-actions-links");
  }

  body.append(tag, title, meta, actions);
  card.append(cover, body);

  return card;
}

function renderResources() {
  const list = document.getElementById("resourceList");
  const filters = document.getElementById("resourceFilters");
  if (!list || !filters) return;

  // 분류 버튼 (처음 한 번만 생성)
  if (!filters.children.length) {
    resourceCategories.forEach(cat => {
      const btn = el("button", "filter-btn", cat.label);
      btn.type = "button";
      btn.dataset.filter = cat.id;
      btn.setAttribute("aria-pressed", String(cat.id === currentResourceFilter));
      if (cat.id === currentResourceFilter) btn.classList.add("active");

      btn.addEventListener("click", () => {
        currentResourceFilter = cat.id;
        filters.querySelectorAll(".filter-btn").forEach(b => {
          const active = b.dataset.filter === cat.id;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderResources();
      });

      filters.appendChild(btn);
    });
  }

  list.innerHTML = "";

  const items = [...resourceItems, resourceLinks].filter(item =>
    currentResourceFilter === "all" || item.category === currentResourceFilter
  );

  if (!items.length) {
    list.appendChild(el("p", "story-empty", "이 주제의 자료는 준비 중입니다."));
    return;
  }

  items.forEach(item => list.appendChild(createResourceCard(item)));
}


/****************************************************
 * 위기 상황 긴급 연락처
 ****************************************************/

function renderCrisis() {
  const list = document.getElementById("crisisList");
  if (!list) return;

  list.innerHTML = "";

  crisisContacts.forEach(contact => {
    const li = el("li");
    const a = el("a", "crisis-call");
    a.href = `tel:${contact.number}`;
    a.append(el("strong", "", contact.number), el("span", "", contact.label));
    li.appendChild(a);
    list.appendChild(li);
  });
}


/****************************************************
 * 상담기관 소개
 ****************************************************/

function createAgencyCard(agency) {
  const card = el("details", "agency-card");
  card.id = `agency-${agency.id}`;

  const summary = el("summary", "agency-summary");
  summary.appendChild(el("span", "agency-icon", agency.icon));

  const heading = el("span", "agency-heading");
  heading.append(
    el("strong", "", agency.name),
    el("span", "", agency.sub)
  );
  summary.appendChild(heading);
  summary.appendChild(el("span", "agency-toggle", "자세히 보기"));
  card.appendChild(summary);

  const body = el("div", "agency-body");
  const dl = el("dl");

  function addRow(label, content) {
    dl.appendChild(el("dt", "", label));
    const dd = el("dd");
    if (typeof content === "string") {
      dd.textContent = content;
    } else {
      dd.appendChild(content);
    }
    dl.appendChild(dd);
  }

  addRow("1. 기관의 역할과 운영 목적", agency.role);
  addRow("2. 주요 지원 대상", agency.target);
  addRow("3. 제공하는 상담 및 지원 서비스", agency.services);
  addRow("4. 부모상담·가족상담 가능 여부", agency.parentCounseling);
  addRow("5. 이용 방법 및 신청 절차", agency.howTo);
  addRow("6. 이용 비용과 조건", agency.cost);

  // 7. 위치 및 연락처
  const place = el("div");
  place.appendChild(el("p", "", agency.location));
  const contact = el("p", "agency-contact");
  contact.appendChild(document.createTextNode("연락처: "));
  if (agency.tel) {
    const tel = el("a", "", agency.contactText);
    tel.href = `tel:${agency.tel}`;
    contact.appendChild(tel);
  } else {
    contact.appendChild(document.createTextNode(agency.contactText));
  }
  place.appendChild(contact);
  addRow("7. 위치 및 연락처", place);

  // 8. 공식 홈페이지
  const sites = el("div", "agency-links");
  sites.appendChild(externalLink(agency.site, `${agency.siteLabel} ↗`, "agency-link"));
  if (agency.extraSite) {
    sites.appendChild(externalLink(agency.extraSite.url, `${agency.extraSite.label} ↗`, "agency-link"));
  }
  addRow("8. 공식 홈페이지", sites);

  body.appendChild(dl);

  const finderBtn = el("button", "agency-find", "이 유형으로 내 주변 기관 찾기 ↓");
  finderBtn.type = "button";
  finderBtn.addEventListener("click", () => {
    const typeSelect = document.getElementById("agencyType");
    const concernSelect = document.getElementById("concernType");
    if (typeSelect) typeSelect.value = agency.id;
    if (concernSelect) concernSelect.value = "";
    runFinder(true);
    document.getElementById("finder").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  body.appendChild(finderBtn);

  card.appendChild(body);
  return card;
}

function renderAgencies() {
  const list = document.getElementById("agencyList");
  if (!list) return;

  list.innerHTML = "";
  agencies.forEach(agency => list.appendChild(createAgencyCard(agency)));
}


/****************************************************
 * 내 주변 상담기관 찾기
 ****************************************************/

const regionSido = document.getElementById("regionSido");
const regionSigungu = document.getElementById("regionSigungu");
const concernSelect = document.getElementById("concernType");
const agencyTypeSelect = document.getElementById("agencyType");
const agencyNameInput = document.getElementById("agencyName");
const finderForm = document.getElementById("finderForm");
const finderResults = document.getElementById("finderResults");
const finderReset = document.getElementById("finderReset");

function addOption(select, value, label) {
  const option = document.createElement("option");
  option.value = value;
  option.textContent = label;
  select.appendChild(option);
}

function setupFinder() {
  if (!finderForm) return;

  // 시·도
  addOption(regionSido, "", "시·도 선택 (선택 안 함)");
  Object.keys(regions).forEach(name => addOption(regionSido, name, name));

  // 고민 유형
  addOption(concernSelect, "", "고민 유형 선택 (선택 안 함)");
  concernTypes.forEach(type => addOption(concernSelect, type.id, type.label));

  // 기관 유형
  addOption(agencyTypeSelect, "", "전체 기관");
  agencies.forEach(agency => addOption(agencyTypeSelect, agency.id, agency.name));

  // 시·도를 바꾸면 시·군·구 목록 갱신
  regionSido.addEventListener("change", () => {
    regionSigungu.innerHTML = "";

    if (!regionSido.value) {
      regionSigungu.disabled = true;
      addOption(regionSigungu, "", "시·도를 먼저 선택해 주세요");
    } else {
      regionSigungu.disabled = false;
      addOption(regionSigungu, "", "시·군·구 선택 (전체)");
      regions[regionSido.value].forEach(name => addOption(regionSigungu, name, name));
    }

    runFinder(false);
  });

  [regionSigungu, concernSelect, agencyTypeSelect].forEach(control => {
    control.addEventListener("change", () => runFinder(false));
  });

  agencyNameInput.addEventListener("input", () => runFinder(false));

  finderForm.addEventListener("submit", event => {
    event.preventDefault();
    runFinder(true);
  });

  finderReset.addEventListener("click", () => {
    finderForm.reset();
    regionSigungu.innerHTML = "";
    regionSigungu.disabled = true;
    addOption(regionSigungu, "", "시·도를 먼저 선택해 주세요");
    showFinderHint();
  });
}

function showFinderHint() {
  finderResults.innerHTML = "";
  finderResults.appendChild(
    el("p", "finder-hint", "지역이나 고민 유형을 선택한 뒤 ‘기관 찾기’를 눌러 주세요.")
  );
}

function normalize(text) {
  return String(text).toLowerCase().replace(/\s+/g, "");
}

function currentRegionText() {
  const sido = regionSido.value;
  let sigungu = regionSigungu.value;
  if (sigungu === "세종시 전체") sigungu = "";
  return [sido, sigungu].filter(Boolean).join(" ");
}

// force가 true이면 아무것도 선택하지 않아도 전체 기관을 보여 줍니다.
function runFinder(force) {
  if (!finderForm) return;

  const concern = concernSelect.value;
  const type = agencyTypeSelect.value;
  const name = agencyNameInput.value.trim();
  const region = currentRegionText();

  const hasFilter = concern || type || name || region;

  if (!hasFilter && !force) {
    showFinderHint();
    return;
  }

  const matches = agencies.filter(agency => {
    if (concern && !agency.concerns.includes(concern)) return false;
    if (type && agency.id !== type) return false;
    if (name) {
      const haystack = normalize(`${agency.name} ${agency.shortName}`);
      if (!haystack.includes(normalize(name))) return false;
    }
    return true;
  });

  renderFinderResults(matches, { concern, region });
}

function renderFinderResults(matches, options) {
  finderResults.innerHTML = "";

  const concernLabel = concernTypes.find(item => item.id === options.concern);
  const summaryParts = [];
  if (options.region) summaryParts.push(options.region);
  if (concernLabel) summaryParts.push(concernLabel.label);

  const head = el(
    "p",
    "finder-summary",
    summaryParts.length
      ? `${summaryParts.join(" · ")}에 도움이 될 수 있는 기관 ${matches.length}곳`
      : `기관 ${matches.length}곳`
  );
  finderResults.appendChild(head);

  // 위기 상황 안내
  if (options.concern === "crisis") {
    const warn = el("div", "finder-crisis");
    warn.appendChild(
      el(
        "p",
        "",
        "지금 안전이 걱정되는 위급한 상황이라면 아래 기관을 찾기 전에 먼저 112 또는 119에 연락해 주세요. 마음이 많이 힘들 때는 자살예방 상담전화 109(24시간)에서 상담할 수 있습니다."
      )
    );
    finderResults.appendChild(warn);
  }

  if (!matches.length) {
    finderResults.appendChild(
      el("p", "finder-empty", "조건에 맞는 기관 유형이 없습니다. 조건을 바꾸어 다시 찾아보세요.")
    );
    return;
  }

  const list = el("div", "finder-list");

  matches.forEach(agency => {
    const item = el("article", "finder-item");

    const top = el("div", "finder-item-top");
    top.append(el("span", "agency-icon", agency.icon));
    const heading = el("div", "finder-item-heading");
    heading.append(el("strong", "", agency.name), el("span", "", agency.sub));
    top.appendChild(heading);
    item.appendChild(top);

    item.appendChild(el("p", "finder-item-target", `이런 분께: ${agency.target}`));
    item.appendChild(el("p", "finder-item-contact", `연락처: ${agency.contactText}`));

    // 위치 안내 (확인되지 않은 주소를 임의로 적지 않고 공식 목록·지도로 연결)
    const place = options.region
      ? `${options.region} 지역 ${agency.shortName}의 위치·전화번호·운영시간은 아래 지도와 공식 목록에서 확인해 주세요.`
      : "지역을 선택하면 해당 지역 기준으로 지도가 열립니다.";
    item.appendChild(el("p", "finder-item-place", place));

    const actions = el("div", "finder-item-actions");

    if (agency.tel) {
      const tel = el("a", "resource-btn primary", "전화하기");
      tel.href = `tel:${agency.tel}`;
      actions.appendChild(tel);
    }

    const query = [options.region, agency.mapQuery].filter(Boolean).join(" ");
    actions.appendChild(
      externalLink(
        `https://map.naver.com/p/search/${encodeURIComponent(query)}`,
        "네이버 지도에서 위치 확인 ↗",
        "resource-btn"
      )
    );
    actions.appendChild(
      externalLink(
        `https://map.kakao.com/?q=${encodeURIComponent(query)}`,
        "카카오맵에서 위치 확인 ↗",
        "resource-btn"
      )
    );

    if (agency.locator) {
      actions.appendChild(externalLink(agency.locator.url, `${agency.locator.label} ↗`, "resource-btn"));
    }

    actions.appendChild(externalLink(agency.site, `${agency.siteLabel} 공식 홈페이지 ↗`, "resource-btn"));

    item.appendChild(actions);

    const detail = el("button", "agency-find", "기관 상세 안내 보기 ↑");
    detail.type = "button";
    detail.addEventListener("click", () => {
      const card = document.getElementById(`agency-${agency.id}`);
      if (card) {
        card.open = true;
        card.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
    item.appendChild(detail);

    list.appendChild(item);
  });

  finderResults.appendChild(list);

  finderResults.appendChild(
    el(
      "p",
      "finder-note",
      "개별 기관의 주소와 연락처, 운영시간은 확인되지 않은 정보를 임의로 적지 않기 위해 공식 사이트와 지도 검색으로 연결해 드립니다. 이용 전에 꼭 기관에 확인해 주세요."
    )
  );
}


/****************************************************
 * 문의 폼
 *
 * 1) APPS_SCRIPT_URL이 입력되어 있으면
 *    → 구글 시트에 문의가 저장됩니다.
 * 2) 비어 있으면
 *    → 기존처럼 이메일 프로그램을 여는 방식으로 작동합니다.
 ****************************************************/

const contactSubmit = document.getElementById("contactSubmit");
const contactStatus = document.getElementById("contactStatus");
const contactDisclaimer = document.getElementById("contactDisclaimer");

let lastSubmitTime = 0;
const SUBMIT_COOLDOWN_MS = 30000;

function setStatus(message, kind) {
  if (!contactStatus) return;
  contactStatus.textContent = message;
  contactStatus.className = "form-status" + (kind ? ` ${kind}` : "");
}

function openMailFallback(data) {
  const subject = `[마음틔움 문의] ${data.type}`;

  const body = `
문의 유형: ${data.type}

이름: ${data.name}
답변받을 이메일: ${data.email}

문의 내용:
${data.message}
`;

  const mailtoLink =
    `mailto:${CONTACT_EMAIL}` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  window.location.href = mailtoLink;
}

async function sendToSheet(data) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      body: new URLSearchParams(data),
      signal: controller.signal
    });

    if (!response.ok) throw new Error("서버 응답 오류");

    const result = await response.json();
    if (!result || result.ok !== true) throw new Error("저장 실패");
  } finally {
    clearTimeout(timer);
  }
}

if (contactForm) {
  const useSheet = Boolean(APPS_SCRIPT_URL);

  if (contactDisclaimer) {
    contactDisclaimer.textContent = useSheet
      ? "남겨 주신 문의는 마음틔움 운영자에게 전달됩니다."
      : "문의 보내기는 이메일 프로그램을 이용하는 방식으로 작동합니다.";
  }

  contactForm.addEventListener("submit", async event => {
    event.preventDefault();

    const data = {
      name: document.getElementById("contactName").value.trim(),
      email: document.getElementById("contactEmail").value.trim(),
      type: document.getElementById("contactType").value,
      message: document.getElementById("contactMessage").value.trim()
    };
    const privacyAgree = document.getElementById("privacyAgree").checked;
    const honeypot = document.getElementById("contactWebsite").value;

    if (!data.name || !data.email || !data.type || !data.message) {
      setStatus("모든 항목을 작성해 주세요.", "error");
      return;
    }

    if (!privacyAgree) {
      setStatus("개인정보 수집·이용 안내에 동의해 주세요.", "error");
      return;
    }

    // 스팸 방지: 숨김 칸이 채워져 있으면 전송하지 않고 성공한 것처럼 처리
    if (honeypot) {
      setStatus("문의가 접수되었습니다.", "success");
      contactForm.reset();
      return;
    }

    if (!useSheet) {
      if (!CONTACT_EMAIL || CONTACT_EMAIL.includes("여기에")) {
        setStatus("script.js의 CONTACT_EMAIL에 실제 이메일 주소를 입력해 주세요.", "error");
        return;
      }
      setStatus("이메일 프로그램을 열었습니다. 이메일 프로그램에서 보내기를 완료해 주세요.", "info");
      openMailFallback(data);
      return;
    }

    // 짧은 시간에 반복 전송 방지
    const now = Date.now();
    if (now - lastSubmitTime < SUBMIT_COOLDOWN_MS) {
      setStatus("잠시 후에 다시 보내 주세요.", "error");
      return;
    }

    contactSubmit.disabled = true;
    contactSubmit.textContent = "보내는 중...";
    setStatus("", "");

    try {
      await sendToSheet(data);
      lastSubmitTime = Date.now();
      setStatus("문의가 접수되었습니다. 남겨 주신 이메일로 답변드릴게요. 감사합니다.", "success");
      contactForm.reset();
    } catch (error) {
      setStatus(
        "문의를 보내지 못했습니다. 잠시 후 다시 시도하거나 다음 이메일로 보내 주세요: " + CONTACT_EMAIL,
        "error"
      );
    } finally {
      contactSubmit.disabled = false;
      contactSubmit.textContent = "문의 보내기 →";
    }
  });
}


/****************************************************
 * 현재 연도
 ****************************************************/

const currentYear = document.getElementById("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}


/****************************************************
 * 초기 실행
 ****************************************************/

renderGuidePosts();
renderResources();
renderCrisis();
renderAgencies();
setupFinder();
renderJourneyPosts();
renderStoryPosts();
