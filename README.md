# BeamLink Consumer Homepage

BeamLink 소비자용 소개 사이트. Vite 정적 빌드로 동작한다.

## Stack

- Bun
- Vite
- TypeScript (strict)
- Playwright browser QA

## Run

```bash
bun install
bun run dev
```

- Dev: `http://127.0.0.1:4177`
- Preview: `http://127.0.0.1:4187`
- 다른 기기에서는 이 컴퓨터의 IP나 Tailscale 이름(`*.ts.net`)으로 연다.

## Check

```bash
bun test
bun run typecheck
bun run build
bun run check
```

## Browser QA

```bash
bun run qa:homepage -- --serve dev --base-url http://127.0.0.1:4177 --evidence-dir /tmp/homepage-qa --browser-channel chrome
```

> `qa-homepage.ts`는 아직 옛 히어로 구조(`.hero-device-flow`, `.showcase-frame`)를 찾아서 지금 페이지에서는 실패한다.

## 디자인

- 홈과 별도 페이지(`public/*.html`)는 `public/assets/site.css` 하나를 같이 쓴다. 홈의 구역 배치만
  `src/styles.css`에 있다.
- 무채색 바탕 하나에 파랑은 본문 링크와 포커스에만 쓴다. 제목은 52px 이하, 굵기는 600 이하.
  그라데이션·그림자·빛 효과는 쓰지 않는다(`tests/e2e-homepage.test.ts`가 지킨다).
- 상단 메뉴와 푸터는 `src/layout.ts`가 만든다. 메뉴나 푸터를 바꾸면 별도 페이지에도 넣는다.

```bash
bun run sync-pages
```

## 화면 사진

`public/assets/shots/*.webp`와 `public/assets/og.jpg`는 실제 앱으로 찍은 화면이다.
창만 잘라 내거나 크기를 줄일 뿐 내용은 고치지 않는다.
그린 목업이나 데모용 가짜 앱은 쓰지 않고, 실제 저장소로 작업하는 화면을 찍는다. 이름, 홈 경로,
주소가 보이는 화면은 쓰지 않는다. 가로 사진은 2240px, 폰 사진은 720x1600이다.

모든 화면은 라이트(`이름.webp`)와 다크(`이름-dark.webp`)를 같은 장면으로 찍는다. 홈페이지 테마에 맞는
쪽만 보이고 나머지는 내려받지 않는다.

## 영상

`public/assets/film/`에는 자막·효과·소리 없는 실제 화면 녹화 2개가 라이트·다크로 있다. 두 파일은 길이가
같아서(15초) 테마를 바꾸면 같은 시점부터 이어진다. 녹화가 먼저 끝난 만큼은 마지막 화면이 멈춰 있다.
화면에 들어올 때만 재생하고(`src/film.ts`), 동작 줄이기를 켰거나 스크립트가 없으면 스크린샷이 보인다.

Cloudflare 정적 자산은 부분 요청을 무시해서 Safari가 영상을 재생하지 못한다. `workers/site/site-worker.ts`가
이 폴더의 요청에만 206으로 답하므로, 영상은 반드시 이 폴더에 둔다.

## 글꼴

Wanted Sans를 두 파일로 나눠 쓴다. `WantedSans-Site`는 지금 사이트에 나오는 글자,
`WantedSans-Rest`는 나머지 한글이고 필요할 때만 내려받는다. 두 파일에 없는 글자가 들어가면
`tests/font.test.ts`가 실패한다. 문구를 많이 바꿨으면 원본 글꼴로 다시 만든다.

```bash
uv run --with fonttools --with brotli python scripts/subset-font.py <WantedSansVariable.ttf>
```

## Cloudflare 배포

사이트는 Cloudflare Workers의 정적 자산으로 올리고, DMG는 R2에 두고 별도 Worker가 `/download/*`로 내보낸다.

### 구조

- `wrangler.toml` → 사이트 Worker(`dist/`를 그대로 서빙, 영상만 `workers/site/site-worker.ts`를 거친다)
- `scripts/download-worker.ts` → `/download/*` Worker(R2에서 DMG 반환). 설정은 `scripts/deploy.sh`가 배포할 때 만든다
- `workers/push/` → 폰 알림 중계 Worker(`/push/*`). 비밀값은 `wrangler secret`으로만 넣고 저장소에 두지 않는다
- DMG는 Mac 앱 저장소의 `make dmg`로 생성한다. `deploy.sh`는 Mac 앱 저장소가 옆 폴더 `../MacApp`에 있다고 본다

### 배포 절차

```bash
# 0) 최초 1회: Cloudflare 로그인 (브라우저 OAuth)
npx wrangler login

# 1) MacApp에서 배포용 DMG 생성 (build/BeamLink-<VERSION>.dmg + appcast.xml)
cd ../MacApp && make dmg

# 2) 홈페이지 + DMG 배포
cd ../Homepage && scripts/deploy.sh
```

`scripts/deploy.sh`가 자동으로:
1. `bun run build`로 정적 사이트 빌드
2. `wrangler deploy`로 사이트 Worker 배포
3. `wrangler r2 object put`로 DMG를 R2 `downloads/`에 업로드
4. 다운로드 Worker 배포와 `/download/*` 경로 연결
5. IndexNow로 검색엔진에 알림

폰 알림 중계는 따로 배포한다: `npx wrangler deploy -c workers/push/wrangler.jsonc`

### 환경변수

- `R2_BUCKET` — R2 버킷명 (기본 `beamlink-downloads`)
- `DOWNLOAD_WORKER` — 다운로드 Worker 이름 (기본 `beamlink-downloads`)
- `BEAMLINK_DOMAIN` — 도메인 (기본 `getbeamlink.com`)

## 라이선스

코드는 Apache-2.0([`LICENSE`](LICENSE)). Wanted Sans 글꼴은 SIL OFL 1.1
([`public/fonts/OFL-WantedSans.txt`](public/fonts/OFL-WantedSans.txt)).
