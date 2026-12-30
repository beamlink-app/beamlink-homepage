/**
 * 실제 화면 녹화 재생. 평소에는 스크린샷이 보이고, 화면에 들어오면 그 위에서 녹화가 돈다.
 * 테마를 바꾸면 같은 시점부터 다른 버전으로 잇는다. 라이트·다크 파일은 길이가 같다.
 */
type Theme = "light" | "dark";

const boxes = (): HTMLElement[] =>
  Array.from(document.querySelectorAll<HTMLElement>("[data-film]"));

const inView = new WeakSet<HTMLElement>();
let observer: IntersectionObserver | null = null;

function update(box: HTMLElement, theme: Theme): void {
  const video = box.querySelector("video");
  const button = box.querySelector<HTMLButtonElement>("[data-film-toggle]");
  if (!video || !button) return;

  const stopped = box.hasAttribute("data-stopped");
  button.hidden = false;
  button.textContent =
    (stopped ? button.dataset.labelPlay : button.dataset.labelPause) ?? "";

  if (stopped || !inView.has(box)) {
    video.pause();
    // 멈춘 사이 테마가 바뀌었으면 녹화를 내려 새 테마의 스크린샷을 보인다.
    if (video.dataset.theme !== theme) video.removeAttribute("data-on");
    return;
  }

  if (video.dataset.theme !== theme) {
    const at = video.currentTime;
    video.removeAttribute("data-on");
    video.dataset.theme = theme;
    video.src = video.dataset[theme] ?? "";
    if (at > 0) {
      video.addEventListener(
        "loadedmetadata",
        () => {
          video.currentTime = at;
        },
        { once: true },
      );
    }
  }
  video.play().catch(() => {
    // 자동 재생이 막히면 스크린샷이 그대로 보인다.
  });
}

/** 화면을 그린 뒤마다 부른다(언어를 바꾸면 요소가 새로 생긴다). */
export function initFilms(theme: () => Theme): void {
  observer?.disconnect();
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const box = entry.target as HTMLElement;
        if (entry.isIntersecting) inView.add(box);
        else inView.delete(box);
        update(box, theme());
      }
    },
    { threshold: 0.3 },
  );
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  for (const box of boxes()) {
    box.toggleAttribute("data-stopped", calm);
    const video = box.querySelector("video");
    if (video) {
      video.muted = true;
      video.addEventListener("playing", () =>
        video.setAttribute("data-on", ""),
      );
    }
    observer.observe(box);
  }
}

export function syncFilms(theme: Theme): void {
  for (const box of boxes()) update(box, theme);
}

export function toggleFilm(button: Element, theme: Theme): void {
  const box = button.closest<HTMLElement>("[data-film]");
  if (!box) return;
  box.toggleAttribute("data-stopped");
  update(box, theme);
}
