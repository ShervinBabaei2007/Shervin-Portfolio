"""Manim scenes for the Traceback and SignalDesk promo videos.

Each scene reads VIDEO_SCENE_SECONDS from the environment and stretches its
waits to fill that duration, so the animation matches the voiceover line.
"""
from __future__ import annotations

import math
import os

import numpy as np
from manim import *  # noqa: F403

FONT = "Inter"
MONO = "DejaVu Sans Mono"

TB_BG = "#1a1423"
TB_PANEL = "#2a1f31"
TB_CODE = "#14121a"
TB_CREAM = "#f1e6da"
TB_MUTED = "#a893a3"
TB_CORAL = "#f26b4f"
TB_TEAL = "#6fd3c0"
TB_LINE = "#3a2b42"

SD_YELLOW = "#f7c268"
SD_CREAM = "#fffaec"
SD_NAVY = "#1a2350"
SD_CARD = "#232c5c"
SD_BLUE = "#3552d4"
SD_ORANGE = "#e8673f"
SD_GREEN = "#1c9a5a"
SD_MUTED = "#aab2cc"
SD_LINE = "#34407a"


def total_seconds(default: float = 8.0) -> float:
    try:
        return max(1.0, float(os.environ.get("VIDEO_SCENE_SECONDS", default)))
    except ValueError:
        return default


class Timeline:
    """Tracks scene time so each scene fills its narration length."""

    def __init__(self, scene: Scene, total: float):
        self.scene = scene
        self.total = max(1.0, float(total))
        self.t = 0.0

    def left(self) -> float:
        return max(0.0, self.total - self.t)

    def play(self, *anims, run_time: float = 1.0, **kwargs):
        anims = tuple(a for a in anims if a is not None)
        if not anims or self.left() <= 0.02:
            return
        rt = max(0.05, min(float(run_time), self.left()))
        self.scene.play(*anims, run_time=rt, **kwargs)
        self.t += rt

    def wait(self, seconds: float):
        seconds = min(max(0.0, float(seconds)), self.left())
        if seconds > 0.02:
            self.scene.wait(seconds)
            self.t += seconds

    def until(self, at: float):
        self.wait(at - self.t)

    def hold(self):
        self.wait(self.left())


def T(txt: str, size: float = 24, color: str = WHITE, weight: str = NORMAL, font: str = FONT, **kwargs):
    return Text(txt, font=font, font_size=size, color=color, weight=weight, **kwargs)


def pill(txt: str, fg: str, bg: str, size: float = 16, pad_x: float = 0.22, pad_y: float = 0.11):
    label = T(txt, size=size, color=fg, weight=BOLD)
    box = RoundedRectangle(
        width=label.width + 2 * pad_x,
        height=label.height + 2 * pad_y,
        corner_radius=0.2,
        fill_color=bg,
        fill_opacity=1,
        stroke_width=0,
    )
    label.move_to(box)
    return VGroup(box, label)


def panel(width: float, height: float, fill: str, stroke: str | None = None, radius: float = 0.16, stroke_width: float = 1.5):
    return RoundedRectangle(
        width=width,
        height=height,
        corner_radius=radius,
        fill_color=fill,
        fill_opacity=1,
        stroke_color=stroke or fill,
        stroke_width=stroke_width,
    )


def arrow(start, end, color: str, width: float = 4.0):
    return Arrow(
        start,
        end,
        buff=0.05,
        color=color,
        stroke_width=width,
        max_tip_length_to_length_ratio=0.35,
    )


def icon_badge(icon, bg: str, ring: str | None = None, r: float = 0.32):
    circle = Circle(radius=r, fill_color=bg, fill_opacity=1, stroke_color=ring or bg, stroke_width=1.5)
    inner = icon.copy()
    factor = min(r * 1.18 / max(inner.width, 1e-3), r * 1.18 / max(inner.height, 1e-3))
    inner.scale(factor).move_to(circle)
    return VGroup(circle, inner)


def check_badge(fg: str, bg: str, r: float = 0.17):
    circle = Circle(radius=r, fill_color=bg, fill_opacity=1, stroke_width=0)
    check = VGroup(
        Line([-0.42 * r, 0.0, 0], [-0.1 * r, -0.34 * r, 0]),
        Line([-0.1 * r, -0.34 * r, 0], [0.46 * r, 0.32 * r, 0]),
    )
    for line in check:
        line.set_stroke(fg, width=max(2.5, r * 16))
    return VGroup(circle, check)


def cross_badge(fg: str, bg: str, r: float = 0.17):
    circle = Circle(radius=r, fill_color=bg, fill_opacity=1, stroke_width=0)
    k = 0.32 * r
    cross = VGroup(
        Line([-k, -k, 0], [k, k, 0]),
        Line([-k, k, 0], [k, -k, 0]),
    )
    for line in cross:
        line.set_stroke(fg, width=max(2.5, r * 16))
    return VGroup(circle, cross)


def alert_badge(fg: str, bg: str, r: float = 0.17):
    circle = Circle(radius=r, fill_color=bg, fill_opacity=1, stroke_width=0)
    bar = Line([0, 0.46 * r, 0], [0, -0.08 * r, 0]).set_stroke(fg, width=max(2.5, r * 16))
    dot = Dot(point=[0, -0.42 * r, 0], radius=0.1 * r, color=fg)
    return VGroup(circle, bar, dot)


def icon_terminal(fg: str, accent: str):
    body = RoundedRectangle(width=1.3, height=0.92, corner_radius=0.16, fill_opacity=0, stroke_color=fg, stroke_width=3)
    chevron = VGroup(
        Line([-0.42, 0.1, 0], [-0.16, -0.12, 0]),
        Line([-0.16, -0.12, 0], [-0.42, -0.34, 0]),
    )
    chevron.set_stroke(accent, width=3.6)
    caret = Line([-0.02, -0.34, 0], [0.32, -0.34, 0]).set_stroke(fg, width=3.6)
    dots = VGroup(*[Dot(point=[-0.35 + i * 0.17, 0.32, 0], radius=0.035, color=fg) for i in range(3)])
    return VGroup(body, chevron, caret, dots)


def icon_windows(fg: str, accent: str):
    panes = VGroup()
    for sx in (-1, 1):
        for sy in (-1, 1):
            panes.add(
                Rectangle(width=0.3, height=0.3, fill_color=accent, fill_opacity=0.9, stroke_width=0).move_to(
                    [sx * 0.21, sy * 0.21, 0]
                )
            )
    return panes


def icon_code_file(fg: str, accent: str):
    page = RoundedRectangle(width=0.86, height=1.12, corner_radius=0.12, fill_opacity=0, stroke_color=fg, stroke_width=3)
    lines = VGroup()
    for i, y in enumerate([0.22, 0.0, -0.22]):
        lines.add(Line([-0.26, y, 0], [0.26 if i == 1 else 0.12, y, 0]).set_stroke(accent if i == 2 else fg, width=3))
    return VGroup(page, lines)


def icon_bug(fg: str, accent: str):
    body = Ellipse(width=0.72, height=0.88, fill_color=accent, fill_opacity=0.22, stroke_color=fg, stroke_width=3)
    head = Circle(radius=0.2, fill_color=accent, fill_opacity=0.65, stroke_color=fg, stroke_width=3).move_to([0, 0.42, 0])
    spine = Line([0, 0.26, 0], [0, -0.42, 0]).set_stroke(fg, width=2.5, opacity=0.7)
    legs = VGroup()
    for side in (-1, 1):
        for y, dx in ((0.16, 0.5), (-0.05, 0.56), (-0.26, 0.5)):
            legs.add(Line([side * 0.3, y, 0], [side * dx, y - 0.1, 0]).set_stroke(fg, width=3))
    antennae = VGroup(
        Line([-0.1, 0.58, 0], [-0.28, 0.78, 0]).set_stroke(fg, width=2.5),
        Line([0.1, 0.58, 0], [0.28, 0.78, 0]).set_stroke(fg, width=2.5),
    )
    return VGroup(body, head, spine, legs, antennae)


def icon_lock(fg: str, accent: str):
    shackle = Arc(radius=0.28, start_angle=0, angle=PI, color=fg, stroke_width=4).shift([0, 0.12, 0])
    body = RoundedRectangle(
        width=0.78, height=0.62, corner_radius=0.12, fill_color=accent, fill_opacity=0.22, stroke_color=fg, stroke_width=3
    ).move_to([0, -0.2, 0])
    keyhole = Dot(point=[0, -0.15, 0], radius=0.07, color=accent)
    slot = Line([0, -0.2, 0], [0, -0.36, 0]).set_stroke(accent, width=3.5)
    return VGroup(shackle, body, keyhole, slot)


def icon_shield(fg: str, accent: str):
    shield = Polygon(
        [-0.42, 0.46, 0],
        [0.42, 0.46, 0],
        [0.42, -0.02, 0],
        [0, -0.52, 0],
        [-0.42, -0.02, 0],
        fill_color=accent,
        fill_opacity=0.18,
        stroke_color=fg,
        stroke_width=3,
    )
    check = VGroup(
        Line([-0.2, 0.0, 0], [-0.04, -0.18, 0]),
        Line([-0.04, -0.18, 0], [0.24, 0.16, 0]),
    ).set_stroke(accent, width=4)
    return VGroup(shield, check)


def icon_fingerprint(fg: str, accent: str):
    arcs = VGroup()
    for r, a0, ang in [(0.46, 0.35 * PI, 1.45 * PI), (0.36, 0.2 * PI, 1.65 * PI), (0.26, 0.15 * PI, 1.7 * PI), (0.16, 0.1 * PI, 1.75 * PI)]:
        arcs.add(Arc(radius=r, start_angle=a0, angle=ang, color=accent if r == 0.26 else fg, stroke_width=5))
    core = Arc(radius=0.07, start_angle=0.2, angle=1.7 * PI, color=fg, stroke_width=5)
    return VGroup(arcs, core).move_to(ORIGIN)


def icon_rss(fg: str, accent: str):
    center = [-0.35, -0.35, 0]
    dot = Dot(point=center, radius=0.08, color=accent)
    arcs = VGroup(
        Arc(radius=0.38, start_angle=0, angle=PI / 2, color=fg, stroke_width=5).shift(center),
        Arc(radius=0.68, start_angle=0, angle=PI / 2, color=fg, stroke_width=5).shift(center),
    )
    return VGroup(dot, arcs)


def icon_news(fg: str, accent: str):
    box = RoundedRectangle(width=1.15, height=0.88, corner_radius=0.1, fill_opacity=0, stroke_color=fg, stroke_width=3)
    mast = Line([-0.42, 0.26, 0], [0.42, 0.26, 0]).set_stroke(accent, width=4)
    pic = Rectangle(width=0.36, height=0.32, fill_color=accent, fill_opacity=0.35, stroke_color=fg, stroke_width=2).move_to(
        [-0.22, -0.08, 0]
    )
    lines = VGroup(*[Line([0.04, y, 0], [0.44, y, 0]).set_stroke(fg, width=2.4, opacity=0.8) for y in (0.06, -0.1, -0.26)])
    return VGroup(box, mast, pic, lines)


def _star_polygon(points, color, opacity=0.9):
    return Polygon(*points, fill_color=color, fill_opacity=opacity, stroke_width=0)


def icon_spark(fg: str, accent: str):
    big = _star_polygon(
        [[0, 0.44, 0], [0.12, 0.12, 0], [0.44, 0, 0], [0.12, -0.12, 0], [0, -0.44, 0], [-0.12, -0.12, 0], [-0.44, 0, 0], [-0.12, 0.12, 0]],
        accent,
    )
    small = _star_polygon(
        [[0.38, 0.5, 0], [0.44, 0.36, 0], [0.58, 0.3, 0], [0.44, 0.24, 0], [0.38, 0.1, 0], [0.32, 0.24, 0], [0.18, 0.3, 0], [0.32, 0.36, 0]],
        fg,
    )
    return VGroup(big, small)


def icon_layers(fg: str, accent: str):
    layers = VGroup()
    for i, y in enumerate([0.24, 0, -0.24]):
        w = 0.95 if i == 1 else 0.78
        layers.add(
            RoundedRectangle(
                width=w,
                height=0.26,
                corner_radius=0.08,
                fill_color=accent,
                fill_opacity=0.25 if i == 0 else 0.12,
                stroke_color=fg,
                stroke_width=2.5,
            ).move_to([0, y, 0])
        )
    return layers


def icon_checklist(fg: str, accent: str):
    box = RoundedRectangle(width=0.8, height=1.05, corner_radius=0.12, fill_opacity=0, stroke_color=fg, stroke_width=3)
    rows = VGroup()
    for y in (0.28, 0, -0.28):
        tick = VGroup(
            Line([-0.25, y, 0], [-0.16, y - 0.08, 0]),
            Line([-0.16, y - 0.08, 0], [-0.04, y + 0.07, 0]),
        ).set_stroke(accent, width=3)
        line = Line([0.05, y, 0], [0.26, y, 0]).set_stroke(fg, width=2.4, opacity=0.8)
        rows.add(tick, line)
    return VGroup(box, rows)


def icon_clock(fg: str, accent: str):
    circle = Circle(radius=0.4, fill_opacity=0, stroke_color=fg, stroke_width=3)
    hands = VGroup(Line([0, 0, 0], [0, 0.24, 0]), Line([0, 0, 0], [0.18, -0.08, 0])).set_stroke(accent, width=3.5)
    top = RoundedRectangle(width=0.18, height=0.12, corner_radius=0.03, fill_color=accent, fill_opacity=0.9, stroke_width=0).move_to([0, 0.48, 0])
    center = Dot(radius=0.045, color=fg)
    return VGroup(circle, hands, top, center)


def icon_key(fg: str, accent: str):
    bow = Circle(radius=0.2, fill_color=accent, fill_opacity=0.2, stroke_color=fg, stroke_width=3).move_to([-0.28, 0.08, 0])
    shaft = Line([-0.12, -0.02, 0], [0.42, -0.32, 0]).set_stroke(fg, width=4)
    teeth = VGroup(
        Line([0.16, -0.19, 0], [0.26, -0.34, 0]),
        Line([0.3, -0.26, 0], [0.4, -0.41, 0]),
    ).set_stroke(fg, width=3.5)
    return VGroup(bow, shaft, teeth)


def icon_chart(fg: str, accent: str):
    axis = Line([-0.5, -0.35, 0], [0.5, -0.35, 0]).set_stroke(fg, width=3)
    bars = VGroup()
    for x, h, op in [(-0.3, 0.35, 0.5), (0, 0.62, 0.75), (0.3, 0.88, 1.0)]:
        bars.add(Rectangle(width=0.2, height=h, fill_color=accent, fill_opacity=op, stroke_width=0).move_to([x, -0.35 + h / 2, 0]))
    return VGroup(axis, bars)


def icon_merge(fg: str, accent: str):
    c1 = Circle(radius=0.32, fill_color=accent, fill_opacity=0.22, stroke_color=fg, stroke_width=3).move_to([-0.17, 0, 0])
    c2 = Circle(radius=0.32, fill_color=accent, fill_opacity=0.22, stroke_color=fg, stroke_width=3).move_to([0.17, 0, 0])
    center = Dot(point=[0, 0, 0], radius=0.05, color=fg)
    return VGroup(c1, c2, center)


def icon_gear(fg: str, accent: str):
    circle = Circle(radius=0.28, fill_opacity=0, stroke_color=fg, stroke_width=3)
    teeth = VGroup()
    for i in range(8):
        a = i * PI / 4
        teeth.add(
            Line(
                [0.33 * math.cos(a), 0.33 * math.sin(a), 0],
                [0.47 * math.cos(a), 0.47 * math.sin(a), 0],
            ).set_stroke(fg, width=5)
        )
    ring = Circle(radius=0.11, fill_color=accent, fill_opacity=0.8, stroke_width=0)
    return VGroup(teeth, circle, ring)


def icon_radar(fg: str, accent: str):
    center = [-0.32, -0.32, 0]
    rings = VGroup()
    for r, op in [(0.25, 0.45), (0.5, 0.55), (0.75, 0.35)]:
        rings.add(Circle(radius=r, fill_opacity=0, stroke_color=fg, stroke_width=2.5, stroke_opacity=op).move_to(center))
    sweep = Line(center, [0.35, 0.25, 0]).set_stroke(accent, width=4)
    dot = Dot(point=center, radius=0.07, color=accent)
    return VGroup(rings, sweep, dot)


def icon_pin(fg: str, accent: str):
    head = Circle(radius=0.2, fill_color=accent, fill_opacity=0.9, stroke_width=0).move_to([0, 0.2, 0])
    tip = Polygon([-0.16, 0.08, 0], [0.16, 0.08, 0], [0, -0.36, 0], fill_color=accent, fill_opacity=0.9, stroke_width=0)
    return VGroup(head, tip)


def icon_question(fg: str, accent: str):
    circle = Circle(radius=0.42, fill_color=accent, fill_opacity=0.16, stroke_color=fg, stroke_width=3)
    mark = T("?", size=26, color=accent, weight=BOLD).move_to(circle)
    return VGroup(circle, mark)


def icon_wrench(fg: str, accent: str):
    handle = Line([-0.32, -0.34, 0], [0.14, 0.12, 0]).set_stroke(fg, width=5)
    head = Arc(radius=0.2, start_angle=0.15, angle=PI * 1.35, color=accent, stroke_width=5).move_to([0.2, 0.2, 0])
    return VGroup(handle, head)


def icon_scale(fg: str, accent: str):
    pole = Line([0, -0.42, 0], [0, 0.4, 0]).set_stroke(fg, width=3.5)
    beam = Line([-0.48, 0.3, 0], [0.48, 0.3, 0]).set_stroke(fg, width=3.5)
    base = Line([-0.28, -0.42, 0], [0.28, -0.42, 0]).set_stroke(fg, width=4)
    pans = VGroup()
    for side in (-1, 1):
        pan = Arc(radius=0.15, start_angle=PI, angle=PI, color=accent, stroke_width=4).move_to([side * 0.42, -0.14, 0])
        chains = VGroup(
            Line([side * 0.48, 0.3, 0], [side * 0.42 - 0.15, -0.14, 0]),
            Line([side * 0.48, 0.3, 0], [side * 0.42 + 0.15, -0.14, 0]),
        ).set_stroke(fg, width=2, opacity=0.7)
        pans.add(pan, chains)
    return VGroup(pole, beam, base, pans)


def icon_magnifier(fg: str, accent: str):
    lens = Circle(radius=0.26, fill_color=accent, fill_opacity=0.15, stroke_color=fg, stroke_width=3).move_to([-0.1, 0.1, 0])
    handle = Line([0.1, -0.1, 0], [0.42, -0.42, 0]).set_stroke(fg, width=5)
    tick = VGroup(Line([-0.2, 0.08, 0], [-0.08, -0.04, 0]), Line([-0.08, -0.04, 0], [0.06, 0.16, 0])).set_stroke(accent, width=3.5)
    return VGroup(lens, handle, tick)


def node_card(x, y, title, lines, fill, title_color, body_color, icon=None, stroke=None, width=2.85, height=2.45):
    box = panel(width, height, fill, stroke=stroke).move_to([x, y, 0])
    title_m = T(title, size=21, color=title_color, weight=BOLD)
    if title_m.width > width - 0.32:
        title_m.scale_to_fit_width(width - 0.32)
    body = VGroup(*[T(line, size=13.5, color=body_color) for line in lines]).arrange(DOWN, buff=0.07)
    if body.width > width - 0.34:
        body.scale_to_fit_width(width - 0.34)
    parts = ([icon] if icon is not None else []) + [title_m, body]
    content = VGroup(*parts).arrange(DOWN, buff=0.13)
    if content.height > height - 0.28:
        content.scale_to_fit_height(height - 0.28)
    if content.width > width - 0.3:
        content.scale_to_fit_width(width - 0.3)
    content.move_to(box)
    return VGroup(box, content)


def stat_card(x, y, figure, label, sub, fill, fig_color, text_color, muted, width=3.6, height=2.05, icon=None, badge_bg=TB_CODE, badge_ring=None):
    box = panel(width, height, fill, stroke=fill).move_to([x, y, 0])
    size = 44 if len(figure) < 9 else 34
    f = T(figure, size=size, color=fig_color, weight=BOLD)
    if f.width > width - 0.5:
        f.scale_to_fit_width(width - 0.5)
    l = T(label, size=17, color=text_color)
    s = T(sub, size=12.5, color=muted)
    for label_m in (l, s):
        if label_m.width > width - 0.5:
            label_m.scale_to_fit_width(width - 0.5)
    content = VGroup(f, l, s).arrange(DOWN, buff=0.10).move_to(box)
    parts = [box, content]
    if icon is not None:
        parts.append(icon_badge(icon, badge_bg, ring=badge_ring, r=0.22).move_to([x + width / 2 - 0.4, y + height / 2 - 0.34, 0]))
    return VGroup(*parts)


def stat_card_live(x, y, target, fmt, label, sub, fill, fig_color, text_color, muted, width=3.6, height=2.05, icon=None, badge_bg=TB_CODE, badge_ring=None):
    box = panel(width, height, fill, stroke=fill).move_to([x, y, 0])
    final_text = fmt(target)
    size = 44 if len(final_text) < 9 else 34
    probe = T(final_text, size=size, color=fig_color, weight=BOLD)
    if probe.width > width - 0.5:
        probe.scale_to_fit_width(width - 0.5)
    l = T(label, size=17, color=text_color)
    s = T(sub, size=12.5, color=muted)
    for label_m in (l, s):
        if label_m.width > width - 0.5:
            label_m.scale_to_fit_width(width - 0.5)
    VGroup(probe, l, s).arrange(DOWN, buff=0.10).move_to(box)
    fig_center = probe.get_center().copy()
    tracker = ValueTracker(0.0)

    def make_fig():
        txt = T(fmt(tracker.get_value()), size=size, color=fig_color, weight=BOLD)
        if txt.width > width - 0.5:
            txt.scale_to_fit_width(width - 0.5)
        return txt.move_to(fig_center)

    fig = always_redraw(make_fig)
    parts = [box, l, s]
    if icon is not None:
        parts.append(icon_badge(icon, badge_bg, ring=badge_ring, r=0.22).move_to([x + width / 2 - 0.4, y + height / 2 - 0.34, 0]))
    return VGroup(*parts), fig, tracker


def glow(x, y, r, color, opacity=0.10):
    return VGroup(
        *[
            Circle(radius=r * k, fill_color=color, fill_opacity=opacity * w, stroke_width=0).move_to([x, y, 0])
            for k, w in ((1.0, 0.45), (0.78, 0.5), (0.56, 0.6))
        ]
    )


def dot_grid(color, spacing=0.85, opacity=0.2, radius=0.018):
    dots = VGroup()
    nx = int(7.6 / spacing)
    ny = int(4.3 / spacing)
    for ix in range(-nx, nx + 1):
        for iy in range(-ny, ny + 1):
            dots.add(Circle(radius=radius, fill_color=color, fill_opacity=opacity, stroke_width=0).move_to([ix * spacing, iy * spacing, 0]))
    return dots


def backdrop(scene, bg, glows, dot_color=None, dot_opacity=0.18, spacing=0.85):
    scene.camera.background_color = bg
    if dot_color:
        scene.add(dot_grid(dot_color, spacing=spacing, opacity=dot_opacity))
    for x, y, r, c, op in glows:
        scene.add(glow(x, y, r, c, op))


def flat_backdrop(scene, bg, dot_color=None, dot_opacity=0.05, spacing=0.95):
    scene.camera.background_color = bg
    if dot_color:
        scene.add(dot_grid(dot_color, spacing=spacing, opacity=dot_opacity, radius=0.014))


def code_panel(
    lines,
    title,
    x,
    y,
    width=6.7,
    height=5.55,
    active_line=None,
    active_color=TB_CORAL,
    size=12.6,
    line_buff=0.094,
    fill=TB_CODE,
    stroke=TB_PANEL,
    text_color=TB_CREAM,
    number_color=TB_MUTED,
):
    box = panel(width, height, fill, stroke=stroke, stroke_width=2, radius=0.14).move_to([x, y, 0])
    bar_y = y + height / 2 - 0.26
    dots = VGroup(
        Dot(radius=0.052, color="#ff6b6b"),
        Dot(radius=0.052, color="#f7c268"),
        Dot(radius=0.052, color=TB_TEAL),
    ).arrange(RIGHT, buff=0.1).move_to([x - width / 2 + 0.32, bar_y, 0])
    label = T(title, size=11, color=TB_MUTED, font=MONO).next_to(dots, RIGHT, buff=0.22)
    sep = Line(
        [x - width / 2 + 0.14, bar_y - 0.17, 0],
        [x + width / 2 - 0.14, bar_y - 0.17, 0],
        color=TB_LINE,
        stroke_width=1,
    )
    rows = []
    for i, raw in enumerate(lines, start=1):
        stripped = raw.lstrip()
        is_comment = stripped.startswith("#") or stripped.startswith("//")
        color = active_color if i == active_line else (TB_MUTED if is_comment else text_color)
        num = Text(f"{i:2d}", font=MONO, font_size=size - 1.8, color=number_color)
        code = Text(raw if raw.strip() else "\u00a0", font=MONO, font_size=size, color=color)
        rows.append(VGroup(num, code).arrange(RIGHT, buff=0.16, aligned_edge=LEFT))
    content = VGroup(*rows).arrange(DOWN, aligned_edge=LEFT, buff=line_buff)
    max_h = height - 0.8
    if content.height > max_h:
        content.scale_to_fit_height(max_h)
    max_w = width - 0.62
    if content.width > max_w:
        content.scale_to_fit_width(max_w)
    top = bar_y - 0.17
    bottom = y - height / 2 + 0.12
    content.move_to([x - width / 2 + 0.26 + content.width / 2, (top + bottom) / 2, 0])
    parts = [box, dots, label, sep]
    if active_line is not None and 1 <= active_line <= len(content):
        row = content[active_line - 1]
        highlight = RoundedRectangle(
            width=width - 0.24,
            height=row.height + 0.075,
            corner_radius=0.05,
            fill_color=active_color,
            fill_opacity=0.15,
            stroke_color=active_color,
            stroke_width=1.2,
        ).move_to([x, row.get_center()[1], 0])
        parts.append(highlight)
    parts.append(content)
    return VGroup(*parts)


def log_panel(
    lines,
    title,
    x,
    y,
    width=5.35,
    height=2.45,
    accent_lines=(),
    size=9.8,
    color=TB_CREAM,
    accent_color=TB_CORAL,
):
    box = panel(width, height, TB_CODE, stroke=TB_PANEL, stroke_width=2, radius=0.14).move_to([x, y, 0])
    bar_y = y + height / 2 - 0.24
    dots = VGroup(
        Dot(radius=0.048, color="#ff6b6b"),
        Dot(radius=0.048, color="#f7c268"),
        Dot(radius=0.048, color=TB_TEAL),
    ).arrange(RIGHT, buff=0.09).move_to([x - width / 2 + 0.28, bar_y, 0])
    label = T(title, size=10, color=TB_MUTED, font=MONO).next_to(dots, RIGHT, buff=0.18)
    sep = Line(
        [x - width / 2 + 0.12, bar_y - 0.15, 0],
        [x + width / 2 - 0.12, bar_y - 0.15, 0],
        color=TB_LINE,
        stroke_width=1,
    )
    accents = set(accent_lines)
    rows = [
        Text(
            raw if raw.strip() else "\u00a0",
            font=MONO,
            font_size=size,
            color=accent_color if i in accents else color,
        )
        for i, raw in enumerate(lines)
    ]
    content = VGroup(*rows).arrange(DOWN, aligned_edge=LEFT, buff=0.085)
    max_w = width - 0.4
    max_h = height - 0.62
    if content.width > max_w:
        content.scale_to_fit_width(max_w)
    if content.height > max_h:
        content.scale_to_fit_height(max_h)
    top = bar_y - 0.15
    bottom = y - height / 2 + 0.12
    content.move_to([x - width / 2 + 0.2 + content.width / 2, (top + bottom) / 2, 0])
    parts = [box, dots, label, sep]
    for i in accents:
        if 0 <= i < len(content):
            row = content[i]
            parts.append(
                RoundedRectangle(
                    width=width - 0.2,
                    height=row.height + 0.055,
                    corner_radius=0.04,
                    fill_color=accent_color,
                    fill_opacity=0.14,
                    stroke_color=accent_color,
                    stroke_width=1,
                ).move_to([x, row.get_center()[1], 0])
            )
    parts.append(content)
    return VGroup(*parts)


def big_check_mark(center, color=TB_TEAL, fg=TB_CODE, radius=1.5):
    disc = Circle(radius=radius, fill_color=color, fill_opacity=1, stroke_width=0).move_to(center)
    check = VGroup(
        Line([-0.66, 0.02, 0], [-0.18, -0.5, 0]),
        Line([-0.18, -0.5, 0], [0.7, 0.52, 0]),
    )
    for line in check:
        line.set_stroke(fg, width=32)
    check.move_to(center)
    return VGroup(disc, check)


def hud(scene, tl, brand, fg, bg, accent, track_color=None):
    chip = pill(brand, fg, bg, size=11.5, pad_x=0.2, pad_y=0.09).move_to([-5.85, 3.63, 0])
    scene.add(chip)
    track = Line([-6.35, -3.84, 0], [6.35, -3.84, 0], color=track_color or accent, stroke_width=3).set_opacity(0.18)
    tracker = ValueTracker(0.0)
    tracker.add_updater(lambda m, dt: m.set_value(min(1.0, m.get_value() + dt / max(0.1, tl.total))))
    bar = always_redraw(
        lambda: Line(
            [-6.35, -3.84, 0],
            [-6.35 + 12.7 * max(0.001, tracker.get_value()), -3.84, 0],
            color=accent,
            stroke_width=3,
        )
    )
    scene.add(track, tracker, bar)


def bob(scene, mob, amp=0.05, freq=0.35, phase=0.0):
    tracker = ValueTracker(phase)
    tracker.add_updater(lambda m, dt: m.increment_value(dt * freq * 2 * math.pi))
    base = mob.get_center().copy()
    mob.add_updater(lambda m: m.move_to(base + UP * amp * math.sin(tracker.get_value())))
    scene.add(tracker)


def pulse_ring(scene, center, color, radius, period=2.4, offset=0.0, stroke_width=3, opacity=0.4):
    tracker = ValueTracker(offset % 1.0)
    tracker.add_updater(lambda m, dt: m.set_value((m.get_value() + dt / period) % 1.0))
    ring = Circle(radius=radius, color=color, stroke_width=stroke_width).move_to(center)
    ring.save_state()

    def update(m):
        u = tracker.get_value()
        m.restore().scale(0.35 + 1.3 * u).set_opacity(opacity * (1.0 - u) * min(1.0, u * 5))

    ring.add_updater(update)
    scene.add(tracker, ring)
    return ring


def echo_pulse(scene, center, width, height, color, period=1.7, offset=0.0, stroke_width=3, opacity=0.55, grow=0.15):
    """A rounded outline around a CTA button that grows and fades, like a click hint."""
    tracker = ValueTracker(offset % 1.0)
    tracker.add_updater(lambda m, dt: m.set_value((m.get_value() + dt / period) % 1.0))
    rect = RoundedRectangle(
        width=width,
        height=height,
        corner_radius=min(0.36, height * 0.42),
        fill_opacity=0,
        stroke_color=color,
        stroke_width=stroke_width,
    ).move_to(center)
    rect.save_state()

    def update(m):
        u = tracker.get_value()
        m.restore().scale(1.0 + grow * u).set_opacity(opacity * (1.0 - u) * min(1.0, u * 6))

    rect.add_updater(update)
    scene.add(tracker, rect)
    return rect


def cta_click(scene, tl, target, pointer=WHITE, edge="#1a1423", ripple="#f26b4f"):
    """Moves a mouse pointer onto the CTA button and clicks it."""
    tip = target.get_center() + RIGHT * 1.0 + UP * 0.02
    start = RIGHT * 2.4 + DOWN * 1.1
    shape = (
        Polygon(
            [0, 0, 0],
            [0, -0.62, 0],
            [0.18, -0.46, 0],
            [0.33, -0.78, 0],
            [0.47, -0.72, 0],
            [0.32, -0.40, 0],
            [0.55, -0.40, 0],
            fill_color=pointer,
            fill_opacity=1,
            stroke_color=edge,
            stroke_width=2.5,
        )
        .scale(0.62)
        .shift(tip + start)
    )
    scene.add(shape)
    tl.play(shape.animate.shift(-start), run_time=0.55)
    ring = Circle(radius=0.14, color=ripple, stroke_width=4).move_to(tip)
    tl.play(ring.animate.scale(2.6).set_opacity(0), target.animate.scale(0.96), run_time=0.22)
    tl.play(target.animate.scale(1 / 0.96), FadeOut(shape), FadeOut(ring), run_time=0.35)


def flow_packet(scene, start, end, color, period=1.4, offset=0.0, radius=0.05):
    start = np.array(start, dtype=float)
    end = np.array(end, dtype=float)
    tracker = ValueTracker(offset % 1.0)
    tracker.add_updater(lambda m, dt: m.set_value((m.get_value() + dt / period) % 1.0))
    dot = Dot(point=start, radius=radius, color=color)

    def update(m):
        u = tracker.get_value()
        m.move_to(start + (end - start) * u)
        m.set_opacity(0.25 + 0.75 * math.sin(math.pi * u))

    dot.add_updater(update)
    scene.add(tracker, dot)
    return dot


# ---------------------------------------------------------------------------
# Traceback
# ---------------------------------------------------------------------------


class TracebackTitle(Scene):
    def construct(self):
        backdrop(
            self,
            TB_BG,
            [(4.2, 1.8, 3.6, TB_CORAL, 0.10), (-4.8, -2.3, 2.9, TB_TEAL, 0.08), (0, -0.2, 3.0, TB_CORAL, 0.03)],
            dot_color=TB_MUTED,
            dot_opacity=0.15,
        )
        tl = Timeline(self, total_seconds(8))
        hud(self, tl, "TRACEBACK", TB_CREAM, TB_PANEL, TB_TEAL, track_color=TB_MUTED)

        badge = pill("DEBUGGING, MADE CLEAR", TB_TEAL, TB_PANEL, size=15).move_to([0, 2.3, 0])
        title = VGroup(
            T("Trace", size=104, color=TB_CREAM, weight=BOLD),
            T("back", size=104, color=TB_CORAL, weight=BOLD),
        ).arrange(RIGHT, buff=0.03).move_to([0, 0.72, 0])
        if title.width > 8.0:
            title.scale_to_fit_width(8.0)
        accent = Line(LEFT, RIGHT, color=TB_TEAL, stroke_width=4).scale_to_fit_width(1.15).move_to([0, -0.36, 0])
        tag1 = T("Turn confusing error messages into plain English,", size=26, color=TB_CREAM).move_to([0, -1.12, 0])
        tag2 = T("without sending your code off your machine.", size=26, color=TB_MUTED).move_to([0, -1.58, 0])
        foot = pill("LOCAL-FIRST  ·  v1.2.0 ON THE VS CODE MARKETPLACE", TB_CREAM, TB_PANEL, size=13.5).move_to([0, -2.78, 0])

        # Floating illustration cards: a raw error and a plain-English answer.
        ex, ey = -5.38, 0.1
        card_l_box = panel(2.25, 1.42, TB_PANEL, stroke=TB_LINE, radius=0.14).move_to([ex, ey, 0])
        card_l_head = T("report.py · line 18", size=10, color=TB_MUTED, font=MONO).move_to([ex, ey + 0.4, 0])
        card_l_err = T("ZeroDivisionError", size=12, color=TB_CORAL, font=MONO, weight=BOLD).move_to([ex, ey + 0.06, 0])
        card_l_sub = T("division by zero", size=10.5, color=TB_MUTED, font=MONO).move_to([ex, ey - 0.16, 0])
        card_l_bug = icon_bug(TB_CORAL, TB_CORAL).scale(0.25).move_to([ex + 0.76, ey - 0.38, 0])
        card_l = VGroup(card_l_box, card_l_head, card_l_err, card_l_sub, card_l_bug)
        scan = Line([ex - 0.9, ey + 0.25, 0], [ex + 0.9, ey + 0.25, 0], color=TB_TEAL, stroke_width=2.5)

        rx, ry = 5.38, 0.1
        card_r_box = panel(2.25, 1.42, TB_PANEL, stroke=TB_LINE, radius=0.14).move_to([rx, ry, 0])
        card_r_head = T("Plain English", size=14.5, color=TB_CREAM, weight=BOLD).move_to([rx, ry + 0.34, 0])
        card_r_t1 = T("What failed, where, why,", size=11, color=TB_MUTED).move_to([rx, ry + 0.04, 0])
        card_r_t2 = T("and how to fix it.", size=11, color=TB_MUTED).move_to([rx, ry - 0.17, 0])
        card_r_fix = pill("FIX HINTS INCLUDED", TB_TEAL, TB_CODE, size=9.5).move_to([rx, ry - 0.44, 0])
        card_r_check = check_badge(TB_CODE, TB_TEAL, r=0.14).move_to([rx + 0.88, ry + 0.45, 0])
        card_r = VGroup(card_r_box, card_r_head, card_r_t1, card_r_t2, card_r_fix, card_r_check)

        tl.play(FadeIn(badge, shift=DOWN * 0.15), run_time=0.6)
        tl.until(tl.total * 0.08)
        tl.play(Write(title), run_time=1.2)
        tl.until(tl.total * 0.28)
        tl.play(Create(accent), run_time=0.45)
        tl.play(FadeIn(tag1, shift=UP * 0.12), run_time=0.65)
        tl.play(FadeIn(tag2, shift=UP * 0.12), run_time=0.55)
        tl.until(tl.total * 0.5)
        tl.play(FadeIn(card_l, shift=RIGHT * 0.2), FadeIn(card_r, shift=LEFT * 0.2), run_time=0.8)
        tl.play(ShowPassingFlash(scan, time_width=0.6), run_time=0.7)
        tl.until(tl.total * 0.72)
        tl.play(FadeIn(foot, shift=UP * 0.1), run_time=0.6)
        bob(self, card_l, amp=0.05, freq=0.35, phase=0.2)
        bob(self, card_r, amp=0.06, freq=0.3, phase=1.8)
        tl.hold()


class TracebackProblem(Scene):
    def construct(self):
        backdrop(
            self,
            TB_BG,
            [(-4.5, 0.4, 3.2, TB_CORAL, 0.07), (4.4, -1.2, 2.8, TB_TEAL, 0.06)],
            dot_color=TB_MUTED,
            dot_opacity=0.14,
        )
        tl = Timeline(self, total_seconds(9))
        hud(self, tl, "TRACEBACK", TB_CREAM, TB_PANEL, TB_TEAL, track_color=TB_MUTED)

        heading = T("A stack trace is a wall", size=34, color=TB_CREAM, weight=BOLD).move_to([0, 3.12, 0])

        code_box = panel(6.5, 4.35, TB_CODE, stroke=TB_PANEL, stroke_width=2).move_to([-3.45, -0.4, 0])
        dots = VGroup(
            Dot(radius=0.07, color="#ff6b6b"),
            Dot(radius=0.07, color="#f7c268"),
            Dot(radius=0.07, color=TB_TEAL),
        ).arrange(RIGHT, buff=0.14).move_to([-6.05, 1.44, 0])
        file_label = T("report.py — Traceback", size=13, color=TB_MUTED, font=MONO).move_to([-4.55, 1.44, 0])
        code_lines = [
            ("Traceback (most recent call last):", TB_MUTED),
            ('  File "report.py", line 12, in average_score', TB_CREAM),
            ("    return total / len(scores)", TB_CREAM),
            ('  File "report.py", line 18, in <module>', TB_CREAM),
            ("    print(average_score([]))", TB_CREAM),
            ("ZeroDivisionError: division by zero", TB_CORAL),
        ]
        code = VGroup(*[T(t, size=16, color=c, font=MONO) for t, c in code_lines]).arrange(DOWN, aligned_edge=LEFT, buff=0.19).move_to([-3.55, -0.32, 0])
        err_line = code[-1]
        error_band = RoundedRectangle(
            width=err_line.width + 0.26,
            height=err_line.height + 0.16,
            corner_radius=0.06,
            fill_color=TB_CORAL,
            fill_opacity=0.14,
            stroke_color=TB_CORAL,
            stroke_width=1.5,
        ).move_to(err_line)
        error_pill = pill("ERROR FOUND", TB_CORAL, TB_PANEL, size=11.5).move_to([-5.2, -2.03, 0])
        bug = icon_bug(TB_CORAL, TB_CORAL).scale(0.3).move_to([-0.86, -2.02, 0])
        scan = Line([-6.32, 1.02, 0], [-0.68, 1.02, 0], color=TB_TEAL, stroke_width=2.5, stroke_opacity=0.75)

        q_cards = []
        q_data = [("Where did it start?", "pin"), ("Why did it happen?", "question"), ("How do I fix it?", "wrench")]
        accents = [TB_TEAL, TB_CORAL, TB_TEAL]
        for i, (q, kind) in enumerate(q_data):
            y = 1.35 - i * 1.28
            card = panel(4.95, 1.02, TB_PANEL, stroke=TB_LINE).move_to([3.95, y, 0])
            strip = Line([1.57, y - 0.33, 0], [1.57, y + 0.33, 0], color=accents[i], stroke_width=4)
            icon = {
                "pin": icon_pin(TB_CODE, TB_TEAL),
                "question": icon_question(TB_CREAM, TB_CORAL),
                "wrench": icon_wrench(TB_CREAM, TB_TEAL),
            }[kind]
            ib = icon_badge(icon, TB_CODE, r=0.25).move_to([1.98, y, 0])
            text = T(q, size=23, color=TB_CREAM).move_to([4.32, y, 0])
            q_cards.append(VGroup(card, strip, ib, text))
        note = T("It names the error, not the way out.", size=18.5, color=TB_MUTED).move_to([3.95, -2.7, 0])

        tl.play(FadeIn(heading, shift=DOWN * 0.15), run_time=0.6)
        tl.until(tl.total * 0.08)
        tl.play(FadeIn(code_box, shift=RIGHT * 0.15), FadeIn(dots), FadeIn(file_label), run_time=0.7)
        tl.until(tl.total * 0.2)
        tl.play(LaggedStart(*[FadeIn(line, shift=RIGHT * 0.1) for line in code], lag_ratio=0.16), run_time=1.25)
        tl.play(FadeIn(error_band), FadeIn(error_pill, shift=UP * 0.1), FadeIn(bug, scale=1.2), run_time=0.55)
        tl.play(scan.animate.move_to([-3.45, -1.75, 0]), run_time=0.6, rate_func=linear)
        tl.play(FadeOut(scan), run_time=0.15)
        for i, card in enumerate(q_cards):
            tl.until(tl.total * (0.4 + i * 0.12))
            tl.play(FadeIn(card, shift=LEFT * 0.15), run_time=0.55)
        tl.until(tl.total * 0.82)
        tl.play(FadeIn(note, shift=UP * 0.1), run_time=0.5)
        tl.hold()


PY_CODE_BUG = [
    "# report.py - monthly budget summary",
    "import csv",
    "",
    "def load_transactions(path):",
    "    rows = []",
    '    with open(path, newline="") as handle:',
    "        for row in csv.DictReader(handle):",
    "            rows.append({",
    '                "category": row["category"],',
    '                "amount": float(row["total"]),',
    "            })",
    "    return rows",
    "",
    "def totals_by_category(rows):",
    "    totals = {}",
    "    for row in rows:",
    '        key = row["category"]',
    '        totals[key] = totals.get(key, 0) + row["amount"]',
    "    return totals",
    "",
    "def main():",
    '    rows = load_transactions("budget.csv")',
    "    print(totals_by_category(rows))",
    'if __name__ == "__main__":',
    "    main()",
]
PY_CODE_FIX = [line for line in PY_CODE_BUG]
PY_CODE_FIX[9] = '                "amount": float(row["amount"]),'

JS_CODE_BUG = [
    "// dashboard.js - render the weekly report cards",
    'const REPORT_URL = "/api/reports/weekly";',
    "",
    "async function loadReport() {",
    "  const response = await fetch(REPORT_URL);",
    "  if (!response.ok) {",
    "    throw new Error(`Report failed: ${response.status}`);",
    "  }",
    "  return response.json();",
    "}",
    "",
    "function renderCards(report) {",
    "  const rows = report.weekly;",
    "  return rows.map((row) => {",
    "    const change = Math.round(row.change * 100);",
    "    return `${row.label}: ${change}%`;",
    "  });",
    "}",
    "",
    "async function renderDashboard() {",
    "  const report = await loadReport();",
    "  const cards = renderCards(report);",
    '  document.querySelector("#cards").innerHTML = cards.join("");',
    "}",
    "renderDashboard();",
]
JS_CODE_FIX = [line for line in JS_CODE_BUG]
JS_CODE_FIX[12] = "  const rows = report?.weekly ?? [];"

PY_TRACEBACK = [
    "Traceback (most recent call last):",
    '  File "report.py", line 25, in <module>',
    "    main()",
    '  File "report.py", line 22, in main',
    '    rows = load_transactions("budget.csv")',
    '  File "report.py", line 10, in load_transactions',
    '    "amount": float(row["total"]),',
    "KeyError: 'total'",
]

JS_TRACEBACK = [
    "TypeError: Cannot read properties of",
    "undefined (reading 'map')",
    "    at renderCards (dashboard.js:14:15)",
    "    at renderDashboard (dashboard.js:22:18)",
]


class TracebackCodePython(Scene):
    def construct(self):
        backdrop(
            self,
            TB_BG,
            [(-4.6, 0.8, 3.0, TB_CORAL, 0.07), (4.6, -0.8, 3.0, TB_TEAL, 0.06)],
            dot_color=TB_MUTED,
            dot_opacity=0.13,
        )
        tl = Timeline(self, total_seconds(11))
        hud(self, tl, "TRACEBACK", TB_CREAM, TB_PANEL, TB_TEAL, track_color=TB_MUTED)

        heading = T("A 25-line Python script with one bug", size=30, color=TB_CREAM, weight=BOLD).move_to([0, 3.22, 0])
        editor = code_panel(PY_CODE_BUG, "report.py · Python", x=-3.35, y=-0.28, active_line=10, active_color=TB_CORAL)
        terminal = log_panel(PY_TRACEBACK, "python report.py", x=4.05, y=0.9, height=2.5, accent_lines=(7,))
        info_box = panel(5.35, 1.4, TB_PANEL, stroke=TB_LINE).move_to([4.05, -1.22, 0])
        info1 = T("One wrong key in the CSV lookup", size=15.5, color=TB_CREAM, weight=BOLD).move_to([4.05, -0.96, 0])
        info2 = T('row["total"]  ->  row["amount"]', size=14, color=TB_CORAL, font=MONO).move_to([4.05, -1.42, 0])
        info = VGroup(info_box, info1, info2)

        tl.play(FadeIn(heading, shift=DOWN * 0.12), run_time=0.5)
        tl.until(tl.total * 0.07)
        tl.play(FadeIn(editor, shift=RIGHT * 0.1), run_time=0.7)
        tl.until(tl.total * 0.56)
        tl.play(FadeIn(terminal, shift=LEFT * 0.1), run_time=0.6)
        tl.until(tl.total * 0.78)
        tl.play(FadeIn(info, shift=UP * 0.1), run_time=0.5)
        tl.hold()


class TracebackPythonFixed(Scene):
    def construct(self):
        backdrop(
            self,
            TB_BG,
            [(-4.6, 0.8, 3.0, TB_TEAL, 0.07), (4.6, -0.8, 3.0, TB_CORAL, 0.06)],
            dot_color=TB_MUTED,
            dot_opacity=0.13,
        )
        tl = Timeline(self, total_seconds(10))
        hud(self, tl, "TRACEBACK", TB_CREAM, TB_PANEL, TB_TEAL, track_color=TB_MUTED)

        heading = T("Back to report.py: one line fixed", size=30, color=TB_CREAM, weight=BOLD).move_to([0, 3.22, 0])
        editor = code_panel(PY_CODE_FIX, "report.py · Python", x=-3.35, y=-0.28, active_line=10, active_color=TB_TEAL)
        check = big_check_mark([4.05, 0.7, 0])
        caption = T("Fixed with Traceback", size=24, color=TB_CREAM, weight=BOLD).move_to([4.05, -1.18, 0])
        subcode = T('"amount": float(row["amount"]),', size=12, color=TB_MUTED, font=MONO)
        if subcode.width > 5.0:
            subcode.scale_to_fit_width(5.0)
        subcode.move_to([4.05, -1.66, 0])
        outpill = pill("SCRIPT RUNS · NO ERRORS", TB_CODE, TB_TEAL, size=12).move_to([4.05, -2.24, 0])

        tl.play(FadeIn(heading, shift=DOWN * 0.12), run_time=0.45)
        tl.play(FadeIn(editor, shift=RIGHT * 0.1), run_time=0.65)
        tl.until(tl.total * 0.34)
        tl.play(GrowFromCenter(check[0]), run_time=0.35)
        tl.play(Create(check[1]), run_time=0.4)
        tl.until(tl.total * 0.5)
        tl.play(FadeIn(caption, shift=UP * 0.1), FadeIn(subcode), run_time=0.5)
        tl.until(tl.total * 0.64)
        tl.play(FadeIn(outpill, scale=1.08), run_time=0.45)
        tl.hold()


class TracebackCodeJS(Scene):
    def construct(self):
        backdrop(
            self,
            TB_BG,
            [(-4.6, 0.8, 3.0, TB_TEAL, 0.07), (4.6, -0.8, 3.0, TB_CORAL, 0.06)],
            dot_color=TB_MUTED,
            dot_opacity=0.13,
        )
        tl = Timeline(self, total_seconds(11))
        hud(self, tl, "TRACEBACK", TB_CREAM, TB_PANEL, TB_TEAL, track_color=TB_MUTED)

        heading = T("A 25-line JavaScript script with one bug", size=30, color=TB_CREAM, weight=BOLD).move_to([0, 3.22, 0])
        editor = code_panel(JS_CODE_BUG, "dashboard.js · JavaScript", x=-3.35, y=-0.28, active_line=14, active_color=TB_CORAL)
        terminal = log_panel(JS_TRACEBACK, "node dashboard.js", x=4.05, y=0.9, height=2.3, accent_lines=(0, 1))
        info_box = panel(5.35, 1.4, TB_PANEL, stroke=TB_LINE).move_to([4.05, -1.22, 0])
        info1 = T("One missing field in the API response", size=15.5, color=TB_CREAM, weight=BOLD).move_to([4.05, -0.96, 0])
        info2 = T("const rows = report.weekly;", size=14, color=TB_CORAL, font=MONO).move_to([4.05, -1.42, 0])
        info = VGroup(info_box, info1, info2)

        tl.play(FadeIn(heading, shift=DOWN * 0.12), run_time=0.5)
        tl.until(tl.total * 0.07)
        tl.play(FadeIn(editor, shift=RIGHT * 0.1), run_time=0.7)
        tl.until(tl.total * 0.56)
        tl.play(FadeIn(terminal, shift=LEFT * 0.1), run_time=0.6)
        tl.until(tl.total * 0.78)
        tl.play(FadeIn(info, shift=UP * 0.1), run_time=0.5)
        tl.hold()


class TracebackJSFixed(Scene):
    def construct(self):
        backdrop(
            self,
            TB_BG,
            [(-4.6, 0.8, 3.0, TB_TEAL, 0.07), (4.6, -0.8, 3.0, TB_CORAL, 0.06)],
            dot_color=TB_MUTED,
            dot_opacity=0.13,
        )
        tl = Timeline(self, total_seconds(10))
        hud(self, tl, "TRACEBACK", TB_CREAM, TB_PANEL, TB_TEAL, track_color=TB_MUTED)

        heading = T("Back to dashboard.js: one line fixed", size=30, color=TB_CREAM, weight=BOLD).move_to([0, 3.22, 0])
        editor = code_panel(JS_CODE_FIX, "dashboard.js · JavaScript", x=-3.35, y=-0.28, active_line=13, active_color=TB_TEAL)
        check = big_check_mark([4.05, 0.7, 0])
        caption = T("Fixed with Traceback", size=24, color=TB_CREAM, weight=BOLD).move_to([4.05, -1.18, 0])
        subcode = T("const rows = report?.weekly ?? [];", size=12, color=TB_MUTED, font=MONO)
        if subcode.width > 5.0:
            subcode.scale_to_fit_width(5.0)
        subcode.move_to([4.05, -1.66, 0])
        outpill = pill("DASHBOARD RENDERS · NO ERRORS", TB_CODE, TB_TEAL, size=12).move_to([4.05, -2.24, 0])

        tl.play(FadeIn(heading, shift=DOWN * 0.12), run_time=0.45)
        tl.play(FadeIn(editor, shift=RIGHT * 0.1), run_time=0.65)
        tl.until(tl.total * 0.34)
        tl.play(GrowFromCenter(check[0]), run_time=0.35)
        tl.play(Create(check[1]), run_time=0.4)
        tl.until(tl.total * 0.5)
        tl.play(FadeIn(caption, shift=UP * 0.1), FadeIn(subcode), run_time=0.5)
        tl.until(tl.total * 0.64)
        tl.play(FadeIn(outpill, scale=1.08), run_time=0.45)
        tl.hold()


class TracebackFlow(Scene):
    def construct(self):
        backdrop(
            self,
            TB_BG,
            [(-4.8, 1.2, 3.0, TB_TEAL, 0.06), (4.6, -1.0, 3.0, TB_CORAL, 0.07)],
            dot_color=TB_MUTED,
            dot_opacity=0.14,
        )
        tl = Timeline(self, total_seconds(13))
        hud(self, tl, "TRACEBACK", TB_CREAM, TB_PANEL, TB_TEAL, track_color=TB_MUTED)

        heading = T("How Traceback works", size=34, color=TB_CREAM, weight=BOLD).move_to([0, 3.12, 0])
        heading_sub = T("Clear rules read the error. A local AI only explains it.", size=16.5, color=TB_MUTED).move_to([0, 2.66, 0])

        y = 0.52
        node_x = [-5.3, -1.77, 1.77, 5.3]
        nodes = [
            node_card(node_x[0], y, "Error log", ["Python and JavaScript", "Paste it or select in VS Code"], TB_PANEL, TB_CREAM, TB_MUTED, icon=icon_badge(icon_terminal(TB_CREAM, TB_TEAL), TB_CODE, r=0.32), stroke=TB_LINE),
            node_card(node_x[1], y, "Rules parse it", ["Error type and category", "Stable fingerprint"], TB_PANEL, TB_CREAM, TB_TEAL, icon=icon_badge(icon_gear(TB_CREAM, TB_TEAL), TB_CODE, r=0.32), stroke=TB_LINE),
            node_card(node_x[2], y, "Local AI explains", ["Six simple questions", "What, where, why, fix"], TB_PANEL, TB_CREAM, TB_MUTED, icon=icon_badge(icon_spark(TB_CREAM, TB_CORAL), TB_CODE, r=0.32), stroke=TB_LINE),
            node_card(node_x[3], y, "Group same errors", ["Same error, same ID", "Repeats join one group"], TB_PANEL, TB_CREAM, TB_TEAL, icon=icon_badge(icon_layers(TB_CREAM, TB_TEAL), TB_CODE, r=0.32), stroke=TB_LINE),
        ]
        gap_y = y
        arrows = [
            arrow([node_x[i] + 1.45, gap_y, 0], [node_x[i + 1] - 1.45, gap_y, 0], TB_MUTED)
            for i in range(3)
        ]
        notes = [
            pill("NO AI NEEDED", TB_TEAL, TB_CODE, size=11.5).move_to([node_x[1], -1.12, 0]),
            pill("BACKUP IF AI IS DOWN", TB_CORAL, TB_CODE, size=11.5).move_to([node_x[2], -1.12, 0]),
            pill("ONE ERROR, ONE GROUP", TB_TEAL, TB_CODE, size=11).move_to([node_x[3], -1.12, 0]),
        ]
        rule = Line(LEFT, RIGHT, color=TB_CORAL, stroke_width=3).scale_to_fit_width(3.4).move_to([0, -1.92, 0])
        tagline = T("Rules decide what the error is. The AI only writes the explanation.", size=19.5, color=TB_CREAM).move_to([0, -2.45, 0])

        tl.play(FadeIn(heading, shift=DOWN * 0.15), FadeIn(heading_sub), run_time=0.7)
        tl.until(tl.total * 0.06)
        tl.play(FadeIn(nodes[0], shift=UP * 0.15), run_time=0.55)
        for i, at in [(1, 0.19), (2, 0.37), (3, 0.56)]:
            tl.until(tl.total * at)
            tl.play(GrowArrow(arrows[i - 1]), run_time=0.4)
            for k, off in enumerate((0.0, 0.5)):
                flow_packet(self, [node_x[i - 1] + 1.45, gap_y, 0], [node_x[i] - 1.45, gap_y, 0], TB_TEAL, period=1.5, offset=off)
            group = [nodes[i]]
            if i == 1:
                group.append(notes[0])
            if i == 3:
                group.append(notes[2])
            tl.play(*[FadeIn(g, shift=UP * 0.15) for g in group], run_time=0.6)
        tl.until(tl.total * 0.68)
        tl.play(FadeIn(notes[1], shift=UP * 0.1), run_time=0.45)
        tl.until(tl.total * 0.8)
        tl.play(Create(rule), FadeIn(tagline, shift=UP * 0.1), run_time=0.6)
        tl.hold()


class TracebackFingerprint(Scene):
    def construct(self):
        backdrop(
            self,
            TB_BG,
            [(0, 0.3, 3.0, TB_TEAL, 0.06), (-5.2, -2.0, 2.4, TB_CORAL, 0.06)],
            dot_color=TB_MUTED,
            dot_opacity=0.14,
        )
        tl = Timeline(self, total_seconds(14))
        hud(self, tl, "TRACEBACK", TB_CREAM, TB_PANEL, TB_TEAL, track_color=TB_MUTED)

        heading = T("Same error, one fingerprint", size=34, color=TB_CREAM, weight=BOLD).move_to([0, 3.12, 0])
        sub = T("SHA-256 of language, exception type, normalized message and top frame", size=15.5, color=TB_MUTED).move_to([0, 2.66, 0])

        def machine_card(x, label, path, icon):
            box = panel(5.7, 1.42, TB_CODE, stroke=TB_PANEL, stroke_width=2).move_to([x, 1.88, 0])
            tag = T(label, size=11, color=TB_TEAL, weight=BOLD, font=MONO).move_to([x - 1.62, 2.3, 0])
            ib = icon_badge(icon, TB_PANEL, r=0.22).move_to([x + 2.35, 2.2, 0])
            p = T(path, size=12, color=TB_MUTED, font=MONO)
            if p.width > 4.9:
                p.scale_to_fit_width(4.9)
            p.move_to([x, 1.86, 0])
            err = T("ZeroDivisionError: division by zero", size=16, color=TB_CORAL, font=MONO).move_to([x, 1.47, 0])
            return VGroup(box, tag, ib, p, err)

        card_a = machine_card(-3.4, "MACHINE A · LINUX", 'File "/home/ada/project/report.py", line 12', icon_terminal(TB_CREAM, TB_TEAL))
        card_b = machine_card(3.4, "MACHINE B · WINDOWS", 'File "C:\\Users\\bob\\code\\report.py", line 15', icon_windows(TB_CREAM, TB_TEAL))

        fp_center = [0, 0.43, 0]
        fp_circle = Circle(radius=0.56, fill_color=TB_CODE, fill_opacity=1, stroke_color=TB_TEAL, stroke_width=2).move_to(fp_center)
        fp_icon = icon_fingerprint(TB_TEAL, TB_CREAM)
        factor = min(0.8 / max(fp_icon.width, 1e-3), 0.8 / max(fp_icon.height, 1e-3))
        fp_icon.scale(factor).move_to(fp_circle)
        ring = Arc(radius=0.66, start_angle=0, angle=PI * 1.5, color=TB_CORAL, stroke_width=3).move_to(fp_center)
        ring.add_updater(lambda m, dt: m.rotate(dt * 0.9, about_point=np.array(fp_center)))
        fp_group = VGroup(fp_circle, fp_icon)

        hash_box = panel(6.2, 1.12, TB_CODE, stroke=TB_TEAL, stroke_width=2).move_to([0, -0.82, 0])
        hash_val = T("83bc4e389b744153", size=26, color=TB_TEAL, weight=BOLD, font=MONO).move_to([0, -0.68, 0])
        hash_cap = T("first 16 hex characters", size=11.5, color=TB_MUTED).move_to([0, -1.13, 0])
        hash_group = VGroup(hash_box, hash_val, hash_cap)
        hash_flash = SurroundingRectangle(hash_box, color=TB_TEAL, stroke_width=3, buff=0.02)

        arr_a = arrow([-3.4, 1.12, 0], [-0.62, 0.48, 0], TB_MUTED, width=3)
        arr_b = arrow([3.4, 1.12, 0], [0.62, 0.48, 0], TB_MUTED, width=3)
        match_l = VGroup(check_badge(TB_CODE, TB_TEAL, r=0.13), pill("MATCH", TB_CODE, TB_TEAL, size=12.5)).arrange(RIGHT, buff=0.1).move_to([-4.45, -0.82, 0])
        match_r = VGroup(check_badge(TB_CODE, TB_TEAL, r=0.13), pill("MATCH", TB_CODE, TB_TEAL, size=12.5)).arrange(RIGHT, buff=0.1).move_to([4.45, -0.82, 0])

        diff_box = panel(10.6, 1.05, TB_PANEL, stroke=TB_LINE, radius=0.14).move_to([0, -2.55, 0])
        diff_text = T("TypeError: unsupported operand type(s)", size=15, color=TB_CREAM, font=MONO).move_to([-2.55, -2.55, 0])
        diff_pill = VGroup(cross_badge(TB_CODE, TB_CORAL, r=0.13), pill("DIFFERENT FINGERPRINT · NO MATCH", TB_CORAL, TB_CODE, size=11.5)).arrange(RIGHT, buff=0.1).move_to([2.75, -2.55, 0])
        diff_group = VGroup(diff_box, diff_text, diff_pill)

        tl.play(FadeIn(heading, shift=DOWN * 0.15), FadeIn(sub), run_time=0.7)
        tl.until(tl.total * 0.1)
        tl.play(FadeIn(card_a, shift=UP * 0.12), FadeIn(card_b, shift=UP * 0.12), run_time=0.7)
        tl.until(tl.total * 0.26)
        tl.play(Create(arr_a), Create(arr_b), FadeIn(fp_group, scale=0.85), run_time=0.75)
        self.add(ring)
        pulse_ring(self, fp_center, TB_TEAL, 0.6, period=2.6, opacity=0.3)
        for start, end in (([-3.4, 1.12, 0], [-0.3, 0.43, 0]), ([3.4, 1.12, 0], [0.3, 0.43, 0])):
            for off in (0.0, 0.5):
                flow_packet(self, start, end, TB_CORAL, period=1.7, offset=off)
        tl.until(tl.total * 0.4)
        tl.play(FadeIn(hash_group, shift=UP * 0.1), ShowPassingFlash(hash_flash.copy(), time_width=0.6), run_time=0.8)
        tl.until(tl.total * 0.55)
        tl.play(FadeIn(match_l, scale=1.15), FadeIn(match_r, scale=1.15), run_time=0.5)
        tl.until(tl.total * 0.7)
        tl.play(FadeIn(diff_group, shift=UP * 0.12), run_time=0.7)
        tl.hold()


class TracebackQuestions(Scene):
    def construct(self):
        backdrop(
            self,
            TB_BG,
            [(-4.8, 1.0, 3.0, TB_TEAL, 0.06), (4.8, -0.9, 3.0, TB_CORAL, 0.07)],
            dot_color=TB_MUTED,
            dot_opacity=0.14,
        )
        tl = Timeline(self, total_seconds(16))
        hud(self, tl, "TRACEBACK", TB_CREAM, TB_PANEL, TB_TEAL, track_color=TB_MUTED)

        heading = T("Six questions, one clear answer", size=34, color=TB_CREAM, weight=BOLD).move_to([0, 3.12, 0])
        sub = T("Plain-English analysis, checked before it reaches you", size=16.5, color=TB_MUTED).move_to([0, 2.66, 0])

        q_data = [
            ("What happened?", "question"),
            ("Where did it happen?", "pin"),
            ("Why did it happen?", "magnifier"),
            ("How do I fix it?", "wrench"),
            ("What concept to learn?", "spark"),
            ("How to prevent it?", "shield"),
        ]
        icons = {
            "question": icon_question(TB_CREAM, TB_CORAL),
            "pin": icon_pin(TB_CODE, TB_TEAL),
            "magnifier": icon_magnifier(TB_CREAM, TB_TEAL),
            "wrench": icon_wrench(TB_CREAM, TB_TEAL),
            "spark": icon_spark(TB_CREAM, TB_CORAL),
            "shield": icon_shield(TB_CREAM, TB_TEAL),
        }
        cards = []
        for i, (label, kind) in enumerate(q_data):
            x = (-4.15, 0, 4.15)[i % 3]
            y = 1.42 if i < 3 else 0.14
            card = panel(3.95, 1.12, TB_PANEL, stroke=TB_LINE).move_to([x, y, 0])
            ib = icon_badge(icons[kind], TB_CODE, r=0.22).move_to([x - 1.52, y, 0])
            text = T(label, size=17.5, color=TB_CREAM)
            if text.width > 2.9:
                text.scale_to_fit_width(2.9)
            text.move_to([x + 0.34, y, 0])
            cards.append(VGroup(card, ib, text))

        panel_box = panel(12.25, 1.62, TB_PANEL, stroke=TB_LINE).move_to([0, -1.62, 0])
        safeguards = [
            ("Timeout", "slow jobs stop early", icon_clock(TB_CREAM, TB_TEAL)),
            ("Strict check", "every AI reply is validated", icon_checklist(TB_CREAM, TB_TEAL)),
            ("Backup answer", "a labelled baseline if AI is down", icon_shield(TB_CREAM, TB_TEAL)),
        ]
        safe_items = []
        separators = []
        for j, (title, desc, icon) in enumerate(safeguards):
            x = (-4.05, 0, 4.05)[j]
            if j:
                separators.append(Line([x - 2.0, -1.0, 0], [x - 2.0, -2.24, 0], color=TB_LINE, stroke_width=1.5))
            ib = icon_badge(icon, TB_CODE, r=0.24).move_to([x - 1.45, -1.62, 0])
            t1 = T(title, size=16, color=TB_CREAM, weight=BOLD)
            t2 = T(desc, size=12, color=TB_MUTED)
            block = VGroup(t1, t2).arrange(DOWN, aligned_edge=LEFT, buff=0.08)
            if block.width > 3.4:
                block.scale_to_fit_width(3.4)
            block.move_to([x + 0.35, -1.62, 0])
            safe_items.append(VGroup(ib, block))

        tl.play(FadeIn(heading, shift=DOWN * 0.15), FadeIn(sub), run_time=0.7)
        for i, card in enumerate(cards):
            tl.until(tl.total * (0.06 + i * 0.08))
            tl.play(FadeIn(card, shift=UP * 0.12), run_time=0.45)
        tl.until(tl.total * 0.58)
        tl.play(FadeIn(panel_box, shift=UP * 0.12), run_time=0.5)
        for i, item in enumerate(safe_items):
            tl.until(tl.total * (0.62 + i * 0.08))
            group = [item]
            if i > 0:
                group.append(separators[i - 1])
            tl.play(*[FadeIn(g, shift=UP * 0.08) for g in group], run_time=0.45)
        tl.hold()


class TracebackStats(Scene):
    def construct(self):
        backdrop(
            self,
            TB_BG,
            [(-4.6, 0.8, 3.0, TB_TEAL, 0.06), (4.6, -0.8, 3.0, TB_CORAL, 0.07)],
            dot_color=TB_MUTED,
            dot_opacity=0.14,
        )
        tl = Timeline(self, total_seconds(12))
        hud(self, tl, "TRACEBACK", TB_CREAM, TB_PANEL, TB_TEAL, track_color=TB_MUTED)

        heading = T("Measured, not estimated", size=34, color=TB_CREAM, weight=BOLD).move_to([0, 3.12, 0])
        sub = T("Committed benchmark reports, CI, and the VS Code Marketplace", size=16.5, color=TB_MUTED).move_to([0, 2.66, 0])

        card1, fig1, track1 = stat_card_live(
            -4.75,
            1.15,
            174,
            lambda v: f"{int(round(v))} / 186",
            "detection decisions correct",
            "93.5% accuracy",
            TB_PANEL,
            TB_TEAL,
            TB_CREAM,
            TB_MUTED,
            width=3.6,
            height=2.0,
            icon=icon_magnifier(TB_CREAM, TB_TEAL),
            badge_bg=TB_CODE,
            badge_ring=TB_LINE,
        )
        card2 = stat_card(
            0,
            1.15,
            "0",
            "false positives",
            "across 186 benchmark cases",
            TB_PANEL,
            TB_CORAL,
            TB_CREAM,
            TB_MUTED,
            width=3.6,
            height=2.0,
            icon=icon_shield(TB_CREAM, TB_TEAL),
            badge_bg=TB_CODE,
            badge_ring=TB_LINE,
        )
        card3, fig3, track3 = stat_card_live(
            4.75,
            1.15,
            0.06,
            lambda v: f"{v:.2f} ms",
            "median pipeline latency",
            "rules only; no model",
            TB_PANEL,
            TB_TEAL,
            TB_CREAM,
            TB_MUTED,
            width=3.6,
            height=2.0,
            icon=icon_clock(TB_CREAM, TB_TEAL),
            badge_bg=TB_CODE,
            badge_ring=TB_LINE,
        )
        card4, fig4, track4 = stat_card_live(
            -3.0,
            -1.45,
            180,
            lambda v: f"{int(round(v))}",
            "automated tests in CI",
            "76 backend · 49 frontend · 55 extension",
            TB_PANEL,
            TB_CREAM,
            TB_CREAM,
            TB_MUTED,
            width=5.65,
            height=2.0,
            icon=icon_checklist(TB_CREAM, TB_TEAL),
            badge_bg=TB_CODE,
            badge_ring=TB_LINE,
        )
        card5 = stat_card(
            3.0,
            -1.45,
            "v1.2.0",
            "on the VS Code Marketplace",
            "Published December 2026",
            TB_PANEL,
            TB_CORAL,
            TB_CREAM,
            TB_MUTED,
            width=5.65,
            height=2.0,
            icon=icon_code_file(TB_CREAM, TB_CORAL),
            badge_bg=TB_CODE,
            badge_ring=TB_LINE,
        )

        tl.play(FadeIn(heading, shift=DOWN * 0.15), FadeIn(sub), run_time=0.7)
        tl.until(tl.total * 0.08)
        tl.play(FadeIn(card1, shift=UP * 0.12), run_time=0.32)
        self.add(fig1)
        tl.play(track1.animate.set_value(174), run_time=0.68)
        tl.until(tl.total * 0.2)
        tl.play(FadeIn(card2, shift=UP * 0.12), run_time=0.55)
        tl.until(tl.total * 0.32)
        tl.play(FadeIn(card3, shift=UP * 0.12), run_time=0.32)
        self.add(fig3)
        tl.play(track3.animate.set_value(0.06), run_time=0.58)
        tl.until(tl.total * 0.48)
        tl.play(FadeIn(card4, shift=UP * 0.12), run_time=0.32)
        self.add(fig4)
        tl.play(track4.animate.set_value(180), run_time=0.68)
        tl.until(tl.total * 0.64)
        tl.play(FadeIn(card5, shift=UP * 0.12), run_time=0.6)
        tl.hold()


class TracebackOutro(Scene):
    def construct(self):
        backdrop(
            self,
            TB_BG,
            [(0, -0.6, 4.0, TB_CORAL, 0.12), (-4.8, -2.4, 2.6, TB_TEAL, 0.08)],
            dot_color=TB_MUTED,
            dot_opacity=0.15,
        )
        tl = Timeline(self, total_seconds(7))
        hud(self, tl, "TRACEBACK", TB_CREAM, TB_PANEL, TB_TEAL, track_color=TB_MUTED)

        title = VGroup(
            T("Trace", size=58, color=TB_CREAM, weight=BOLD),
            T("back", size=58, color=TB_CORAL, weight=BOLD),
        ).arrange(RIGHT, buff=0.02).move_to([0, 2.55, 0])
        kicker = T("STOP GUESSING.", size=40, color=TB_CREAM, weight=BOLD).move_to([0, 1.35, 0])
        big = T("START FIXING.", size=66, color=TB_CORAL, weight=BOLD).move_to([0, 0.38, 0])
        if big.width > 10.2:
            big.scale_to_fit_width(10.2)
        rule = Line(LEFT, RIGHT, color=TB_TEAL, stroke_width=5).scale_to_fit_width(min(5.4, big.width)).move_to([0, -0.36, 0])

        cta = pill("TRY THE LIVE DEMO  →", TB_CODE, TB_CORAL, size=30, pad_x=0.65, pad_y=0.34).move_to([0, -1.12, 0])
        if cta.width > 8.6:
            cta.scale_to_fit_width(8.6)
        url = T("shervin-babaei.me/work/traceback", size=21, color=TB_CREAM, weight=BOLD, font=MONO).move_to([0, -2.02, 0])
        lock_icon = icon_badge(icon_lock(TB_CREAM, TB_TEAL), TB_PANEL, ring=TB_TEAL, r=0.22)
        sub_text = T("Free · Runs on your own computer · Python and JavaScript", size=17, color=TB_MUTED)
        sub_group = VGroup(lock_icon, sub_text).arrange(RIGHT, buff=0.2).move_to([0, -2.65, 0])

        chip_l = pill("LOCAL · NO CODE LEAVES YOUR MACHINE", TB_TEAL, TB_PANEL, size=10.5).rotate(-0.06).move_to([-5.0, 2.58, 0])
        chip_r = pill("PYTHON · JAVASCRIPT", TB_CORAL, TB_PANEL, size=10.5).rotate(0.06).move_to([5.05, 2.52, 0])

        tl.play(Write(title), FadeIn(chip_l, shift=DOWN * 0.1), FadeIn(chip_r, shift=DOWN * 0.1), run_time=0.8)
        tl.until(tl.total * 0.20)
        tl.play(FadeIn(kicker, shift=UP * 0.12), run_time=0.4)
        tl.play(FadeIn(big, shift=UP * 0.16, scale=1.2), Create(rule), run_time=0.55)
        tl.until(tl.total * 0.44)
        echo_pulse(self, cta.get_center(), cta.width, cta.height, TB_CORAL, period=1.7, offset=0.0)
        echo_pulse(self, cta.get_center(), cta.width, cta.height, TB_CORAL, period=1.7, offset=0.5)
        tl.play(FadeIn(cta, scale=1.16), FadeIn(url, shift=UP * 0.1), run_time=0.55)
        tl.play(FadeIn(sub_group, shift=UP * 0.1), run_time=0.4)
        tl.until(tl.total * 0.58)
        cta_click(self, tl, cta, pointer=TB_CREAM, edge=TB_CODE, ripple=TB_CREAM)
        bob(self, chip_l, amp=0.05, freq=0.35, phase=0.2)
        bob(self, chip_r, amp=0.05, freq=0.32, phase=1.6)
        tl.hold()


# ---------------------------------------------------------------------------
# SignalDesk
# ---------------------------------------------------------------------------


class SignalDeskTitle(Scene):
    def construct(self):
        flat_backdrop(self, SD_YELLOW, dot_color=SD_NAVY, dot_opacity=0.06)
        tl = Timeline(self, total_seconds(8))
        hud(self, tl, "SIGNALDESK", SD_CREAM, SD_NAVY, SD_NAVY)

        badge = pill("NEWS, SIDE BY SIDE", SD_CREAM, SD_NAVY, size=14.5).move_to([0, 2.3, 0])
        title = VGroup(
            T("Signal", size=104, color=SD_NAVY, weight=BOLD),
            T("Desk", size=104, color=SD_BLUE, weight=BOLD),
        ).arrange(RIGHT, buff=0.2).move_to([0, 0.75, 0])
        if title.width > 8.0:
            title.scale_to_fit_width(8.0)
        accent = Line(LEFT, RIGHT, color=SD_ORANGE, stroke_width=5).scale_to_fit_width(4.4).move_to([0, -0.3, 0])
        tagline = T("See what news sites agree on, and where they differ.", size=27, color=SD_NAVY).move_to([0, -1.02, 0])
        sub = T("One event. Many reports.", size=21, color="#3c4772").move_to([0, -1.56, 0])
        foot = pill("GROUPS REPORTS · COMPARES CLAIMS · SHOWS SOURCES", SD_CREAM, SD_NAVY, size=13).move_to([0, -2.72, 0])

        def mini_news(x, rot, label):
            box = panel(2.2, 1.42, SD_NAVY, stroke=SD_NAVY, radius=0.14).move_to([x, 0.1, 0])
            tag = T(label, size=9, color=SD_YELLOW, weight=BOLD, font=MONO).move_to([x, 0.58, 0])
            art = icon_news(SD_CREAM, SD_YELLOW).scale(0.62).move_to([x, -0.08, 0])
            return VGroup(box, tag, art).rotate(rot).move_to([x, 0.1, 0])

        card_l = mini_news(-5.38, -0.07, "REPORT A")
        card_r = mini_news(5.38, 0.07, "REPORT B")

        tl.play(FadeIn(badge, shift=DOWN * 0.15), run_time=0.6)
        tl.until(tl.total * 0.08)
        tl.play(Write(title), run_time=1.1)
        tl.until(tl.total * 0.28)
        tl.play(Create(accent), run_time=0.4)
        tl.play(FadeIn(tagline, shift=UP * 0.12), run_time=0.55)
        tl.play(FadeIn(sub, shift=UP * 0.12), run_time=0.45)
        tl.until(tl.total * 0.5)
        tl.play(FadeIn(card_l, shift=RIGHT * 0.2), FadeIn(card_r, shift=LEFT * 0.2), run_time=0.7)
        tl.until(tl.total * 0.68)
        tl.play(FadeIn(foot, shift=UP * 0.1), run_time=0.55)
        bob(self, card_l, amp=0.05, freq=0.35, phase=0.3)
        bob(self, card_r, amp=0.05, freq=0.32, phase=1.7)
        tl.hold()


class SignalDeskProblem(Scene):
    def construct(self):
        flat_backdrop(self, SD_CREAM, dot_color=SD_NAVY, dot_opacity=0.05)
        tl = Timeline(self, total_seconds(9))
        hud(self, tl, "SIGNALDESK", SD_CREAM, SD_NAVY, SD_NAVY)

        heading = T("One event, many reports", size=34, color=SD_NAVY, weight=BOLD).move_to([-2.64, 3.12, 0])
        sub = T("Different words. Different numbers.", size=17, color="#5a5f7a").move_to([-2.64, 2.66, 0])

        reports = []
        rows = [
            ("A", "OUTLET A", "Outage hits services overnight", "says 12"),
            ("B", "OUTLET B", "Restored after global disruption", "says 15"),
            ("C", "OUTLET C", "What we know about the outage", "one outlet"),
        ]
        left = -3.85
        for i, (letter, outlet, headline, chip_text) in enumerate(rows):
            y = 1.5 - i * 1.28
            box = panel(4.9, 1.18, "#fff8ea", stroke="#e2c58d").move_to([left, y, 0])
            badge = Circle(radius=0.19, fill_color=SD_NAVY, fill_opacity=1, stroke_width=0).move_to([left - 2.04, y + 0.27, 0])
            letter_m = T(letter, size=11, color=SD_CREAM, weight=BOLD).move_to(badge)
            tag = T(outlet, size=10.5, color=SD_BLUE, weight=BOLD, font=MONO).next_to(badge, RIGHT, buff=0.14)
            chip_fg = SD_CREAM if i < 2 else SD_NAVY
            chip_bg = SD_NAVY if i < 2 else "#e7d9b8"
            chip_m = pill(chip_text, chip_fg, chip_bg, size=11).move_to([left + 1.52, y + 0.27, 0])
            text = T(headline, size=15.2, color=SD_NAVY)
            if text.width > 4.35:
                text.scale_to_fit_width(4.35)
            text.move_to([left, y - 0.2, 0])
            reports.append(VGroup(box, badge, letter_m, tag, chip_m, text))
        example = T("Illustrative example", size=11.5, color="#8a7d5d").move_to([left, -2.22, 0])
        conflict = VGroup(
            Circle(radius=0.17, fill_color=SD_ORANGE, fill_opacity=1, stroke_width=0),
            T("≠", size=17, color=SD_CREAM, weight=BOLD),
        ).move_to([-1.62, 0.86, 0])

        story = panel(6.15, 4.3, SD_NAVY, stroke=SD_NAVY, radius=0.2).move_to([3.85, -0.1, 0])
        story_tag = T("ONE EVENT", size=11.5, color=SD_YELLOW, weight=BOLD, font=MONO).move_to([1.55, 1.62, 0])
        story_head = T("SignalDesk puts it in one story", size=20.5, color=SD_CREAM, weight=BOLD)
        if story_head.width > 5.35:
            story_head.scale_to_fit_width(5.35)
        story_head.move_to([3.85, 1.08, 0])
        story_rows = []
        row_specs = [
            ("Agreed", SD_GREEN, "two outlets match", "check"),
            ("Disputed", SD_ORANGE, "numbers differ by more than 5%", "alert"),
            ("Single", "#8b93b5", "only one outlet says it", "dot"),
        ]
        for i, (label, color, desc, kind) in enumerate(row_specs):
            y = 0.34 - i * 0.76
            if kind == "check":
                glyph = check_badge(SD_CREAM, SD_GREEN, r=0.13)
            elif kind == "alert":
                glyph = alert_badge(SD_CREAM, SD_ORANGE, r=0.13)
            else:
                glyph = Dot(radius=0.07, color=color)
            glyph.move_to([1.24, y, 0])
            name = T(label, size=19, color=color if kind != "dot" else SD_MUTED, weight=BOLD)
            desc_m = T(desc, size=14, color=SD_MUTED)
            pair = VGroup(name, desc_m).arrange(RIGHT, buff=0.18)
            if pair.width > 4.8:
                pair.scale_to_fit_width(4.8)
            pair.next_to(glyph, RIGHT, buff=0.18)
            story_rows.append(VGroup(glyph, pair))
        story_note = T("No winner is picked.", size=16, color=SD_YELLOW).move_to([3.85, -1.82, 0])

        flow_arrow = arrow([-1.35, 0.22, 0], [0.66, 0.22, 0], SD_NAVY, width=4)

        tl.play(FadeIn(heading, shift=DOWN * 0.15), FadeIn(sub), run_time=0.6)
        for i, rep in enumerate(reports):
            tl.until(tl.total * (0.1 + i * 0.11))
            tl.play(FadeIn(rep, shift=RIGHT * 0.18), run_time=0.55)
        tl.play(FadeIn(example), FadeIn(conflict, scale=1.15), run_time=0.4)
        tl.until(tl.total * 0.48)
        tl.play(GrowArrow(flow_arrow), run_time=0.45)
        flow_packet(self, [-1.35, 0.22, 0], [0.66, 0.22, 0], SD_ORANGE, period=1.2, offset=0.0, radius=0.045)
        tl.until(tl.total * 0.52)
        tl.play(FadeIn(story, shift=UP * 0.15), FadeIn(story_tag), FadeIn(story_head), run_time=0.6)
        for i, row in enumerate(story_rows):
            tl.until(tl.total * (0.62 + i * 0.08))
            tl.play(FadeIn(row, shift=LEFT * 0.12), run_time=0.5)
        tl.until(tl.total * 0.86)
        tl.play(FadeIn(story_note), run_time=0.45)
        tl.hold()


class SignalDeskPipeline(Scene):
    def construct(self):
        flat_backdrop(self, SD_CREAM, dot_color=SD_NAVY, dot_opacity=0.05)
        tl = Timeline(self, total_seconds(14))
        hud(self, tl, "SIGNALDESK", SD_CREAM, SD_NAVY, SD_NAVY)

        heading = T("From feeds to one story", size=34, color=SD_NAVY, weight=BOLD).move_to([0, 3.12, 0])
        sub = T("The server does the reading and grouping for you.", size=17, color="#5a5f7a").move_to([0, 2.66, 0])

        y = 0.52
        node_x = [-5.3, -1.77, 1.77, 5.3]
        stroke = "#d9b87a"
        nodes = [
            node_card(node_x[0], y, "News feeds", ["Fetched on a schedule", "Duplicates removed"], "#fff8ea", SD_NAVY, "#4b5070", icon=icon_badge(icon_rss(SD_CREAM, SD_YELLOW), SD_NAVY, r=0.32), stroke=stroke),
            node_card(node_x[1], y, "Read the page", ["Full text pulled in", "AI is optional"], "#fff8ea", SD_NAVY, "#4b5070", icon=icon_badge(icon_spark(SD_CREAM, SD_YELLOW), SD_NAVY, r=0.32), stroke=stroke),
            node_card(node_x[2], y, "Group reports", ["Shared headline words", "Within 48 hours"], "#fff8ea", SD_NAVY, "#4b5070", icon=icon_badge(icon_merge(SD_CREAM, SD_YELLOW), SD_NAVY, r=0.32), stroke=stroke),
            node_card(node_x[3], y, "Compare claims", ["Agreed or disputed", "Single kept apart"], "#fff8ea", SD_NAVY, "#4b5070", icon=icon_badge(icon_chart(SD_CREAM, SD_YELLOW), SD_NAVY, r=0.32), stroke=stroke),
        ]
        arrows = [
            arrow([node_x[i] + 1.45, y, 0], [node_x[i + 1] - 1.45, y, 0], SD_NAVY, width=4)
            for i in range(3)
        ]
        notes = [
            pill("AI IS OPTIONAL", SD_NAVY, SD_YELLOW, size=11.5).move_to([node_x[1], -1.12, 0]),
            pill("48-HOUR LIMIT", SD_CREAM, SD_NAVY, size=11.5).move_to([node_x[2], -1.12, 0]),
            pill("NO WINNER PICKED", SD_CREAM, SD_NAVY, size=10.5).move_to([node_x[3], -1.12, 0]),
        ]
        bottom = T("Without AI, the rules still group reports and compare every claim.", size=18, color="#3c4772").move_to([0, -1.95, 0])
        no_keys = pill("WORKS WITH NO API KEYS", SD_CREAM, SD_GREEN, size=13).move_to([0, -2.68, 0])

        tl.play(FadeIn(heading, shift=DOWN * 0.15), FadeIn(sub), run_time=0.7)
        tl.until(tl.total * 0.06)
        tl.play(FadeIn(nodes[0], shift=UP * 0.15), run_time=0.55)
        for i, at in [(1, 0.19), (2, 0.36), (3, 0.53)]:
            tl.until(tl.total * at)
            tl.play(GrowArrow(arrows[i - 1]), run_time=0.4)
            for off in (0.0, 0.5):
                flow_packet(self, [node_x[i - 1] + 1.45, y, 0], [node_x[i] - 1.45, y, 0], SD_BLUE, period=1.5, offset=off)
            group = [nodes[i]]
            if i == 1:
                group.append(notes[0])
            tl.play(*[FadeIn(g, shift=UP * 0.15) for g in group], run_time=0.6)
        tl.until(tl.total * 0.67)
        tl.play(FadeIn(notes[1], shift=UP * 0.1), FadeIn(notes[2], shift=UP * 0.1), FadeIn(bottom), run_time=0.55)
        tl.until(tl.total * 0.82)
        tl.play(FadeIn(no_keys, scale=1.08), run_time=0.5)
        tl.hold()


class SignalDeskRules(Scene):
    def construct(self):
        flat_backdrop(self, SD_NAVY, dot_color=SD_MUTED, dot_opacity=0.06)
        tl = Timeline(self, total_seconds(17))
        hud(self, tl, "SIGNALDESK", SD_CREAM, SD_CARD, SD_YELLOW, track_color=SD_MUTED)

        heading = T("How claims are compared", size=34, color=SD_CREAM, weight=BOLD).move_to([0, 3.12, 0])
        sub = T("Simple rules. No AI needed.", size=16.5, color=SD_MUTED).move_to([0, 2.66, 0])

        data = [
            ("AGREED", SD_GREEN, "Two or more outlets say the same thing. Their numbers are within 5%.", "agree", ("12", "12.4")),
            ("DISPUTED", SD_ORANGE, "Two or more outlets say the same thing. Their numbers differ by more than 5%.", "dispute", ("12", "15")),
            ("SINGLE", "#8b93b5", "Only one outlet reports it. It stays apart, not disputed.", "single", ("12",)),
        ]
        rows = []
        for i, (label, color, text, kind, values) in enumerate(data):
            y = 1.42 - i * 1.42
            box = panel(11.8, 1.22, SD_CARD, stroke=SD_LINE, radius=0.16).move_to([0, y, 0])
            tag_pill = pill(label, SD_CREAM if color != "#8b93b5" else SD_NAVY, color, size=13.5).move_to([-4.85, y, 0])
            body = T(text, size=17.5, color=SD_CREAM)
            if body.width > 6.2:
                body.scale_to_fit_width(6.2)
            body.move_to([-0.45, y, 0])
            art_parts = [pill(v, SD_CREAM if color != "#8b93b5" else SD_NAVY, "#34407a" if kind != "single" else "#8b93b5", size=12) for v in values]
            if kind == "agree":
                art_parts.append(T("≤ 5%", size=11, color=SD_GREEN, weight=BOLD))
                art_parts.append(check_badge(SD_NAVY, SD_GREEN, r=0.13))
            elif kind == "dispute":
                art_parts.append(T("> 5%", size=11, color=SD_ORANGE, weight=BOLD))
                art_parts.append(alert_badge(SD_NAVY, SD_ORANGE, r=0.13))
            else:
                art_parts.append(T("1 source", size=11.5, color=SD_MUTED))
            art = VGroup(*art_parts).arrange(RIGHT, buff=0.1)
            if art.width > 2.35:
                art.scale_to_fit_width(2.35)
            art.move_to([4.52, y, 0])
            rows.append(VGroup(box, tag_pill, body, art))

        banner_box = panel(11.8, 0.72, "#2a346b", stroke=SD_LINE, radius=0.36).move_to([0, -2.72, 0])
        banner_icon = icon_badge(icon_shield(SD_CREAM, SD_YELLOW), SD_NAVY, ring=SD_YELLOW, r=0.19).move_to([-4.85, -2.72, 0])
        banner_text = T("No winner is picked. Every claim shows its source.", size=17.5, color=SD_CREAM).move_to([0.35, -2.72, 0])
        banner_group = VGroup(banner_box, banner_icon, banner_text)

        tl.play(FadeIn(heading, shift=DOWN * 0.15), FadeIn(sub), run_time=0.7)
        for i, row in enumerate(rows):
            tl.until(tl.total * (0.1 + i * 0.18))
            tl.play(FadeIn(row, shift=UP * 0.15), run_time=0.65)
        tl.until(tl.total * 0.74)
        tl.play(FadeIn(banner_group, shift=UP * 0.12), run_time=0.6)
        tl.hold()


class SignalDeskHealth(Scene):
    def construct(self):
        flat_backdrop(self, SD_NAVY, dot_color=SD_MUTED, dot_opacity=0.06)
        tl = Timeline(self, total_seconds(17))
        hud(self, tl, "SIGNALDESK", SD_CREAM, SD_CARD, SD_YELLOW, track_color=SD_MUTED)

        heading = T("What p50 and p95 mean", size=34, color=SD_CREAM, weight=BOLD).move_to([0, 3.12, 0])
        sub = T("Latency = how long one news fetch takes.", size=18, color=SD_MUTED).move_to([0, 2.66, 0])

        chart_box = panel(8.3, 4.35, SD_CARD, stroke=SD_LINE, radius=0.16).move_to([-2.4, 0.0, 0])
        base_y = -1.65
        x0 = -6.2
        count = 100
        bw, gap = 0.062, 0.006
        bars = VGroup()
        for i in range(count):
            frac = i / (count - 1)
            height = 0.22 + 2.65 * (frac**2.2) + (0.22 if i >= 95 else 0.0)
            bar_color = SD_BLUE if i < 50 else (SD_GREEN if i < 95 else SD_ORANGE)
            bar = Rectangle(width=bw, height=height, fill_color=bar_color, fill_opacity=1, stroke_width=0)
            bar.move_to([x0 + i * (bw + gap) + bw / 2, base_y + height / 2, 0])
            bars.add(bar)
        baseline = Line([-6.4, base_y, 0], [0.85, base_y, 0], color=SD_LINE, stroke_width=2)
        caption = T("Sorted fetch times (illustration)", size=11.5, color=SD_MUTED).move_to([-2.4, -1.95, 0])
        x50 = x0 + 49 * (bw + gap) + bw / 2
        x95 = x0 + 94 * (bw + gap) + bw / 2
        line50 = DashedLine(start=[x50, base_y, 0], end=[x50, 1.55, 0], color=SD_YELLOW, stroke_width=3, dash_length=0.07)
        line95 = DashedLine(start=[x95, base_y, 0], end=[x95, 1.55, 0], color=SD_YELLOW, stroke_width=3, dash_length=0.07)
        tag50 = pill("p50", SD_NAVY, SD_YELLOW, size=12).move_to([x50, 1.84, 0])
        tag95 = pill("p95", SD_NAVY, SD_YELLOW, size=12).move_to([x95, 1.84, 0])

        def callout(y, tag, line1, line2, small):
            box = panel(4.3, 1.72, SD_CARD, stroke=SD_LINE, radius=0.16).move_to([4.35, y, 0])
            tag_p = pill(tag, SD_NAVY, SD_YELLOW, size=13.5).move_to([4.35 - 2.15 + 0.5, y + 0.55, 0])
            l1 = T(line1, size=15.5, color=SD_CREAM, weight=BOLD).move_to([4.35, y + 0.18, 0])
            l2 = T(line2, size=15.5, color=SD_CREAM, weight=BOLD).move_to([4.35, y - 0.06, 0])
            s = T(small, size=11.5, color=SD_MUTED).move_to([4.35, y - 0.45, 0])
            return VGroup(box, tag_p, l1, l2, s)

        card50 = callout(1.05, "p50", "Half of fetches finish", "faster than this time.", "50 out of 100 fetches")
        card95 = callout(-0.86, "p95", "95 out of 100 fetches finish", "faster than this time.", "Only the slowest 5 are above it")

        bar_box = panel(12.05, 0.62, "#2a346b", stroke=SD_LINE, radius=0.32).move_to([0, -2.74, 0])
        bar_text = T("Every fetch and failure is logged. A dead feed is a failure, not \"zero new articles\".", size=14.5, color=SD_CREAM).move_to([0, -2.74, 0])

        tl.play(FadeIn(heading, shift=DOWN * 0.15), FadeIn(sub), run_time=0.7)
        tl.until(tl.total * 0.07)
        tl.play(FadeIn(chart_box), FadeIn(baseline), FadeIn(caption), run_time=0.55)
        tl.until(tl.total * 0.14)
        tl.play(LaggedStart(*[GrowFromEdge(bar, DOWN) for bar in bars], lag_ratio=0.012), run_time=1.8)
        tl.until(tl.total * 0.4)
        tl.play(Create(line50), FadeIn(tag50, shift=UP * 0.08), run_time=0.5)
        tl.play(FadeIn(card50, shift=LEFT * 0.1), run_time=0.5)
        tl.until(tl.total * 0.6)
        tl.play(Create(line95), FadeIn(tag95, shift=UP * 0.08), run_time=0.5)
        tl.play(FadeIn(card95, shift=LEFT * 0.1), run_time=0.5)
        tl.until(tl.total * 0.82)
        tl.play(FadeIn(bar_box, shift=UP * 0.1), FadeIn(bar_text, shift=UP * 0.1), run_time=0.55)
        tl.hold()


class SignalDeskGuard(Scene):
    def construct(self):
        flat_backdrop(self, SD_NAVY, dot_color=SD_MUTED, dot_opacity=0.06)
        tl = Timeline(self, total_seconds(14))
        hud(self, tl, "SIGNALDESK", SD_CREAM, SD_CARD, SD_YELLOW, track_color=SD_MUTED)

        heading = T("Safe with feeds from visitors", size=34, color=SD_CREAM, weight=BOLD).move_to([0, 3.12, 0])
        sub = T("Every link is checked. Every workspace stays private.", size=17, color=SD_MUTED).move_to([0, 2.66, 0])

        def feature_card(x, title, icon, rows, footer):
            box = panel(5.85, 4.35, SD_CARD, stroke=SD_LINE, radius=0.18).move_to([x, 0.0, 0])
            ib = icon_badge(icon, SD_NAVY, r=0.27).move_to([x - 2.22, 1.62, 0])
            head = T(title, size=21, color=SD_CREAM, weight=BOLD).next_to(ib, RIGHT, buff=0.18)
            content = []
            for i, text in enumerate(rows):
                y = 0.86 - i * 0.64
                tick = check_badge(SD_NAVY, SD_GREEN, r=0.12).move_to([x - 2.5, y, 0])
                body = T(text, size=14.5, color=SD_CREAM)
                if body.width > 4.55:
                    body.scale_to_fit_width(4.55)
                body.next_to(tick, RIGHT, buff=0.16)
                content.append(VGroup(tick, body))
            foot = pill(footer, SD_NAVY, SD_YELLOW, size=10.5)
            if foot.width > 5.0:
                foot.scale_to_fit_width(5.0)
            foot.move_to([x, -1.6, 0])
            return VGroup(box, ib, head, *content, foot), content, foot

        left, left_rows, left_foot = feature_card(
            -3.15,
            "Feed link check",
            icon_shield(SD_CREAM, SD_YELLOW),
            [
                "Checks the link before fetching",
                "Checks every redirect too",
                "Blocks private network addresses",
                "Connects to the exact address checked",
            ],
            "A FAKE ADDRESS CANNOT REDIRECT IT",
        )
        right, right_rows, right_foot = feature_card(
            3.15,
            "Private workspaces",
            icon_lock(SD_CREAM, SD_YELLOW),
            [
                "Each visitor gets their own space",
                "Signed token, no account needed",
                "Visitor feeds stay separate",
                "Per-visitor rate limits",
            ],
            "READ-ONLY DEMO · NO SIGN-UP",
        )

        bar_box = panel(11.8, 0.62, "#2a346b", stroke=SD_LINE, radius=0.32).move_to([0, -2.7, 0])
        bar_text = T("Signed tokens · per-visitor limits · separate feeds", size=15, color=SD_CREAM).move_to([0, -2.7, 0])
        bar = VGroup(bar_box, bar_text)

        tl.play(FadeIn(heading, shift=DOWN * 0.15), FadeIn(sub), run_time=0.7)
        tl.until(tl.total * 0.08)
        tl.play(FadeIn(left, shift=UP * 0.12), run_time=0.55)
        for i, row in enumerate(left_rows):
            tl.until(tl.total * (0.16 + i * 0.075))
            tl.play(FadeIn(row, shift=RIGHT * 0.1), run_time=0.4)
        tl.until(tl.total * 0.46)
        tl.play(FadeIn(left_foot, shift=UP * 0.08), run_time=0.45)
        tl.until(tl.total * 0.56)
        tl.play(FadeIn(right, shift=UP * 0.12), run_time=0.55)
        for i, row in enumerate(right_rows):
            tl.until(tl.total * (0.64 + i * 0.075))
            tl.play(FadeIn(row, shift=RIGHT * 0.1), run_time=0.4)
        tl.until(tl.total * 0.9)
        tl.play(FadeIn(right_foot, shift=UP * 0.08), run_time=0.4)
        tl.until(tl.total * 0.95)
        tl.play(FadeIn(bar, shift=UP * 0.08), run_time=0.45)
        tl.hold()


class SignalDeskStats(Scene):
    def construct(self):
        flat_backdrop(self, SD_NAVY, dot_color=SD_MUTED, dot_opacity=0.06)
        tl = Timeline(self, total_seconds(12))
        hud(self, tl, "SIGNALDESK", SD_CREAM, SD_CARD, SD_YELLOW, track_color=SD_MUTED)

        heading = T("Built to show its working", size=34, color=SD_CREAM, weight=BOLD).move_to([0, 3.12, 0])
        sub = T("Tests, privacy, and safety checks", size=16.5, color=SD_MUTED).move_to([0, 2.66, 0])

        badge_bg = "#2a346b"
        card1, fig1, track1 = stat_card_live(
            -3.0,
            1.08,
            332,
            lambda v: f"{int(round(v))}",
            "automated tests",
            "network and AI replaced with fakes",
            SD_CARD,
            SD_YELLOW,
            SD_CREAM,
            SD_MUTED,
            width=5.6,
            height=2.02,
            icon=icon_checklist(SD_CREAM, SD_YELLOW),
            badge_bg=badge_bg,
            badge_ring=SD_LINE,
        )
        card2 = stat_card(
            3.0,
            1.08,
            "0",
            "API keys required",
            "the rules work when AI is off",
            SD_CARD,
            SD_YELLOW,
            SD_CREAM,
            SD_MUTED,
            width=5.6,
            height=2.02,
            icon=icon_key(SD_CREAM, SD_YELLOW),
            badge_bg=badge_bg,
            badge_ring=SD_LINE,
        )
        card3 = stat_card(
            -3.0,
            -1.32,
            "Private",
            "visitor workspaces",
            "signed, stateless tokens; isolated feeds",
            SD_CARD,
            SD_CREAM,
            SD_CREAM,
            SD_MUTED,
            width=5.6,
            height=2.02,
            icon=icon_lock(SD_CREAM, SD_YELLOW),
            badge_bg=badge_bg,
            badge_ring=SD_LINE,
        )
        card4 = stat_card(
            3.0,
            -1.32,
            "Checked",
            "every visitor feed URL",
            "private addresses blocked; exact address checked",
            SD_CARD,
            SD_CREAM,
            SD_CREAM,
            SD_MUTED,
            width=5.6,
            height=2.02,
            icon=icon_shield(SD_CREAM, SD_YELLOW),
            badge_bg=badge_bg,
            badge_ring=SD_LINE,
        )

        tl.play(FadeIn(heading, shift=DOWN * 0.15), FadeIn(sub), run_time=0.7)
        tl.until(tl.total * 0.12)
        tl.play(FadeIn(card1, shift=UP * 0.12), run_time=0.34)
        self.add(fig1)
        tl.play(track1.animate.set_value(332), run_time=0.76)
        tl.until(tl.total * 0.3)
        tl.play(FadeIn(card2, shift=UP * 0.12), run_time=0.6)
        tl.until(tl.total * 0.5)
        tl.play(FadeIn(card3, shift=UP * 0.12), run_time=0.6)
        tl.until(tl.total * 0.7)
        tl.play(FadeIn(card4, shift=UP * 0.12), run_time=0.6)
        tl.hold()


class SignalDeskOutro(Scene):
    def construct(self):
        flat_backdrop(self, SD_YELLOW, dot_color=SD_NAVY, dot_opacity=0.06)
        tl = Timeline(self, total_seconds(7))
        hud(self, tl, "SIGNALDESK", SD_CREAM, SD_NAVY, SD_NAVY)

        title = VGroup(
            T("Signal", size=58, color=SD_NAVY, weight=BOLD),
            T("Desk", size=58, color=SD_BLUE, weight=BOLD),
        ).arrange(RIGHT, buff=0.16).move_to([0, 2.55, 0])
        kicker = T("DON'T JUST READ THE NEWS.", size=38, color=SD_NAVY, weight=BOLD).move_to([0, 1.38, 0])
        big = T("COMPARE IT.", size=68, color=SD_BLUE, weight=BOLD).move_to([0, 0.38, 0])
        if big.width > 10.2:
            big.scale_to_fit_width(10.2)
        rule = Line(LEFT, RIGHT, color=SD_ORANGE, stroke_width=5).scale_to_fit_width(min(5.4, big.width)).move_to([0, -0.36, 0])

        cta = pill("TRY THE LIVE DEMO  →", SD_CREAM, SD_NAVY, size=30, pad_x=0.65, pad_y=0.34).move_to([0, -1.12, 0])
        if cta.width > 8.6:
            cta.scale_to_fit_width(8.6)
        url = T("shervin-babaei.me/work/signaldesk", size=21, color=SD_NAVY, weight=BOLD, font=MONO).move_to([0, -2.02, 0])
        sub = T("Read-only demo · No sign-up needed", size=18, color="#3c4772").move_to([0, -2.66, 0])

        chip_l = pill("AGREED", SD_CREAM, SD_GREEN, size=12).rotate(-0.06).move_to([-5.05, 2.58, 0])
        chip_r = pill("DISPUTED", SD_CREAM, SD_ORANGE, size=12).rotate(0.06).move_to([5.05, 2.52, 0])

        tl.play(Write(title), FadeIn(chip_l, shift=DOWN * 0.1), FadeIn(chip_r, shift=DOWN * 0.1), run_time=0.8)
        tl.until(tl.total * 0.20)
        tl.play(FadeIn(kicker, shift=UP * 0.12), run_time=0.4)
        tl.play(FadeIn(big, shift=UP * 0.16, scale=1.2), Create(rule), run_time=0.55)
        tl.until(tl.total * 0.44)
        echo_pulse(self, cta.get_center(), cta.width, cta.height, SD_NAVY, period=1.7, offset=0.0)
        echo_pulse(self, cta.get_center(), cta.width, cta.height, SD_NAVY, period=1.7, offset=0.5)
        tl.play(FadeIn(cta, scale=1.16), FadeIn(url, shift=UP * 0.1), run_time=0.55)
        tl.play(FadeIn(sub, shift=UP * 0.1), run_time=0.4)
        tl.until(tl.total * 0.58)
        cta_click(self, tl, cta, pointer=SD_CREAM, edge=SD_NAVY, ripple=SD_ORANGE)
        bob(self, chip_l, amp=0.05, freq=0.35, phase=0.2)
        bob(self, chip_r, amp=0.05, freq=0.32, phase=1.6)
        tl.hold()

