import { type Point, REPO_URL, type Shot, type SiteContent } from "./content";
import { type Locale, type UiStrings, uiStrings } from "./i18n";
import {
  a,
  contentFor,
  esc,
  iconSvg,
  linkAttrs,
  renderFooter,
  renderSkipLink,
  renderTopbar,
} from "./layout";

/** 라이트·다크 화면을 함께 넣고 CSS가 지금 테마의 것만 보인다. 숨은 쪽은 lazy 라 내려받지 않는다. */
function img(shot: Shot, cls: string): string {
  const one = (theme: "light" | "dark", src: string) =>
    `<img class="${cls} only-${theme}" src="${esc(src)}" alt="${esc(shot.alt)}" width="${shot.width}" height="${shot.height}" loading="lazy" decoding="async" />`;
  return one("light", shot.image) + one("dark", shot.dark);
}

/** 스크린샷 위에 실제 녹화를 겹쳐 둔다. 재생은 film.ts 가 하고, 못 하면 스크린샷만 보인다. */
function film(shot: Shot, cls: string, s: UiStrings): string {
  if (!shot.film) return img(shot, cls);
  const phone = shot.height > shot.width ? " film-phone" : "";
  return `<div class="film${phone}" data-film>
      <div class="film-media">${img(shot, cls)}<video class="${cls}" data-light="${esc(shot.film.light)}" data-dark="${esc(shot.film.dark)}" width="${shot.width}" height="${shot.height}" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video></div>
      <button class="film-toggle" type="button" data-film-toggle data-label-play="${esc(s.filmPlay)}" data-label-pause="${esc(s.filmPause)}" hidden>${esc(s.filmPause)}</button>
    </div>`;
}

function sectionHead(title: string, lead: string, id: string): string {
  return `<header class="section-head">
      <h2 class="section-title" id="${id}">${esc(title)}</h2>
      <p class="section-lead">${esc(lead)}</p>
    </header>`;
}

function pointList(points: Point[], cls: string): string {
  const items = points
    .map(
      (p) =>
        `<li class="point"><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p></li>`,
    )
    .join("");
  return `<ul class="points ${cls}">${items}</ul>`;
}

/** 언어별 공식 배지의 원본 크기. 그림이 뜨기 전에 자리를 정확히 잡는 데 쓴다. */
const BADGE_SIZE: Record<string, string> = {
  "/assets/google-play-ko.png": 'width="646" height="192"',
  "/assets/google-play-en.png": 'width="564" height="168"',
};

function renderHero(c: SiteContent): string {
  const h = c.hero;
  const play = h.secondaryCta;
  const badge = `<a class="store-badge" href="${esc(play.href)}"${linkAttrs(play.href)}><img src="${esc(play.badge)}" alt="${esc(play.label)}" ${BADGE_SIZE[play.badge] ?? ""} /></a>`;
  return `<section class="hero" id="top" aria-labelledby="hero-title">
  <div class="wrap">
    <h1 class="hero-title" id="hero-title">${esc(h.title)}</h1>
    <p class="hero-lead">${esc(h.lead)}</p>
    <div class="hero-actions">${a(h.primaryCta, "btn btn-primary")}${badge}</div>
    <p class="hero-req"><span class="hero-trust">${esc(h.trust)}</span> · ${esc(h.requirements)}</p>
    <figure class="pair">
      ${img(h.mac, "shot")}
      ${img(h.phone, "shot shot-phone")}
      <figcaption>${esc(h.caption)}</figcaption>
    </figure>
  </div>
</section>`;
}

function renderFeatures(c: SiteContent, s: UiStrings): string {
  const f = c.features;
  return `<section class="features" id="features" aria-labelledby="features-title">
  <div class="wrap">
    ${sectionHead(f.title, f.lead, "features-title")}
    <div class="features-grid">
      ${film(f.phone, "shot shot-phone", s)}
      ${pointList(f.points, "points-2")}
    </div>
  </div>
</section>`;
}

function renderBrowser(c: SiteContent): string {
  const b = c.browser;
  return `<section class="browser" id="browser" aria-labelledby="browser-title">
  <div class="wrap browser-grid">
    ${sectionHead(b.title, b.lead, "browser-title")}
    ${img(b.shot, "shot")}
  </div>
</section>`;
}

function renderWorkspace(c: SiteContent, s: UiStrings): string {
  const w = c.workspace;
  const figures = w.figures
    .map(
      (f) =>
        `<figure class="figure" id="workspace-${esc(f.id)}">${img(f.shot, f.shot.height > f.shot.width ? "shot shot-phone" : "shot")}<figcaption><h3>${esc(f.title)}</h3><p>${esc(f.description)}</p></figcaption></figure>`,
    )
    .join("");
  return `<section class="workspace" id="workspace" aria-labelledby="workspace-title">
  <div class="wrap">
    ${sectionHead(w.title, w.lead, "workspace-title")}
    ${film(w.main, "shot", s)}
    <div class="figures">${figures}</div>
    ${pointList(w.points, "points-3")}
  </div>
</section>`;
}

function renderSecurity(c: SiteContent): string {
  const s = c.security;
  return `<section class="security" id="security" aria-labelledby="security-title">
  <div class="wrap">
    ${sectionHead(s.title, s.lead, "security-title")}
    ${pointList(s.points, "points-3")}
    <p class="section-note">${esc(s.note)}</p>
  </div>
</section>`;
}

function renderInstall(c: SiteContent, s: UiStrings): string {
  const ins = c.install;
  const steps = ins.steps
    .map(
      (st) => `<li><h3>${esc(st.title)}</h3><p>${esc(st.description)}</p></li>`,
    )
    .join("");
  const tabs = ins.tabs
    .map(
      (t, i) =>
        `<button class="term-tab" type="button" role="tab" id="tab-${esc(t.id)}" aria-controls="panel-${esc(t.id)}" aria-selected="${i === 0}"${i === 0 ? "" : ' tabindex="-1"'} data-install-tab="${esc(t.id)}">${esc(t.label)}</button>`,
    )
    .join("");
  const panels = ins.tabs
    .map((t, i) => {
      const prompt = t.plain
        ? ""
        : '<span class="term-prompt" aria-hidden="true">$ </span>';
      const lines = t.lines
        .map((l) => `<span class="term-line">${prompt}${esc(l)}</span>`)
        .join("\n");
      return `<div class="term-panel" role="tabpanel" id="panel-${esc(t.id)}" aria-labelledby="tab-${esc(t.id)}"${i === 0 ? "" : " hidden"}><pre class="term-code${t.plain ? " term-code-plain" : ""}"><code>${lines}</code></pre><button class="term-copy" type="button" data-copy="${esc(t.lines.join("\n"))}" data-copy-label="${esc(ins.copyLabel)}" data-copied-label="${esc(ins.copiedLabel)}">${iconSvg("copy", 14)}<span>${esc(ins.copyLabel)}</span></button></div>`;
    })
    .join("");
  return `<section class="install" id="install" aria-labelledby="install-title">
  <div class="wrap">
    ${sectionHead(ins.title, ins.lead, "install-title")}
    <div class="install-grid">
      <ol class="steps" id="how">${steps}</ol>
      <div>
        <div class="term">
          <div class="term-tabs" role="tablist" aria-label="${esc(s.installTabsAria)}">${tabs}</div>
          ${panels}
        </div>
        <p class="section-note">${esc(ins.note)} ${a(ins.link, "text-link")}</p>
      </div>
    </div>
  </div>
</section>`;
}

/** 저장소를 공개하기 전에는 구역 전체를 내보내지 않는다. */
function renderOpenSource(c: SiteContent): string {
  if (!REPO_URL) return "";
  const o = c.openSource;
  const updates = o.updates
    .map(
      (u) =>
        `<li><span>${esc(u.date)}</span><strong>${esc(u.version)}</strong><p>${esc(u.text)}</p></li>`,
    )
    .join("");
  return `<section class="open-source" id="open-source" aria-labelledby="open-source-title">
  <div class="wrap">
    ${sectionHead(o.title, o.lead, "open-source-title")}
    <p>${a({ label: `${o.viewLabel} · ${o.repoName} · ${o.license}`, href: REPO_URL }, "btn btn-secondary")}</p>
    <h3 class="updates-title">${esc(o.updatesTitle)}</h3>
    <ul class="updates">${updates}</ul>
  </div>
</section>`;
}

function renderFaq(c: SiteContent): string {
  const items = c.faq.items
    .map(
      (item) => `<details class="faq-item">
        <summary><span>${esc(item.question)}</span>${iconSvg("plus", 18)}</summary>
        <p>${esc(item.answer)}${item.link ? ` ${a(item.link, "text-link")}` : ""}</p>
      </details>`,
    )
    .join("");
  return `<section class="faq" id="faq" aria-labelledby="faq-title">
  <div class="wrap faq-grid">
    <h2 class="section-title" id="faq-title">${esc(c.faq.title)}</h2>
    <div class="faq-list">${items}</div>
  </div>
</section>`;
}

export function renderAppHtml(lang: Locale = "ko"): string {
  const c = contentFor(lang);
  return [
    renderSkipLink({ lang }),
    renderTopbar({ lang, current: "/" }),
    '<main id="main">',
    renderHero(c),
    renderFeatures(c, uiStrings[lang]),
    renderBrowser(c),
    renderWorkspace(c, uiStrings[lang]),
    renderSecurity(c),
    renderInstall(c, uiStrings[lang]),
    renderOpenSource(c),
    renderFaq(c),
    "</main>",
    renderFooter({ lang }),
  ].join("\n");
}
