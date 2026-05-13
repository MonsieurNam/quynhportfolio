from __future__ import annotations

from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "index.html"
CSS = ROOT / "styles.css"
JS = ROOT / "script.js"


def assert_contains(text: str, needle: str, label: str) -> None:
    if needle not in text:
        raise AssertionError(f"Missing {label}: {needle}")


def main() -> int:
    for path in (INDEX, CSS, JS):
        if not path.exists():
            raise AssertionError(f"Missing required file: {path}")

    html = INDEX.read_text(encoding="utf-8")
    css = CSS.read_text(encoding="utf-8")
    js = JS.read_text(encoding="utf-8")

    for token in ("#09090B", "#FAFAFA", "#8B5CF6", "#F43F5E"):
        assert_contains(css, token, "Dramatic color token")

    for font in ("Outfit", "JetBrains Mono"):
        assert_contains(html + css, font, "required typography")

    for section_id in (
        "home",
        "about",
        "goals",
        "roadmap",
        "experience",
        "activities",
        "achievements",
        "contact",
    ):
        assert_contains(html, f'id="{section_id}"', f"section #{section_id}")

    for phrase in (
        "Ngô Như Quỳnh",
        "Content Marketing Portfolio",
        "Marketing is the creative use of truth",
        "Content Marketing",
        "Đại học Trà Vinh",
        "ngnam2k4@gmail.com",
        "form-status",
        "https://formsubmit.co/ajax/ngnam2k4@gmail.com",
        "sites.google.com/view/nhqunh112222068",
        "https://www.facebook.com/Mijhoahandmade?mibextid=kFxxJD",
        "Sản phẩm hoa kẽm nhung",
        "tiêu dùng bền vững",
        "hoa kẽm hồng",
        "award-first-prize.svg",
        "The Team - DA22QKDB",
        "z7823005844665_d8ab2691cd12736a0a175171d5db1590.jpg",
        "z7823005826627_e3af6cedf1d66b312866c51124e222f1.jpg",
        "z7823005840018_d39b8832d7986b6cc4f7d9779127257a.jpg",
        "Logo Trường Đại học Trà Vinh",
    ):
        assert_contains(html, phrase, "portfolio content")

    for stale_image in (
        "003-27d7582dfc70.jpg",
        "002-dd81b6aec1eb.jpg",
        "004-49d2b89a4d31.jpg",
        "005-2ea9571a07aa.jpg",
    ):
        if stale_image in html:
            raise AssertionError(f"Stale symbolic image still referenced: {stale_image}")

    if html.count("<img ") < 16:
        raise AssertionError("Expected at least 16 local image references")
    assert_contains(html, "assets/images/", "local image assets")
    assert_contains(css, ":focus-visible", "keyboard focus style")
    assert_contains(css, "@keyframes", "CSS animation")
    assert_contains(css, "animation:", "animated effects")
    assert_contains(js, "IntersectionObserver", "scroll interaction")
    assert_contains(js, "fetch(contactForm.action", "contact form submit handler")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
