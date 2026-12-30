"""Wanted Sans 를 사이트용 두 파일로 나눈다. 문구를 많이 바꾼 뒤 다시 실행한다.

- WantedSans-Site.woff2: 지금 사이트에 나오는 글자. 모든 페이지가 먼저 받는다.
- WantedSans-Rest.woff2: 나머지 한글(KS X 1001). 위 파일에 없는 글자가 나올 때만 받는다.

사용법: uv run --with fonttools --with brotli python scripts/subset-font.py <WantedSansVariable.ttf>
원본 글꼴(SIL OFL 1.1)은 저장소에 넣지 않는다. 라이선스: public/fonts/OFL-WantedSans.txt
"""
import re
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
SOURCES = [
    *(ROOT / "src").glob("*.ts"),
    *(ROOT / "public").glob("*.html"),
    ROOT / "public" / "assets" / "i18n-static.js",
]


def ksx1001_hangul() -> set[str]:
    """EUC-KR 의 한글 영역(2,350자)."""
    return {
        bytes((hi, lo)).decode("euc-kr")
        for hi in range(0xB0, 0xC9)
        for lo in range(0xA1, 0xFF)
    }


def build(source: str, chars: set[str], name: str) -> None:
    font = TTFont(source)
    options = subset.Options(
        flavor="woff2",
        layout_features=["kern", "liga", "calt", "ccmp", "mark", "mkmk", "locl", "tnum"],
    )
    tool = subset.Subsetter(options)
    tool.populate(unicodes=[ord(c) for c in chars])
    tool.subset(font)
    # 굵기 범위는 글자를 추린 뒤에 줄인다. 먼저 줄이면 추릴 때 빠진 글리프를 찾다가 멈춘다.
    font = instancer.instantiateVariableFont(font, {"wght": (400, 700)})
    out = ROOT / "public" / "fonts" / name
    subset.save_font(font, str(out), options)
    print(f"{name}: {len(chars)}자, {out.stat().st_size // 1024}KB")


text = "".join(f.read_text() for f in SOURCES)
available = {chr(c) for c in TTFont(sys.argv[1]).getBestCmap()}
site = set(re.sub(r"\s", "", text)) | {chr(c) for c in range(0x20, 0x7F)}
site = (site | set("·—–’‘“”…→←⇧⌃⌥°©")) & available
rest = (ksx1001_hangul() & available) - site

build(sys.argv[1], site, "WantedSans-Site.woff2")
build(sys.argv[1], rest, "WantedSans-Rest.woff2")
(ROOT / "tests" / "font-glyphs.txt").write_text("".join(sorted(site | rest)) + "\n")
