#!/usr/bin/env python3
"""Generate local CSS/JSON tokens, or test the contrast of two opaque sRGB colors.

Use --action for primary controls, --on-action for their text. Raw swatches,
decorative --border and screenshots with gradients need separate checks.
"""
import argparse
import json
import math
import re
import sys
from pathlib import Path

TYPE = {
    "grotesk": 'Inter, "Helvetica Neue", Arial',
    "humanist": '"Segoe UI", "Gill Sans", system-ui',
    "geometric": '"DM Sans", Avenir, "Century Gothic"',
    "serif": 'Georgia, "Times New Roman"',
    "mono": 'ui-monospace, "SFMono-Regular", Consolas',
    "rounded": 'ui-rounded, "Avenir Next", "Trebuchet MS"',
}
MOTION = {
    "none": (0, 0, 0, "linear"),
    "subtle": (100, 160, 220, "ease-out"),
    "snappy": (80, 150, 240, "cubic-bezier(.2,.8,.2,1)"),
    "gentle": (120, 240, 360, "cubic-bezier(.2,0,0,1)"),
    "elastic": (120, 260, 440, "cubic-bezier(.24,1.36,.48,1)"),
    "cinematic": (140, 320, 560, "ease-in-out"),
}
DENSITY = {"compact": (8, 12, 24), "balanced": (12, 16, 32), "spacious": (16, 24, 48)}
STOPS = dict(zip((50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950),
                 (.98, .94, .88, .81, .73, .64, .55, .46, .37, .28, .19)))


def linear_rgb(color):
    if not isinstance(color, str) or not re.fullmatch(r"#[0-9a-fA-F]{6}", color):
        raise ValueError("expected an opaque six-digit sRGB hex color, e.g. #14634F")
    def linear(c):
        return c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4
    return tuple(linear(int(color[n:n + 2], 16) / 255) for n in (1, 3, 5))


def contrast(a, b):
    def lum(color):
        r, g, blue = linear_rgb(color)
        return .2126 * r + .7152 * g + .0722 * blue
    low, high = sorted((lum(a), lum(b)))
    return (high + .05) / (low + .05)


def oklch(color):
    # OKLab matrices, https://bottosson.github.io/posts/oklab/
    r, g, b = linear_rgb(color)
    l = (.4122214708*r + .5363325363*g + .0514459929*b) ** (1/3)
    m = (.2119034982*r + .6806995451*g + .1073969566*b) ** (1/3)
    s = (.0883024619*r + .2817188376*g + .6299787005*b) ** (1/3)
    light = .2104542553*l + .793617785*m - .0040720468*s
    x = 1.9779984951*l - 2.428592205*m + .4505937099*s
    y = .0259040371*l + .7827717662*m - .808675766*s
    return light, math.hypot(x, y), math.atan2(y, x)


def swatch(light, chroma, hue):
    """Hold OKLCH hue and lightness. Reduce chroma until all channels are in gamut."""
    def rgb(c):
        a, b = c * math.cos(hue), c * math.sin(hue)
        l = (light + .3963377774*a + .2158037573*b)**3
        m = (light - .1055613458*a - .0638541728*b)**3
        s = (light - .0894841775*a - 1.291485548*b)**3
        return (4.0767416621*l - 3.3077115913*m + .2309699292*s,
                -1.2684380046*l + 2.6097574011*m - .3413193965*s,
                -.0041960863*l - .7034186147*m + 1.707614701*s)

    def encode(v):
        t = 12.92*v if v <= .0031308 else 1.055*v**(1/2.4) - .055
        return round(255 * max(0, min(1, t)))

    lo, hi = 0.0, chroma
    for i in range(18):
        candidate = hi if i == 0 else (lo + hi) / 2
        if all(-1e-7 <= v <= 1.0000001 for v in rgb(candidate)):
            lo = candidate
            if i == 0:
                break
        else:
            hi = candidate
    return "#" + "".join(f"{encode(v):02X}" for v in rgb(lo))


def palette(seed, dark):
    light, chroma, hue = oklch(seed)
    def neutral(l, c=.011):
        return swatch(l, min(c, chroma / 6), hue)
    colors = {
        "canvas": neutral(.165 if dark else .98),
        "surface": neutral(.225 if dark else 1, 0 if not dark else .013),
        "ink": neutral(.965 if dark else .22),
        "muted": neutral(.765 if dark else .49, .023),
        "border": neutral(.34 if dark else .9),
        "control-border": neutral(.655 if dark else .59),
        "on-action": "#101116" if dark else "#FFFFFF",
        "success": "#6EE7B7" if dark else "#08714B",
        "warning": "#F9C766" if dark else "#884500",
        "danger": "#FF9CAE" if dark else "#B52642",
    }
    surfaces = (colors["canvas"], colors["surface"])
    direction = 1 if dark else -1
    # Leave room for two visible state shifts. Validate after rounding to sRGB.
    start = min(.83, max(.72, light)) if dark else min(.56, max(.32, light))
    for step in range(20):
        level = start + direction * step * .01
        fill = swatch(level, chroma, hue)
        if min(contrast(fill, x) for x in (*surfaces, colors["on-action"])) >= 4.5:
            break
    colors.update({
        "action": fill, "focus": fill,
        "action-hover": swatch(level + .045*direction, chroma, hue),
        "action-pressed": swatch(level + .085*direction, chroma, hue),
        "shadow": "0 4px 16px rgb(0 0 0 / 26%)" if dark else "0 4px 16px rgb(0 0 0 / 8%)",
    })
    for role in ("ink", "muted", "success", "warning", "danger", "action", "focus",
                 "control-border", "action-hover", "action-pressed"):
        minimum = 3 if role in ("control-border", "focus") else 4.5
        if any(contrast(colors[role], bg) < minimum for bg in surfaces):
            raise ValueError(f"contrast check failed for {role}")
    for role in ("action", "action-hover", "action-pressed"):
        if contrast(colors[role], colors["on-action"]) < 4.5:
            raise ValueError(f"contrast check failed for on-action over {role}")
    return colors


def generate(spec):
    if not isinstance(spec, dict):
        raise ValueError("spec must be a JSON object")
    for field, options in (("type", TYPE), ("density", DENSITY), ("motion", MOTION)):
        if not isinstance(spec.get(field), str) or spec[field] not in options:
            raise ValueError(f"{field} must be one of {', '.join(options)}")
    radius = spec.get("radius")
    if type(radius) is not int or not 0 <= radius <= 32:
        raise ValueError("radius must be an integer from 0 through 32")
    seed = spec.get("accent")
    _, chroma, hue = oklch(seed)
    fast, normal, slow, ease = MOTION[spec["motion"]]
    gap, inset, section = DENSITY[spec["density"]]
    face = TYPE[spec["type"]]
    thai = '"Noto Sans Thai", "Leelawadee UI", Tahoma, sans-serif'
    if spec["type"] == "serif":
        display = face + ', "Noto Serif Thai", serif'
    elif spec["type"] == "mono":
        display = face + ', "Noto Sans Thai", monospace'
    else:
        display = face + ", " + thai
    body = display if spec["type"] not in ("mono", "serif") else TYPE["humanist"] + ", " + thai
    core = {
        "accent-seed": seed.upper(),
        **{f"accent-{k}": swatch(l, chroma, hue) for k, l in STOPS.items()},
        "font-body": body, "font-display": display,
        "text-label": ".875rem", "text-body": "1rem", "text-title": "1.5rem",
        "text-display": "clamp(2rem, 1.5rem + 2.5vw, 4rem)", "line-body": "1.6",
        **{f"space-{v}": f"{v/16:g}rem" for v in (4, 8, 12, 16, 24, 32, 48, 64)},
        "gap": f"var(--space-{gap})", "inset": f"var(--space-{inset})",
        "section-gap": f"var(--space-{section})",
        "radius": f"{radius}px", "radius-inner": f"{max(0, radius-4)}px",
        "duration-fast": f"{fast}ms", "duration-normal": f"{normal}ms",
        "duration-slow": f"{slow}ms", "ease": ease,
    }
    return {"core": core, "light": palette(seed, False), "dark": palette(seed, True),
            "reduced": {f"duration-{k}": "0ms" for k in ("fast", "normal", "slow")}}


def css(data):
    def rule(selector, values):
        fields = [f"  --{k}: {v};" for k, v in values.items()]
        return "\n".join([selector + " {", *fields, "}"])
    return "\n".join([
        rule(":root", data["core"]),
        rule(':root, [data-theme="light"]', data["light"]),
        rule('[data-theme="dark"]', data["dark"]),
        "@media (prefers-color-scheme: dark) {",
        rule(':root:not([data-theme]), [data-theme="auto"]', data["dark"]), "}",
        "@media (prefers-reduced-motion: reduce) {",
        rule(":root", data["reduced"]), "}",
    ])


def main(argv):
    checking = argv[:1] == ["contrast"]
    parser = argparse.ArgumentParser(
        prog="tokens.py contrast" if checking else "tokens.py",
        description=__doc__,
        epilog="Run tokens.py design.json --format css or tokens.py contrast '#FFFFFF' '#14634F'")
    if checking:
        parser.add_argument("foreground")
        parser.add_argument("background")
        parser.add_argument("--minimum", type=float, default=4.5)
    else:
        parser.add_argument("spec", type=Path)
        parser.add_argument("--format", choices=["css", "json"], default="css")
    args = parser.parse_args(argv[1:] if checking else argv)
    try:
        if checking:
            if not 1 <= args.minimum <= 21:
                raise ValueError("minimum must be between 1 and 21")
            ratio = contrast(args.foreground, args.background)
            passed = ratio >= args.minimum
            print(f"{'PASS' if passed else 'FAIL'} {ratio:.5f}:1 (minimum {args.minimum:g}:1)")
            return int(not passed)
        data = generate(json.loads(args.spec.read_text(encoding="utf-8-sig")))
        print(css(data) if args.format == "css" else json.dumps(data, indent=2))
        return 0
    except (OSError, ValueError, RecursionError) as exc:
        parser.error(str(exc))


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
