const service = 'Doc-agent'
const waitlistLabel = '대기자 등록'
const demoLabel = '데모 체험하기'
const documentTitle = '개인정보의 수집·이용·제공 동의서'
const excerpt = '아래의 내용과 같이 근로복지공단이 개인정보를 수집·이용 또는 제공하는 것에 동의합니다.'
const question = '내 정보는 누구에게 제공돼?'
const answer = '제공받는 곳으로 고용노동부 및 한국고용정보원, 사업평가 업무 수행기관이 적혀 있어요.'

export const content = {
  service,
  sections: [
    { id: 'intro', label: '서비스 소개' },
    { id: 'features', label: '주요 기능' },
    { id: 'story', label: '개발 이야기' },
    { id: 'faq', label: '자주 묻는 질문' },
    { id: 'waitlist', label: waitlistLabel },
  ],
  ui: {
    skip: '본문 바로가기',
    mainNav: '주요 메뉴',
    slideNav: '화면 이동',
    home: service + ' 첫 화면',
    menuOpen: '메뉴 열기',
    menuClose: '메뉴 닫기',
    listen: '음성으로 듣기',
    stop: '듣기 중지',
    noSpeech: '이 브라우저에서 음성 읽기를 지원하지 않아요. Safari나 Chrome에서 열어 주세요.',
    speechError: '음성을 재생할 수 없어요. 기기의 한국어 음성 설정을 확인해 주세요.',
    close: '닫기',
  },
  hero: {
    title: '소리로 읽고,\n손끝으로 찾다.',
    subtitle: '시각장애인을 위한 AI 문서 도우미, Doc-agent.\n문서 촬영부터 서명할 위치까지 소리로 안내해요.',
    cta: waitlistLabel,
    demo: demoLabel,
    scroll: 'SCROLL',
    next: '아래로 스크롤하여 주요 기능 보기',
    play: '애니메이션 재생',
    pause: '애니메이션 멈추기',
  },
  story: {
    eyebrow: '개발 이야기',
    title: '카메라를 어디로\n향해야 할까요?',
    paragraphs: [
      '처음에는 글자를 정확하게 읽는 데 집중했어요. 시각장애인 당사자와의 인터뷰에서 촬영할 때부터 어려움이 있다는 걸 알게 됐어요.',
      '화면을 보지 않고 종이 네 귀퉁이가 모두 사진에 담겼는지 알기 어려웠던 거예요. 그래서 Doc-agent는 촬영 전에 휴대폰을 어느 쪽으로 움직여야 할지 소리로 알려줘요.',
    ],
    alt: '책상 위 동의서를 휴대폰 화면에 맞춰 촬영하는 모습',
    results: '검증 결과 보기',
  },
  results: {
    title: '무엇을 검증했나요?',
    desc: '동의서 한 종류를 사용해 글자 인식과 손끝 안내를 각각 시험했어요.',
    items: [
      { label: '인쇄된 글자의 오류율', value: '8.27% → 3.18%', detail: '같은 양식을 변형한 이미지 8장, 2,456자를 대상으로 인식 결과를 미리 검수한 원문과 대조했어요.' },
      { label: '목표 칸 근처에 도달했을 때', value: '35회 중 35회 감지', detail: '촬영 조건 7가지와 목표 위치 5곳을 조합해 모의 손끝 좌표를 재생했어요.' },
      { label: '이웃 칸에 도달했을 때', value: '140회 중 잘못된 안내 0회', detail: '다른 칸에 접근했을 때 목표 칸에 도착했다고 알리는지 확인했어요.' },
    ],
    caveat: '2026년 11월 개발 시험 결과예요. 실제 사용자가 혼자 촬영하고 작성에 성공하는 비율은 추가 검증이 필요해요.',
  },
  features: {
    eyebrow: '주요 기능',
    title: '촬영부터 작성까지',
    sample: '예시 동의서로 보는 사용 방법',
    play: '데모 재생',
    pause: '일시정지',
    resume: '이어서 보기',
    replay: '처음부터 보기',
    steps: [
      {
        icon: 'camera', title: '촬영 방향 안내',
        desc: '종이의 어느 쪽이 잘렸는지 알려줘요. 문서 전체가 화면에 들어올수록 안내음이 빨라져요.',
        prompt: '휴대폰을 조금 더\n높이 들어 주세요.',
        example: '동의서의 네 귀퉁이를 촬영 영역에 맞춥니다.',
      },
      {
        icon: 'read', title: '원문 듣기',
        desc: '인식한 원문을 한 줄씩 읽어줘요. 글자가 흐려 정확히 읽기 어려운 부분은 따로 알려줘요.',
        prompt: '원문을 읽고 있어요.',
        example: documentTitle + '. ' + excerpt,
      },
      {
        icon: 'ask', title: '문서에 질문하기',
        desc: '궁금한 내용을 말로 물어보세요. 답의 근거가 되는 문구를 찾아 읽어줘요.',
        prompt: '문서에서 답을 찾았어요.',
        example: question + ' ' + answer,
      },
      {
        icon: 'write', title: '손끝으로 작성 위치 찾기',
        desc: '소리에 따라 검지를 움직여 체크 칸이나 서명란을 찾아요. 체크한 뒤 다시 찍으면 표시를 확인할 수 있어요.',
        prompt: '검지를 오른쪽으로\n움직여 주세요.',
        example: '예시로 사용자가 선택한 칸은 제3자 제공 항목의 동의하지 않음입니다.',
      },
    ],
    document: {
      title: documentTitle, excerpt, question, answer,
      sections: ['개인정보 수집 및 이용', '개인정보 제3자 제공'],
      choices: ['동의함', '동의하지 않음'],
      signature: '신청인   ____________   (서명 또는 인)',
      text: '문서 원문', source: '출처 · 촬영한 문서',
    },
  },
  faq: {
    eyebrow: 'FAQ',
    title: '자주 묻는 질문',
    empty: '자주 묻는 질문. 듣고 싶은 질문을 열어 주세요.',
    items: [
      { q: '어떤 문서를 읽을 수 있나요?', a: '동의서나 가정통신문처럼 종이에 인쇄된 한글 문서를 한 면씩 읽을 수 있어요. 손글씨나 복잡한 표는 인식이 어려울 수 있어요.' },
      { q: '화면을 보지 않고 어떻게 촬영하나요?', a: '문서 위에 휴대폰을 들면 잘린 부분과 이동 방향을 말해줘요. 안내음이 빨라지면 잠시 멈추고, 촬영 준비 안내가 들리면 직접 촬영해요.' },
      { q: '체크나 서명을 대신해 주나요?', a: '앱은 선택한 칸까지 검지를 안내해요. 체크와 서명은 사용자가 직접 해요. 체크 후 손을 치우고 다시 촬영하면 표시가 보이는지 알려줘요.' },
      { q: '문서 사진과 음성은 어떻게 처리하나요?', a: '실시간 손 영상과 음성 받아쓰기는 iPhone에서 처리해요. 문서 검토와 질문에는 인식한 글과 질문을 서버로 보내요. 일반 문서의 작성란을 찾을 때는 사용자 동의를 받아 사진 한 장을 전송해요.' },
      { q: '지금 앱을 사용할 수 있나요?', a: '현재 iPhone에서 기능을 검증 중인 시제품이에요. 이 페이지에서는 예시 동의서로 사용 과정을 볼 수 있어요. 실제 촬영이나 문서 분석은 실행되지 않아요.', link: demoLabel },
    ],
  },
  waitlist: {
    eyebrow: waitlistLabel,
    title: 'Doc-agent를 써보고 싶다면',
    desc: '예시 이메일로 대기자 등록을 체험해 보세요.\n입력한 주소는 이 브라우저에만 저장되고 메일은 발송되지 않아요.',
    label: '이메일 주소',
    placeholder: 'test@example.com',
    button: '등록하기',
    error: '올바른 이메일 주소를 입력해 주세요.',
    done: '이 브라우저에 대기자로 등록했어요.',
    duplicate: '이 브라우저에 이미 등록된 이메일이에요.',
    unavailable: '브라우저 저장소를 사용할 수 없어요. 저장 설정을 확인해 주세요.',
    count: '이 브라우저에서 등록된 대기자: {count}명',
    reset: '등록 기록 지우기',
    cleared: '이 브라우저의 대기자 등록 기록을 지웠어요.',
  },
  footer: {
    credit: 'KT&G장학재단 · NSI   AI 상상그라운드',
    repo: 'GitHub', newWindow: '새 창',
    url: 'https://github.com/SangSangGround/doc-agent',
  },
}
