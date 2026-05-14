from __future__ import annotations

import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def read(path: str) -> str:
    target = ROOT / path
    if not target.exists():
        raise AssertionError(f"Missing required file: {target}")
    return target.read_text(encoding="utf-8")


def assert_contains(text: str, needle: str, label: str) -> None:
    if needle not in text:
        raise AssertionError(f"Missing {label}: {needle}")


def main() -> int:
    package_json = json.loads(read("package.json"))
    index_html = read("index.html")
    app = read("src/App.tsx")
    main = read("src/main.tsx")
    css = read("src/index.css")
    tailwind = read("tailwind.config.ts")
    vite = read("vite.config.ts")
    workflow = read(".github/workflows/deploy-pages.yml")
    read("public/.nojekyll")

    for dependency in ("@vitejs/plugin-react", "vite", "typescript", "react", "react-dom", "gsap", "framer-motion", "hls.js", "react-router-dom", "tailwindcss-animate"):
        deps = package_json.get("dependencies", {}) | package_json.get("devDependencies", {})
        if dependency not in deps:
            raise AssertionError(f"Missing package dependency: {dependency}")

    for token in ("--bg: 0 0% 4%", "--surface: 0 0% 8%", "--text: 0 0% 96%", "--muted: 0 0% 53%", "--stroke: 0 0% 12%"):
        assert_contains(css, token, "motion design token")

    for phrase in (
        "Inter",
        "Instrument Serif",
        "font-body",
        "font-display",
        "accent-gradient",
        "@keyframes scroll-down",
        "@keyframes role-fade-in",
        "@keyframes gradient-shift",
    ):
        assert_contains(css + tailwind + index_html, phrase, "template styling")

    assert_contains(vite, 'base: "/quynhportfolio/"', "GitHub Pages base path")
    for phrase in (
        "actions/upload-pages-artifact@v3",
        "actions/deploy-pages@v4",
        "github-pages",
        "npm ci",
        "npm run build",
        "path: dist",
    ):
        assert_contains(workflow, phrase, "GitHub Pages deployment workflow")

    for phrase in (
        "LoadingScreen",
        "requestAnimationFrame",
        "Design",
        "Create",
        "Inspire",
        "Hls.isSupported",
        "Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8",
        "ScrollTrigger",
        "AnimatePresence",
        "BUILDING THE FUTURE",
    ):
        assert_contains(app, phrase, "motion template feature")

    for phrase in (
        "function AboutMe",
        'id="about"',
        "About me",
        "about-overlay-stack",
        "about-flip-card",
        "rotateY",
        "Ảnh đại diện",
        "002-648e487a8ff0.jpg",
        "003-c55361636d55.jpg",
    ):
        assert_contains(app, phrase, "about me overlay flip section")

    for phrase in (
        "Ngô Như Quỳnh",
        "Mị - Hoa Handmade",
        "Sản phẩm hoa kẽm nhung",
        "The Team - DA22QKDB",
        "QuynhhQuynhh04@gmail.com",
        "mailto:ngnam2k4@gmail.com",
        "FormData",
        "0343255801",
        "https://www.facebook.com/Mijhoahandmade?mibextid=kFxxJD",
    ):
        assert_contains(app, phrase, "original portfolio content")

    if app.count("assetUrl(") < 12:
        raise AssertionError("Expected motion portfolio to use at least 12 local image assets")

    assert_contains(main, "createRoot", "React entrypoint")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
