/* BeamLink 정적 페이지(다운로드/개인정보/문제해결) 다국어 지원.
 * 브라우저 언어(navigator.language, = Accept-Language 헤더)로 감지해
 * ko가 아니면 영어로 표시한다. 사용자가 토글로 직접 변경하면 localStorage에 저장한다.
 *
 * 사용법: <html lang="ko" data-page="download"> 로 표시하고
 *   <script src="/assets/i18n-static.js" defer></script> 를 <body> 끝에 둔다.
 * 번역 대상 노드에 data-i18n="<key>" 속성을 붙인다.
 */
(() => {
  const LANG_KEY = "beamlink-lang";

  const STRINGS = {
    download: {
      ko: {
        eyebrow: "Download",
        back: "← BeamLink 홈",
        title: "다운로드",
        subtitle: "BeamLink는 가입이나 계정 없이 바로 사용할 수 있습니다.",
        macName: "BeamLink for Mac",
        macMeta: "호스트(제어받는 기기)용 · Apple Silicon",
        downloadBtn: "다운로드 (DMG)",
        downloadSize: "macOS 14 Sonoma 이상",
        checksumLabel: "SHA-256 체크섬",
        checksumCopy: "복사",
        checksumCopied: "복사됨",
        brewNote:
          "이 방법으로 설치하면 아래 1~2단계는 건너뛰고 3~4단계(실행·권한 허용)만 진행하면 됩니다.",
        installHeading: "설치 및 첫 실행",
        step1: "다운로드한 DMG 파일을 더블클릭해 엽니다.",
        step2:
          "열린 창에서 <strong>BeamLink</strong>를 <strong>Applications</strong> 폴더로 드래그합니다.",
        step3:
          'Launchpad 또는 Applications에서 BeamLink를 실행합니다. 처음 한 번 "인터넷에서 다운로드한 앱입니다" 확인 창이 뜨면 <strong>열기</strong>를 누릅니다.',
        step5:
          "최초 실행 시 <strong>화면 기록</strong> 및 <strong>손쉬운 사용</strong> 권한을 요청합니다. 두 권한 모두 허용해야 원격 제어가 동작합니다.",
        sysReqHeading: "시스템 요구사항",
        sysReq1: "macOS 14 Sonoma 이상",
        sysReq2: "Apple Silicon (M1 이상)",
        sysReq3: "동일 네트워크 (또는 Tailscale)",
        androidHeading: "Android 클라이언트",
        androidBody:
          '제어하는 기기(폰/태블릿)용 Android 앱은 <a href="https://play.google.com/store/apps/details?id=com.getbeamlink" target="_blank" rel="noopener">Google Play</a>에서 다운로드할 수 있습니다.',
        contact:
          "설치에 문제가 있거나 경고 화면이 다르게 나타난다면 help@getbeamlink.com 으로 알려주세요.",
      },
      en: {
        eyebrow: "Download",
        back: "← BeamLink home",
        title: "Download",
        subtitle: "BeamLink works right away — no sign-up or account needed.",
        macName: "BeamLink for Mac",
        macMeta: "Host (the controlled device) · Apple Silicon",
        downloadBtn: "Download (DMG)",
        downloadSize: "macOS 14 Sonoma or later",
        checksumLabel: "SHA-256 checksum",
        checksumCopy: "Copy",
        checksumCopied: "Copied",
        brewNote:
          "With this method, skip steps 1–2 below and do steps 3–4 (open BeamLink and allow permissions).",
        installHeading: "Install and first launch",
        step1: "Double-click the downloaded DMG file to open it.",
        step2:
          "In the window that opens, drag <strong>BeamLink</strong> into the <strong>Applications</strong> folder.",
        step3:
          "Open BeamLink from Launchpad or Applications. The first time, macOS asks whether to open an app downloaded from the Internet. Click <strong>Open</strong>.",
        step5:
          "On first launch, BeamLink asks for <strong>Screen Recording</strong> and <strong>Accessibility</strong> permissions. Both must be allowed for remote control to work.",
        sysReqHeading: "System requirements",
        sysReq1: "macOS 14 Sonoma or later",
        sysReq2: "Apple Silicon (M1 or later)",
        sysReq3: "Same network (or Tailscale)",
        androidHeading: "Android client",
        androidBody:
          'The Android app for the controlling device (phone/tablet) is available on <a href="https://play.google.com/store/apps/details?id=com.getbeamlink" target="_blank" rel="noopener">Google Play</a>.',
        contact:
          "If you run into install issues or see a different warning screen, tell us at help@getbeamlink.com.",
      },
    },
    privacy: {
      ko: {
        eyebrow: "Privacy",
        back: "← BeamLink 홈",
        title: "개인정보처리방침",
        updated: "최종 업데이트: 2027년 1월 2일",
        summaryTitle: "요약:",
        summary:
          "BeamLink는 클라우드 서버 없이 기기 간 직접 연결(P2P)로 동작합니다. 회원가입, 계정, 이메일 수집이 없으며, 화면·입력·파일·클립보드 데이터는 회사 서버를 거치지 않고 사용자의 Mac과 Android 기기 사이에서만 직접 전송됩니다. 예외로, Android 앱에서 에이전트 알림을 허용하면 알림 전달을 위해 암호화된 알림과 푸시 토큰이 BeamLink 알림 중계 서버와 Google FCM을 거칩니다.",
        h2_1: "1. 수집하는 개인정보",
        p1: "BeamLink 앱은 사용자를 식별하기 위한 정보를 수집하지 않습니다.",
        li1_1: "회원가입, 로그인, 이메일 주소 입력이 없습니다.",
        li1_2:
          "기기 식별은 기기마다 로컬에서 생성되는 인증서 지문(fingerprint)으로만 이루어지며, 이 값은 서버로 전송되지 않습니다. 에이전트 알림 안에 들어갈 때도 폰만 열 수 있게 암호화되어 서버가 볼 수 없습니다.",
        li1_3: "연결 기록, 페어링된 기기 목록은 각 기기에만 저장됩니다.",
        li1_4:
          "에이전트 알림(선택): Android 앱에서 알림을 허용하면, 알림을 받는 데 필요한 푸시 토큰(Firebase Cloud Messaging)이 BeamLink 알림 중계 서버로 전송됩니다. 중계 서버는 토큰을 저장하지 않고 암호화한 값만 돌려주며, Mac에는 그 암호화한 값과 알림 암호화 키만 저장됩니다.",
        h2_2: "2. 전송되는 데이터 (기기 간 직접)",
        p2: "원격 세션 중 아래 데이터가 Mac과 Android 기기 사이에서 직접 전송됩니다. 이 데이터는 BeamLink 서버를 거치지 않으며, 전송한 파일을 빼면 세션이 끝난 뒤 저장되지 않습니다.",
        th1: "데이터",
        th2: "목적",
        th3: "저장",
        td11: "화면 픽셀 (비디오)",
        td12: "Mac 화면을 Android에 표시",
        td13: "저장 안 함",
        td21: "시스템 오디오",
        td22: "Mac 소리를 Android로 전달 (사용자가 켠 경우)",
        td23: "저장 안 함",
        td31: "키보드·마우스 입력",
        td32: "Android에서 Mac 제어",
        td33: "저장 안 함",
        td41: "클립보드 텍스트",
        td42: "기기 간 클립보드 동기화",
        td43: "저장 안 함",
        td51: "파일",
        td52: "사용자가 명시적으로 전송한 경우",
        td53: "수신 기기의 지정된 위치에만",
        p2b: "에이전트 알림(선택): Mac에서 에이전트가 입력을 기다리거나 작업을 마치면, 세션 이름·에이전트 이름·상태가 담긴 알림을 그 폰만 열 수 있게 암호화해 BeamLink 알림 중계 서버(getbeamlink.com)와 Google FCM을 거쳐 폰으로 보냅니다. 중계 서버와 Google은 알림 내용을 볼 수 없고, 중계 서버는 아무것도 저장하지 않습니다. 폰이 꺼져 있으면 FCM이 최대 1시간 보관했다가 전달하거나 버립니다.",
        h2_3: "3. 제3자에게 제공되는 데이터",
        p3: "BeamLink는 사용자 데이터를 제3자에게 판매하거나 제공하지 않습니다. 다음은 앱이 연결하는 외부 서비스입니다. 업데이트 확인과 아래에 적은 Firebase 설치 ID 등록을 빼면 해당 기능을 쓸 때만 연결합니다.",
        li3_1:
          '<strong>Google Play</strong> — 앱 업데이트, 그리고 사용자가 "진단 데이터 자동 전송"에 동의한 경우 크래시 보고서. 설정에서 개발을 후원하면 결제는 Google Play가 처리하며, 앱은 카드 번호 같은 결제 수단 정보를 받지 않습니다. 이는 Google의 정책에 따라 처리됩니다.',
        li3_2:
          "<strong>Mac 앱 업데이트</strong> — 새 버전을 확인하고 내려받을 때 getbeamlink.com에 접속합니다. 이 사이트는 Cloudflare에서 운영합니다.",
        li3_3:
          "<strong>Google Firebase Cloud Messaging(FCM)</strong> — 에이전트 알림을 허용한 경우 알림을 폰에 전달합니다. 알림 내용은 암호화되어 Google이 볼 수 없으며, 푸시 토큰과 전달 처리는 Google의 정책에 따라 처리됩니다. 앱 버전에 따라 알림을 허용하지 않아도 앱을 켤 때 Firebase가 앱 설치를 구분하는 ID와 기기 모델, OS 버전 같은 기본 정보를 Google에 보낼 수 있습니다. 이 ID로 사용자나 기기를 식별하지는 않습니다.",
        li3_4:
          "<strong>GitHub, Linear</strong> — Mac 앱에서 이슈와 PR 기능을 쓰면 사용자의 계정으로 해당 서비스에 직접 연결합니다.",
        li3_5:
          "<strong>AI 사용량 조회</strong> — Mac 앱의 AI 사용량 기능은 설치된 CLI나 사용자가 입력한 API 키로 각 AI 서비스에 직접 사용량을 묻습니다. 한 번 쓰기 시작하면 이후에도 주기적으로 새로 고칩니다.",
        li3_6:
          "<strong>Hugging Face</strong> — 음성 입력에 쓰는 음성 인식 모델을 내려받을 때 접속합니다. 음성은 Mac 안에서 글로 바꾸며 밖으로 보내지 않습니다.",
        li3_7:
          "<strong>AI 도구</strong> — 에이전트에게 맡기기나 AI 정리를 쓰면 사용자가 설치한 AI 도구(예: Claude Code, Codex)를 Mac에서 실행합니다. 이때 이슈, 코드, 직접 고른 카카오톡 메시지 같은 내용이 그 도구를 거쳐 AI 제공자에게 전달될 수 있습니다.",
        h2_4: "4. 크래시 및 진단 데이터",
        p4: 'BeamLink 앱이 예기치 않게 종료되면, Android 시스템이 표준 크래시 보고서를 생성할 수 있습니다. 이 보고서는 사용자가 Google Play의 "진단 데이터 자동 전송" 설정을 켠 경우에만 Google로 전송되며, BeamLink는 이에 접근하지 않습니다. 보고서에는 기기 모델, OS 버전, 크래시 스택 트레이스가 포함될 수 있으나 개인 식별 정보는 포함되지 않습니다.',
        h2_5: "5. 권한",
        p5: "BeamLink는 기능 수행에 필요한 최소한의 권한만 요청합니다.",
        li5_1:
          "<strong>macOS</strong> — 화면 기록(화면 보내기), 손쉬운 사용(터치와 키 입력 전달), 로컬 네트워크 접근, 마이크(음성 입력과 노트 받아쓰기를 쓸 때만).",
        li5_2:
          "<strong>Android</strong> — 로컬 네트워크 접근, 카메라(QR 스캔), 알림(에이전트 입력 필요·작업 종료 알림). 파일은 사용자가 선택 창에서 고른 것만 읽고 씁니다.",
        h2_6: "6. 데이터 보관 및 삭제",
        p6: "BeamLink 서버에 저장되는 사용자 데이터는 없습니다(알림 중계 서버도 저장하지 않습니다). 페어링된 기기 정보와 로컬 로그는 각 기기에 저장되며, 페어링 정보는 앱의 기기 목록에서 지울 수 있습니다. Android에서는 앱을 삭제하면 앱에 저장된 데이터도 함께 지워집니다. Mac에서는 앱을 삭제해도 설정, 페어링 정보, 터미널 기록, 로그, 폰에서 터미널로 올린 파일이 남습니다. 직접 지우려면 <code>~/Library/Application Support/BeamLink</code>, <code>~/Library/Logs/BeamLink</code>, <code>~/.beamlink/uploads</code> 폴더와 <code>~/Library/Preferences/com.beamlink.mac.plist</code> 파일을 삭제하세요. Linear 키나 다른 Mac의 접속 정보를 저장했다면 키체인 접근 앱에서 이름에 beamlink가 들어간 항목도 삭제하세요.",
        h2_7: "7. 아동의 개인정보",
        p7: "BeamLink는 13세 미만 아동을 대상으로 하지 않으며, 아동의 개인정보를 의도적으로 수집하지 않습니다.",
        h2_8: "8. 정책 변경",
        p8: "본 정책이 변경될 경우, 이 페이지에 업데이트 날짜와 함께 게시합니다.",
        contact: "정책 관련 문의는 help@getbeamlink.com 으로 보내주세요.",
      },
      en: {
        eyebrow: "Privacy",
        back: "← BeamLink home",
        title: "Privacy Policy",
        updated: "Last updated: January 2, 2027",
        summaryTitle: "Summary:",
        summary:
          "BeamLink works over direct device-to-device (P2P) connections, with no cloud server. There's no sign-up, account, or email collection, and your screen, input, file, and clipboard data is sent directly between your Mac and Android device — never through a company server. The one exception: if you allow agent alerts in the Android app, encrypted alerts and a push token pass through the BeamLink alert relay and Google FCM to reach your phone.",
        h2_1: "1. Personal information we collect",
        p1: "The BeamLink app does not collect information that identifies you.",
        li1_1: "No sign-up, login, or email address entry.",
        li1_2:
          "Device identity relies only on a certificate fingerprint generated locally on each device — this value is never sent to a server. When it travels inside an agent alert, it is encrypted so only your phone can read it.",
        li1_3:
          "Connection history and paired device lists are stored only on each device.",
        li1_4:
          "Agent alerts (optional): if you allow notifications in the Android app, the push token needed to receive them (Firebase Cloud Messaging) is sent to the BeamLink alert relay. The relay stores nothing and returns only an encrypted form of the token; your Mac keeps that encrypted form and the alert encryption key.",
        h2_2: "2. Data transferred (directly between devices)",
        p2: "During a remote session, the following data is sent directly between your Mac and Android device. It never passes through a BeamLink server, and apart from files you send, none of it is kept after the session ends.",
        th1: "Data",
        th2: "Purpose",
        th3: "Storage",
        td11: "Screen pixels (video)",
        td12: "Show your Mac screen on Android",
        td13: "Not stored",
        td21: "System audio",
        td22: "Send Mac audio to Android (when enabled)",
        td23: "Not stored",
        td31: "Keyboard & mouse input",
        td32: "Control your Mac from Android",
        td33: "Not stored",
        td41: "Clipboard text",
        td42: "Clipboard sync between devices",
        td43: "Not stored",
        td51: "Files",
        td52: "When you explicitly send a file",
        td53: "Only to a chosen location on the receiving device",
        p2b: "Agent alerts (optional): when an agent on your Mac is waiting for input or has finished, an alert with the session name, agent name, and status is encrypted so only your phone can open it, then sent through the BeamLink alert relay (getbeamlink.com) and Google FCM. Neither the relay nor Google can read it, and the relay stores nothing. If your phone is offline, FCM holds the alert for up to one hour, then delivers or drops it.",
        h2_3: "3. Data shared with third parties",
        p3: "BeamLink never sells or shares your data with third parties. The apps connect to the outside services below. Except for update checks and the Firebase installation ID described below, they do so only when you use the related feature:",
        li3_1:
          "<strong>Google Play</strong> — app updates and crash reports if you've enabled \"Automatic diagnostic data\" in Play settings. If you sponsor the development from the settings, Google Play handles the payment and the app never receives payment details such as card numbers. Handled per Google's policies.",
        li3_2:
          "<strong>Mac app updates</strong> — the Mac app connects to getbeamlink.com to check for and download new versions. The site is hosted on Cloudflare.",
        li3_3:
          "<strong>Google Firebase Cloud Messaging (FCM)</strong> — delivers agent alerts to your phone if you allow them. Alert contents are encrypted so Google cannot read them; the push token and delivery are handled under Google's policies. Depending on the app version, Firebase may send Google an ID for this installation and basic details such as the device model and OS version when the app starts, even if you haven't allowed notifications. The ID does not identify you or your device.",
        li3_4:
          "<strong>GitHub, Linear</strong> — when you use issues and pull requests in the Mac app, it connects directly to those services with your account.",
        li3_5:
          "<strong>AI usage</strong> — the AI usage feature in the Mac app asks each AI service directly, using the CLIs you have installed or API keys you entered. Once you start using it, it keeps refreshing at intervals.",
        li3_6:
          "<strong>Hugging Face</strong> — the Mac app downloads the speech recognition model for voice input from here. Your voice is turned into text on the Mac and is not sent anywhere.",
        li3_7:
          "<strong>AI tools</strong> — handing work to an agent or using AI drafting runs an AI tool you installed (such as Claude Code or Codex) on your Mac. Content such as issues, code, or KakaoTalk messages you picked may then reach the AI provider through that tool.",
        h2_4: "4. Crash and diagnostic data",
        p4: 'If the BeamLink app stops unexpectedly, the Android system may generate a standard crash report. This is sent to Google only if you have "Automatic diagnostic data" enabled in Google Play settings, and BeamLink has no access to it. The report may include device model, OS version, and a crash stack trace, but no personally identifying information.',
        h2_5: "5. Permissions",
        p5: "BeamLink asks only for the minimum permissions needed to function.",
        li5_1:
          "<strong>macOS</strong> — Screen Recording (to send the screen), Accessibility (to apply touches and keys), local network access, and the microphone (only while you use voice input or note transcription).",
        li5_2:
          "<strong>Android</strong> — local network access, the camera (to scan the QR code), and notifications (agent input-needed and finished alerts). The app reads and writes only the files you choose in the file picker.",
        h2_6: "6. Data retention and deletion",
        p6: "BeamLink stores no user data on a server (the alert relay stores nothing either). Paired device info and local logs live on each device, and you can remove pairings from the device list in the app. On Android, uninstalling the app also deletes the data stored in it. On the Mac, settings, pairings, terminal history, logs, and files uploaded from the phone into a terminal remain after you delete the app. To remove them, delete the folders <code>~/Library/Application Support/BeamLink</code>, <code>~/Library/Logs/BeamLink</code>, and <code>~/.beamlink/uploads</code> and the file <code>~/Library/Preferences/com.beamlink.mac.plist</code>. If you saved a Linear key or connections to other Macs, also delete the items with beamlink in their name in the Keychain Access app.",
        h2_7: "7. Children's privacy",
        p7: "BeamLink is not directed at children under 13 and does not knowingly collect personal information from them.",
        h2_8: "8. Policy changes",
        p8: "If this policy changes, we'll post the update on this page with a new date.",
        contact: "For policy questions, email help@getbeamlink.com.",
      },
    },
    terms: {
      ko: {
        eyebrow: "Terms",
        back: "← BeamLink 홈",
        title: "이용약관",
        updated: "최종 업데이트: 2026년 12월 31일",
        summaryTitle: "요약:",
        summary:
          "BeamLink는 계정·클라우드 서버가 없는 P2P 원격 제어 앱입니다. 아래 약관은 앱을 다운로드하거나 사용할 때 적용되며, 라이선스와 금지되는 사용, 법적 책임의 범위를 정합니다.",
        h2_1: "1. 약관의 적용",
        p1: "본 이용약관(이하 '약관')은 BeamLink 앱과 관련된 사이트(https://getbeamlink.com)의 사용에 적용됩니다. 앱을 다운로드하거나 실행하는 순간 귀하는 본 약관에 동의한 것으로 간주됩니다.",
        h2_2: "2. 서비스의 성격",
        p2: "BeamLink는 Mac과 Android 기기 사이의 화면 공유·원격 제어 기능을 제공하는 P2P(기기 간 직접 연결) 도구입니다.",
        li2_1: "계정을 만들거나 로그인하지 않으며, 이메일을 수집하지 않습니다.",
        li2_2:
          "화면·입력·파일·클립보드 데이터는 회사 서버를 거치지 않고 두 기기 사이에서 직접 전송됩니다.",
        li2_3:
          "서비스는 인터넷이 닫힌 로컬 네트워크 또는 Tailscale 같은 중계 네트워크에서 동작할 수 있습니다.",
        h2_3: "3. 라이선스",
        p3: "BeamLink의 소스 코드는 Apache License 2.0으로 공개되어 있습니다. 그 조건을 지키면 누구나 상업적 용도를 포함해 사용, 복제, 수정, 배포할 수 있습니다.",
        li3_1:
          '소스 코드와 라이선스 전문은 <a href="https://github.com/beamlink-app/beamlink" target="_blank" rel="noopener">GitHub</a>에 있습니다.',
        li3_2:
          "소스 코드에 관해 이 약관과 Apache License 2.0이 다르면 Apache License 2.0을 따릅니다.",
        li3_3:
          "타사 오픈소스 컴포넌트의 사용은 해당 컴포넌트의 별도 라이선스에 따릅니다.",
        h2_4: "4. 사용자 책임",
        p4: "귀하는 본인이 제어하는 기기에 대해 BeamLink를 사용할 책임이 있습니다.",
        li4_1: "원격 제어는 다른 사람의 명시적 동의 없이 사용해서는 안 됩니다.",
        li4_2:
          "불법 콘텐츠, 개인정보 침해, 악성코드 유포 등 법률 위반 행위에 사용할 수 없습니다.",
        li4_3:
          "서비스의 정상 동작을 방해하거나 무단으로 접근을 시도할 수 없습니다.",
        h2_5: "5. 보증의 부인",
        p5: "BeamLink는 '있는 그대로(AS-IS)' 제공되며, 회사는 상품성, 특정 목적 적합성, 비침해에 대한 묵시적 보증을 포함해 어떤 보증도 하지 않습니다.",
        h2_6: "6. 책임의 제한",
        p6: "법률이 금지하는 범위를 제외하고, 회사는 BeamLink 사용으로 인한 간접적, 부수적, 특별 또는 결과적 손해에 대해 책임을 지지 않습니다.",
        h2_7: "7. 지식재산권",
        p7: "BeamLink 이름, 로고, 아이콘에 대한 상표권은 회사에 있으며, 소스 코드 라이선스로 허락되지 않습니다.",
        h2_8: "8. 약관의 변경",
        p8: "본 약관이 변경될 경우, 이 페이지에 업데이트 날짜와 함께 게시합니다. 변경 이후에도 앱을 계속 사용하면 변경된 약관에 동의한 것으로 간주됩니다.",
        h2_9: "9. 문의",
        p9: "본 약관에 대한 문의는 help@getbeamlink.com 으로 보내주세요.",
      },
      en: {
        eyebrow: "Terms",
        back: "← BeamLink home",
        title: "Terms of Service",
        updated: "Last updated: December 31, 2026",
        summaryTitle: "Summary:",
        summary:
          "BeamLink is a P2P remote-control app with no account or cloud server. These terms apply when you download or use the app and cover the license, prohibited uses, and the limits of liability.",
        h2_1: "1. Application of these terms",
        p1: "These Terms of Service (the 'Terms') apply to the BeamLink app and the related website (https://getbeamlink.com). By downloading or running the app, you agree to be bound by these Terms.",
        h2_2: "2. Nature of the service",
        p2: "BeamLink provides screen sharing and remote control between a Mac and an Android device over a direct device-to-device (P2P) connection.",
        li2_1: "No account, no login, and no email is collected.",
        li2_2:
          "Screen, input, file, and clipboard data is sent directly between the two devices, never through a server.",
        li2_3:
          "The service can work on a closed local network or over a relay network such as Tailscale.",
        h2_3: "3. License",
        p3: "The BeamLink source code is available under the Apache License 2.0. Under its conditions, anyone may use, copy, modify, and distribute it, including for commercial purposes.",
        li3_1:
          'The source code and the full license text are on <a href="https://github.com/beamlink-app/beamlink" target="_blank" rel="noopener">GitHub</a>.',
        li3_2:
          "Where these Terms and the Apache License 2.0 differ about the source code, the Apache License 2.0 applies.",
        li3_3:
          "Use of third-party open-source components is governed by their separate licenses.",
        h2_4: "4. User responsibility",
        p4: "You are responsible for using BeamLink on devices you control.",
        li4_1:
          "Remote control must not be used without another person's explicit consent.",
        li4_2:
          "You may not use the service for unlawful content, privacy infringement, or distributing malware.",
        li4_3:
          "You may not interfere with the normal operation of the service or attempt unauthorized access.",
        h2_5: "5. Disclaimer of warranties",
        p5: "BeamLink is provided 'as is'. The company makes no warranties of any kind, including implied warranties of merchantability, fitness for a particular purpose, or non-infringement.",
        h2_6: "6. Limitation of liability",
        p6: "To the extent not prohibited by law, the company is not liable for any indirect, incidental, special, or consequential damages arising from use of BeamLink.",
        h2_7: "7. Intellectual property",
        p7: "The trademark rights in the BeamLink name, logo, and icons belong to the company and are not granted by the source code license.",
        h2_8: "8. Changes to these terms",
        p8: "If these Terms change, we'll post the update on this page with a new date. Continued use of the app after a change constitutes acceptance of the revised Terms.",
        h2_9: "9. Contact",
        p9: "For questions about these Terms, email help@getbeamlink.com.",
      },
    },
    troubleshooting: {
      ko: {
        eyebrow: "Support",
        back: "← BeamLink 홈",
        title: "문제 해결",
        updated:
          "연결 실패부터 화면 끊김까지, 원인별로 바로 따라 할 수 있게 정리했습니다.",
        firstTitle: "가장 먼저:",
        firstBody:
          "연결 문제의 대부분은 두 기기가 같은 Wi-Fi에 있지 않거나, 공유기가 기기 간 통신을 막는 설정 때문입니다. 아래 1번부터 순서대로 확인해 보세요.",
        h1: "1. 연결이 안 될 때",
        s1_1: "① 같은 Wi-Fi인지 확인",
        s1_1l1: "Mac과 Android가 같은 공유기에 연결되어 있어야 합니다.",
        s1_1l2:
          "이름이 비슷한 '게스트(Guest)' Wi-Fi는 남는 네트워크가 아니라 격리된 별도 네트워크인 경우가 많습니다. 게스트 SSID가 아닌 본래 SSID에 연결해 주세요.",
        s1_1l3:
          "폰이 Wi-Fi가 아닌 모바일 데이터(LTE/5G)로 연결되어 있으면 발견되지 않습니다.",
        s1_2: "② 공유기의 'AP 격리' 설정 끄기",
        s1_2l1:
          "공유기 설정에 'AP 격리', '클라이언트 격리', '무선 격리' 같은 항목이 켜져 있으면 같은 Wi-Fi여도 기기끼리 통신할 수 없습니다.",
        s1_2l2:
          "공유기 관리 페이지에서 해당 설정을 끄면 바로 연결됩니다. 공유기를 바꿀 수 없는 환경이라면 2번(Tailscale)으로 넘어가세요.",
        s1_3: "③ Mac 방화벽에서 BeamLink 허용",
        s1_3l1: "macOS 방화벽이 켜져 있으면 연결 요청이 차단될 수 있습니다.",
        s1_3l2:
          "<strong>시스템 설정 → 네트워크 → 방화벽</strong>에서 BeamLink를 허용해 주세요. 폰 연결은 UDP 8484 포트를 씁니다.",
        s1_4: "④ 그래도 안 되면 수동으로 연결",
        s1_4l1:
          "일부 네트워크는 기기 자동 검색(mDNS) 자체를 막습니다. Android 앱의 '직접 입력'에서 Mac의 IP 주소를 입력하면 검색 없이 바로 연결할 수 있습니다.",
        s1_4l2:
          "Mac의 IP는 <strong>시스템 설정 → Wi-Fi → 연결된 네트워크 → 세부 정보</strong>에서 확인할 수 있습니다.",
        h2: "2. 회사 · 학교 · 공용 네트워크, 또는 집 밖에서 연결할 때",
        h2Body:
          "회사·학교·카페의 Wi-Fi는 보안상 기기 간 통신과 자동 검색을 막는 경우가 많고, 테더링·통신사망(CGNAT)에서는 기기끼리 직접 연결할 경로가 없습니다. 이런 환경에서는 Tailscale이 해결책입니다.",
        h2l1: "Mac과 Android에 각각 Tailscale 앱을 설치하고 같은 계정으로 로그인합니다.",
        h2l2: "양쪽에서 Tailscale을 켜면, BeamLink는 저장된 기기의 Tailscale 주소로 자동 연결을 시도합니다.",
        h2l3: "이후에는 집 밖에서도, 막힌 네트워크에서도 같은 방식으로 그대로 연결됩니다.",
        h2note:
          "Tailscale을 거치더라도 화면 데이터는 BeamLink 서버가 아닌 두 기기 사이의 암호화된 경로로만 이동합니다.",
        h3: "3. 화면이 느리거나 끊길 때",
        h3l1: "<strong>성능 모드를 'Fast'로 변경:</strong> Android 앱의 <strong>설정 → 화면 연결 설정</strong>에 있는 성능 모드는 Fast(720p60 · 낮은 지연)가 기본값이고 가장 가볍습니다. 다른 모드로 바꿨다면 Fast로 되돌려 보세요. Quality(1080p60)는 네트워크가 충분히 빠를 때만 켜세요.",
        h3l2: "<strong>5GHz Wi-Fi 사용:</strong> 2.4GHz보다 혼잡이 적어 지연이 안정적입니다. 공유기와 두 기기가 가까울수록 좋습니다.",
        h3l3: "<strong>화면 위 숫자 확인:</strong> 연결 중 화면에 표시되는 지연 시간(ms)이 튀는 구간이 보이면 네트워크 품질 문제입니다. 숫자가 안정적인데 느리다면 Mac 측 부하를 의심해 보세요.",
        h3l4: "<strong>적응형 화질:</strong> 네트워크가 흔들리면 BeamLink가 화질을 스스로 낮췄다가 회복합니다. 일시적인 화질 저하는 정상 동작입니다.",
        h4: "4. 연결은 됐는데 검은 화면만 보일 때",
        h4Body:
          "Mac의 '화면 녹화' 권한이 없으면 화면을 캡처할 수 없어 검은 화면이 표시됩니다.",
        h4l1: "Mac에서 <strong>시스템 설정 → 개인정보 보호 및 보안 → 화면 및 시스템 오디오 녹화</strong>(또는 '화면 기록')로 이동합니다.",
        h4l2: "BeamLink를 켜고, 권한 변경 후 안내에 따라 Mac 앱을 재시작합니다.",
        h5: "5. 화면은 보이는데 터치 · 키보드가 동작하지 않을 때",
        h5Body: "입력 전달에는 '손쉬운 사용' 권한이 필요합니다.",
        h5l1: "Mac에서 <strong>시스템 설정 → 개인정보 보호 및 보안 → 손쉬운 사용</strong>으로 이동합니다.",
        h5l2: "BeamLink를 켭니다. 목록에 없으면 BeamLink 앱을 한 번 실행한 뒤 다시 확인해 보세요.",
        h6: "6. 연결이 자주 끊길 때",
        h6l1: "<strong>Mac 절전 확인:</strong> Mac이 잠자기에 들어가면 호스트가 멈추며 연결이 끊깁니다. 사용 중에는 <strong>시스템 설정 → 배터리(또는 전원)</strong>에서 자동 잠자기를 늦추거나, 전원 어댑터 연결 상태를 유지해 주세요.",
        h6l2: "<strong>Wi-Fi 신호 확인:</strong> 공유기에서 멀어지면 세션이 끊길 수 있습니다. 끊기면 앱이 자동으로 다시 연결을 시도하고, 저장된 기기는 주소가 바뀌어도 다시 찾아 연결합니다.",
        h6l3: "<strong>네트워크 전환 직후:</strong> Wi-Fi를 바꾸거나 VPN을 켜고 끈 직후에는 한 번 수동으로 재연결해 주세요.",
        contact:
          '그래도 해결되지 않으면: Android 앱의 설정 → 앱 정보 → 진단에서 연결 상태와 지연 시간을 확인할 수 있습니다. 화면에 보이는 정보와 함께 <a href="mailto:help@getbeamlink.com">help@getbeamlink.com</a> 으로 문의해 주세요.',
        contactLogs:
          "빠른 해결을 위해 Mac 앱 로그를 함께 보내주시면 좋아요. Finder에서 <code>~/Library/Logs/BeamLink/app.log</code> 를 첨부해 주세요. 앱이 강제 종료됐다면 <code>~/Library/Logs/DiagnosticReports</code> 의 <code>BeamLinkApp-*.ips</code> 파일도 같이 보내주세요.",
      },
      en: {
        eyebrow: "Support",
        back: "← BeamLink home",
        title: "Troubleshooting",
        updated:
          "From connection failures to screen stutter — step-by-step fixes for each cause.",
        firstTitle: "First:",
        firstBody:
          "Most connection problems come from the two devices not being on the same Wi-Fi, or a router setting that blocks device-to-device traffic. Work through the steps below in order, starting at 1.",
        h1: "1. Can't connect",
        s1_1: "① Check that both devices are on the same Wi-Fi",
        s1_1l1: "Your Mac and Android must be connected to the same router.",
        s1_1l2:
          "A similarly-named 'Guest' Wi-Fi is often a separate, isolated network rather than a spare one. Connect to your real SSID, not the guest SSID.",
        s1_1l3:
          "If your phone is on mobile data (LTE/5G) instead of Wi-Fi, it won't be discovered.",
        s1_2: "② Turn off 'AP isolation' on your router",
        s1_2l1:
          "If settings like 'AP isolation', 'client isolation', or 'wireless isolation' are enabled, devices can't talk to each other even on the same Wi-Fi.",
        s1_2l2:
          "Turn it off in the router's admin page and you'll connect right away. If you can't change the router, skip to step 2 (Tailscale).",
        s1_3: "③ Allow BeamLink through your Mac firewall",
        s1_3l1:
          "If the macOS firewall is on, it may block connection requests.",
        s1_3l2:
          "Allow BeamLink under <strong>System Settings → Network → Firewall</strong>. The phone connection uses UDP port 8484.",
        s1_4: "④ Still stuck? Connect manually",
        s1_4l1:
          "Some networks block device auto-discovery (mDNS) entirely. Enter your Mac's IP address in the Android app's 'Manual Entry' to connect without discovery.",
        s1_4l2:
          "Find your Mac's IP under <strong>System Settings → Wi-Fi → your network → Details</strong>.",
        h2: "2. Company, school, or public networks — and connecting from outside",
        h2Body:
          "Company, school, and cafe Wi-Fi often block device-to-device traffic and auto-discovery for security, and tethering or carrier networks (CGNAT) leave no direct path between devices. Tailscale is the fix in these environments.",
        h2l1: "Install the Tailscale app on both Mac and Android and sign in with the same account.",
        h2l2: "With Tailscale on both sides, BeamLink automatically tries the saved device's Tailscale address.",
        h2l3: "From then on, you connect the same way from anywhere — even on blocked networks.",
        h2note:
          "Even over Tailscale, screen data travels only through an encrypted path between your two devices — never through a BeamLink server.",
        h3: "3. Screen is slow or stutters",
        h3l1: "<strong>Switch performance mode to 'Fast':</strong> Fast (720p60 · low latency) is the default performance mode and runs lightest. It is in the Android app under <strong>Settings → Screen connection settings</strong>. If you changed the mode, go back to Fast. Use Quality (1080p60) only when your network is fast enough.",
        h3l2: "<strong>Use 5GHz Wi-Fi:</strong> Less congestion than 2.4GHz, so latency stays stable. Closer to the router is better for both devices.",
        h3l3: "<strong>Watch the number on screen:</strong> If the latency (ms) shown during a session spikes, that's a network-quality issue. If the number is stable but it still feels slow, suspect the Mac's load.",
        h3l4: "<strong>Adaptive quality:</strong> When the network wavers, BeamLink lowers quality on its own, then recovers. A temporary drop in quality is normal behavior.",
        h4: "4. Connected, but only a black screen",
        h4Body:
          "Without the 'Screen Recording' permission, your Mac can't capture the screen, so it appears black.",
        h4l1: "On your Mac, go to <strong>System Settings → Privacy & Security → Screen & System Audio Recording</strong> (or 'Screen Recording').",
        h4l2: "Turn BeamLink on and restart the Mac app as prompted after the change.",
        h5: "5. Screen works, but touch and keyboard don't",
        h5Body: "Delivering input requires the 'Accessibility' permission.",
        h5l1: "On your Mac, go to <strong>System Settings → Privacy & Security → Accessibility</strong>.",
        h5l2: "Turn BeamLink on. If it's not in the list, launch the BeamLink app once and check again.",
        h6: "6. The connection drops often",
        h6l1: "<strong>Check Mac sleep:</strong> When your Mac sleeps, the host stops and the connection drops. While in use, extend auto-sleep under <strong>System Settings → Battery (or Energy)</strong>, or keep it plugged into power.",
        h6l2: "<strong>Check Wi-Fi signal:</strong> Moving away from the router can drop the session. When it drops, the app reconnects automatically, and saved devices are found again even if their address changed.",
        h6l3: "<strong>Right after a network change:</strong> If you switch Wi-Fi or toggle a VPN, reconnect manually once.",
        contact:
          'Still stuck? Settings → About → Diagnostics in the Android app shows connection status and latency. Send that info along with your question to <a href="mailto:help@getbeamlink.com">help@getbeamlink.com</a>.',
        contactLogs:
          "For faster help, attach the Mac app log too: open <code>~/Library/Logs/BeamLink/app.log</code> in Finder. If the app force-quit, also include <code>BeamLinkApp-*.ips</code> from <code>~/Library/Logs/DiagnosticReports</code>.",
      },
    },
    changelog: {
      ko: {
        eyebrow: "What's new",
        back: "← BeamLink 홈",
        title: "변경 내역",
        subtitle: "BeamLink 앱과 Mac 호스트의 업데이트를 버전별로 모았습니다.",
        vm1277l1:
          "폰 앱이 Claude Code와 XITA 세션의 서브에이전트와 그 상태를 보여 줄 수 있습니다. Mac이 잠겨 있거나 창이 닫혀 있어도 됩니다.",
        vm1277l2:
          "폰의 터미널에서 고른 파일과 이미지를 받아 그 경로를 입력창에 넣습니다. 파일은 프로젝트 밖의 ~/.beamlink/uploads에 보관합니다.",
        vm1277l3:
          "같은 폴더에서 Claude Code를 여러 개 띄워도 터미널마다 자기 서브에이전트를 보여 줍니다.",
        va1239l1:
          "앱을 열면 워크스페이스가 바로 보입니다. 등록한 모든 Mac에 함께 연결해 터미널을 한 화면에서 보고, Mac마다 접고 펼 수 있습니다.",
        va1239l2:
          "최근에 쓰던 터미널은 이어하기 카드에서, 답을 기다리는 에이전트는 그 아래 목록에서 바로 엽니다.",
        va1239l3:
          "지난 에이전트 알림을 모아 보는 알림함이 생겼고, 앱을 보고 있을 때는 시스템 알림 대신 앱 안에서 알려 줍니다.",
        va1239l4:
          "Claude Code와 XITA 세션의 서브에이전트를 보고, 폰의 사진과 파일을 터미널 입력창에 바로 올릴 수 있습니다. Mac 앱 0.12.0-beta.77 이상이 필요합니다.",
        va1239l5:
          "설정을 워크스페이스 중심으로 정리했고, 원하면 설정에서 개발을 후원할 수 있습니다. 모든 기능은 그대로 무료입니다.",
        vm1276l1:
          "사이드바에서 git 저장소는 워크트리가 하나뿐이어도 기본 폴더 행과 지금 브랜치를 보여 줍니다. 다른 Mac의 프로젝트에도 똑같이 적용됩니다.",
        vm1276l2:
          "브라우저로 접속했을 때의 프로젝트 목록도 같은 모양으로 맞췄습니다.",
        va1238l1:
          "워크스페이스에서 git 저장소는 워크트리가 하나뿐이어도 기본 폴더와 지금 브랜치를 보여 줍니다.",
        va1238l2:
          "알림을 허용하지 않으면 알림용 Google 서비스가 시작되지 않습니다.",
        vm1275l1:
          "업데이트 뒤 전체 화면 프로그램을 스크롤하면 프로그램 안이 아니라 터미널 기록이 움직이던 문제를 고쳤습니다. 마우스와 키보드 설정도 업데이트 뒤에 그대로 이어집니다.",
        vm1275l2:
          "업데이트 뒤 일부 전체 화면 프로그램의 화면이 비어 보이던 문제를 고쳤습니다.",
        vm1275l3:
          "이 버전으로 올릴 때는 위 문제가 한 번 더 생길 수 있습니다. 그 프로그램을 다시 열면 되고, 다음 업데이트부터는 생기지 않습니다.",
        vm1274l1:
          "파일 편집기에서 선택한 글자의 바탕을 노트 편집기와 같은 진하기로 바꿔, 어디를 선택했는지 바로 보입니다.",
        vm1274l2:
          "단어를 선택했을 때 같은 단어에 붙던 형광 연두색 표시를 옅은 회색으로 바꿨습니다.",
        vm1273l1:
          "퀵 메모를 추가했습니다. 어느 앱에서든 ⌃⌥N, BeamLink 안에서는 ⌃⇧N으로 열고 닫습니다. 닫아도 글이 남고, '노트로 저장'을 누른 글만 노트에 들어갑니다. 최근 노트도 같은 창에서 볼 수 있습니다.",
        vm1273l2:
          "창 가장자리의 스티키 노트를 없앴습니다. 직접 쓴 스티키 노트는 업데이트 뒤 처음 켤 때 노트로 옮겨집니다.",
        vm1273l3:
          "사이드바의 노트 단추를 우클릭하면 퀵 메모와 최근 노트를 열 수 있습니다. 전역 단축키는 설정의 퀵 메모에서 바꾸거나 지울 수 있습니다.",
        vm1273l4:
          "편집기의 찾기·바꾸기 창이 어두운 테마에서 흰색으로 보여 글자를 읽기 어렵던 문제를 고쳤습니다. 찾을 단어가 자동 교정으로 바뀌지도 않습니다.",
        vm1273l5:
          "단추와 목록의 설명 풍선이 우클릭 메뉴의 첫 항목을 가리던 문제를 고쳤습니다.",
        vm1272l1:
          "폰 터미널에 큰 이미지 여러 장이 한꺼번에 보일 때 일부가 빠지던 문제를 고쳤습니다. 폰 앱도 최신 버전으로 업데이트해 주세요.",
        va1237l1:
          "터미널에서 큰 이미지가 빠져 보이거나 스크롤해야 나타나던 문제를 고쳤습니다.",
        va1237l2:
          "앱을 오래 두었다가 다시 열면 터미널 워크스페이스에 프로젝트가 비어 보이던 문제를 고쳤습니다. 새로고침하지 않아도 Mac에 자동으로 다시 연결하고 목록을 불러옵니다.",
        vm1271l1:
          "다른 Mac에서 그림이 많은 터미널을 열어 두면 같은 그림을 끝없이 다시 보내 연결이 느려지던 문제를 고쳤습니다. 터미널을 가진 Mac을 업데이트해야 적용됩니다.",
        vm1271l2:
          "다른 Mac으로 보내는 터미널 그림을 압축해 더 빨리 나타납니다.",
        vm1270l1:
          "Mac 워크스페이스에 라이브 캔버스가 생겼습니다. 프로젝트를 우클릭해 열면 개발 중인 웹 화면이 탭에 뜨고, 개발 서버가 꺼져 있으면 대신 켜 줍니다.",
        vm1270l2:
          "라이브 캔버스에서 화면의 요소를 골라 글을 쓰면, 요소 정보와 스크린샷이 같은 폴더의 코딩 에이전트에게 전달됩니다. 에이전트가 답을 기다리는 중이면 보내지 않고 알려 줍니다.",
        va1235l1:
          "앱을 영어로 쓸 때 터미널, 파일, 연결 안내, 알림에 한국어가 나오던 문제를 고쳤습니다.",
        va1235l2:
          "첫 실행 안내를 새 연결 방식에 맞췄습니다. Mac의 QR을 스캔하고, 승인 창이 뜨면 허용하면 됩니다.",
        va1235l3:
          "설정의 공유하기가 홈페이지 주소를 제대로 보내지 않던 문제를 고쳤습니다.",
        vm1269l1:
          "폰에서 터미널을 위로 올려 지난 내용을 볼 때 그림이 있던 자리에 깨진 글자가 나오던 문제를 고쳤습니다. 이제 그 자리는 빈칸으로 보입니다.",
        vm1269l2:
          "터미널의 큰 그림을 폰 화면에 보이는 크기에 맞춰 보냅니다. 더 빨리 나타나고, 너무 커서 보이지 않던 그림도 보입니다.",
        va1234l1:
          "Mac 창의 QR을 스캔하면 Mac에서 승인을 누르지 않아도 바로 연결됩니다. Mac 앱 0.12.0-beta.68 이상이 필요합니다.",
        va1234l2:
          "Mac에서 연결을 거절하면 승인 요청이 다시 뜨지 않습니다. 앱이 저절로 다시 연결할 때는 승인을 요청하지 않고, 등록이 필요하면 폰에서 알려 줍니다.",
        va1234l3:
          "서로 다른 네트워크에서 주소가 같은 Mac 두 대를 등록해도 따로 저장됩니다.",
        vm1268l1:
          "최신 폰 앱으로 Mac 화면의 QR을 스캔하면 Mac에서 승인을 누르지 않아도 바로 연결됩니다. QR은 한 번 쓰거나 10분이 지나면 새로 바뀝니다.",
        vm1268l2:
          "이미 등록한 기기를 다시 연결해도 신뢰하는 기기 목록의 등록 정보가 그대로 남습니다. 앱이 원격 머신에 저절로 연결할 때는 상대 Mac에 승인 창을 띄우지 않습니다.",
        vm1267l1:
          "폰으로 Mac 화면을 본 뒤 브라우저로 접속하면 화면이 나오지 않던 문제를 고쳤습니다. 폰에서 보던 화면을 브라우저로 이어받을 때도 제대로 나옵니다.",
        vm1267l2:
          "워크스페이스에서 사이드바나 상태 막대의 빈 곳을 누르면 터미널에 글자가 입력되지 않던 문제를 고쳤습니다.",
        vm1266l1:
          "Mac 화면이 잠겨 있거나 창이 가려져 있어도, 폰에서 추가하거나 제거한 프로젝트가 폰 목록에 바로 반영됩니다.",
        vm1266l2:
          "폰에서 프로젝트를 추가한 뒤 Mac 창을 닫으면 그 프로젝트가 목록에서 빠질 수 있던 문제를 고쳤습니다.",
        vm1265l1:
          "폰 맞춤 화면을 끝내면 Mac 창이 원래 자리와 크기로 돌아갑니다. 폰의 Dock 버튼을 누르면 보고 있는 화면에 Dock이 나옵니다.",
        vm1265l2:
          "워크스페이스 상태바가 터미널의 현재 폴더와 브랜치를 따라갑니다. 변경 수를 누르면 바뀐 파일 목록과 diff를 볼 수 있습니다.",
        vm1265l3:
          "Mac이나 폰에서 확인한 에이전트 알림은 폰에서 지워집니다. Android 앱 0.12.0-beta.33 이상이 필요합니다.",
        vm1265l4:
          "이슈 초안의 내용을 바로 볼 수 있고, Linear와 GitHub 이슈를 앱에서 지울 수 있습니다. diff에는 바뀐 글자가 교정 부호로 표시됩니다.",
        vm1265l5:
          "Claude 사용량을 토큰 입력 없이 설치된 claude 명령으로 가져옵니다. 실시간 전사는 말을 오래 쉬면 줄을 바꿉니다.",
        vm1265l6:
          "폰을 돌릴 때 화면 연결이 끊길 수 있던 문제를 고쳤습니다. 브라우저 화면 보기는 버려지는 장면을 줄이고, 화면이 나오지 않으면 실패로 알려 줍니다.",
        va1233l1:
          "Mac이나 폰에서 확인한 에이전트 알림이 폰에서 자동으로 지워집니다. Mac 앱 0.12.0-beta.65 이상이 필요합니다.",
        va1233l2: "폰 맞춤 화면을 축소해도 빈 곳 없이 화면을 채웁니다.",
        vm1264l1:
          "Finder에서 파일이나 폴더를 터미널로 끌어 놓거나, 복사한 뒤 ⌘V를 누르면 경로가 들어갑니다. 퀵 터미널에서도 됩니다.",
        vm1264l2:
          "화면 캡처처럼 복사한 이미지도 ⌘V로 터미널의 AI 에이전트에 넣을 수 있습니다.",
        vm1264l3:
          "다른 Mac의 터미널에서는 파일과 이미지를 그 Mac에 먼저 보낸 뒤 경로를 넣습니다. 파일 하나에 64MB까지 보낼 수 있고, 폴더는 보낼 수 없습니다.",
        va1232l1:
          "Mac 가상 화면을 폰 크기와 비율에 맞출 수 있습니다. 화면이 꽉 차고 글자가 더 크게 보이며, 폰을 돌리면 다시 맞춥니다.",
        va1232l2:
          "같은 네트워크에 있는 잠자는 Mac을 연결 오류 화면에서 깨워 다시 연결할 수 있습니다.",
        va1232l3:
          "커스텀 성능 모드에서 60fps와 120fps를 고를 수 있습니다. 120fps는 지원하는 폰에서만 나옵니다.",
        va1232l4:
          "기기 목록에서 Mac의 웹 접속 주소를 보고 복사할 수 있습니다. 홈에서 기기를 누르면 그 기기의 관리 항목이 바로 열립니다.",
        vm1263l1:
          "앱을 켤 때나 업데이트한 직후에 터미널 크기를 바꾸지 못했다는 오류가 뜨고, 터미널이 창 크기와 맞지 않던 문제를 고쳤습니다.",
        vm1263l2:
          "연결이 끊겼다가 다시 이어지면 보고 있는 터미널의 크기를 자동으로 다시 맞춥니다. 원격 머신과 퀵 터미널에도 적용됩니다.",
        vm1262l1:
          "원격 머신에서 새 탭이 사이드바에만 생기고 바로 열리지 않던 문제와, 입력한 글자가 늦게 보이던 문제를 고쳤습니다.",
        vm1262l2:
          "변경 내용(diff)은 바뀐 줄을 한 번만 보여 줍니다. 바뀐 자리에 취소선을 긋고 바로 위에 새 내용을 표시합니다.",
        vm1262l3:
          "노트의 실시간 전사는 새 메모를 만들지 않고 지금 열린 메모 끝에 이어 씁니다. 전사하면서 메모를 고칠 수도 있습니다.",
        vm1262l4:
          "이슈 등록은 목록 위 창에서 합니다. 등록 알림은 이슈 번호 링크로 보이고 닫을 수 있습니다. 카카오톡 메시지를 고를 때 목록이 맨 위로 올라가던 문제와, 필터가 목록 밖으로 넘치던 문제도 고쳤습니다.",
        vm1262l5:
          "연결·신뢰하는 기기·호스트·로그 설정이 워크스페이스 테마와 모양을 따릅니다. 메뉴를 정리하고 메뉴 막대 메뉴에 업데이트 확인을 넣었습니다.",
        vm1262l6:
          "입력칸 맨 앞이나 끝에서 방향키를 누르면 깨진 글자가 들어가던 문제와, Alibaba Token Plan 사용량이 보이지 않던 문제를 고쳤습니다.",
        vm1261l1:
          "화면 가리기와 폰 맞춤 가상 화면의 안정성을 크게 높였습니다. 화면 가리기를 켜도 주 디스플레이나 Dock을 바꾸지 않아 앱이 종료되거나 모니터 배열이 꼬이는 문제를 없앴고, 세로 폰 맞춤 화면이 저해상도로 뭉개지거나 물리 모니터에 고정되던 문제도 고쳤습니다. 다른 기기가 연결된 상태에서 화면 세션이 끝나도 가상 화면과 가리기가 즉시 정리되며, 예기치 않은 오류가 나면 호스트와 앱이 자동으로 복구합니다. Dock에 최소화된 창을 다시 열 때도 정상 복원됩니다.",
        vm1260l1:
          "워크스페이스 안에서 ⌘,나 명령 팔레트로 설정을 열면 설정 대신 보이지 않는 워크스페이스 창이 하나 더 생기던 문제를 고쳤습니다. 이제 ⌘,를 누르면 바로 설정이 열립니다.",
        vm1259l1:
          "BeamLink가 Dock에 있는 일반 앱으로 바뀌어 실행하면 바로 워크스페이스가 열립니다. 연결·페어링 QR·신뢰하는 기기·웹 접근·로그 등 앱 설정은 모두 워크스페이스 설정 안으로 옮겼습니다. AI 사용량은 각 서비스의 CLI로 읽고, CLI가 없는 서비스(Claude·Cursor 등)는 직접 넣은 API 키로만 읽습니다 — 키체인이나 다른 앱의 로그인 정보는 더 이상 읽지 않습니다. git 변경 화면은 바뀐 단어에 취소선과 강조를 넣어 한눈에 보이고, 상태 막대의 PR을 누르면 배포 관리에서 그 PR이 바로 열립니다. 음성 입력에 Cohere Transcribe 2 모델을 더했고 기본 모델을 더 가벼운 nano로 바꿨습니다(처음 쓸 때 386MB를 받습니다). 에이전트 시작 메뉴에 Xita가 들어갔습니다.",
        vm1258l1:
          "원격 머신마다 출력 버퍼 크기를 고를 수 있습니다(설정 › 일반 › 원격 머신, 기본 4MB). 원격 터미널에서 한글 마지막 글자가 늦게 보이던 문제, 원격 탭을 열 때 느리던 문제, 최신 화면 방식에서 탭을 바꿨다 돌아오면 화면이 깨지던 문제를 고쳤습니다. 탭을 끌 때 창이 함께 움직이던 문제와 웹 터미널이 계속 다시 연결되며 깜빡이던 문제도 고쳤습니다. 사이드바의 이슈·노트는 모든 프로젝트를 한곳에서 보여 주고, 메모 편집 화면을 다듬었으며, 녹음 중 Esc로 멈출 수 있고 설정에서 터미널 런타임을 다시 시작할 수 있습니다. 터미널을 가진 Mac과 보는 Mac 모두 업데이트해 주세요.",
        vm1257l1:
          "원격 머신 터미널을 폰 앱처럼 최신 화면만 받는 방식으로 볼 수 있습니다(설정 › 일반 › 원격 머신). 탭을 끌어 옮길 때 창이 함께 움직이던 문제와, 폰 맞춤 화면과 화면 가리기를 함께 켜면 앱이 종료되던 문제를 고쳤습니다. 메모 에디터에 줄 번호와 상태 막대가 생겼고, 음성 입력 중에는 아래에 녹음 표시와 중지 버튼이 나옵니다. 사이드바, SSH 연결, 이슈 그룹 접기, 웹 터미널 글 선택과 키보드도 다듬었습니다.",
        vm1256l1:
          "다른 Mac의 원격 터미널이 더 빠르게 반응합니다. 출력이 많아 연결이 밀려도 중간을 건너뛰고 바로 최신 화면으로 따라와서, 입력이 늦게 보이지 않습니다. 그림이 있는 터미널도 다시 맞출 때 그림을 다시 받지 않습니다. 터미널을 가진 Mac과 보는 Mac 모두 업데이트해 주세요.",
        vm1255l1:
          "다른 Mac에서 원격 터미널에 입력할 때, 화면에 그림이 있는 터미널이면 입력이 거의 반영되지 않을 만큼 느려지던 문제를 고쳤습니다. 터미널을 가진 Mac과 보는 Mac 모두 이 판으로 업데이트해 주세요.",
        vm1254l1:
          "터미널 엔진이 업데이트될 때 실행 중인 프로그램을 끝내지 않고 이어받습니다. 이번 판부터 들어가므로, 이번 업데이트 뒤 한 번은 Mac을 다시 시작해야 새 엔진이 쓰입니다. 그때 돌던 Claude Code·Codex·XITA는 하던 대화를 이어 갑니다.",
        vm1254l2:
          "폰과 브라우저에서 화면을 가로로 돌리면 터미널이 다시 맞춰집니다. 브라우저 터미널은 키보드가 올라와도 입력 줄이 보이고, 길게 눌러 끌면 글자를 골라 복사합니다.",
        vm1254l3:
          "탭을 끌어 옮길 수 있고, 일하는 에이전트의 탭은 사이드바에서 깜빡이며 탭 이름에 에이전트가 정한 제목이 나옵니다. SSH 탭은 그 연결 아래에, Claude Code 하위 에이전트는 그 터미널 아래에 보입니다.",
        vm1254l4:
          "노트 메모 도구 막대가 위 줄로 옮겨졌고, 세 칸 너비를 조절하며 노트를 우클릭해 이름을 바꾸거나 지울 수 있습니다.",
        vm1254l5: "음성 입력 기본 단축키가 ⌃⇧M으로 바뀌었습니다.",
        vm1254l6:
          "다른 Mac의 원격 터미널에서 끌면 이 Mac에서 골라 복사합니다. 창 크기가 다시 열어도 유지되고, 화면 가리기 중 앱이 종료되던 문제를 고쳤습니다.",
        vm1253l1:
          "Chrome 브라우저에서도 폰 앱처럼 Mac 화면을 보고 조작할 수 있습니다.",
        vm1253l2:
          "가상 화면을 폰 화면 비율에 맞출 수 있고, 120Hz 폰에서는 120fps로 볼 수 있습니다. 잠든 Mac을 폰에서 깨워 바로 연결합니다.",
        vm1253l3:
          "상태 막대의 마이크나 ⌃⇧Space로 말하면 이 Mac 안에서 글로 바꿔 터미널에 넣어 줍니다. 음성은 Mac 밖으로 나가지 않습니다.",
        vm1253l4:
          "노트에서 마이크·시스템 소리를 실시간으로 받아 적습니다. 노트·메모·에디터를 나란히 보며 바로 고치고, 검색·정렬과 삭제 되돌리기가 생겼습니다.",
        vm1253l5:
          "같은 이슈에 에이전트가 두 번 돌지 않게 막고, PR 병합·리뷰 진행 표시와 Linear 담당자 변경을 더했습니다.",
        vm1253l6:
          "폴더 추가가 앱 안 탐색기로 바뀌었고, 사이드바 그룹마다 폴더 추가 단추가 생겼습니다.",
        vm1253l7:
          "다른 Mac에서 원격 터미널 입력이 느려지던 문제와 원격 새 탭이 사라지던 문제를 고쳤고, 복사하면 알림이 뜹니다.",
        vm1252l1:
          "터미널 아래 브랜치를 누르면 현재 브랜치와 모든 브랜치가 뜨고, 골라서 바로 바꿀 수 있습니다. 다른 Mac의 터미널에서도 브랜치가 보입니다.",
        vm1252l2:
          "Agents 목록에 연결한 다른 Mac의 에이전트도 함께 보이고, 그 Mac 터미널 탭에도 작업 중·입력 대기 색이 표시됩니다.",
        vm1252l3:
          "노트·이슈·배포 화면을 목록과 내용을 나란히 보는 구성으로 바꾸고, PR 리뷰 제출·워크플로 실행·이슈 검색을 더했습니다.",
        vm1252l4:
          "설정에서 터미널 바탕·기본 글씨·16색을 테마에 맞추거나 원하는 색으로 고정할 수 있습니다. 기본은 검은 바탕·흰 글씨에 테마 색입니다.",
        vm1252l5:
          "다크 모드에서 흰 글자가 흐리게 보이던 문제를 고쳐 글자가 더 또렷합니다.",
        vm1252l6:
          "작업이 끝났을 때 폰으로 가는 알림이 가끔 오지 않던 문제를 고쳤고, 메뉴 막대가 실제 연결 상태를 보여 줍니다.",
        vm1251l1:
          "사이드바 위쪽 서버 버튼에서 머신과 SSH 연결을 바로 추가하고, 추가하기 전에 '연결 시험'으로 주소·지문·로그인이 맞는지 확인할 수 있습니다.",
        vm1251l2:
          "터미널에서 ⌘를 누른 채 링크나 파일 경로에 올리면 밑줄이 생기고, 누르면 브라우저나 Finder로 엽니다.",
        vm1251l3:
          "터미널에서 끌어서 선택하면 바로 복사되고 '복사됨'이 표시됩니다.",
        vm1251l4:
          "터미널 프로그램(TUI)에서 Ctrl+C가 글자로 들어가 종료·취소가 안 되던 문제를 고쳤습니다.",
        vm1251l5:
          "입력 칸 커서가 깜빡이고 어두운 테마에서도 잘 보이며, 두 번 클릭으로 단어, 세 번 클릭으로 전체를 고를 수 있습니다.",
        vm1250l1:
          "다른 Mac의 BeamLink를 워크스페이스에 추가해, 그 Mac의 프로젝트·터미널·파일·Git을 이 Mac에서 그대로 열고 작업할 수 있습니다. 처음 연결할 때 그 Mac에서 한 번 승인합니다.",
        vm1250l2:
          "자주 쓰는 SSH 서버를 사이드바에 저장해 두고, 누르면 새 터미널 탭에서 바로 접속합니다.",
        vm1250l3:
          "폰에서 쓰던 터미널을 Mac에서 다시 보면 크기가 바로 Mac 화면에 맞춰집니다.",
        vm1250l4:
          "워크스페이스 창 크기와 위치(최대화 포함)를 기억해, 다시 열거나 업데이트한 뒤에도 그대로 복원합니다.",
        va1230l1:
          "폰에 등록해 둔 Mac 목록을 지금 연결된 Mac에 보내, 그 Mac 워크스페이스에 원격 머신으로 바로 추가할 수 있습니다. 주소와 인증서 지문만 보내고 비밀번호나 토큰은 보내지 않습니다.",
        va1230l2:
          "터미널에서 프로그램이 그린 그림(이미지)을 글자 사이에 그대로 보여 줍니다.",
        va1230l3:
          "연결을 정리하는 순간 앱이 가끔 강제 종료되던 문제를 고쳤습니다.",
        vm1249l1:
          "파일 편집기에서 방향키를 누르면 커서가 움직이지 않고 이상한 문자가 입력되던 문제와 ⌘C·⌘V·⌘X가 동작하지 않던 문제를 고쳤습니다.",
        vm1249l2:
          "저장할 때마다 커서가 문서 맨 앞으로 이동하던 문제와, 편집한 뒤 사이드바를 눌러도 입력이 열린 파일로 들어가던 문제를 고쳤습니다.",
        vm1248l1:
          "Mac을 재시작한 뒤 폰을 연결하지 않아도 워크스페이스 터미널이 바로 열립니다. 터미널 런타임이 꺼져 있으면 앱이 자동으로 다시 띄워, 기존·새 터미널이 열리지 않던 문제를 고쳤습니다.",
        vm1247l1:
          "파일·Git 패널을 닫거나 전환해도 펼친 폴더·선택·스크롤·검색 상태가 유지되고, 파일 행에 마우스를 올리면 줄 전체가 강조됩니다.",
        vm1247l2:
          "이슈·배포·브랜치 정리·노트·컨트롤룸 탭에 이름과 구분 아이콘이 표시됩니다.",
        vm1247l3:
          "사이드바 상단에서 노트·이슈를 바로 열 수 있고, 다른 탭을 보는 사이 작업을 마친 에이전트를 강조해 알려 줍니다. 작업 중인 에이전트가 있는 워크트리는 삭제를 막고, 이미 사라진 워크트리는 목록에서 정리합니다.",
        vm1247l4:
          "AI 사용량 팝오버는 위쪽 헤더를 고정한 채 목록만 스크롤되며, Antigravity의 Gemini 사용량도 함께 표시됩니다.",
        vm1246l1:
          "터미널에서 프로그램이 출력한 그림을 폰 터미널에서도 볼 수 있습니다. Android 앱 0.12.0-beta.29 이상이 필요합니다.",
        vm1246l2:
          "워크스페이스 오른쪽 Files 패널에 스크롤 막대가 생겼습니다. 막대를 끌어서 스크롤할 수도 있습니다.",
        vm1246l3:
          "Git·이슈·노트·배포 화면 가장자리에 보이던 흰 테두리를 없애고, 스크롤 막대를 앱 테마 색으로 바꿨습니다.",
        vm1245l1: "워크스페이스 터미널이 탭 영역을 여백 없이 가득 채웁니다.",
        vm1245l2:
          "BeamLink가 켜져 있을 때 Dock·Finder·Spotlight에서 앱을 다시 실행하면 워크스페이스가 열립니다. 이미 열려 있으면 앞으로 나옵니다.",
        vm1244l1:
          "다른 앱이 beamlink://terminal?id= 링크로 워크스페이스의 특정 터미널 탭을 바로 열 수 있습니다. 앱이 꺼져 있으면 켜면서 그 탭으로 갑니다.",
        vm1244l2:
          "각 터미널 셸에 그 탭을 가리키는 BEAMLINK_TERMINAL_ID 환경 변수가 들어갑니다. 새로 여는 셸부터 적용됩니다.",
        va1228l1:
          "Mac을 여러 대 쓸 때 고른 Mac으로 정확히 연결됩니다. 터미널이 다른 Mac에 붙거나 연결되지 않던 문제, 화면 연결이 가끔 안 되던 문제, 실행할 때마다 목록 순서가 바뀌던 문제를 고쳤습니다.",
        va1228l2:
          "다른 Mac으로 옮기면 이전 Mac의 터미널 목록을 바로 비웁니다. 기기 목록에서 Mac의 주소·Tailscale 주소·포트를 직접 고칠 수 있습니다.",
        va1228l3: "앱으로 돌아올 때 처음 화면부터 다시 뜨던 문제를 고쳤습니다.",
        vm1243l1:
          "워크스페이스 설정에서 모양을 시스템 설정 따르기·라이트·다크 중에서 고를 수 있습니다. 테마를 고르는 동안 실시간으로 미리 보이고, 취소하면 원래대로 돌아갑니다.",
        vm1243l2:
          "사이드바 단추에 마우스를 올리면 설명이 뜨고, 프로젝트와 그 아래 항목 사이 간격을 조금 넓혔습니다.",
        vm1243l3:
          "AI 사용량에서 숨긴 제공자를 목록 맨 위에서 바로 다시 켤 수 있고, 제공자 사이 간격을 넓혔습니다.",
        vm1242l1:
          "화면 연결 화질은 이제 폰 앱의 성능 모드에서만 고릅니다. Mac 설정의 화질·코덱 항목을 없앴고, 개요의 화질 칸은 폰이 연결돼 있을 때만 실제 값을 보여 줍니다.",
        vm1242l2:
          "워크스페이스 오른쪽 레일 단추 주변을 연달아 누를 때 창이 커지던 문제를 고쳤습니다.",
        va1227l1:
          "성능 모드에 커스텀을 추가했습니다. 해상도(720p·1080p·1440p)를 고르고 비트레이트를 슬라이더로 직접 조절할 수 있습니다.",
        va1227l2:
          "앱으로 돌아올 때 간혹 앱이 종료되던 문제와, 터미널 목록이 비어 새로고침해야 보이던 문제를 고쳤습니다.",
        va1227l3: "방향 조그를 계속 밀고 있으면 이동이 점점 빨라집니다.",
        vm1241l1:
          "터미널에서 Shift+Enter 로 줄바꿈이 됩니다. 입력할 때 화면이 깜빡이던 문제도 고쳤습니다.",
        vm1241l2:
          "워크스페이스 설정 ▸ 모양에서 1,000개가 넘는 터미널 테마를 검색해 고를 수 있습니다. 고르는 동안 바로 미리 보입니다.",
        vm1241l3:
          "오른쪽 파일·git 패널의 폭을 가장자리를 끌어 바꿀 수 있습니다.",
        vm1241l4:
          "파일 패널에서 하위 저장소의 파일이 열리지 않던 문제, 로그인 시 실행이 켜지지 않던 문제(시스템 설정의 로그인 항목을 열어 안내), 설정 일부가 영어로 나오던 문제를 고쳤습니다.",
        vm1240l1:
          "Mac 앱을 새로 만들었습니다. 더 가볍고 빠르게 동작하고, 기존 페어링과 설정은 그대로 이어집니다.",
        vm1240l2:
          "워크스페이스에 파일·git 패널, 명령 팔레트, 파일에서 찾기, 스티키 노트가 들어왔고, 프로젝트 폴더 안의 저장소와 서브모듈을 사이드바에서 함께 보여 줍니다.",
        vm1240l3:
          "어느 앱에서든 단축키로 여는 퀵 터미널을 추가했습니다(워크스페이스 설정 ▸ 퀵 터미널).",
        vm1240l4:
          "터미널 기록을 넘겨 볼 때 같은 출력이 겹쳐 보이던 문제와, 연결이 끊긴 직후 다시 붙은 폰이 끊기던 문제를 고쳤습니다.",
        vm1240l5:
          "이번 버전부터 macOS 14 이상이 필요합니다. macOS 13에서는 0.12.0-beta.39를 계속 쓸 수 있습니다.",
        vm1239l1:
          "에이전트 알림 푸시에 작업 타이틀이 함께 표시됩니다. 알림 제목만 보고 어떤 작업이 끝나거나 입력을 기다리는지 바로 알 수 있습니다.",
        vm1238l1:
          "맥 워크스페이스에서 사이드바 폭을 조절할 때 상단 모드 바와 헤더가 함께 따라가도록 고쳤습니다. 더 이상 옆 영역으로 삐져나오지 않습니다.",
        vm1238l2:
          "같은 프로젝트의 다른 폴더(기본 체크아웃·워크트리·폴더 안 저장소)에서 연 세션도 탭 바에 함께 표시됩니다. 탭에 폴더 태그가 붙어 어느 폴더의 세션인지 바로 알 수 있습니다.",
        vm1237l1:
          "워크스페이스 터미널 화면을 다듬었습니다. 출력에 여백이 생기고 커서가 정확한 위치에 표시되며, 한글은 조합 중인 글자가 바로 보입니다.",
        vm1237l2:
          "엔터를 쳐도 위의 출력이 사라지지 않고, 단축키·Option 키·마우스 스크롤이 일반 Mac 터미널처럼 동작합니다.",
        vm1236l1:
          "폰 앱이 켜지자마자 터미널로 이어지지 않고 홈으로 떨어지던 문제를 고쳤습니다. Mac의 런타임 자동 시작이 폰 연결 중계를 밀어내지 않도록 분리했습니다.",
        va1226l1:
          "앱을 다시 실행하면 작업하던 터미널로 바로 돌아갑니다. 알림으로 열거나 백그라운드에서 돌아올 때 홈 화면으로 떨어지던 문제를 고쳤습니다.",
        va1226l2:
          "Mac과의 연결이 응답 없이 멈추면 더 빨리 알아채고 다시 연결합니다.",
        va1226l3:
          "터미널 목록이 프로젝트 이름순으로 정렬되고 서브모듈과 폴더 안 저장소도 함께 보입니다. 세션 메뉴를 화면 위쪽에 모았고, 세션을 오가도 목록 스크롤 위치가 유지됩니다.",
        vm1235l1:
          "한글이 조합되어 입력됩니다. 출력 글자가 세로로 잘리지 않고, 스크롤할 때 위의 출력이 사라지지 않습니다.",
        vm1234l1:
          "워크스페이스 터미널이 올바르게 그려지고 입력되지 않던 문제를 고쳤습니다. 출력이 화면에서 지워지거나 입력이 먹히지 않던 현상을 수정했습니다.",
        vm1234l2:
          "글자 위치가 어긋나 보이던 현상과 터미널 테마 색도 바로잡았습니다.",
        vm1233l1:
          "첫 설치 머신에서 터미널이 열리지 않던 문제를 고쳤습니다. 이제 워크스페이스만으로도 터미널 런타임이 자동으로 시작됩니다.",
        vm1233l2:
          "실행 시 열 창(워크스페이스·개요 창·열지 않기)과 메뉴바 아이콘 표시를 설정에서 고를 수 있습니다.",
        vm1233l3:
          "워크스페이스 목록에는 홈 폴더가 항상 고정됩니다. 폰 페어링 QR의 가장자리 여백도 넓혔습니다.",
        vm1232l1:
          "워크스페이스 터미널 화면을 폰과 같은 터미널 엔진으로 통일해 출력이 더 정확해지고 색·굵은 글씨·한글 표시가 개선됐습니다.",
        vm1232l2:
          "터미널 안 링크를 Cmd+클릭으로 열 수 있습니다. 커서 깜빡임과 벨 소리, 긁어서 선택하다 화면 가장자리를 벗어나면 자동으로 스크롤되는 것도 지원합니다.",
        vm1232l3:
          "프로젝트 목록은 스크롤바가 나타나도 목록 너비가 흔들리지 않습니다.",
        vm1231l1:
          "터미널 엔진을 새로 바꿨습니다. 터미널 목록·이름·폴더와 에이전트 상태, 폰 알림은 그대로 이어집니다. 새 엔진은 Mac을 다시 시작하는 등 터미널 런타임이 다시 켜질 때 적용되며, 그때 실행 중이던 프로그램은 끝나고 터미널은 같은 폴더에서 다시 열립니다.",
        vm1231l2:
          "폰 알림이 덜 빠집니다. 알림 서버가 바쁘거나 네트워크가 잠깐 끊기면 다시 보내고, 긴 제목과 내용은 잘라서 보내 알림이 사라지지 않습니다.",
        va1224l1:
          "알림 권한을 허용하면 연결된 Mac의 알림을 받도록 바로 등록합니다. 기기 목록에서 Mac을 지우면 그 Mac의 알림 설정도 함께 지웁니다.",
        va1224l2:
          "다른 Mac에서 온 알림이 잘못 표시되지 않도록 확인을 강화했습니다.",
        vm1230l1:
          "워크스페이스 터미널에서 SSH로 접속한 컴퓨터의 프로그램이 복사한 글이 이 Mac 클립보드에 들어옵니다. 터미널 복사 신호(OSC 52)를 보내는 프로그램이면 되고, xita cli는 0.3.0-beta.15부터 보냅니다.",
        vm1230l2:
          "웹 접속 화면도 같은 복사를 받습니다. 브라우저가 자동 복사를 막으면(Safari 등) 글을 선택해 둔 창이 떠서 ⌘C로 복사할 수 있습니다.",
        vm1229l1:
          "에이전트가 작업을 마치거나 입력을 기다릴 때 폰 알림이 더 확실하게 옵니다. 마지막으로 연 터미널에서 끝난 작업도 이제 알림이 옵니다.",
        vm1229l2:
          "xita를 에이전트로 알아봅니다. 작업 중·입력 필요·작업 종료가 상태 점과 폰 알림으로 보입니다.",
        vm1229l3:
          "Kiro CLI 같은 셸 통합이 켜진 터미널에서도 Claude Code·Codex·xita 같은 에이전트를 알아봐서 상태 점과 알림이 동작합니다.",
        vm1229l4:
          "터미널에서 실행 중인 프로그램이 보낸 알림도 폰으로 전달합니다(Android 앱 0.12.0-beta.23 이상).",
        vm1229l5:
          "터미널 런타임 수정은 업데이트 후 Mac을 한 번 재시작하면 적용됩니다.",
        vm1228l1:
          "느린 네트워크에서 폰에 보이는 Mac 화면이 점점 뒤처지던 문제를 줄였습니다. 망이 느려지면 화질을 잠깐 낮춰서라도 지금 화면을 보여 줍니다.",
        vm1228l2:
          "화면을 보는 동안에도 터미널 출력과 입력 응답이 영상에 밀리지 않고 먼저 전달됩니다.",
        vm1228l3:
          "화면이 뒤처지지 않게 하는 개선은 Android 앱 0.12.0-beta.22 이상에서 적용되고, 이전 앱과도 지금처럼 연결됩니다.",
        vm1227l1:
          "에이전트가 생각하거나 답을 쓰는 동안 폰의 터미널 화면이 몇 초씩 멈췄다가 한꺼번에 바뀌던 문제를 고쳤습니다.",
        vm1227l2:
          "터미널 런타임 수정은 업데이트 후 Mac을 한 번 재시작하면 적용됩니다.",
        vm1226l1:
          "폰에서 보고 있는 터미널의 화면만 보내도록 바꿨습니다. 여러 에이전트가 함께 출력할 때 보고 있는 화면이 늦게 갱신되던 문제가 줄어듭니다.",
        vm1226l2:
          "Mac 호스트를 오래 켜 두면 메모리 사용량이 계속 늘던 문제를 고쳤습니다.",
        vm1226l3:
          "다음 폰 앱 업데이트(0.12.0-beta.21)와 함께, 엔터를 친 뒤 터미널 화면이 멈추거나 입력이 거절되던 문제와 다른 앱에 다녀온 뒤 늦게 다시 연결되던 문제가 고쳐집니다.",
        vm1225l1:
          '연결이 잠깐 끊겼다 다시 붙은 직후, 터미널 입력이 "controlled by another session" 오류로 거절되던 문제를 고쳤습니다.',
        vm1225l2:
          "느린 네트워크에서 터미널 화면이 점점 뒤처지던 문제를 고쳤습니다. 밀린 중간 화면은 건너뛰고 최신 화면을 보냅니다.",
        vm1225l3:
          "터미널 하나가 열리는 동안 다른 터미널의 목록과 입력까지 기다리던 문제를 고쳤습니다.",
        vm1225l4:
          "폰의 터미널 목록에 프로그램이 정한 제목이 보이고, 무언가 실행 중인 터미널은 상태 점이 숨쉬듯 움직입니다. 다음 폰 앱 업데이트(0.12.0-beta.20)와 함께 보입니다.",
        vm1225l5:
          "터미널 런타임 수정은 런타임이 새로 시작될 때부터 적용됩니다. 업데이트 후 Mac을 한 번 재시작하면 바로 적용됩니다.",
        vm1224l1:
          '터미널 세션에 들어갈 때 "bridge handshake failed" 오류가 나고, 그동안 입력이 잘 전달되지 않거나 다른 터미널까지 느려지던 문제를 고쳤습니다.',
        vm1224l2:
          "이 수정은 Mac의 터미널 런타임이 새로 시작될 때부터 적용됩니다. 업데이트 후 Mac을 한 번 재시작하면 바로 적용됩니다.",
        vm1223l1:
          'Mac 앱이 Apple 공증을 받았습니다. 이제 DMG로 설치해도 "확인되지 않은 개발자" 경고나 "그래도 열기" 없이 바로 실행됩니다.',
        vm1223l2:
          "업데이트 후 화면 기록이나 손쉬운 사용 권한을 다시 묻는다면 한 번만 다시 허용해 주세요.",
        vm1222l1:
          "Mac 앱이 실행하자마자 바로 종료되던 문제를 고쳤습니다(0.12.0-beta.15~beta.21).",
        vm1222l2:
          "이 문제로 앱이 열리지 않았다면 자동 업데이트도 받을 수 없습니다. 홈페이지에서 새 버전을 내려받아 다시 설치해 주세요.",
        vm1221l1:
          "폰에서 다시 연결하거나 앱으로 돌아왔을 때 xita·Claude Code 같은 전체 화면 앱이 폰 화면보다 작게 그려져 입력창이 바닥에 붙지 않던 문제를 고쳤습니다(Android 앱 0.12.0-beta.18).",
        vm1221l2:
          "위쪽 기록을 보고 있을 때만 최신 출력으로 이동하는 버튼이 나타나고, 맨 아래로 돌아오면 사라집니다. Mac이나 다른 기기에서 위로 스크롤해 둔 터미널도 폰에서 바로 알아봅니다.",
        vm1221l3:
          "Mac 쪽 기능은 터미널 런타임이 새로 시작될 때부터 적용됩니다. 업데이트 후 Mac을 한 번 재시작하면 바로 적용됩니다.",
        vm1220l1:
          "폰 앱으로 돌아오거나 터미널 출력이 한꺼번에 많이 나올 때 화면 일부가 깨져 보이던 문제를 고쳤습니다. 세션에 다시 들어가지 않아도 화면이 바로 정상으로 이어집니다.",
        vm1220l2:
          "이 수정은 Mac의 터미널 런타임이 새로 시작될 때부터 적용됩니다. 업데이트 후 Mac을 한 번 재시작하면 바로 적용됩니다.",
        vm1219l1:
          "터미널 출력이 Mac 앱이나 런타임을 다시 켜도 그대로 남아 이어서 볼 수 있습니다. 세션을 닫거나 오래된 기록은 자동으로 정리됩니다.",
        vm1219l2:
          "Mac을 재시작해도 BeamLink가 자동으로 켜지고 폰이 바로 연결됩니다. 폰 앱을 다시 열어도 마지막 연결에 자동으로 다시 붙습니다.",
        vm1219l3:
          "터미널 목록이 프로젝트별 카드로 바뀌었습니다. 세션마다 실제 터미널 제목, 작업 폴더, 실행 중인 프로그램이 표시되고 실행 상태가 깜빡이는 점으로 보입니다.",
        vm1219l4:
          "폰에서도 프로젝트를 추가할 수 있습니다. 폴더를 찾아가서 선택하면 Mac 워크스페이스에 등록됩니다.",
        vm1219l5:
          "Git 도구에서 커밋 목록과 변경 내용(diff)을 볼 수 있습니다. 서브모듈이 있는 프로젝트는 저장소별로 이력을 넘겨 볼 수 있습니다.",
        vm1219l6:
          "처음 연결하는 폰은 Mac에서 승인할 때까지 등록되지 않고, 승인 안내가 표시됩니다. 터미널 연결이 갑자기 끊기던 문제와 새 폰 등록 실패 문제를 고쳤습니다.",
        vm1218l1:
          "폰에서 화면 가리기(비공개 세션)를 켰는데도 가끔 Mac 화면이 가려지지 않고 그대로 보이던 문제를 고쳤습니다.",
        vm1218l2:
          "화면 가리기 중에도 Dock이 폰에 보이는 화면으로 옮겨 와 폰에서 Dock을 쓸 수 있습니다. 가리기를 켜고 끌 때 Dock이 잠깐 다시 나타납니다.",
        vm1218l3:
          "메뉴 막대에는 BeamLink 아이콘만 표시됩니다. 연결 상태는 아이콘을 눌렀을 때 메뉴 첫 줄에서 확인할 수 있습니다.",
        va1216l1:
          "기기 추가에서 QR을 스캔할 때 카메라 화면이 보이지 않던 문제를 고쳤습니다.",
        va1216l2:
          "새 폰을 QR로 등록할 때 Mac에서 승인해도 바로 연결되지 않던 문제를 고쳤습니다. 승인을 조금 늦게 눌러도 연결되고, Mac에서 거절하면 승인 요청이 다시 뜨지 않습니다.",
        va1216l3:
          "연결할 때마다 한 번 끊겼다가 다시 붙던 문제를 고쳐, 연결이 더 빠르고 안정적입니다.",
        va1216l4:
          "화면 연결 툴바에 Dock 버튼(Dock 자동 숨기기 켜기/끄기)과 Space 키가 추가되었습니다. Cmd를 누른 뒤 Space를 누르면 Spotlight가 열립니다.",
        vm1217l1:
          "터미널이 BeamLink 앱의 권한으로 실행됩니다. 셸이나 에이전트가 폴더 등에 접근할 때 권한 요청이 'beamlink-terminal-runtime'이 아니라 'BeamLink' 이름으로 뜹니다(예전에 따로 허용한 권한은 한 번 다시 허용해야 할 수 있습니다). 지금 실행 중인 터미널 세션은 끊기지 않고, 다음 로그인부터 새 방식으로 바뀝니다.",
        vm1217l2:
          "폰에서 터미널 이전 기록을 1,000줄 제한 없이 이어서 가져오고, 전체 화면 TUI를 터치하면 클릭으로 전달됩니다(Android 앱 0.12.0-beta.15 이상).",
        va1215l1:
          "터미널 스크롤이 손가락을 따라 부드럽게 움직이고 관성으로 이어집니다. 위로 끌면 Mac의 이전 기록을 가져와 폰에서 바로 스크롤하고, 끌어서 선택하면 화면 밖까지 선택이 늘어납니다.",
        va1215l2:
          "터미널 찾기가 추가되었습니다. 지난 기록까지 찾아 하이라이트하고 결과 사이를 오갈 수 있습니다.",
        va1215l3:
          "같은 폴더의 터미널을 탭으로 관리합니다. +로 새 탭을 열고 ×로 닫으며, 좌우로 끌면 옆 탭이 따라 들어옵니다.",
        va1215l4:
          "터미널 테마 8종을 전체 또는 프로젝트별로 고를 수 있고, 상단 바와 하단 키 바까지 함께 바뀝니다.",
        va1215l5:
          "터미널을 터치해도 키보드가 열리지 않고, TUI에서는 클릭으로 동작합니다. 키보드는 하단 키 바의 키보드 버튼으로 열고 닫습니다. 키보드가 터미널 아랫줄을 가리던 문제를 고쳤고, 앱으로 돌아오면 화면이 자동으로 새로고침됩니다.",
        va1215l6:
          "이전 기록 가져오기와 TUI 터치 클릭은 Mac 앱 0.12.0-beta.17 이상에서 동작합니다.",
        vm1216l1:
          "에이전트가 입력을 기다리거나 작업을 마치면, 앱이 꺼져 있는 폰에도 알림을 보냅니다(Android 앱 0.12.0-beta.14 이상, 폰에서 알림 허용 필요). 알림 내용은 폰만 열 수 있게 암호화되어 중계 서버와 Google도 볼 수 없습니다.",
        vm1216l2:
          "기기 화면에서 폰마다 알림을 받는지(종 아이콘) 보고, 메뉴의 '테스트 알림 보내기'로 바로 확인할 수 있습니다.",
        vm1216l3:
          "웹 접속이 가끔 끊긴 뒤 메뉴바에서 앱을 열어야 다시 연결되던 문제를 고쳤고, 웹에서 세션을 열면 터미널이 창 크기에 자동으로 맞춰집니다.",
        vm1216l4:
          "메뉴의 '터미널 열기'를 '작업 공간 열기'로 합치고 단축키도 그쪽으로 옮겼습니다.",
        va1214l1:
          "앱이 꺼져 있어도 Mac에서 에이전트가 입력을 기다리거나 작업을 마치면 알림을 받습니다(Mac 앱 0.12.0-beta.16 이상). 알림을 누르면 그 Mac에 연결해 해당 세션이 바로 열립니다.",
        va1214l2: "연결 중에는 같은 알림이 두 번 울리지 않습니다.",
        va1213l1:
          "에이전트 알림을 누르면 알림을 보낸 Mac에 자동으로 다시 연결해 해당 터미널 세션을 바로 엽니다. 세션이 이미 끝났으면 그렇게 알려 줍니다.",
        va1213l2:
          "같은 세션의 알림은 쌓이지 않고 최신 상태로 바뀌고, Android 13 이상에서는 터미널을 처음 열 때 알림 권한을 요청합니다.",
        vm1215l1:
          "웹 브라우저에서도 Mac 터미널 세션을 보고 이어서 작업할 수 있습니다 — 설정 > 웹 접속을 켜고, 처음 여는 브라우저는 Mac에서 한 번 승인하면 됩니다. 확인이 필요한 세션·작업 중·완료 현황을 한눈에 보고, 휴대폰 브라우저에서는 앱과 같은 키 툴바로 입력합니다.",
        vm1215l2:
          "Mac에 프로젝트별 작업 공간 창이 생겼습니다 — 프로젝트·워크트리별 터미널 탭과 분할, 편집기, Git 패널을 쓰고, 폰과 같은 세션 목록을 어느 쪽에서든 이어서 씁니다.",
        vm1215l3:
          "폰이 연결할 때마다 페어링 때 받은 토큰으로 본인임을 증명하도록 보안을 강화했습니다. 업데이트 후에는 이미 페어링한 폰도 QR 코드로 한 번 다시 페어링해 주세요(Android 앱 0.12.0-beta.12 이상 필요).",
        vm1215l4:
          "설정을 메인 창의 설정 화면 하나로 모았습니다. 메뉴바의 설정도 같은 화면을 열고, 업데이트·워크스페이스 글꼴·터미널 탭 동작처럼 빠져 있던 설정을 추가했습니다.",
        va1212l1:
          "터미널 연결 화면이 Mac 작업 공간처럼 프로젝트·워크트리별로 묶여 보이고, 폰과 Mac 어느 쪽에서 세션을 만들거나 닫아도 양쪽에 바로 반영됩니다.",
        va1212l2:
          "연결할 때마다 페어링 때 받은 토큰으로 Mac에 본인임을 증명합니다. Mac 앱 0.12.0-beta.15부터는 이 버전이 필요하며, 이미 페어링한 폰은 한 번 다시 페어링해 주세요.",
        va1212l3:
          "Mac 런타임이 다시 시작된 뒤 '런타임 재시작으로 초기화됨' 표시가 계속 남아 있던 문제를 수정했습니다.",
        v1211l1:
          "화면연결(원격 제어) 진입·종료가 터미널 등 나머지 화면과 같은 수평 슬라이드 전환으로 통일되었습니다.",
        v1211l2:
          "연결 중 표시가 목록을 아래로 밀지 않는 상단 진행 바로 바뀌었습니다.",
        v1211l3:
          "연결되는 순간 홈 상단 바가 사라지며 화면이 멈칫하던 문제를 수정했습니다.",
        v1210l1:
          "모든 화면 이동에 방향 인식 슬라이드 애니메이션 — 설정·기기 목록·터미널·파일 탐색기까지 일관된 전환으로 바뀌었습니다.",
        v1210l2:
          "연결 상태가 상단 배너 대신 연결된 기기 아이콘의 초록 테두리로 표시됩니다. 홈 상단이 더 가벼워졌습니다.",
        v1210l3:
          "120Hz 디스플레이에서 스크롤과 전환이 더 부드러워집니다(패널 최대 주사율 요청).",
        v1210l4:
          "터미널 진출입 중 홈 화면이 떨리거나 세로로 밀리던 문제를 수정했습니다.",
        v129l1:
          "Mac 앱을 종료하거나 업데이트해도 터미널에서 돌고 있던 작업(ssh, 개발 서버, 에이전트 CLI)이 계속 실행됩니다.",
        v129l2:
          "Mac 재시작 등으로 터미널 런타임이 다시 시작되면 세션에서 실행했던 명령을 자동으로 다시 실행해 작업을 이어가고, 에이전트 세션은 대화를 복구합니다.",
        v129l3:
          "다른 경로의 빌드를 실행하거나 런타임이 느리게 응답할 때 살아 있던 터미널 세션이 종료되던 문제를 수정했습니다. Mac 호스트 앱만 업데이트하면 됩니다.",
        v8l1: 'Mac에서도 터미널 작업을 이어서 볼 수 있는 터미널 창이 생겼습니다 — 메뉴바의 "터미널 열기" 또는 ⌘T로 폰에서 쓰던 세션에 바로 붙습니다.',
        v8l2: "모니터가 절전에서 깨어나는 중에 접속하면 화면 가리기 모드가 검은 화면으로 보이던 문제를 수정했습니다. 이제 모니터가 모두 깨어나면 가상 화면 수가 자동으로 맞춰집니다.",
        v8l3: "화면 가리기를 끈 뒤 창이 원래 자리로 정확히 돌아오도록 개선했습니다. Mac 호스트 앱만 업데이트하면 됩니다.",
        v7l1: "처음 설치한 Mac에서 터미널 연결이 RUNTIME_START_FAILED로 실패하던 문제를 수정했습니다 — 앱이 번들 안의 터미널 런타임을 잘못된 위치에서 찾던 원인이었습니다.",
        v7l2: "이제 빌드 환경이 없는 어떤 Mac에서든 설치 즉시 터미널이 동작합니다.",
        v7l3: "터미널 시작 실패 시 실제 원인이 표시되어 진단이 쉬워졌습니다. Mac 호스트 앱만 업데이트하면 됩니다.",
        v6l1: '터미널 세션이 "세션 생성 실패: channel closed"로 만들어지지 않던 문제를 수정했습니다 — Mac 터미널 런타임이 내부 종료 후에도 응답 없이 살아남던 원인이었습니다.',
        v6l2: "이제 런타임이 비정상 상태를 감지하면 스스로 재시작되고, 열려 있던 세션은 자동으로 복원됩니다.",
        v6l3: "Mac 호스트 앱만 업데이트하면 됩니다 — Android 앱 변경은 없습니다.",
        v5l1: "macOS 26에서 앱이 열리지 않던 서명 문제를 수정했습니다 — DMG·Homebrew 어느 경로로 설치해도 정상 실행됩니다.",
        v5l2: "Homebrew 설치를 지원합니다 — <code>brew tap wjchoi87/beamlink &amp;&amp; brew install --cask beamlink</code> (Gatekeeper 경고 없이 설치).",
        v5l3: "서명을 안정화해 업데이트 후에도 화면 기록·손쉬운 사용 권한이 유지됩니다.",
        v4l1: "연결 안정성 대개선 — 연결·종료를 반복할 때 입력이 먹통이 되던 결함과, 재연결 후 화면이 복구되지 않던 문제를 잡았습니다. 대체된 좀비 연결은 즉시 정리됩니다.",
        v4l2: "터미널 특수키 회귀 수정 — 세션에 들어가자마자 누른 Ctrl+C·Shift 조합이 유실되지 않고, 컨트롤러 회복 후 자동으로 재전송됩니다.",
        v4l3: "하단 툴바의 수정키(⌃ ⌥ ⇧ ⌘)를 길게 누르면 홀드(고정)됩니다 — 주황색으로 일시 래치와 구분되고, 다시 탭하면 해제됩니다.",
        v4l4: "Home/End 키가 실제 입력 커서의 줄 맨앞/맨뒤로 이동합니다 (macOS 기본 zsh와 호환).",
        v4l5: "연결 가져오기 시트의 중복 탭을 제거했습니다. 키보드가 열린 채 뒤로가기로 세션을 나가면 키보드도 함께 내려갑니다.",
        v3l1: "하단 툴바가 진짜 커스텀이 됐어요 — 기본 키는 그대로 두고, 한 글자 키와 특수키(ESC · ⏎ · ⌫ · 방향 · F1–F12 등)를 수식(⇧ ⌥ ⌃ ⌘)과 조합해 원하는 행(최대 5개)에 직접 배치할 수 있습니다.",
        v3l2: "터미널 키 바 첫 행에 OPT·CMD 수식 키가 추가됐습니다.",
        v3l3: "가져오기에서 muxy 워크스페이스와 AI 코딩 세션(claude · codex · opencode · xal)을 이어서 열 수 있어요. 연 후 세션은 탭 이름 그룹으로 자동 묶입니다.",
        v3l4: "muxy 화면 미러링 — Muxy에서 작업 중인 탭을 폰에서 그대로 보고 입력할 수도 있습니다 (Mac의 Muxy 설정 → Mobile에서 연결 허용 후 최초 1회 승인).",
        v3l5: "미러 화면에도 하단 터미널 툴바가 그대로 제공됩니다.",
        v3l6: "파일 탐색기 숨김 파일 보기 옵션이 화면연결·터미널 양쪽에서 동작합니다. Mac 호스트 키코드 수정으로 ~ | : / _ 같은 심볼 키도 올바르게 입력됩니다.",
        v2l1: "파일 탐색기: 선택한 항목의 전체 경로를 하단 툴바에서 한 번에 복사합니다.",
        v2l2: "터미널 세션을 그룹으로 묶을 수 있습니다 — 그룹 생성·지정·접기, 이름 변경, 삭제. 세션을 롱프레스하면 그룹을 지정할 수 있어요.",
        v2l3: "터미널 + 버튼을 한 번 탭하면 바로 shell 세션이 시작됩니다.",
        v2l4: "키보드가 열린 채 다른 화면(터미널 도구 시트, 파일 탐색기)으로 이동하면 키보드가 자동으로 닫힙니다.",
        v2l5: "터미널 스크롤 개선: TUI 화면은 줄 단위로 부드럽게, 터치 스크롤은 손가락을 1:1로 따라옵니다.",
        v2l6: "안정성 개선: Mac 재시작 후 세션 복원 동기화, 다운로드 취소 전파.",
        v2l7: "터미널이 백그라운드에서 계속 실행됩니다 — BeamLink 앱을 닫거나 Mac 호스트가 다시 연결돼도 열어둔 세션이 유지되고 이어서 작업할 수 있어요.",
        v1l1: "터미널 워크스페이스를 선보입니다 — 세션 목록에서 shell, OpenCode, Claude Code, Codex 세션을 시작할 수 있어요.",
        v1l2: "터미널 안에서 파일·워크트리·Git 도구 시트. 터미널의 작업 폴더를 기준으로 동작합니다.",
        v1l3: "세션 이름 변경·종료, 호스트와 연동된 스크롤백, ESC/TAB/방향키 등 특수키 툴바.",
        v1l4: "한글 조합 상태 표시 등 터미널 입력 경험 개선.",
        v11l1: "파일 탐색기 안정성 개선: 대형 폴더 목록, 시스템 경로 보호.",
        v11l2: "기본 포트가 8484로 변경됩니다.",
        v11l3: "설정 화면 통합, 숫자 표시 포맷 오류 수정.",
        v11l4: "앱 한국어/영어 다국어 지원 (시스템 언어를 따라갑니다).",
        v9l1: "첫 공개 베타 — QR 페어링으로 Mac 화면을 폰에서 보고 제어합니다.",
      },
      en: {
        eyebrow: "What's new",
        back: "← BeamLink home",
        title: "Changelog",
        subtitle: "Every update to the BeamLink app and Mac host, by version.",
        vm1277l1:
          "The phone app can show the subagents of Claude Code and XITA sessions and how they are doing, also while the Mac is locked or its window is closed.",
        vm1277l2:
          "Files and images picked in the phone's terminal arrive on the Mac and their paths go into the prompt. They are kept outside the project, in ~/.beamlink/uploads.",
        vm1277l3:
          "With several Claude Code sessions in one folder, each terminal shows its own subagents.",
        va1239l1:
          "The app opens in the workspace. It connects to every Mac you added and shows their terminals on one screen, in sections you can fold.",
        va1239l2:
          "Continue recent terminals from a card, and open agents waiting for an answer from the list below it.",
        va1239l3:
          "A new list keeps past agent alerts, and while you are looking at the app alerts appear inside it instead of as system notifications.",
        va1239l4:
          "See the subagents of Claude Code and XITA sessions, and send photos and files from the phone straight into a terminal's prompt. Needs the Mac app 0.12.0-beta.77 or later.",
        va1239l5:
          "Settings now start with the workspace, and you can sponsor the development there if you like. Every feature stays free.",
        vm1276l1:
          "The sidebar shows the main folder row and its current branch for every git repository, even with a single worktree. Projects on other Macs work the same way.",
        vm1276l2: "The project list in the browser now has the same layout.",
        va1238l1:
          "The workspace shows the main folder and its current branch for every git repository, even with a single worktree.",
        va1238l2:
          "The Google service used for alerts no longer starts unless you allow notifications.",
        vm1275l1:
          "Fixed scrolling in full-screen terminal programs after an update: it moved the terminal history instead of the program. Mouse and keyboard settings now carry over too.",
        vm1275l2:
          "Fixed some full-screen terminal programs showing an empty screen after an update.",
        vm1275l3:
          "You may see these issues one last time when updating to this version. Reopen the program to fix it; later updates are not affected.",
        vm1274l1:
          "Selected text in the file editor now stands out as clearly as it does in the notes editor.",
        vm1274l2:
          "Other matches of the selected word are now marked in a soft gray instead of bright green.",
        vm1273l1:
          "New Quick Memo: press ⌃⌥N in any app, or ⌃⇧N inside BeamLink. Your text stays when you close it, and only what you choose with Save to Notes goes to your notes. Recent notes are in the same panel.",
        vm1273l2:
          "Sticky notes on the window edge are gone. The ones you wrote move to your notes the first time you open this version.",
        vm1273l3:
          "Right-click the Notes button in the sidebar to open Quick Memo or recent notes. Change or clear the global shortcut in Settings under Quick Memo.",
        vm1273l4:
          "Fixed the editor's find and replace bar showing white fields that were hard to read in dark themes. Autocorrect no longer changes what you search for.",
        vm1273l5:
          "Fixed tooltips covering the first items of right-click menus.",
        vm1272l1:
          "Fixed some images going missing in the phone terminal when several large ones are on screen at once. Please update the phone app as well.",
        va1237l1:
          "Fixed large images in the terminal going missing or showing up only after scrolling.",
        va1237l2:
          "Fixed the terminal workspace showing no projects when you reopened the app after a long time. It now reconnects to your Mac and loads the list on its own.",
        vm1271l1:
          "Fixed a slowdown when viewing a terminal with many images from another Mac: the same images were sent over and over. Update the Mac that hosts the terminal to get the fix.",
        vm1271l2:
          "Terminal images sent to another Mac are now compressed, so they appear faster.",
        vm1270l1:
          "The Mac workspace now has Live Canvas. Right-click a project to open the web page you are building in a tab. If the dev server is not running, BeamLink starts it for you.",
        vm1270l2:
          "In Live Canvas, pick an element on the page and type a request. The element's details and a screenshot go to the coding agent in the same folder. If the agent is waiting for an answer, nothing is sent and you are told why.",
        va1235l1:
          "Fixed Korean text showing in terminals, files, connection messages and notifications when the app is in English.",
        va1235l2:
          "The first-run guide now matches the new way to connect: scan the QR code on your Mac, and allow it if the Mac asks.",
        va1235l3: "Fixed Share in Settings not sending the website address.",
        vm1269l1:
          "Fixed garbled characters appearing where an image had been when you scrolled up in a terminal on your phone. That area now shows as blank.",
        vm1269l2:
          "Large images in the terminal are now sent at the size they appear on your phone. They show up faster, and images that were too large to display now appear.",
        va1234l1:
          "Scanning the QR code in the Mac window connects right away without approving on the Mac. This needs the Mac app 0.12.0-beta.68 or later.",
        va1234l2:
          "Declining a connection on the Mac no longer brings the request back. When the app reconnects on its own it doesn't ask for approval, and the phone tells you if the Mac needs to be added again.",
        va1234l3:
          "Two Macs that have the same address on different networks are now saved separately.",
        vm1268l1:
          "With the latest phone app, scanning the QR on the Mac screen connects right away without approving on the Mac. The QR changes after each use and every 10 minutes.",
        vm1268l2:
          "Connecting a device you already added keeps its entry in your trusted devices as it was. When the app connects to a remote machine on its own, it no longer shows an approval prompt on that Mac.",
        vm1267l1:
          "Fixed the Mac screen not appearing in the browser after you had viewed it on your phone. It also shows correctly when the browser takes over from the phone.",
        vm1267l2:
          "Fixed typing in a terminal stopping after you clicked an empty part of the workspace sidebar or status bar.",
        vm1266l1:
          "Projects you add or remove on your phone now show up in its list right away, even when the Mac is locked or its window is hidden.",
        vm1266l2:
          "Fixed a problem where a project added from the phone could drop off the list after you closed the Mac window.",
        vm1265l1:
          "Mac windows return to their original place and size when you leave the phone-fitted screen. The phone's Dock button brings the Dock to the display you're viewing.",
        vm1265l2:
          "The workspace status bar follows the terminal's current folder and branch. Click the change count to see the changed files and their diffs.",
        vm1265l3:
          "Agent alerts you've already seen on your Mac or phone are cleared from the phone. This needs the Android app 0.12.0-beta.33 or later.",
        vm1265l4:
          "Issue drafts show their content right away, and you can delete Linear and GitHub issues in the app. Diffs mark changed text with proofreading marks.",
        vm1265l5:
          "Claude usage now comes from the installed claude command, with no token to enter. Live transcription starts a new line after a long pause.",
        vm1265l6:
          "Fixed a problem that could drop the screen connection when rotating the phone. The browser screen view skips fewer frames and tells you when no picture arrives.",
        va1233l1:
          "Agent alerts you've already seen on your Mac or phone are cleared from the phone automatically. This needs the Mac app 0.12.0-beta.65 or later.",
        va1233l2:
          "The phone-fitted screen keeps filling the view when you zoom out.",
        vm1264l1:
          "Drag files or folders from Finder into a terminal, or copy them and press ⌘V, to insert their paths. This works in the quick terminal too.",
        vm1264l2:
          "Copied images, such as screenshots, can also be pasted into AI agents in the terminal with ⌘V.",
        vm1264l3:
          "In a terminal on another Mac, files and images are sent to that Mac first and the path there is inserted. Each file can be up to 64 MB, and folders can't be sent.",
        va1232l1:
          "Fit the Mac's virtual screen to your phone's size and shape. It fills the view, text is larger, and it adjusts again when you rotate the phone.",
        va1232l2:
          "Wake a sleeping Mac on the same network from the connection error card and reconnect to it.",
        va1232l3:
          "Choose 60 or 120 fps in the custom performance mode. 120 fps appears only on phones that support it.",
        va1232l4:
          "See and copy each Mac's web access address in the device list. Tapping a device on Home opens its settings right away.",
        vm1263l1:
          "Fixed an error about resizing the terminal that could appear when opening the app or right after an update, leaving the terminal at the wrong size for its window.",
        vm1263l2:
          "When a connection drops and comes back, the terminal you are viewing is resized to fit again. This also covers remote machines and the quick terminal.",
        vm1262l1:
          "Fixed new tabs on a remote machine showing only in the sidebar instead of opening right away, and typed text appearing late.",
        vm1262l2:
          "Diffs show each changed line once: the old text is struck out in place, with the new text right above it.",
        vm1262l3:
          "Live transcription in Notes now adds to the end of the open memo instead of creating a new one, and you can edit the memo while it runs.",
        vm1262l4:
          "Issues are now created in a dialog over the list. The confirmation links the issue number and can be dismissed. Also fixed the KakaoTalk message list jumping to the top when you pick a message, and filters spilling out of the issue list.",
        vm1262l5:
          "Connection, Trusted Devices, Host and Logs settings now follow the workspace theme and layout. Menus are tidier, and the menu bar menu can check for updates.",
        vm1262l6:
          "Fixed arrow keys at the start or end of a text field typing garbled characters, and Alibaba Token Plan usage not showing.",
        vm1261l1:
          "Screen hiding and the phone-fitted screen are much more stable. Screen hiding no longer changes the main display or restarts the Dock, so the app no longer quits and monitor layouts no longer get mixed up. The portrait phone-fitted screen no longer looks blurry at low resolution or stays stuck on a physical monitor. When a screen session ends while another device is still connected, the virtual screens and screen hiding are cleared right away, and the host and app now recover on their own after an unexpected error. Windows minimized to the Dock also come back properly when reopened.",
        vm1260l1:
          "Fixed opening Settings with ⌘, or the command palette inside the workspace creating a hidden second workspace window instead. ⌘, now opens Settings right away.",
        vm1259l1:
          "BeamLink is now a regular Dock app that opens straight into the workspace. Connection, the pairing QR code, trusted devices, web access, logs and the rest of the app settings now live in workspace Settings. AI usage is read through each service's own CLI; services without one (Claude, Cursor and others) use only an API key you enter — BeamLink no longer reads the Keychain or other apps' sign-in data. The git diff view strikes through and highlights the exact words that changed, and clicking the PR in the status bar opens it in Deploys. Voice input adds the Cohere Transcribe 2 models and now defaults to the lighter nano model (a 386 MB download on first use). Xita is now in the Start Agent menu.",
        vm1258l1:
          "Each remote machine now has its own output buffer size (Settings › General › Remote Machines, 4 MB by default). Fixed the last Korean character showing up late in remote terminals, remote tabs opening slowly, and the screen breaking when coming back to a tab in latest-screen mode. Also fixed the window moving along when dragging a tab, and the web terminal reconnecting and flickering over and over. Issues and Notes in the sidebar now show every project in one place, the memo editor was refined, Esc stops a recording, and the terminal runtime can be restarted from Settings. Update both the Mac that runs the terminal and the Mac you view it from.",
        vm1257l1:
          "Remote machine terminals can now arrive as the latest screen only, like the phone app (Settings › General › Remote Machines). Fixed the window moving along when dragging a tab, and the app quitting when the phone-fitted screen and screen hiding were both on. The memo editor has line numbers and a status bar, and voice input shows a recording indicator with a Stop button at the bottom. The sidebar, SSH connections, issue group folding, and text selection and keyboard in the web terminal were refined too.",
        vm1256l1:
          "Remote terminals from another Mac respond faster. When heavy output backs up the connection, the view skips ahead to the latest screen instead of falling behind, so typing never shows up late. Terminals with images no longer download them again when catching up. Update both the Mac that runs the terminal and the Mac you view it from.",
        vm1255l1:
          "Fixed typing into a remote terminal from another Mac becoming almost unresponsive when the terminal had images on screen. Update both the Mac that runs the terminal and the Mac you view it from.",
        vm1254l1:
          "When the terminal engine updates, running programs are carried over instead of being ended. This arrives in this version, so restart your Mac once after updating to start the new engine; Claude Code, Codex and XITA sessions running then pick up their conversations.",
        vm1254l2:
          "Rotating your phone or browser refits the terminal. In the browser terminal the input line stays visible above the keyboard, and long-press and drag selects text to copy.",
        vm1254l3:
          "Drag tabs to reorder them. A working agent's tab blinks in the sidebar and takes the agent's own title. SSH tabs sit under their connection, and Claude Code subagents under their terminal.",
        vm1254l4:
          "The memo toolbar in Notes moved to its own row, the three columns are resizable, and right-click a note to rename or delete it.",
        vm1254l5: "The default voice input shortcut is now ⌃⇧M.",
        vm1254l6:
          "Dragging in a remote terminal from another Mac selects and copies on this Mac. The window keeps its size when reopened, and the app no longer quits while the screen is shielded.",
        vm1253l1:
          "See and control your Mac from Chrome, just like the phone app.",
        vm1253l2:
          "Fit the virtual screen to your phone's shape, watch at 120 fps on 120 Hz phones, and wake a sleeping Mac from your phone to connect.",
        vm1253l3:
          "Click the mic in the status bar or press ⌃⇧Space and speak — your Mac turns it into text in the terminal. Your voice never leaves the Mac.",
        vm1253l4:
          "Notes transcribe your microphone or system audio live. See notes, memos and an editor side by side, with search, sorting and undo for deletes.",
        vm1253l5:
          "An agent can no longer run twice on the same issue, PR merge and review show progress, and you can change the Linear assignee.",
        vm1253l6:
          "Add Folder now opens an in-app browser, and each sidebar group has its own add button.",
        vm1253l7:
          "Fixed slow typing in remote terminals from another Mac and new remote tabs disappearing; copying now shows a confirmation.",
        vm1252l1:
          "Click the branch at the bottom of the terminal to see the current branch and every other branch, and switch in one click. Branches now show for terminals on other Macs too.",
        vm1252l2:
          "The Agents list now includes agents on the other Macs you connected, and their terminal tabs show working and waiting colors.",
        vm1252l3:
          "Notes, Issues and Deploys now show the list and the details side by side, with PR review submission, workflow runs and issue search.",
        vm1252l4:
          "In Settings, set the terminal background, default text and 16 colors to follow your theme or stay fixed. By default the background is black, text is white and the colors follow the theme.",
        vm1252l5:
          "White text in dark mode is crisper — it no longer looks thin and grayish.",
        vm1252l6:
          "Fixed task-finished notifications to your phone sometimes not arriving, and the menu bar now shows the real connection state.",
        vm1251l1:
          "Add machines and SSH connections straight from the server button at the top of the sidebar, and use Test Connection to check the address, fingerprint and sign-in before adding.",
        vm1251l2:
          "Hold ⌘ over a link or file path in the terminal to underline it, and click to open it in your browser or Finder.",
        vm1251l3:
          "Selecting text in the terminal by dragging copies it right away and shows “Copied”.",
        vm1251l4:
          "Fixed Ctrl+C reaching terminal programs (TUIs) as a plain letter, so quitting and cancelling work again.",
        vm1251l5:
          "Text field cursors now blink and stay visible in dark themes, and double-click selects a word while triple-click selects everything.",
        vm1250l1:
          "Add another Mac running BeamLink to your workspace and work in its projects, terminals, files and Git right from this Mac. Approve it once on that Mac the first time.",
        vm1250l2:
          "Save the SSH servers you use in the sidebar and connect in a new terminal tab with one click.",
        vm1250l3:
          "A terminal you were using on your phone now fits the Mac window as soon as you look at it on the Mac.",
        vm1250l4:
          "The workspace window remembers its size and position (including full screen) after reopening or updating.",
        va1230l1:
          "Send the Macs saved on your phone to the Mac you're connected to, so its workspace can add them as remote machines. Only addresses and certificate fingerprints are sent, never passwords or tokens.",
        va1230l2:
          "Images drawn by programs in the terminal now show up in place between the text.",
        va1230l3:
          "Fixed the app sometimes closing unexpectedly at the moment a connection was being cleaned up.",
        vm1249l1:
          "Fixed arrow keys in the file editor typing stray characters instead of moving the cursor, and ⌘C, ⌘V and ⌘X not working.",
        vm1249l2:
          "Saving no longer jumps the cursor to the top of the file, and clicking the sidebar after editing no longer sends your typing into the open file.",
        vm1248l1:
          "Workspace terminals now open right after restarting your Mac, without connecting your phone first. If the terminal runtime isn't running, the app starts it again, fixing existing and new terminals failing to open.",
        vm1247l1:
          "Closing or switching between the Files and Git panels now keeps your expanded folders, selection, scroll position and search, and hovering a file highlights the full row.",
        vm1247l2:
          "Issues, Deploys, Branch Cleanup, Notes and Control Room tabs now show their titles and distinct icons.",
        vm1247l3:
          "Open Notes and Issues directly from the sidebar header, and see a highlight on agents that finished while you were on another tab. Worktrees with a running agent can no longer be removed by mistake, and missing worktrees are filtered out.",
        vm1247l4:
          "The AI Usage popover now keeps its header fixed while scrolling the list, and includes Antigravity Gemini usage.",
        vm1246l1:
          "Pictures that programs draw in the terminal now show in the phone terminal too. Requires the Android app 0.12.0-beta.29 or later.",
        vm1246l2:
          "The Files panel on the right of the workspace now has a scroll bar you can also drag.",
        vm1246l3:
          "The white border around the Git, Issues, Notes and Deploys screens is gone, and their scroll bars use the app theme colors.",
        vm1245l1: "Workspace terminals now fill the whole tab with no padding.",
        vm1245l2:
          "While BeamLink is running, launching it again from the Dock, Finder or Spotlight opens the workspace, or brings it to the front if it's already open.",
        vm1244l1:
          "Other apps can open a specific workspace terminal tab with a beamlink://terminal?id= link. If BeamLink isn't running, it starts and goes to that tab.",
        vm1244l2:
          "Each terminal shell gets a BEAMLINK_TERMINAL_ID environment variable that points to its tab. It applies to shells opened from now on.",
        va1228l1:
          "With several Macs, the app now connects to the Mac you picked. Fixed terminals attaching to the wrong Mac or not connecting, screen connections sometimes failing, and the device list changing order on every launch.",
        va1228l2:
          "Switching to another Mac clears the previous Mac's terminal list right away. You can edit a Mac's address, Tailscale address and port in the device list.",
        va1228l3:
          "Fixed the app starting over from the first screen when you return to it.",
        vm1243l1:
          "Workspace settings now let you choose the appearance: follow the system, light, or dark. Themes preview live while you pick, and cancelling puts the old one back.",
        vm1243l2:
          "Sidebar buttons show a tooltip on hover, and projects and the items under them have a little more space between them.",
        vm1243l3:
          "In AI Usage you can turn hidden providers back on right from the top of the list, and providers are spaced further apart.",
        vm1242l1:
          "Screen quality is now chosen only in the phone app's performance mode. The quality and codec settings on the Mac are gone, and the Overview quality field shows the real value only while a phone is connected.",
        vm1242l2:
          "Fixed the window growing when you click repeatedly around the right rail button in the workspace.",
        va1227l1:
          "Performance mode has a new Custom option: pick the resolution (720p, 1080p, 1440p) and set the bitrate with a slider.",
        va1227l2:
          "Fixed the app sometimes closing when you returned to it, and the terminal list staying empty until you refreshed.",
        va1227l3:
          "Holding the direction jog now moves faster the longer you hold it.",
        vm1241l1:
          "Shift+Enter now inserts a new line in the terminal, and the screen no longer flickers while you type.",
        vm1241l2:
          "Workspace Settings ▸ Appearance lets you search more than 1,000 terminal themes, with a live preview as you pick.",
        vm1241l3:
          "Drag the edge of the right files and git panel to resize it.",
        vm1241l4:
          "Fixed files from nested repositories not opening in the files panel, Start at Login not turning on (it now opens Login Items in System Settings), and some settings appearing in English.",
        vm1240l1:
          "The Mac app has been rebuilt from the ground up. It is lighter and faster, and your existing pairings and settings carry over.",
        vm1240l2:
          "The workspace gains files and git panels, a command palette, find in files and sticky notes, and the sidebar now shows the repositories and submodules inside a project folder.",
        vm1240l3:
          "Added a quick terminal you can open from any app with a shortcut (Workspace Settings ▸ Quick Terminal).",
        vm1240l4:
          "Fixed repeated output when scrolling back through terminal history, and a phone that reconnected right after a disconnect getting dropped.",
        vm1240l5:
          "This version requires macOS 14 or later. On macOS 13 you can keep using 0.12.0-beta.39.",
        vm1239l1:
          "Agent alert pushes now include the task title, so you can tell at a glance which task finished or is waiting for your input.",
        vm1238l1:
          "Fixed the top mode bar and header drifting out of place when resizing the Mac workspace sidebar — they now follow the column instead of spilling into the side area.",
        vm1238l2:
          "Sessions opened in other folders of the same project (main checkout, worktrees, repositories inside folders) now appear together in the tab bar, with a folder tag on each tab so you know where it belongs.",
        vm1237l1:
          "Polished the workspace terminal: output now has proper margins, the cursor sits in the right place, and Korean characters show while you compose them.",
        vm1237l2:
          "Pressing Enter no longer erases earlier output, and shortcuts, the Option key and mouse scrolling behave like a regular Mac terminal.",
        vm1236l1:
          "Fixed the phone app falling back to the home screen instead of resuming the terminal. The Mac's runtime autostart no longer displaces the phone relay.",
        va1226l1:
          "Reopening the app takes you straight back to the terminal you were working in. Fixed falling back to the home screen when opening from a notification or returning from the background.",
        va1226l2:
          "When the connection to the Mac stalls without a response, the app notices sooner and reconnects.",
        va1226l3:
          "The terminal list is sorted by project name and shows submodules and repositories inside folders. Session actions now sit in the top menu, and the list keeps its scroll position as you move between sessions.",
        vm1235l1:
          "Korean input composes correctly, output glyphs are no longer cut vertically, and scrolling no longer erases earlier output.",
        vm1234l1:
          "Fixed the workspace terminal not rendering or accepting input. Output no longer disappears from the screen and typing works again.",
        vm1234l2:
          "Misaligned text positions and the terminal theme colors are fixed as well.",
        vm1233l1:
          "Fixed terminals not opening on a freshly installed Mac. The workspace now starts the terminal runtime by itself.",
        vm1233l2:
          "Settings now choose which window opens at launch (workspace, overview, or nothing) and whether the menu bar icon shows.",
        vm1233l3:
          "The workspace list always keeps your Home folder pinned, and the pairing QR has wider margins.",
        vm1232l1:
          "Workspace terminal screens now run on the same terminal engine as the phone, so output is more accurate and colors, bold text and Korean rendering improved.",
        vm1232l2:
          "Links inside a terminal open with Cmd+click. Cursor blinking, the bell sound and auto-scrolling while dragging a selection past the screen edge are supported as well.",
        vm1232l3:
          "The project list no longer shifts its width when a scrollbar appears.",
        vm1231l1:
          "BeamLink now runs terminals on a new terminal engine. Your terminal list, names and folders, agent status and phone alerts carry over. The new engine takes over the next time the terminal runtime starts, for example after you restart your Mac; programs running at that moment end, and each terminal reopens in the same folder.",
        vm1231l2:
          "Phone alerts are missed less often. When the alert server is busy or the network drops for a moment, BeamLink sends again, and long titles and messages are shortened so the alert still arrives.",
        va1224l1:
          "Allowing notifications now signs you up for alerts from the connected Mac right away. Removing a Mac from your devices also removes its alert settings.",
        va1224l2:
          "Alerts are now checked so that one Mac's alert is never shown as another's.",
        vm1230l1:
          "Text copied by a program on a computer you reached over SSH from a workspace terminal now lands in this Mac's clipboard. Any program that sends the terminal copy signal (OSC 52) works; xita cli sends it from 0.3.0-beta.15.",
        vm1230l2:
          "Browser access receives the same copies. When the browser blocks automatic copying (Safari, for example), a window opens with the text selected so you can copy it with ⌘C.",
        vm1229l1:
          "Phone alerts when an agent finishes or waits for your input arrive more reliably. A task that finishes in the terminal you opened last now alerts you too.",
        vm1229l2:
          "BeamLink now recognizes xita as an agent: working, needs input and finished show up in the status dot and as phone alerts.",
        vm1229l3:
          "Agents such as Claude Code, Codex and xita are recognized even in terminals with a shell integration like Kiro CLI turned on, so status dots and alerts work there too.",
        vm1229l4:
          "Notifications sent by programs running in the terminal also reach your phone (Android app 0.12.0-beta.23 or later).",
        vm1229l5:
          "The terminal runtime changes take effect after you restart your Mac once after updating.",
        vm1228l1:
          "The phone's view of your Mac no longer falls further and further behind on slow networks. When the network slows down, BeamLink briefly lowers picture quality to keep showing what is on screen now.",
        vm1228l2:
          "While you watch the screen, terminal output and input responses go out ahead of the video instead of waiting behind it.",
        vm1228l3:
          "The catch-up improvement needs Android app 0.12.0-beta.22 or later. Older app versions keep connecting as before.",
        vm1227l1:
          "Fixed the phone's terminal freezing for seconds and then jumping ahead all at once while an agent was thinking or writing its answer.",
        vm1227l2:
          "The terminal runtime fix takes effect after you restart your Mac once after updating.",
        vm1226l1:
          "The Mac now sends only the terminal you are looking at on the phone. With several agents printing at once, the screen you watch falls behind far less.",
        vm1226l2:
          "Fixed the Mac host's memory use growing the longer it stayed running.",
        vm1226l3:
          "With the next phone app update (0.12.0-beta.21), the terminal no longer freezes or refuses input after you press Enter, and it reconnects right away when you come back from another app.",
        vm1225l1:
          'Fixed terminal input being refused with "controlled by another session" right after a dropped connection came back.',
        vm1225l2:
          "Fixed the terminal screen falling further behind on a slow network. Backed-up intermediate screens are now skipped in favor of the latest one.",
        vm1225l3:
          "Fixed other terminals' lists and input waiting while one terminal was opening.",
        vm1225l4:
          "The phone's terminal list shows the title the running program sets, and a terminal with something running gets a breathing status dot. These appear with the next phone app update (0.12.0-beta.20).",
        vm1225l5:
          "The terminal runtime fixes take effect once the runtime starts fresh. Restart your Mac once after updating to apply them.",
        vm1224l1:
          'Fixed opening a terminal session failing with "bridge handshake failed", which also held up input and slowed other terminals while it waited.',
        vm1224l2:
          "The fix takes effect once the Mac's terminal runtime starts fresh. Restart your Mac once after updating to apply it.",
        vm1223l1:
          'The Mac app is now notarized by Apple. Installing from the DMG opens it right away, with no "unidentified developer" warning and no "Open Anyway" step.',
        vm1223l2:
          "If macOS asks for Screen Recording or Accessibility again after the update, allow it once more.",
        vm1222l1:
          "Fixed the Mac app quitting right after launch (0.12.0-beta.15 to beta.21).",
        vm1222l2:
          "If the app would not open because of this, it could not update itself either. Download the new version from this site and install it again.",
        vm1221l1:
          "Fixed full-screen apps like xita and Claude Code drawing smaller than the phone screen after reconnecting or returning to the app, which left the input box floating above the bottom (Android app 0.12.0-beta.18).",
        vm1221l2:
          "The jump-to-latest button now shows only while you are looking at older output and disappears once you are back at the bottom. It also notices a terminal left scrolled up on the Mac or another device.",
        vm1221l3:
          "The Mac part takes effect once the terminal runtime starts fresh. Restart your Mac once after updating to apply it.",
        vm1220l1:
          "Fixed parts of the phone's terminal screen sometimes looking garbled after returning to the app or during bursts of output. The screen now recovers right away without reopening the session.",
        vm1220l2:
          "The fix takes effect once the Mac's terminal runtime starts fresh. Restart your Mac once after updating to apply it.",
        vm1219l1:
          "Terminal output now survives Mac app and runtime restarts, so you can pick up right where you left off. Closed sessions and very old lines are cleaned up automatically.",
        vm1219l2:
          "BeamLink now starts automatically when you restart your Mac, so the phone connects right away. Reopening the phone app also reconnects to your last session by itself.",
        vm1219l3:
          "The terminal list is now organized into per-project cards. Each session shows its real terminal title, working folder and running program, with a pulsing dot for activity.",
        vm1219l4:
          "You can add projects from the phone: browse folders and pick one to register it in the Mac workspace.",
        vm1219l5:
          "The Git tool now shows commit history and diffs. Projects with submodules let you switch between each repository's history.",
        vm1219l6:
          "A new phone stays unregistered until you approve it on the Mac, with a clear notice while waiting. Also fixed terminal connections dropping unexpectedly and new-phone pairing failures.",
        vm1218l1:
          "Fixed screen hiding (private session) sometimes not taking effect, leaving your Mac's screen visible even though it was turned on from the phone.",
        vm1218l2:
          "During screen hiding the Dock now moves to the screen your phone sees, so you can use it from the phone. The Dock briefly reappears when hiding turns on or off.",
        vm1218l3:
          "The menu bar now shows only the BeamLink icon. Click it to see the connection status in the first line of the menu.",
        va1216l1:
          "Fixed the camera view not showing while scanning a QR code to add a device.",
        va1216l2:
          "Fixed a new phone not connecting right after you approve its QR pairing on the Mac. A slightly late approval still connects, and declining on the Mac no longer brings the request back.",
        va1216l3:
          "Fixed every connection dropping once and reconnecting, so connecting is faster and steadier.",
        va1216l4:
          "The screen toolbar gains a Dock button (turns Dock auto-hide on or off) and a Space key — tap Cmd, then Space, to open Spotlight.",
        vm1217l1:
          "The terminal now runs with BeamLink's own permissions: when a shell or agent touches protected folders, macOS asks on behalf of “BeamLink” instead of “beamlink-terminal-runtime” (permissions you granted the runtime may need to be allowed once more). Terminal sessions running now are kept and move to the new mode at your next login.",
        vm1217l2:
          "Your phone can now page through the terminal's full history (no more 1,000-line limit), and taps in full-screen TUIs arrive as clicks (requires the Android app 0.12.0-beta.15 or later).",
        va1215l1:
          "Terminal scrolling follows your finger smoothly and glides on. Dragging up fetches earlier history from your Mac and scrolls it right on the phone, and drag-selection keeps extending past the screen edge.",
        va1215l2:
          "New: find in the terminal — searches earlier history too, highlights every match and steps between them.",
        va1215l3:
          "Terminals in the same folder are now tabs: + opens a new one, × closes it, and dragging sideways brings the next tab in alongside.",
        va1215l4:
          "Eight terminal themes, for all terminals or per project — the top bar and the key bar change with them.",
        va1215l5:
          "Tapping the terminal no longer opens the keyboard; in TUIs a tap is a click. Use the keyboard button on the key bar to open or close it. Fixed the keyboard covering the bottom lines, and the screen now refreshes when you come back to the app.",
        va1215l6:
          "Fetching earlier history and TUI taps need the Mac app 0.12.0-beta.17 or later.",
        vm1216l1:
          "When an agent is waiting for input or has finished, your phone gets an alert even if the app is closed (requires the Android app 0.12.0-beta.14 or later, with notifications allowed). Alerts are encrypted so only your phone can read them — not the relay, not Google.",
        vm1216l2:
          "The Devices page shows which phones receive alerts (bell icon), and “Send Test Alert” in each phone's menu checks it right away.",
        vm1216l3:
          "Fixed Web Access sometimes staying disconnected until you opened the app from the menu bar, and the web terminal now fits the window when you open a session.",
        vm1216l4:
          "“Open Terminal” is now part of “Open Workspace”, which also took over its shortcut.",
        va1214l1:
          "Get alerts even when the app is closed: when an agent on your Mac needs input or finishes, you're notified (requires the Mac app 0.12.0-beta.16 or later). Tapping one connects to that Mac and opens the session.",
        va1214l2: "While connected, the same alert no longer rings twice.",
        va1213l1:
          "Tapping an agent notification reconnects to the Mac that sent it and opens that terminal session directly. If the session has already ended, the app tells you.",
        va1213l2:
          "Notifications for the same session update in place instead of piling up, and Android 13 and later ask for notification permission the first time you open the terminal.",
        vm1215l1:
          "Use your Mac's terminal sessions from a web browser — turn on Settings > Web Access and approve each new browser on the Mac once. See which sessions need you, are working or are done at a glance, and type on phones with the same key toolbar as the app.",
        vm1215l2:
          "A new Mac workspace window: terminal tabs and splits per project and worktree, an editor and a Git panel, with the same sessions as the phone so you can continue on either side.",
        vm1215l3:
          "Stronger pairing: every connection now proves the phone was paired, using a token issued at pairing. After updating, pair your phone again once with the QR code (requires the Android app 0.12.0-beta.12 or later).",
        vm1215l4:
          "All settings now live on one Settings page in the main window — the menu bar opens it too — including options that were missing, such as updates, workspace fonts and terminal tab behavior.",
        va1212l1:
          "Terminal sessions are grouped by project and worktree like the Mac workspace, and sessions created or closed on the phone or the Mac show up on both right away.",
        va1212l2:
          "Each connection now proves to the Mac that this phone was paired, using a token issued at pairing. The Mac app 0.12.0-beta.15 requires this version; pair an already-paired phone again once.",
        va1212l3:
          "Fixed the “reset by runtime restart” notice that stayed on after the Mac runtime restarted.",
        v1211l1:
          "Screen-control connect and disconnect now slide horizontally, matching every other transition.",
        v1211l2:
          "The connecting indicator is now a thin top progress bar that no longer pushes the list down.",
        v1211l3:
          "Fixed the home app bar vanishing the instant a connection was established.",
        v1210l1:
          "Every screen change now has a direction-aware slide animation — settings, device list, terminal and file explorer share one consistent transition language.",
        v1210l2:
          "Connection status shows as a green ring on the connected device's icon instead of a banner, making the home screen lighter.",
        v1210l3:
          "Scrolling and transitions are smoother on 120Hz displays (the app now requests the panel's highest refresh rate).",
        v1210l4:
          "Fixed the home screen jittering or sliding vertically during terminal transitions.",
        v129l1:
          "Terminal jobs (ssh, dev servers, agent CLIs) keep running when you quit or update the Mac app.",
        v129l2:
          "If the terminal runtime restarts (e.g. after a reboot), BeamLink automatically re-runs the command each session started with, and agent sessions resume their conversations.",
        v129l3:
          "Fixed live terminal sessions being killed when a build from another path connected or the runtime answered slowly. Update the Mac host app only.",
        v8l1: 'New Terminal window on the Mac — pick up the sessions you started on your phone from the menu bar ("Open Terminal") or with ⌘T.',
        v8l2: "Fixed Private mode showing a black screen when you connected while the Mac's monitors were still waking from sleep. The virtual displays now match your monitors once they're all awake.",
        v8l3: "Windows now return to exactly where they were when Private mode ends. Only the Mac host app needs this update.",
        v7l1: "Fixed terminal connections failing with RUNTIME_START_FAILED on a freshly installed Mac — the host looked for its bundled terminal runtime in the wrong place.",
        v7l2: "Terminal now works out of the box on any Mac, no build environment required.",
        v7l3: "Terminal startup failures now surface their real cause for easier diagnosis. Only the Mac host app needs this update.",
        v6l1: 'Fixed terminal session creation failing with "session creation failed: channel closed" — the Mac terminal runtime could outlive its dead internal server and stop answering.',
        v6l2: "The runtime now detects that state and restarts itself; open sessions are restored automatically.",
        v6l3: "Only the Mac host app needs this update — the Android app is unchanged.",
        v5l1: "Fixed a signing issue that prevented the app from launching on macOS 26 — installs now work on every path (DMG and Homebrew).",
        v5l2: "Homebrew support: <code>brew tap wjchoi87/beamlink &amp;&amp; brew install --cask beamlink</code> — installs with no Gatekeeper warning.",
        v5l3: "Signatures are now stable across updates, so Screen Recording and Accessibility permissions survive upgrading.",
        v4l1: "Major connection stability improvements — fixed input deadlocks from repeated connect/disconnect cycles and screen reconnection dropouts; superseded zombie connections are torn down immediately.",
        v4l2: "Terminal special-key regression fixed — Ctrl+C and Shift combos typed right after entering a session are no longer dropped and are replayed automatically once the controller recovers.",
        v4l3: "Long-press the toolbar modifier keys (⌃ ⌥ ⇧ ⌘) to hold them — amber coloring distinguishes holds from momentary latches; tap again to release.",
        v4l4: "Home/End now move the actual input cursor to the start/end of the line (compatible with default macOS zsh).",
        v4l5: "Removed duplicated tabs in the import sheet; the keyboard now dismisses when you leave a session with back navigation.",
        v3l1: "The bottom toolbar is now truly customizable — keep the default keys and place single characters or special keys (ESC, Enter, Delete, arrows, F1–F12) on any of up to 5 rows, with ⇧ ⌥ ⌃ ⌘ modifiers.",
        v3l2: "OPT and CMD modifier keys join the first row of the terminal key bar.",
        v3l3: "Import now opens muxy workspaces and AI coding sessions (claude, codex, opencode, xal) right where you left them — and auto-groups the terminals by the tab you opened them from.",
        v3l4: "muxy screen mirroring — view and type into the tab you are working in on Muxy, straight from your phone (enable Settings → Mobile in Muxy and approve the device once).",
        v3l5: "The mirrored screen keeps the same bottom terminal toolbar.",
        v3l6: "Hidden-files toggle now works in both the screen-link and terminal file explorers. Symbol keys (~ | : / _) are fixed on the Mac host.",
        v2l1: "File explorer: copy the full paths of selected items in one tap from the bottom toolbar.",
        v2l2: "Group terminal sessions together — create, assign, collapse, rename, and delete groups. Long-press a session to assign it to a group.",
        v2l3: "The terminal + button now starts a shell session with a single tap.",
        v2l4: "Moving to another screen (terminal tool sheets, file explorer) with the keyboard open now closes it automatically.",
        v2l5: "Terminal scrolling improved: TUIs scroll smoothly line by line, and touch scrolling follows your finger 1:1.",
        v2l6: "Stability: session restore sync after a Mac restart, download cancellation propagation.",
        v2l7: "Terminal sessions now keep running in the background — even if you quit the BeamLink app or the Mac host reconnects, your open sessions stay alive so you can pick up where you left off.",
        v1l1: "Introducing the Terminal Workspace — start shell, OpenCode, Claude Code, or Codex sessions from one list.",
        v1l2: "Files, Worktrees, and Git tool sheets inside the terminal, scoped to the terminal's working folder.",
        v1l3: "Session rename and close, host-routed scrollback, and an extra-keys toolbar (ESC/TAB/arrows).",
        v1l4: "Better terminal input, including a Hangul composing indicator.",
        v11l1:
          "File explorer stability: large folder listings and system-path protection.",
        v11l2: "The default port is now 8484.",
        v11l3: "Consolidated settings screen and number-format fixes.",
        v11l4:
          "Korean/English localization in the app (follows the system language).",
        v9l1: "First public beta — pair with a QR code and see and control your Mac from your phone.",
      },
    },
  };

  const getPage = () =>
    document.documentElement.getAttribute("data-page") || "download";

  const detectLang = () => {
    let stored = null;
    try {
      stored = localStorage.getItem(LANG_KEY);
    } catch (e) {}
    if (stored === "ko" || stored === "en") return stored;
    return navigator.language &&
      navigator.language.toLowerCase().indexOf("ko") === 0
      ? "ko"
      : "en";
  };

  const apply = (lang) => {
    const page = getPage();
    const strings = STRINGS[page]?.[lang] ?? {};
    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-lang", lang);
    const nodes = document.querySelectorAll("[data-i18n]");
    for (let i = 0; i < nodes.length; i++) {
      const key = nodes[i].getAttribute("data-i18n");
      if (!strings[key]) continue;
      nodes[i].innerHTML = strings[key]; // step 라벨 등에서 <code>/<strong> 허용
    }
    const toggle = document.querySelector("[data-lang-toggle]");
    if (toggle) toggle.textContent = lang === "ko" ? "EN" : "KR";
    applyInline(lang);
  };

  // 두 언어 문구를 속성에 가진 요소(메뉴·푸터 등). 문구는 src/layout.ts 가 넣는다.
  const applyInline = (lang) => {
    for (const el of document.querySelectorAll(`[data-${lang}]`)) {
      el.textContent = el.getAttribute(`data-${lang}`);
    }
    for (const el of document.querySelectorAll(`[data-aria-${lang}]`)) {
      el.setAttribute("aria-label", el.getAttribute(`data-aria-${lang}`));
    }
  };

  const initToggle = () => {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lang-toggle]");
      if (!btn) return;
      const current =
        document.documentElement.getAttribute("data-lang") === "ko"
          ? "ko"
          : "en";
      const next = current === "ko" ? "en" : "ko";
      try {
        localStorage.setItem(LANG_KEY, next);
      } catch (e) {}
      apply(next);
    });
  };

  document.addEventListener("DOMContentLoaded", () => {
    apply(detectLang());
    initToggle();
  });
})();
