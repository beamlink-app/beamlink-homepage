/**
 * 홈페이지 콘텐츠(한국어). 영어는 content-en.ts 가 같은 모양(SiteContent)으로 둔다.
 * 이미지는 모두 실제 앱으로 찍은 화면이다. 그린 목업과 효과를 넣은 영상은 쓰지 않는다.
 */

export interface Link {
  label: string;
  href: string;
}

/** 실제 앱으로 찍은 화면. 홈페이지 테마에 맞춰 image(라이트)와 dark 중 하나를 보여 준다. */
export interface Shot {
  image: string;
  dark: string;
  /** 편집하지 않은 실제 녹화. 재생할 수 없으면 위 화면이 그대로 보인다. */
  film?: { light: string; dark: string };
  alt: string;
  width: number;
  height: number;
}

export interface Point {
  title: string;
  description: string;
}

/** 화면 한 장과 그 화면이 보여 주는 기능 하나. */
export interface Figure extends Point {
  id: string;
  shot: Shot;
}

export interface FaqItem {
  question: string;
  answer: string;
  link?: Link;
}

export interface InstallTab {
  id: string;
  label: string;
  lines: string[];
  /** 셸 명령이 아닌 글(에이전트에게 줄 문장) — `$` 표시를 붙이지 않는다. */
  plain?: boolean;
}

/** 에이전트가 읽는 설치 안내. 홈페이지 public/SKILL.md 로 그대로 나간다. */
export const SKILL_URL = "https://getbeamlink.com/SKILL.md";

export interface UpdateLine {
  date: string;
  version: string;
  text: string;
}

export interface SiteContent {
  nav: Link[];
  hero: {
    title: string;
    lead: string;
    primaryCta: Link;
    /** Google Play 공식 배지. 규정상 언어별 원본을 그대로 쓴다(색·배치 변경 금지). */
    secondaryCta: Link & { badge: string };
    trust: string;
    requirements: string;
    mac: Shot;
    phone: Shot;
    caption: string;
  };
  features: {
    title: string;
    lead: string;
    phone: Shot;
    points: Point[];
  };
  browser: { title: string; lead: string; shot: Shot };
  workspace: {
    title: string;
    lead: string;
    main: Shot;
    figures: Figure[];
    points: Point[];
  };
  security: { title: string; lead: string; points: Point[]; note: string };
  install: {
    title: string;
    lead: string;
    steps: Point[];
    tabs: InstallTab[];
    copyLabel: string;
    copiedLabel: string;
    note: string;
    link: Link;
  };
  openSource: {
    title: string;
    lead: string;
    repoName: string;
    license: string;
    viewLabel: string;
    updatesTitle: string;
    updates: UpdateLine[];
  };
  faq: { title: string; items: FaqItem[] };
  footer: { brand: string; links: Link[]; copyright: string };
}

/**
 * 공개 저장소가 모인 GitHub 조직 주소(Mac 앱, Android 앱, 홈페이지).
 * 비우면(null) 오픈소스 구역·라이선스 문구·GitHub 링크가 모두 나오지 않는다.
 */
export const REPO_URL: string | null = "https://github.com/beamlink-app";

/** 저장소가 공개됐는지. 오픈소스 관련 문구는 모두 이 값으로 켜고 끈다. */
export const SOURCE_PUBLIC: boolean = Boolean(REPO_URL);

export const PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.getbeamlink";

export const designDirection =
  "Android 폰에서 Mac 화면을 보고 제어하는 무료 원격 데스크톱. 계정과 클라우드 없이 기기끼리 직접 연결한다.";

const MAC = { width: 2240, height: 1400 } as const;
const WINDOW = { width: 2240, height: 1390 } as const;
const PHONE = { width: 720, height: 1600 } as const;

/** 같은 장면을 라이트·다크로 찍은 한 쌍. */
const shot = (name: string) => ({
  image: `/assets/shots/${name}.webp`,
  dark: `/assets/shots/${name}-dark.webp`,
});

const film = (name: string) => ({
  film: {
    light: `/assets/film/${name}-light.mp4`,
    dark: `/assets/film/${name}-dark.mp4`,
  },
});

export const ko: SiteContent = {
  nav: [
    { label: "화면 제어", href: "/#features" },
    { label: "워크스페이스", href: "/#workspace" },
    { label: "보안", href: "/#security" },
    { label: "FAQ", href: "/#faq" },
    { label: "변경 내역", href: "/changelog" },
    { label: "문제 해결", href: "/troubleshooting" },
  ],
  hero: {
    title: "폰에서 Mac 화면을 보고 제어하세요",
    lead: "QR을 한 번 스캔하면 Android 폰이 Mac에 직접 연결됩니다. 계정도, 중간 서버도 없습니다.",
    primaryCta: { label: "Mac용 다운로드", href: "/download" },
    secondaryCta: {
      label: "Google Play에서 다운로드",
      href: PLAY_URL,
      badge: "/assets/google-play-ko.png",
    },
    trust: SOURCE_PUBLIC ? "무료 · Apache-2.0 오픈소스" : "무료",
    requirements: "Apple Silicon Mac, macOS 14 이상 · Android 8.0 이상",
    mac: {
      ...shot("home-mac"),
      alt: "Mac 바탕화면에 BeamLink 워크스페이스가 열려 있고, 웹사이트 저장소의 코드와 터미널이 보인다.",
      ...MAC,
    },
    phone: {
      ...shot("home-phone"),
      alt: "Android 폰의 BeamLink 앱. 폰 맞춤 화면으로 같은 Mac의 편집기와 터미널을 보고 있다.",
      ...PHONE,
    },
    caption: "Mac과, 그 Mac에 연결한 Android 폰의 실제 화면",
  },
  features: {
    title: "화면 제어",
    lead: "터치와 키보드 입력이 Mac에 그대로 전달됩니다. 화면은 네트워크 상태에 맞춰 지금 장면을 먼저 보냅니다.",
    phone: {
      ...shot("control-phone"),
      ...film("control"),
      alt: "폰에서 Mac 화면을 보면서 폰 키보드로 터미널 명령을 입력하는 화면.",
      ...PHONE,
    },
    points: [
      {
        title: "터치와 드래그",
        description:
          "탭은 클릭, 길게 누르기는 오른쪽 클릭입니다. 드래그, 두 손가락 스크롤, 확대와 축소를 지원합니다.",
      },
      {
        title: "키보드와 클립보드",
        description:
          "한글을 포함한 모든 입력과 Esc, Tab, F1–F12를 보냅니다. 복사한 글은 양쪽에서 붙여 넣을 수 있습니다.",
      },
      {
        title: "폰 맞춤 화면",
        description:
          "Mac에 폰과 같은 비율의 가상 화면을 만들어 여백 없이 봅니다. 끝내면 창은 원래 자리로 돌아갑니다.",
      },
      {
        title: "화면 가리기",
        description:
          "원격으로 작업하는 동안 Mac 앞의 모니터에는 내용이 보이지 않습니다.",
      },
      {
        title: "최대 1440p, 120fps",
        description:
          "빠른 반응과 화질 중에서 고르거나 해상도, 프레임, 비트레이트를 직접 정합니다. 120fps는 지원하는 폰에서 나옵니다.",
      },
      {
        title: "소리와 모니터",
        description:
          "Mac 소리를 48kHz 스테레오로 듣고, 연결된 모니터 중 볼 화면을 고릅니다.",
      },
      {
        title: "파일",
        description:
          "Mac 폴더를 둘러보고 파일을 주고받습니다. 올리기는 한 파일에 64MB까지입니다.",
      },
      {
        title: "깨우기와 잠그기",
        description:
          "같은 네트워크의 잠자는 Mac을 깨우고, 연결을 끊을 때 Mac을 잠글 수 있습니다.",
      },
    ],
  },
  browser: {
    title: "앱 없이 브라우저에서",
    lead: "Mac에서 웹 접속을 켜면 Chrome에서도 화면을 제어하고 터미널을 쓸 수 있습니다. 처음 여는 브라우저는 6자리 코드를 비교한 뒤 Mac에서 승인합니다.",
    shot: {
      ...shot("browser"),
      alt: "Chrome에 Mac 화면이 떠 있고, 그 안에 편집기와 터미널이 열린 모습.",
      ...MAC,
    },
  },
  workspace: {
    title: "워크스페이스",
    lead: "Mac 앱에는 프로젝트별 터미널 작업 환경이 들어 있습니다. 터미널, 편집기, Git, 코딩 에이전트를 한 창에서 쓰고 폰에서 이어서 작업합니다.",
    main: {
      ...shot("ws-main"),
      ...film("workspace"),
      alt: "BeamLink 워크스페이스에서 파일 목록, 코드 편집기, 테스트를 돌리는 터미널이 함께 열린 화면.",
      ...WINDOW,
    },
    figures: [
      {
        id: "git",
        title: "Git 변경과 diff",
        description:
          "바뀐 파일을 확인하고 스테이지, 커밋, PR 리뷰까지 같은 창에서 처리합니다.",
        shot: {
          ...shot("ws-git"),
          alt: "바뀐 파일 목록과 코드 diff가 열린 워크스페이스 화면.",
          ...WINDOW,
        },
      },
      {
        id: "phone",
        title: "폰에서 같은 세션",
        description:
          "세션은 Mac에서 실행됩니다. 폰에서 이어 쓰고, 연결이 끊겨도 작업은 계속됩니다.",
        shot: {
          ...shot("ws-phone"),
          alt: "폰의 BeamLink 앱에서 Mac의 터미널 세션을 이어 쓰는 화면.",
          ...PHONE,
        },
      },
    ],
    points: [
      {
        title: "에이전트 알림",
        description:
          "Claude Code, Codex 같은 에이전트가 작업을 마치거나 답을 기다리면 폰으로 알립니다.",
      },
      {
        title: "끊기지 않는 세션",
        description:
          "앱을 닫거나 터미널 엔진을 업데이트해도 실행 중인 프로그램이 유지됩니다.",
      },
      {
        title: "다른 Mac과 SSH",
        description:
          "다른 Mac의 프로젝트를 붙여 쓰고, 저장한 서버에 새 탭으로 접속합니다.",
      },
      {
        title: "이슈와 PR",
        description:
          "GitHub와 Linear 이슈를 열어 에이전트에게 맡기고 PR을 병합합니다.",
      },
      {
        title: "음성 입력",
        description:
          "말한 내용을 Mac 안에서 글로 바꿉니다. 음성은 밖으로 나가지 않습니다.",
      },
      {
        title: "퀵 터미널",
        description: "단축키로 어떤 앱 위에서든 터미널을 엽니다.",
      },
    ],
  },
  security: {
    title: "보안",
    lead: "화면과 입력은 Mac과 폰 사이의 암호화된 연결로만 오갑니다. BeamLink가 운영하는 서버를 거치지 않습니다.",
    points: [
      {
        title: "등록한 기기만",
        description:
          "폰은 QR에 담긴 인증서 지문과 일치하는 Mac에만 연결합니다. 처음 보는 폰은 Mac 화면의 QR이나 Mac의 승인 없이는 연결되지 않습니다.",
      },
      {
        title: "사설 네트워크만",
        description:
          "같은 Wi-Fi 같은 사설 네트워크와 Tailscale에서만 연결을 받습니다. 공인 주소에서 오는 접속은 거절합니다.",
      },
      {
        title: "알림은 암호화",
        description:
          "에이전트 알림만 푸시 서비스를 거칩니다. 내용은 폰이 등록한 키로 암호화되어 중간에서 읽을 수 없습니다.",
      },
    ],
    note: "집 밖에서는 두 기기에 Tailscale을 켜면 연결됩니다. Mac이 잠자기에 들어가면 연결이 끊깁니다.",
  },
  install: {
    title: "설치",
    lead: "Mac 앱은 Apple 공증을 받았고, 새 버전은 앱 안에서 업데이트됩니다.",
    steps: [
      {
        title: "두 기기에 설치",
        description: "Mac과 Android 폰에 BeamLink를 설치합니다.",
      },
      {
        title: "QR 스캔",
        description:
          "Mac에 뜬 QR을 폰으로 스캔합니다. Mac에 승인 창이 뜨면 허용합니다.",
      },
      {
        title: "화면 보고 제어",
        description: "한 번 연결한 폰은 다음부터 자동으로 연결됩니다.",
      },
    ],
    tabs: [
      {
        id: "brew",
        label: "Homebrew",
        lines: [
          "brew tap beamlink-app/beamlink",
          "brew trust beamlink-app/beamlink",
          "brew install --cask beamlink",
        ],
      },
      {
        id: "agent",
        label: "AI 에이전트",
        plain: true,
        lines: [`${SKILL_URL} 를 읽고 이 Mac에 BeamLink를 설치해 줘.`],
      },
      {
        id: "upgrade",
        label: "업데이트",
        lines: ["brew upgrade --cask beamlink"],
      },
    ],
    copyLabel: "복사",
    copiedLabel: "복사됨",
    note: "DMG로 설치한 앱은 새 버전을 스스로 내려받습니다.",
    link: { label: "DMG 다운로드와 설치 안내", href: "/download" },
  },
  openSource: {
    title: "오픈소스",
    lead: "Mac 앱, Android 앱, 이 홈페이지의 소스 코드를 Apache-2.0 라이선스로 공개합니다.",
    repoName: "beamlink-app",
    license: "Apache-2.0",
    viewLabel: "GitHub에서 보기",
    updatesTitle: "최근 업데이트",
    updates: [
      {
        date: "12.30",
        version: "Mac 0.12.0-beta.75",
        text: "업데이트 뒤에도 전체 화면 프로그램의 스크롤과 화면 유지",
      },
      {
        date: "12.30",
        version: "Android 0.12.0-beta.37",
        text: "터미널의 큰 이미지 표시와 다시 열 때 프로젝트 목록 문제 수정",
      },
    ],
  },
  faq: {
    title: "자주 묻는 질문",
    items: [
      {
        question: "폰에서 Mac을 직접 조작할 수 있나요?",
        answer:
          "네. 탭은 클릭으로 전달되고 드래그, 스크롤, 확대와 축소도 됩니다. 한글 입력과 Esc, Tab, F1–F12 같은 특수키를 쓸 수 있습니다. 특수키는 탭하면 한 번, 길게 누르면 누른 상태로 유지됩니다.",
      },
      {
        question: "정말 무료인가요?",
        answer: `네. Mac 앱과 Android 앱 모두 무료이고 결제, 광고, 가입이 없습니다.${SOURCE_PUBLIC ? " 소스 코드도 Apache-2.0 라이선스로 공개되어 있습니다." : ""}`,
      },
      {
        question: "어떤 기기에서 쓸 수 있나요?",
        answer:
          "Apple Silicon Mac(M1 이상, macOS 14 이상)과 Android 8.0 이상 기기에서 쓸 수 있습니다. iPhone과 iPad 앱은 아직 없고, Intel Mac, Windows, Linux의 화면을 내보내는 기능도 아직 없습니다.",
      },
      {
        question: "집 밖이나 회사 네트워크에서도 되나요?",
        answer:
          "Mac과 폰에 Tailscale을 켜면 다른 네트워크에서도 연결됩니다. 기기 간 통신을 막는 회사, 학교, 공용 네트워크와 CGNAT 환경에서도 같은 방법을 씁니다. 같은 네트워크라면 외부 인터넷 없이도 화면을 볼 수 있습니다.",
      },
      {
        question: "화면이 느리거나 끊기면 어떻게 하나요?",
        answer:
          "폰 앱의 성능 모드를 빠른 반응으로 바꾸고, 5GHz Wi-Fi를 공유기 가까이에서 써 보세요. 네트워크가 흔들리면 화질이 잠깐 내려갔다가 회복됩니다.",
      },
      {
        question: "Mac이 꺼져 있거나 잠자기 상태여도 연결되나요?",
        answer:
          "화면만 꺼진 Mac은 폰에서 깨울 수 있습니다. Mac이 잠자기에 들어가면 연결이 끊기고, 같은 네트워크에서만 'Mac 깨우기'로 깨울 수 있습니다. Mac의 '네트워크 접근 시 깨우기'가 켜져 있어야 하며 유선 연결이 가장 확실합니다. 전원이 꺼진 Mac에는 연결할 수 없습니다.",
      },
      {
        question: "터미널과 코딩 에이전트도 쓸 수 있나요?",
        answer:
          "네. Mac 앱의 워크스페이스에서 프로젝트별 터미널을 열고 폰에서 이어 쓸 수 있습니다. 세션은 Mac에서 실행되므로 연결이 끊겨도 계속됩니다.",
      },
      {
        question: "처음 연결할 때 무엇을 확인하나요?",
        answer:
          "폰으로 Mac 화면의 QR을 스캔하면 됩니다. Mac에 승인 창이 뜨면 내 폰인지 확인하고 허용하세요. 브라우저로 접속할 때는 양쪽에 표시된 6자리 코드가 같은지 확인한 뒤 승인하세요.",
      },
      {
        question: "화면 데이터가 외부로 나가나요?",
        answer:
          "아니요. 화면과 입력은 두 기기 사이의 암호화된 연결로만 오갑니다. 에이전트 알림은 폰을 깨우기 위해 푸시 서비스를 거치지만, 내용은 폰이 등록한 키로 암호화됩니다.",
      },
      {
        question: "Mac에서 요구하는 권한은 왜 필요한가요?",
        answer:
          "'화면 녹화'는 화면을 폰으로 보내는 데, '손쉬운 사용'은 폰의 터치와 키보드 입력을 Mac에 전달하는 데 필요합니다. 이 권한으로 수집하는 데이터는 없습니다.",
      },
      {
        question: "방화벽에서 무엇을 열어야 하나요?",
        answer:
          "Mac 방화벽에서 BeamLink를 허용하면 됩니다. 규칙을 직접 만든다면 폰 연결은 UDP 8484, 브라우저 웹 접속은 TCP 8485를 씁니다. 브라우저로 화면을 볼 때는 앱이 그때그때 고르는 UDP 포트도 필요합니다. 고정 포트 두 개는 Mac 앱 설정에서 바꿀 수 있습니다.",
      },
      {
        question: "연결이 안 되면 어떻게 하나요?",
        answer:
          "두 기기가 같은 네트워크에 있는지, Mac 방화벽이 BeamLink를 허용하는지, 공유기의 'AP 격리'가 꺼져 있는지 확인하세요. 해결되지 않으면 앱의 진단(Diag) 화면 정보와 함께 help@getbeamlink.com 으로 보내 주세요.",
        link: { label: "문제 해결 안내", href: "/troubleshooting" },
      },
    ],
  },
  footer: {
    brand: "BeamLink",
    links: [
      { label: "다운로드", href: "/download" },
      { label: "변경 내역", href: "/changelog" },
      { label: "문제 해결", href: "/troubleshooting" },
      { label: "이용약관", href: "/terms" },
      { label: "개인정보처리방침", href: "/privacy" },
      { label: "문의", href: "mailto:help@getbeamlink.com" },
    ],
    copyright: SOURCE_PUBLIC
      ? "© 2026 BeamLink · Apache-2.0"
      : "© 2026 BeamLink",
  },
};

/** 문자열 값을 모두 모은다(금지 표현·언어 검사용). 링크 주소·이미지 경로·id 는 뺀다. */
export function collectText(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(collectText);
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, v]) =>
      ["href", "image", "dark", "film", "badge", "id"].includes(key)
        ? []
        : collectText(v),
    );
  }
  return [];
}

export const siteContentText = [designDirection, ...collectText(ko)].join(" ");

const BANNED_CLAIMS = [
  "어디서나",
  "파일 전송 지원",
  "파일 전송 가능",
  "클립보드 공유 지원",
  "클립보드 공유 가능",
  "audio streaming supported",
  "relay server available",
  "protocol version",
  "QUIC",
  "H.264",
  "SHA-256",
];

/** 영어 콘텐츠(content-en)에 대한 금지 표현. */
export const BANNED_CLAIMS_EN = [
  "file transfer supported",
  "file transfer is supported",
  "clipboard sharing",
  "relay server",
  "protocol version",
  "QUIC",
  "H.264",
  "SHA-256",
];

export function findUnsupportedClaims(
  text: string,
  claims: readonly string[] = BANNED_CLAIMS,
): readonly string[] {
  const found: string[] = [];
  for (const claim of claims) {
    if (text.includes(claim)) {
      found.push(claim);
    }
  }
  return found;
}
