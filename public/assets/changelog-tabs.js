/*
 * 변경 내역 Mac / Android 탭
 *
 * 변경 전 정책 - Mac 과 Android 항목이 날짜순 한 목록에 섞여 있었다.
 * 변경 후 정책 - 제목이 "(Android)" 로 끝나는 항목은 Android 탭, 나머지는 Mac 탭에 보인다.
 *   기본은 Mac, 주소 끝 #android 면 Android 탭으로 연다. Android 탭에서는 제목의 "(Android)" 를 뺀다.
 * 변경 이유 - 플랫폼별로 업데이트를 따로 보기 쉽게 한다.
 * 영향 범위 - changelog 페이지의 보이기만. 스크립트가 없으면 지금처럼 전부 보인다.
 */
(() => {
  const tabs = Array.from(document.querySelectorAll("[data-changelog-tab]"));
  const entries = Array.from(document.querySelectorAll(".changelog-entry"));
  if (tabs.length === 0 || entries.length === 0) return;

  const ANDROID_SUFFIX = /\s*\(Android\)\s*$/;
  for (const entry of entries) {
    const title = entry.querySelector(".changelog-title");
    const android = !!title && ANDROID_SUFFIX.test(title.textContent || "");
    entry.dataset.platform = android ? "android" : "mac";
    if (android && title)
      title.textContent = (title.textContent || "").replace(ANDROID_SUFFIX, "");
  }

  const select = (platform, updateHash) => {
    for (const tab of tabs) {
      const on = tab.dataset.changelogTab === platform;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
    }
    for (const entry of entries) {
      entry.hidden = entry.dataset.platform !== platform;
    }
    if (updateHash) {
      history.replaceState(
        null,
        "",
        platform === "android"
          ? "#android"
          : location.pathname + location.search,
      );
    }
  };

  const fromHash = () =>
    location.hash.toLowerCase() === "#android" ? "android" : "mac";

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => select(tab.dataset.changelogTab, true));
    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const next =
        tabs[
          (index + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) %
            tabs.length
        ];
      next.focus();
      select(next.dataset.changelogTab, true);
    });
  });
  window.addEventListener("hashchange", () => select(fromHash(), false));
  select(fromHash(), false);
})();
