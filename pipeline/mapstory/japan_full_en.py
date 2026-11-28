"""The Entire History of Japan in 5 Minutes (tiếng Anh, khung ngang). Phong cách "tài liệu tỉnh bơ":
giọng kể nghiêm, tiếng cười đến từ hình, chữ, biểu cảm, âm thanh; đoạn chiến tranh / bom nguyên tử / 2011: nghiêm túc, không đùa.

python3 pipeline/mapstory/japan_full_en.py <geo_dir> <vo_dir> <out.mp4> [giây,giây…]
Biến môi trường: GLOBE_A (khung địa cầu mở đầu), GLOBE_B (địa cầu Thế chiến + kết), ART (khung bình gốm + katana),
SFX, SFX_OLD (tiếng động), MUSIC (nhạc nền đã ghép sẵn)
"""
import io, json, math, os, subprocess, sys
from multiprocessing import Pool
import numpy as np
import cairosvg
from PIL import Image, ImageFont

sys.path.insert(0, os.path.dirname(__file__))
from demo import clamp, prog, ease_io, ease_out, ease_back, lerp, mix, outlined, make_texture, OUT, LAND, LAND_EDGE, SEA
from ftx import build_captions
from plaza_1985 import W, H, lbl, big, window, YEL, BRN, JP_COL, car, tv
from plaza_globe_test import projector
from vn_intro import HOANG_SA, TRUONG_SA
import japan_5min as J
import japan_kit as K

FPS, LANG = 30, "en"
COSF = J.COSF
MONGOL, VNC = "#9a6a2a", "#d23a2f"
CLANS = J.CLANS
G = {}
HL = {"Jomon,", "pottery.", "Earth.", "rice", "rice.", "Great", "Pyramid", "Giza.", "legend,", "Buddhism", "Nara,", "copying", "Kyoto,",
      "Genji,", "novel.", "swords", "notes.", "shogun.", "reigned.", "ruled.", "katana.", "arguments.", "Mongols", "Kublai", "Khan,", "wall.",
      "weather", "side.", "Dai", "Viet,", "Warring", "States", "accurate.", "guns.", "year.", "Oda", "Nobunaga", "Toyotomi", "Hideyoshi",
      "Tokugawa", "Ieyasu", "waited", "Sekigahara,", "Edo.", "door.", "Mostly.", "Perry", "polite", "Tokyo.", "Retired.", "topknot",
      "China.", "Russia,", "Olympics,", "bullet", "train", "second-largest", "California.", "popped.", "thirty-four", "anime,", "games.",
      "door.", "History", "World."}

def T(k):
    return G["T"][k]

def E(k):
    return G["T"][k + "_end"]

def wt(sid, s, off=0.0):
    ch = G["chars"][sid]
    txt = "".join(c for c, _ in ch)
    i = txt.find(s)
    return (ch[i][1] if i >= 0 else T(sid)) + off

def serious(t):
    """mức "nghiêm túc" 0..1: tối màu, ẩn đồng hồ, không đùa"""
    a = window(t, T("e30"), E("e33") + 0.8, 0.8, 0.8)
    b = window(t, T("e38") - 0.3, E("e38") + 0.6, 0.4, 0.6)
    return max(a, b)

# ---------- cảnh ----------
def scenes():
    return [("globeA", -1), ("pot", T("e02") - 0.2), ("map", T("e04") - 0.2), ("katana", T("e13") - 0.2), ("map", T("e14") - 0.2),
            ("globeB", T("e31") - 0.2), ("map", T("e34") - 0.2), ("globeB", T("e41") - 0.2)]

def scene_of(t):
    cur = G["sc"][0]
    for s_ in G["sc"]:
        if t >= s_[1]:
            cur = s_
    return cur

# ---------- bản đồ 2D ----------
def map_keys():
    k = {"e04": (129.3, 35.0, 60), "e05": (135.3, 34.8, 95), "e06": (136.5, 36.2, 48), "e07": (132.5, 35.6, 50), "e08": (135.7, 34.9, 140),
         "e11": (132.6, 34.4, 75), "e12": (137.0, 35.6, 55), "e14": (124.0, 34.0, 30), "e15": (130.4, 33.65, 150), "e15b": (129.0, 33.6, 52),
         "e16": (130.0, 33.9, 70), "e17": (112.0, 22.5, 20), "e18": (137.5, 37.2, 44), "e19": (131.0, 31.6, 55), "e20": (137.5, 37.2, 44),
         "e22": (137.6, 35.6, 75), "e23": (136.0, 36.5, 40), "e25": (140.6, 35.1, 90), "e26": (139.8, 35.6, 110), "e27": (139.6, 35.6, 140),
         "e29": (128.0, 38.5, 22), "e30": (131.0, 35.0, 22), "e34": (137.3, 35.3, 62), "e36": (139.75, 35.68, 160), "e37": (139.0, 36.0, 60),
         "e38": (140.8, 38.4, 62), "e39": (137.5, 37.2, 44)}
    out = []
    for key, v in k.items():
        tk = wt("e15", "In 1281") if key == "e15b" else T(key)
        out.append((tk - 0.3, v))
    return sorted(out)

def map_cam(t):
    ks = G["mkeys"]
    cur, prev, t0 = ks[0][1], ks[0][1], ks[0][0]
    for i, (tk, v) in enumerate(ks):
        if t >= tk:
            cur, t0, prev = v, tk, (ks[i - 1][1] if i else v)
    k = ease_io(prog(t, t0, t0 + 1.2))
    lon, lat, s = (lerp(a, b, k) for a, b in zip(prev, cur))
    s *= 1 + 0.008 * (t - t0)
    tx, ty = W / 2 - lon * COSF * s, H * 0.46 + lat * s
    return (lambda lo, la: (lo * COSF * s + tx, -la * s + ty)), s, tx, ty

def pref_fill(i, x, t):
    s0, u0 = T("e18"), T("e20") + 0.5
    if t < s0 - 0.2:
        return LAND
    clan = CLANS[(i * 5 + int((t - s0) * 1.6 + (i % 3) * .37)) % len(CLANS)]
    col = mix(LAND, clan, prog(t, s0 - 0.2, s0 + 0.6))
    xs = [p[1] for p in G["prefs"]]
    order = (x - min(xs)) / (max(xs) - min(xs))
    m = prog(t, u0 + order * 4.5, u0 + order * 4.5 + 0.5)
    return mix(col, JP_COL, m)

def map_bg(t):
    P, s, tx, ty = map_cam(t)
    sw = 2.0 / s
    mk = window(t, T("e14"), E("e17") + 0.3, 0.5, 0.5)
    vk = window(t, T("e17"), E("e17") + 0.3, 0.4, 0.5)
    p = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}"><rect width="{W}" height="{H}" fill="{SEA}"/>',
         f'<g transform="matrix({s},0,0,{s},{tx},{ty})">', f'<g transform="translate({4 / s},{6 / s})" fill="#2e5d5c" opacity="0.45">']
    p += [f'<path d="{d}"/>' for _, d in G["cs"]] + [f'<path d="{d}"/>' for *_, d in G["prefs"]]
    p.append("</g>")
    for c, d in G["cs"]:
        f = mix(LAND, MONGOL, mk) if c in ("CHN", "MNG", "PRK", "KOR") else (mix(LAND, VNC, vk) if c == "VNM" else LAND)
        p.append(f'<path d="{d}" fill="{f}" stroke="{LAND_EDGE}" stroke-width="{sw:.4f}" stroke-linejoin="round"/>')
    for i, (_, x, y, d) in enumerate(G["prefs"]):
        f = pref_fill(i, x, t)
        p.append(f'<path d="{d}" fill="{f}" stroke="{mix(f, "#3b1d0a", .45)}" stroke-width="{sw * .8:.4f}" stroke-linejoin="round"/>')
    vf = mix(LAND, VNC, vk)
    for lon, lat in HOANG_SA + TRUONG_SA:
        p.append(f'<circle cx="{lon * COSF:.3f}" cy="{-lat:.3f}" r="{5 / s:.4f}" fill="{vf}" stroke="{mix(vf, "#3b1d0a", .45)}" stroke-width="{sw:.4f}"/>')
    p.append("</g></svg>")
    return "".join(p)

# ---------- đạo cụ chung ----------
def bubble(x, y, text, k, size=44):
    if k <= 0:
        return ""
    w = G["font"].getlength(text) * size / 66 + 60
    return (f'<g transform="translate({x:.0f},{y:.0f}) scale({ease_back(min(1, k)):.3f})">'
            f'<path d="M -20 40 L -50 80 L 10 40 Z" fill="#ffffff" stroke="{OUT}" stroke-width="6" stroke-linejoin="round"/>'
            f'<rect x="{-w / 2:.0f}" y="-44" width="{w:.0f}" height="88" rx="40" fill="#ffffff" stroke="{OUT}" stroke-width="6"/>'
            f'<rect x="{-w / 2 + 4:.0f}" y="30" width="{w - 8:.0f}" height="14" fill="#ffffff"/>'
            f'<text y="{size * 0.36:.0f}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="{size}" fill="#141414">{text}</text></g>')

def tag(x, y, text, k, fill="#fff6e0", col="#3b2a1a", size=52, rot=-3):
    if k <= 0:
        return ""
    w = G["font"].getlength(text) * size / 66 + 60
    return (f'<g transform="translate({x:.0f},{y:.0f}) rotate({rot}) scale({ease_back(min(1, k)):.3f})">'
            f'<rect x="{-w / 2:.0f}" y="-{size * 0.95:.0f}" width="{w:.0f}" height="{size * 1.7:.0f}" rx="14" fill="{fill}" stroke="{OUT}" stroke-width="6"/>'
            f'<text y="{size * 0.32:.0f}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="{size}" fill="{col}">{text}</text></g>')

def note(x, y, text, a, size=34, anchor="middle"):
    if a <= 0:
        return ""
    return f'<g opacity="{a:.2f}">' + outlined(f'x="{x}" y="{y}" text-anchor="{anchor}" font-family="Inter" font-weight="800" font-size="{size}"', text, "#ffffff", "#141414", 8) + "</g>"

def stamp_x(x, y, k, w=200):
    if k <= 0:
        return ""
    return (f'<g transform="translate({x},{y}) scale({lerp(2.2, 1, ease_out(k)):.3f})" opacity="{min(1, k * 2):.2f}">'
            f'<path d="M {-w} -60 L {w} 40 M {w} -60 L {-w} 40" stroke="#d62828" stroke-width="20" stroke-linecap="round"/></g>')

def wall(t, t0, tsign):
    o = []
    for r in range(4):
        for c in range(9):
            k = prog(t, t0 + (r * 9 + c) * 0.03, t0 + (r * 9 + c) * 0.03 + 0.15)
            if k <= 0:
                continue
            x, y = 520 + c * 96 + (48 if r % 2 else 0), 860 - r * 52 - (1 - ease_out(k)) * 200
            o.append(f'<rect x="{x}" y="{y:.0f}" width="92" height="48" rx="8" fill="{mix("#8d8b86", "#b3aea4", ((r * 7 + c * 3) % 5) / 5)}" stroke="{OUT}" stroke-width="5"/>')
    k = prog(t, tsign, tsign + 0.3)
    if k > 0:
        o.append(f'<g transform="translate(980,{640 - (1 - ease_back(k)) * 60:.0f}) rotate(-3)">'
                 f'<rect x="-270" y="-70" width="540" height="130" rx="10" fill="#f2e6c8" stroke="{OUT}" stroke-width="7"/>'
                 f'<text y="2" text-anchor="middle" font-family="Inter" font-weight="900" font-size="64" fill="#c8323c">NO MONGOLS</text>'
                 f'<text y="44" text-anchor="middle" font-family="Inter" font-weight="700" font-size="32" fill="#3b2a1a">(thank you)</text></g>')
    return "".join(o)

def scoreboard(t, times, k):
    n = sum(1 for x in times if t >= x)
    if k <= 0:
        return ""
    last = max([x for x in times if t >= x] or [-9])
    pulse = 1 + 0.15 * max(0, 1 - (t - last) / 0.3)
    return (f'<g transform="translate(960,130) scale({ease_back(min(1, k)):.3f})">'
            f'<rect x="-420" y="-62" width="840" height="124" rx="16" fill="#141414" stroke="#ffffff" stroke-width="6"/>'
            f'<text x="-250" y="20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="48" fill="{mix(MONGOL, "#ffffff", .3)}">MONGOLS</text>'
            f'<text x="250" y="20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="48" fill="#ff6b5b">ĐẠI VIỆT</text>'
            f'<text x="-60" y="30" text-anchor="middle" font-family="DejaVu Sans Mono" font-weight="bold" font-size="82" fill="#ffd54a">0</text>'
            f'<text x="0" y="26" text-anchor="middle" font-family="Inter" font-weight="900" font-size="60" fill="#ffffff">:</text>'
            f'<g transform="translate(60,0) scale({pulse:.3f})"><text y="30" text-anchor="middle" font-family="DejaVu Sans Mono" font-weight="bold" font-size="82" fill="#ffd54a">{n}</text></g></g>')

def shoji(t, tshut, tmostly, topen=None):
    if t < tshut:
        return ""
    k = ease_out(prog(t, tshut, tshut + 0.35))
    if topen is not None:
        k *= 1 - ease_io(prog(t, topen, topen + 0.6))
    gap = 220 * prog(t, tmostly - 0.1, tmostly + 0.4)
    o = []
    for side in (-1, 1):
        xe = W / 2 + side * (W / 2) * (1 - k) + side * gap / 2
        x = xe if side > 0 else xe - W / 2
        o.append(f'<g transform="translate({x:.0f},0)"><rect width="{W / 2}" height="{H}" fill="#f4ead2" stroke="#3b2a1a" stroke-width="14"/>'
                 + "".join(f'<path d="M {c} 0 L {c} {H}" stroke="#5a3a22" stroke-width="10"/>' for c in range(120, int(W / 2), 160))
                 + "".join(f'<path d="M 0 {r} L {W / 2} {r}" stroke="#5a3a22" stroke-width="10"/>' for r in range(135, H, 180)) + "</g>")
    if gap > 1 and k > 0.5:
        o.insert(0, f'<g transform="translate(960,560) scale(0.9)">{K.JUNK}</g><g transform="translate(990,500) scale(0.55)">{K.DUTCH}</g>')
    ks = prog(t, tshut + 0.4, tshut + 0.8) * (k > 0.3)
    if ks > 0:
        sw_ = math.sin((t - tshut) * 6) * 8 * max(0, 1 - (t - tshut - 0.4) / 1.5)
        o.append(f'<g transform="translate(960,300) rotate({sw_:.1f})"><path d="M -120 -150 L 0 -230 L 120 -150" fill="none" stroke="#3b2a1a" stroke-width="6"/>'
                 f'<rect x="-230" y="-150" width="460" height="150" rx="12" fill="#c8323c" stroke="{OUT}" stroke-width="8"/>'
                 f'<text y="-50" text-anchor="middle" font-family="Inter" font-weight="900" font-size="88" fill="#ffffff">CLOSED</text>'
                 + (f'<g transform="translate(150,40) rotate(8)"><rect x="-120" y="-40" width="240" height="70" rx="10" fill="#ffd54a" stroke="{OUT}" stroke-width="6"/>'
                    f'<text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="#141414">(mostly)</text></g>' if t >= tmostly - 0.1 else "") + "</g>")
    if t >= tmostly + 0.3 and k > 0.5:
        o.append(note(960, 860, "except a few Dutch &amp; Chinese traders. in one harbor.", prog(t, tmostly + 0.3, tmostly + 0.6), 40))
    return "".join(o)

def medallions(t):
    o = []
    for k, (kind, name, w, s_) in enumerate((("samurai", "Oda Nobunaga", "Oda", "e20"), ("samurai2", "Toyotomi Hideyoshi", "Toyotomi", "e20"), ("shogun", "Tokugawa Ieyasu", "Tokugawa", "e21"))):
        tk = wt(s_, w, -0.2)
        a = window(t, tk, T("e22") - 0.1)
        if a > 0:
            o.append(f'<g opacity="{a:.2f}">' + K.head_medallion(kind, 560 + k * 400, 330, 1.0, t, name, prog(t, tk, tk + 0.4)) + "</g>")
    k = prog(t, wt("e21", "waited", -0.1), wt("e21", "waited", 0.3))
    if k > 0 and t < T("e22") - 0.1:
        o.append(tag(1360, 540, "patience: 100", k, "#2f7a4a", "#ffffff", 44, 4))
    for kk, w in ((0, "started"), (1, "finished")):
        k2 = prog(t, wt("e20", w, -0.1), wt("e20", w, 0.2))
        if k2 > 0 and t < T("e22") - 0.1:
            o.append(tag(560 + kk * 400, 540, ("STARTED IT", "FINISHED IT")[kk], k2, "#fff6e0", "#3b2a1a", 40, -3 + kk * 5))
    return "".join(o)

# ---------- lớp phủ bản đồ (theo câu) ----------
def map_layer(t):
    P, s, *_ = map_cam(t)
    o = []
    J_ = lambda *a, **kw: o.append(J.pin(P, *a, **kw))
    # e04: lúa nước + quy tắc số 3
    r, pts = J.route(P, (127.0, 36.6), (130.6, 33.4), t, T("e04") + 0.6, 1.4, T("e05"), "#2f7a4a")
    o.append(r)
    for k in range(3):
        o.append(J.mover(pts, K.RICE, t, T("e04") + 0.8 + k * 0.7, 1.6, 1.1, a=window(t, T("e04") + 0.8, T("e05"))))
    if T("e04") <= t < T("e05") - 0.1:
        for k, (w, txt_) in enumerate((("metal", "+ metal tools"), ("villages", "+ villages"), ("neighbors", "+ neighbors fighting over rice"))):
            kk = prog(t, wt("e04", w, -0.1), wt("e04", w, 0.2))
            o.append(tag(1380, 230 + k * 120, txt_, kk, "#fff6e0" if k < 2 else "#c8323c", "#3b2a1a" if k < 2 else "#ffffff", 42, -2))
    # e05: lăng mộ lỗ khoá vs kim tự tháp
    if T("e05") - 0.2 <= t < T("e06"):
        a = window(t, T("e05") + 0.2, T("e06"))
        x, y = P(135.49, 34.56)
        o.append(K.g(x, y - 70, 0.9 * ease_back(prog(t, T("e05") + 0.2, T("e05") + 0.6)), K.KEYHOLE, -20, a))
        k = prog(t, wt("e05", "Great Pyramid", -0.3), wt("e05", "Great Pyramid", 0.1))
        if k > 0:
            o.append(f'<g transform="translate(1380,330) scale({ease_back(k):.3f})"><rect x="-300" y="-170" width="600" height="340" rx="20" fill="#fff6e0" stroke="{OUT}" stroke-width="8"/>'
                     f'<g transform="translate(-130,10) scale(1.3)">{K.KEYHOLE}</g>'
                     f'<path d="M 120 70 L 180 -10 L 240 70 Z" fill="#e8c25a" stroke="{OUT}" stroke-width="5"/>'
                     f'<text x="-130" y="140" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#3b2a1a">Daisen Kofun</text>'
                     f'<text x="180" y="140" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#3b2a1a">Great Pyramid</text>'
                     f'<text x="0" y="-130" text-anchor="middle" font-family="Inter" font-weight="700" font-size="26" fill="#8a7a60">*by footprint</text></g>')
    # e06: truyền thuyết 660 TCN
    if T("e06") <= t < T("e07"):
        o.append(tag(1380, 260, "660 BC (legend)", prog(t, wt("e06", "660", -0.2), wt("e06", "660", 0.1)), "#8a2a22", "#ffd54a", 52))
        o.append(tag(1380, 420, "Emperor today: #126", prog(t, wt("e06", "still", -0.1), wt("e06", "still", 0.2)), "#fff6e0", "#3b2a1a", 46, 3))
    # e07: Phật giáo, Nara chép Trường An
    r, pts = J.route(P, (127.0, 36.3), (135.8, 34.7), t, T("e07") + 0.3, 1.6, wt("e07", "710"), "#d9a93a", 0.25)
    o.append(r)
    o.append(J.mover(pts, K.LOTUS, t, T("e07") + 0.5, 1.8, 1.0, a=window(t, T("e07") + 0.5, wt("e07", "710"))))
    J_(135.80, 34.68, "Nara", t, wt("e07", "710"), T("e08") + 0.5, -1, size=52)
    if wt("e07", "copying", -0.2) <= t < T("e08"):
        o.append(tag(1350, 260, "Ctrl+C  Ctrl+V", prog(t, wt("e07", "copying", -0.2), wt("e07", "copying", 0.1)), "#141414", "#7CFC7C", 56, -4))
        o.append(note(1350, 360, "source: Chang'an (Tang China)", prog(t, wt("e07", "Tang", -0.2), wt("e07", "Tang", 0.1)), 36))
    # e08–e10: Kyoto
    r, _ = J.route(P, (135.80, 34.68), (135.77, 35.01), t, T("e08") + 0.4, 0.8, T("e09"), "#c8323c", -0.6, 9)
    o.append(r)
    J_(135.77, 35.01, "Kyoto", t, T("e08") + 1.0, T("e11"), 1, size=56, dy=-14)
    if T("e08") <= t < T("e09"):
        o.append(tag(1380, 280, "capital for 1,075 years", prog(t, wt("e08", "thousand", -0.3), wt("e08", "thousand", 0.0)), "#fff6e0", "#3b2a1a", 46))
    if T("e09") <= t < T("e10") + 0.2:
        k = prog(t, wt("e09", "moon", -0.3), wt("e09", "moon", 0.0))
        if k > 0:
            o.append(f'<g transform="translate(1500,230) scale({ease_back(k):.3f})"><circle r="80" fill="#fff3c4" stroke="{OUT}" stroke-width="6"/>'
                     f'<circle cx="-24" cy="-10" r="12" fill="#e8d9a0"/><circle cx="20" cy="22" r="18" fill="#e8d9a0"/></g>')
        k = prog(t, wt("e09", "Tale of Genji", -0.3), wt("e09", "Tale of Genji", 0.1))
        if k > 0:
            o.append(f'<g transform="translate(1000,320) scale({ease_back(k):.3f})"><rect x="-300" y="-150" width="600" height="300" rx="20" fill="#fff6e0" stroke="{OUT}" stroke-width="8"/>'
                     f'<g transform="translate(0,-30) scale(0.8)">{K.SCROLL}</g>'
                     f'<text y="100" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#3b2a1a">The Tale of Genji (~1010)</text></g>')
    # e11–e12: Dan-no-ura, Kamakura, tướng quân vs Thiên hoàng
    a = window(t, T("e11") + 0.3, T("e12"))
    if a > 0:
        x, y = P(130.95, 33.96)
        o.append(K.g(x, y, ease_back(prog(t, T("e11") + 0.3, T("e11") + 0.7)), K.SWORDS, 0, a))
        o.append(K.g(x - 70, y - 30, 0.9, K.flag("#f6f6f6"), 0, a))
        fall = prog(t, wt("e11", "defeated"), wt("e11", "defeated", 0.8))
        o.append(K.g(x + 70, y - 30 + fall * 40, 0.9, K.flag("#c8323c"), fall * 70, a * (1 - fall * .7)))
        o.append(f'<g opacity="{a:.2f}">' + outlined(f'x="{x:.0f}" y="{y + 80:.0f}" text-anchor="middle" font-family="DejaVu Serif" font-weight="bold" font-size="42"', "Dan-no-ura, 1185", "#fff6d8", BRN, 9) + "</g>")
    J_(139.55, 35.32, "Kamakura", t, wt("e11", "1192"), T("e13") - 0.2, 1, size=50)
    if T("e12") <= t < T("e13"):
        kr, ku = prog(t, wt("e12", "reigned", -0.2), wt("e12", "reigned", 0.1)), prog(t, wt("e12", "ruled", -0.2), wt("e12", "ruled", 0.1))
        if kr > 0:
            o.append(f'<g transform="translate(1180,360) scale({ease_back(kr):.3f})"><rect x="-250" y="-60" width="500" height="120" rx="16" fill="#c9b48a" stroke="{OUT}" stroke-width="6"/>'
                     f'<text y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="#3b2a1a">EMPEROR: reigns</text></g>')
        if ku > 0:
            o.append(f'<g transform="translate(1180,200) scale({1.25 * ease_back(ku):.3f})"><rect x="-260" y="-64" width="520" height="128" rx="16" fill="#9e2a2b" stroke="{OUT}" stroke-width="6"/>'
                     f'<text y="18" text-anchor="middle" font-family="Inter" font-weight="900" font-size="50" fill="#ffffff">SHOGUN: rules</text></g>')
    # e14–e16: Mông Cổ
    if T("e14") <= t < T("e15"):
        x, y = P(108, 40)
        o.append(lbl(x, y, "MONGOL YUAN", 64, -5, prog(t, T("e14") + 0.3, T("e14") + 0.8), YEL))
        r, _ = J.route(P, (127.0, 35.0), (130.2, 33.7), t, wt("e14", "1274", -0.6), 1.0, T("e15"), MONGOL, 0.2, 14)
        o.append(r)
        k = prog(t, wt("e14", "did not", -0.1), wt("e14", "did not", 0.2))
        if k > 0:
            o.append(f'<g transform="translate(1180,300) rotate(-4) scale({ease_back(k):.3f})"><rect x="-230" y="-70" width="460" height="130" rx="12" fill="#fff6e0" stroke="{OUT}" stroke-width="7"/>'
                     f'<text y="22" text-anchor="middle" font-family="Inter" font-weight="900" font-size="62" fill="#3b2a1a">ATTEMPT #1</text></g>')
            o.append(stamp_x(1180, 295, prog(t, wt("e14", "well", -0.2), wt("e14", "well", 0.05))))
    if T("e15") <= t < wt("e15", "largest", -0.2):
        J_(130.4, 33.6, "Hakata Bay", t, T("e15"), wt("e15", "In 1281"), 1, size=44)
        o.append(wall(t, T("e15") - 0.1, wt("e15", "wall", -0.2)))
    if wt("e15", "In 1281") <= t < T("e16") - 0.2:
        for k, (a0, b0) in enumerate((((128.4, 35.0), (130.0, 33.8)), ((122.0, 30.2), (129.6, 33.4)))):
            r, pts = J.route(P, a0, b0, t, wt("e15", "In 1281") + k * 0.4, 1.2, T("e16"), MONGOL, 0.18 * (1 - 2 * k), 12)
            o.append(r)
            for m in range(5):
                o.append(J.mover(pts, K.JUNK, t, wt("e15", "In 1281") + k * 0.4 + m * 0.18, 1.6, 0.6, a=1.0))
        k = prog(t, wt("e15", "largest", -0.1), wt("e15", "largest", 0.2))
        if k > 0:
            o.append(big(1380, 260, "~4,400 ships*", 88, YEL, BRN, 16, k, -4))
            o.append(note(1360, 340, "*medieval estimate. medieval people loved big numbers.", prog(t, wt("e15", "largest", 0.8), wt("e15", "largest", 1.1)), 34))
    if T("e16") - 0.6 <= t < T("e17") - 0.2:
        ts = T("e16") - 0.1
        for k_, (lo, la) in enumerate(((129.4, 33.9), (130.2, 34.2), (129.0, 33.4), (129.8, 33.5))):
            x, y = P(lo, la)
            o.append(K.g(x, y, 1.2 + .3 * (k_ % 2), K.storm(t * 260 + k_ * 50), 0, ease_out(prog(t, ts - 0.3 + k_ * .1, ts + .3 + k_ * .1))))
        for m in range(14):
            fly = ease_out(prog(t, ts + 0.15 + m * 0.05, ts + 1.1 + m * 0.05))
            x0, y0 = 600 + (m % 7) * 110, 520 + (m // 7) * 90
            o.append(K.g(x0 + fly * (900 + m * 40), y0 - fly * (700 + (m % 3) * 120), 0.9, K.JUNK, fly * 540 + m * 10, 1 - prog(t, ts + 1.0 + m * .05, ts + 1.3 + m * .05)))
        if t < E("e16") + 0.15:
            o.append(big(960, 240, "KAMIKAZE = “divine wind”", 76, "#ffffff", "#141414", 14, prog(t, ts + 0.3, ts + 0.6), -3))
    # e17: Đại Việt
    if T("e17") - 0.2 <= t < T("e18") - 0.2:
        x, y = P(101.0, 13.0)
        o.append(lbl(x, y, "ĐẠI VIỆT", 58, -5, prog(t, T("e17") + 0.3, T("e17") + 0.8)))
        for name, lo, la in (("Hoàng Sa (Paracel Is.)", 112.0, 17.6), ("Trường Sa (Spratly Is.)", 114.2, 12.4)):
            x, y = P(lo, la)
            o.append(f'<g opacity="{prog(t, T("e17") + 0.5, T("e17") + 0.9):.2f}">' + outlined(f'x="{x + 18:.0f}" y="{y:.0f}" font-family="DejaVu Serif" font-weight="bold" font-size="26"', name, "#fff6d8", BRN, 6) + "</g>")
        t3 = wt("e17", "three", -0.1)
        o.append(scoreboard(t, [t3, t3 + 0.35, t3 + 0.7], prog(t, T("e17") + 0.2, T("e17") + 0.5)))
        o.append(note(960, 230, "1258 · 1285 · 1287–88", prog(t, t3 + 0.8, t3 + 1.1), 38))
    # e18: Chiến quốc
    a = window(t, T("e18") + 0.6, T("e20"))
    if a > 0:
        for k, (lo, la) in enumerate(((135.8, 35.0), (138.2, 36.4), (133.0, 34.6), (140.4, 38.2), (131.0, 32.8), (136.9, 35.2), (139.6, 35.8), (141.0, 40.0))):
            x, y = P(lo, la)
            kk = prog(t, T("e18") + 0.6 + k * .3, T("e18") + 0.9 + k * .3)
            if kk > 0:
                o.append(K.g(x, y, ease_back(kk), K.SWORDS, math.sin(t * 6 + k) * 8, a))
    if T("e18") <= t < T("e19"):
        o.append(tag(1400, 220, "WARRING STATES PERIOD", prog(t, wt("e18", "Warring", -0.2), wt("e18", "Warring", 0.1)), "#141414", "#ffd54a", 46))
        o.append(tag(1400, 330, "✓ accurate", prog(t, wt("e18", "accurate", -0.2), wt("e18", "accurate", 0.1)), "#2f7a4a", "#ffffff", 46, 4))
    # e19: súng hoả mai
    r, pts = J.route(P, (127.2, 27.5), (130.95, 30.55), t, T("e19") + 0.3, 1.3, T("e20"), "#7a4a2a", 0.2)
    o.append(r)
    o.append(J.mover(pts, K.NANBAN, t, T("e19") + 0.3, 1.5, 0.8, a=window(t, T("e19") + 0.3, T("e20"))))
    J_(130.98, 30.60, "Tanegashima, 1543", t, T("e19") + 1.4, T("e20"), 1, size=42)
    if wt("e19", "copied", -0.2) <= t < T("e20"):
        n = int(1 + 11 * ease_out(prog(t, wt("e19", "copied", -0.1), wt("e19", "year", 0.3))))
        for m in range(n):
            o.append(K.g(1200 + (m % 4) * 170, 200 + (m // 4) * 90, 0.8, K.MUSKET, -8))
        o.append(tag(1460, 520, "copied in &lt; 1 year", prog(t, wt("e19", "year", -0.2), wt("e19", "year", 0.1)), "#fff6e0", "#3b2a1a", 42))
    # e20–e22: ba người thống nhất, Sekigahara, Edo
    o.append(medallions(t))
    a = window(t, T("e22") + 0.2, T("e23"))
    if a > 0:
        x, y = P(136.47, 35.37)
        o.append(K.g(x, y, ease_back(prog(t, T("e22") + 0.2, T("e22") + 0.6)), K.SWORDS, 0, a))
        o.append(f'<g opacity="{a:.2f}">' + outlined(f'x="{x - 46:.0f}" y="{y + 14:.0f}" text-anchor="end" font-family="DejaVu Serif" font-weight="bold" font-size="46"', "Sekigahara, 1600", "#fff6d8", BRN, 9) + "</g>")
    J_(139.75, 35.68, "Edo, 1603", t, wt("e22", "1603"), T("e23"), 1, size=50)
    # e23–e24: đóng cửa
    if T("e23") - 0.1 <= t < T("e25") + 0.4:
        o.append(shoji(t, wt("e23", "closed", -0.1), T("e24"), topen=T("e25") - 0.3))
    # e25: tàu đen
    a = window(t, T("e25") + 0.1, T("e26") + 0.3)
    if a > 0:
        for k in range(4):
            u = ease_out(prog(t, T("e25") + 0.2 + k * .3, T("e25") + 3.8 + k * .3))
            x, y = P(lerp(146.5, 139.95 + k * .18, u), lerp(33.2 + k * .25, 35.05 + k * .08, u))
            o.append(K.g(x, y, 0.75, K.BLACKSHIP + K.smoke(t), 0, a))
    J_(139.72, 35.30, "Edo Bay, 1853", t, T("e25") + 2.4, T("e26"), -1, size=44)
    # e26–e28: Minh Trị
    a = window(t, T("e26") + 0.2, T("e29"))
    if a > 0:
        x, y = P(139.77, 35.68)
        k = prog(t, wt("e26", "Edo became", -0.1), wt("e26", "Edo became", 1.0))
        o.append(f'<g opacity="{a:.2f}"><circle cx="{x:.1f}" cy="{y:.1f}" r="16" fill="{YEL}" stroke="{BRN}" stroke-width="5"/>'
                 + f'<g opacity="{1 - k:.2f}">' + outlined(f'x="{x + 30:.0f}" y="{y - 20:.0f}" font-family="DejaVu Serif" font-weight="bold" font-size="56"', "Edo", "#fff6d8", BRN, 10) + "</g>"
                 + big(x + 150, y - 40, "TOKYO", 80, YEL, BRN, 14, k, -4) + "</g>")
    if T("e26") <= t < wt("e26", "In 1868"):
        o.append(tag(1380, 280, "LEARN EVERYTHING", prog(t, wt("e26", "learn", -0.2), wt("e26", "learn", 0.1)), "#2f5d9e", "#ffffff", 50))
    a = window(t, T("e27"), T("e29"))
    if a > 0:
        (x1, y1), (x2, y2) = P(139.77, 35.68), P(139.63, 35.45)
        o.append(f'<g opacity="{a:.2f}"><path d="M {x1:.0f} {y1:.0f} L {x2:.0f} {y2:.0f}" stroke="#3b1d0a" stroke-width="14"/>'
                 f'<path d="M {x1:.0f} {y1:.0f} L {x2:.0f} {y2:.0f}" stroke="#e8d9a8" stroke-width="6" stroke-dasharray="10 10"/></g>')
        u = ease_io(prog(t, wt("e27", "railways", -0.2), wt("e27", "railways", 2.6)))
        o.append(K.g(lerp(x1, x2, u), lerp(y1, y2, u) - 40, 0.8, K.TRAIN + K.smoke(t, -56), 0, a))
        for k, (lo, la) in enumerate(((139.45, 35.85), (140.0, 35.55))):
            x, y = P(lo, la)
            o.append(K.g(x, y, 0.8 * ease_back(prog(t, wt("e27", "factories") + k * .3, wt("e27", "factories", .4) + k * .3)), K.FACTORY + K.smoke(t, 39), 0, a))
    if T("e28") <= t < T("e29"):
        o.append(tag(1300, 260, "RETIRED", prog(t, wt("e28", "Retired", -0.2), wt("e28", "Retired", 0.1)), "#c8323c", "#ffffff", 64, -6))
    # e29: thắng Thanh, thắng Nga
    if T("e29") - 0.2 <= t < T("e30") + 0.5:
        r, _ = J.route(P, (130.5, 33.8), (122.3, 39.2), t, wt("e29", "1895", -0.3), 1.0, T("e30") + 0.5, "#c8323c", 0.2)
        o.append(r)
        J_(122.3, 39.2, "1895: beat China", t, wt("e29", "China", -0.2), T("e30") + 0.5, -1, size=40)
        r, _ = J.route(P, (130.5, 33.8), (129.4, 34.6), t, wt("e29", "1905", -0.3), 0.6, T("e30") + 0.5, "#c8323c", 0.5, 9)
        o.append(r)
        J_(129.4, 34.6, "1905: beat Russia", t, wt("e29", "Russia", -0.2), T("e30") + 0.5, 1, size=40, dy=-18)
        o.append(tag(1450, 300, "FIRST IN MODERN HISTORY", prog(t, wt("e29", "first time", -0.2), wt("e29", "first time", 0.1)), "#ffd54a", "#141414", 38, -3))
    # e34–e35: tàu cao tốc, Olympic, kinh tế số 2
    a = window(t, T("e34") + 0.2, T("e36"))
    if a > 0:
        (x1, y1), (x2, y2) = P(139.77, 35.68), P(135.50, 34.70)
        o.append(f'<g opacity="{a:.2f}"><path d="M {x1:.0f} {y1:.0f} L {x2:.0f} {y2:.0f}" stroke="#2f5d9e" stroke-width="10" stroke-linecap="round"/></g>')
        J_(139.77, 35.68, "Tokyo", t, T("e34") + 0.2, T("e36"), 1, size=44)
        J_(135.50, 34.70, "Osaka", t, T("e34") + 0.2, T("e36"), -1, size=44)
        u = ease_io(prog(t, wt("e34", "bullet", -0.3), wt("e34", "bullet", 1.8)))
        ang = math.degrees(math.atan2(y2 - y1, x2 - x1)) + 180
        if u > 0:
            o.append(K.g(lerp(x1, x2, u), lerp(y1, y2, u) - 20, 0.75, K.SHINKANSEN, ang, a))
    k = prog(t, wt("e34", "Olympics", -0.3), wt("e34", "Olympics", 0.0))
    if k > 0 and t < T("e35"):
        o.append(f'<g transform="translate(1500,240) scale({ease_back(k):.3f})"><rect x="-200" y="-140" width="400" height="280" rx="22" fill="#fff6e0" stroke="{OUT}" stroke-width="8"/>'
                 f'<g transform="translate(-100,10)">{K.TORCH}</g><text x="60" y="-10" text-anchor="middle" font-family="Inter" font-weight="900" font-size="52" fill="#8a2a22">TOKYO</text>'
                 f'<text x="60" y="50" text-anchor="middle" font-family="Inter" font-weight="900" font-size="52" fill="#3b2a1a">1964</text></g>')
    if T("e35") <= t < T("e36"):
        k = ease_out(prog(t, T("e35") + 0.3, T("e35") + 1.6))
        o.append(f'<g transform="translate(1180,300) scale({ease_back(prog(t, T("e35"), T("e35") + 0.3)):.3f})"><rect x="-420" y="-150" width="840" height="300" rx="22" fill="#fff6e0" stroke="{OUT}" stroke-width="8"/>'
                 f'<text y="-100" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="#3b2a1a">Biggest economies, 1968</text>'
                 f'<rect x="-250" y="-60" width="560" height="56" rx="10" fill="#2f5d9e"/><text x="-270" y="-20" text-anchor="end" font-family="Inter" font-weight="900" font-size="34" fill="#3b2a1a">1. USA</text>'
                 f'<rect x="-250" y="20" width="{560 * 0.33 * k:.0f}" height="56" rx="10" fill="{JP_COL}"/><text x="-270" y="60" text-anchor="end" font-family="Inter" font-weight="900" font-size="34" fill="#3b2a1a">2. Japan</text>'
                 f'<text y="125" text-anchor="middle" font-family="Inter" font-weight="600" font-size="22" fill="#8a7a60">(bar lengths illustrative)</text></g>')
    # e36–e37: bong bóng
    J_(139.75, 35.68, "Imperial Palace", t, T("e36") + 0.3, T("e37"), 1, size=46)
    k = prog(t, wt("e36", "California", -0.3), wt("e36", "California", 0.1))
    if k > 0 and t < T("e37"):
        o.append(f'<g transform="translate(1250,300) scale({ease_back(k):.3f})"><rect x="-380" y="-140" width="760" height="280" rx="22" fill="#fff6e0" stroke="{OUT}" stroke-width="8"/>'
                 f'<rect x="-300" y="-30" width="90" height="60" fill="#5b8c3a" stroke="{OUT}" stroke-width="5"/>'
                 f'<text x="-255" y="80" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="#3b2a1a">Palace</text>'
                 f'<text x="-90" y="20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="80" fill="#c8323c">&gt;</text>'
                 f'<g transform="translate(150,-10) scale(0.55)"><path d="{G["calif"]}" fill="#2f5d9e" stroke="#132c55" stroke-width="6"/></g>'
                 f'<text x="150" y="120" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="#3b2a1a">California</text>'
                 f'<text y="-105" text-anchor="middle" font-family="Inter" font-weight="700" font-size="24" fill="#8a7a60">*"said to be", at the 1989 peak</text></g>')
    if T("e37") - 0.1 <= t < T("e38") - 0.2:
        data = [(1985, 13), (1987, 21.6), (1989.99, 38.9), (1992.6, 14.3), (1998, 13.8), (2003.3, 7.6), (2009, 7.1), (2013, 16.3), (2020, 27.4), (2024.15, 39.1)]
        x0, y0, w, h = -340, -110, 680, 220
        crash = wt("e37", "popped", -0.2)
        end = lerp(1985, 1990, ease_io(prog(t, T("e37") - 0.6, crash))) if t < crash else lerp(1990, 2024.2, ease_io(prog(t, crash, wt("e37", "recover", 0.3))))
        X = lambda yy: x0 + (yy - 1985) / 39.5 * w
        Y = lambda v: y0 + h - v / 42 * h
        pts = [(yy, v) for yy, v in data if yy <= end]
        line = " ".join(f"{X(a_):.1f},{Y(v):.1f}" for a_, v in pts)
        body = (f'<text x="{x0}" y="{y0 - 20}" font-family="Inter" font-weight="900" font-size="34" fill="#5a4630">Nikkei 225</text>'
                f'<line x1="{x0}" y1="{Y(38.9):.0f}" x2="{x0 + w}" y2="{Y(38.9):.0f}" stroke="#8a6d2b" stroke-width="4" stroke-dasharray="14 10"/>'
                f'<line x1="{x0}" y1="{y0 + h}" x2="{x0 + w}" y2="{y0 + h}" stroke="{OUT}" stroke-width="4"/>'
                + (f'<polyline points="{line}" fill="none" stroke="{"#d62828" if t > crash else "#2fa84f"}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>' if len(pts) > 1 else "")
                + "".join(f'<text x="{X(yy):.0f}" y="{y0 + h + 34}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="26" fill="#5a4630">{yy}</text>' for yy in (1985, 1990, 2000, 2010, 2024)))
        if t > crash:
            body += big(X(1990) + 120, Y(38.9) + 30, "POP!", 76, "#ffffff", "#d62828", 14, prog(t, crash, crash + 0.25), -8)
        k34 = prog(t, wt("e37", "thirty-four", -0.2), wt("e37", "thirty-four", 0.1))
        if k34 > 0:
            body += big(X(2012), Y(4), "34 YEARS", 64, YEL, BRN, 12, k34, -4)
        o.append(f'<g transform="translate(1100,380) scale({ease_back(prog(t, T("e37") - 0.1, T("e37") + 0.2)):.3f})"><rect x="-400" y="-180" width="800" height="400" rx="22" fill="#fff6e0" stroke="{OUT}" stroke-width="8"/>{body}</g>')
    # e38: 2011 (nghiêm túc)
    a = window(t, T("e38") + 0.1, T("e39") - 0.3)
    if a > 0:
        x, y = P(142.37, 38.32)
        for k in range(4):
            rr = ((t - T("e38")) * 140 + k * 70) % 280
            o.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{rr:.1f}" fill="none" stroke="#ffffff" stroke-width="5" opacity="{a * (1 - rr / 280):.2f}"/>')
        o.append(f'<g opacity="{a:.2f}"><circle cx="{x:.1f}" cy="{y:.1f}" r="14" fill="#ffffff" stroke="#3b3b3b" stroke-width="5"/>'
                 + outlined(f'x="{x + 30:.0f}" y="{y + 70:.0f}" font-family="DejaVu Serif" font-weight="bold" font-size="44"', "March 11, 2011", "#ffffff", "#2a2a2a", 9) + "</g>")
    # e39–e40: ngày nay + biển CLOSED lật thành OPEN
    a = window(t, T("e39") + 0.2, T("e41") - 0.3)
    if a > 0:
        icons = [(car(0, 0, 1.0, "#d94141"), 142.5, 35.0, "cars"), (tv(0, 0, 1.1), 133.0, 38.5, "electronics"), (K.MANGA, 136.5, 41.5, "anime"),
                 (K.CONTROLLER, 143.5, 40.5, "video games")]
        for k, (ic, lo, la, w) in enumerate(icons):
            x, y = P(lo, la)
            kk = prog(t, wt("e39", w, -0.2), wt("e39", w, 0.2))
            if kk > 0:
                o.append(K.g(x, y + math.sin(t * 3 + k) * 8, 0.9 * ease_back(kk), ic, 0, a))
        kf = prog(t, wt("e40", "close", -0.2), wt("e40", "close", 0.4))
        if t >= T("e40") - 0.1:
            flip = abs(math.cos(kf * math.pi)) if kf < 1 else 1
            txt_, col = ("CLOSED", "#c8323c") if kf < 0.5 else ("OPEN", "#2fa84f")
            o.append(f'<g transform="translate(1500,300) scale({flip:.3f},1) rotate(-3)"><rect x="-220" y="-80" width="440" height="150" rx="14" fill="{col}" stroke="{OUT}" stroke-width="8"/>'
                     f'<text y="22" text-anchor="middle" font-family="Inter" font-weight="900" font-size="80" fill="#ffffff">{txt_}</text></g>')
    return "".join(o)

# ---------- địa cầu ----------
def globe_layer(t, which, idx):
    c = G[which + "cams"].get(idx)
    if c is None and which == "B":
        return ""
    if c is not None:
        P, vis = projector(c["pv"], c["cam"])
    o = []
    if which == "A":
        k = prog(t, 2.2, 2.6) * (1 - prog(t, T("e02") - 0.5, T("e02") - 0.2))
        if k > 0:
            o.append(f'<g opacity="{k:.2f}">' + big(560, 420, "THE ENTIRE", 110, YEL, BRN, 18, prog(t, 2.2, 2.6), -4)
                     + big(560, 560, "HISTORY OF JAPAN", 110, YEL, BRN, 18, prog(t, 2.4, 2.8), -4)
                     + tag(560, 690, "in 5 minutes", prog(t, wt("e01", "five", -0.2), wt("e01", "five", 0.1)), JP_COL, "#ffffff", 50, -4) + "</g>")
        k = prog(t, wt("e01", "ready", -0.1), wt("e01", "ready", 0.2)) * (1 - prog(t, T("e02") - 0.5, T("e02") - 0.2))
        if k > 0:
            o.append(bubble(1420, 300, "ready?", k, 52))
    elif T("e31") - 0.3 <= t < T("e34"):
        for (lo, la), lab, w, s_ in (((116.0, 34.5), "China, 1937", "invaded China", "e31"), ((106.0, 16.0), "French Indochina, 1940–41", "Indochina", "e31"),
                                     ((-157.95, 21.35), "Pearl Harbor, 1941", "Pearl Harbor", "e31")):
            t0 = wt(s_, w, -0.6)
            if t < t0:
                continue
            v = lambda lo_, la_: np.array([math.cos(math.radians(la_)) * math.cos(math.radians(lo_)), math.sin(math.radians(la_)), -math.cos(math.radians(la_)) * math.sin(math.radians(lo_))])
            p0, p1 = v(135.0, 35.0), v(lo, la)
            om = math.acos(np.clip(np.dot(p0, p1), -1, 1))
            u_end = ease_out(prog(t, t0, t0 + 1.2))
            pts = []
            for u in np.linspace(0, u_end, 40):
                q = (math.sin((1 - u) * om) * p0 + math.sin(u * om) * p1) / math.sin(om)
                pts.append(P(math.degrees(math.atan2(-q[2], q[0])), math.degrees(math.asin(q[1])), 1.0 + 0.05 * math.sin(math.pi * u)))
            if len(pts) > 1:
                d = "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts)
                o.append(f'<path d="{d}" fill="none" stroke="#1a1a1a" stroke-width="16" stroke-linecap="round" opacity=".7"/><path d="{d}" fill="none" stroke="#b0302a" stroke-width="9" stroke-linecap="round"/>')
            if u_end > 0.95:
                x, y = P(lo, la)
                o.append(outlined(f'x="{x:.0f}" y="{y + 56:.0f}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="38"', lab, "#ffffff", "#1a1a1a", 8))
        for lab, lo, la, w in (("Hiroshima", 132.46, 34.39, "Hiroshima"), ("Nagasaki", 129.87, 32.75, "Nagasaki")):
            t0 = wt("e33", w, -0.2)
            if t >= t0 and vis(lo, la):
                x, y = P(lo, la)
                rr = (t - t0) * 40 % 60
                o.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{10 + rr:.1f}" fill="none" stroke="#ffffff" stroke-width="4" opacity="{1 - rr / 60:.2f}"/>'
                         f'<circle cx="{x:.1f}" cy="{y:.1f}" r="8" fill="#ffffff"/>')
        k = prog(t, wt("e33", "Hiroshima", -0.2), wt("e33", "Hiroshima", 0.2))
        if k > 0:
            o.append(note(960, 200, "Hiroshima, Aug 6 · Nagasaki, Aug 9, 1945", k, 44))
    elif t >= T("e39") - 0.3:
        k = prog(t, T("e41") - 0.2, T("e41") + 0.3)
        if k > 0:
            o.append(big(900, 220, "THE ENTIRE HISTORY OF JAPAN", 72, YEL, BRN, 14, k, -3))
            o.append(tag(960, 330, "Which era next? Comment below!", prog(t, wt("e41", "Which", -0.1), wt("e41", "Which", 0.2)), JP_COL, "#ffffff", 46, 0))
        k = prog(t, wt("e41", "This is", -0.2), wt("e41", "This is", 0.2))
        if k > 0:
            o.append(f'<g transform="translate(960,470) scale({ease_back(k):.3f})"><rect x="-470" y="-80" width="940" height="150" rx="75" fill="#8a2a22" stroke="#141414" stroke-width="8"/>'
                     + outlined('y="24" text-anchor="middle" font-family="Inter" font-weight="900" font-size="74"', "HISTORY OF THE WORLD", YEL, "#3b1d0a", 10) + "</g>")
    return "".join(o)

def art_layer(t, which):
    o = []
    if which == "pot":
        o.append(note(W - 80, H - 200, "Jomon “flame” pot (CGI recreation)", window(t, T("e02") + 0.6, T("e04") - 0.4), 40, "end"))
        k = prog(t, wt("e02", "oldest", -0.2), wt("e02", "oldest", 0.1))
        if k > 0 and t < T("e03"):
            o.append(tag(460, 300, "oldest shards: ~16,500 yrs", k, "#fff6e0", "#3b2a1a", 42))
        if T("e03") <= t:
            o.append(tag(460, 280, "hobby: pottery", prog(t, wt("e03", "ten thousand", -0.2), wt("e03", "ten thousand", 0.1)), "#fff6e0", "#3b2a1a", 46))
            o.append(tag(460, 400, "duration: 10,000 years", prog(t, wt("e03", "ten thousand", 0.3), wt("e03", "ten thousand", 0.6)), "#fff6e0", "#3b2a1a", 46, 2))
            k = prog(t, wt("e03", "fancy", -0.2), wt("e03", "fancy", 0.1))
            if k > 0:
                o.append(f'<g opacity="{min(1, k * 2):.2f}"><path d="M 1340 260 Q 1200 240 1080 300" fill="none" stroke="#ffd54a" stroke-width="10" stroke-linecap="round"/>'
                         f'<path d="M 1080 300 L 1110 270 M 1080 300 L 1118 312" stroke="#ffd54a" stroke-width="10" stroke-linecap="round"/></g>'
                         + tag(1520, 250, "VERY fancy", k, "#ffd54a", "#141414", 50, 4))
    else:
        o.append(note(W - 80, H - 200, "Katana (CGI recreation)", window(t, T("e13") + 0.4, T("e14") - 0.4), 40, "end"))
        k = prog(t, wt("e13", "arguments", -0.2), wt("e13", "arguments", 0.1))
        if k > 0:
            o.append(tag(520, 300, "ARGUMENT: ENDED", k, "#c8323c", "#ffffff", 56, -6))
    return "".join(o)

# ---------- nhân vật ----------
def cast():
    J_ = lambda k, o=0.0: T(k) + o
    return [
        ("farmer", 230, J_("e04", .3), J_("e08", -.3), [(0, "smile", "wave"), (wt("e04", "neighbors"), "shock", "fight"), (J_("e05"), "smile", "idle"),
                                                       (J_("e06"), "smile", "idle"), (J_("e07"), "smile", "point")], "Yayoi farmer"),
        ("court", 1690, J_("e08", .3), J_("e11", -.3), [(0, "smile", "wave"), (J_("e09"), "talk", "talk"), (J_("e10"), "deadpan", "idle")], "Heian noble"),
        ("samurai", 230, J_("e10", .1), J_("e13", -.3), [(0, "smug", "talk"), (J_("e11"), "laugh", "cheer"), (J_("e12"), "smug", "idle")], "Samurai"),
        ("khan", 1690, J_("e14", .2), J_("e17", -.3), [(0, "smug", "point"), (wt("e14", "did not"), "deadpan", "idle"), (J_("e15"), "sweat", "idle")], "Kublai Khan"),
        ("mongol", 230, J_("e14", .4), J_("e15", -.2), [(0, "smile", "idle"), (wt("e14", "did not"), "sweat", "scratch")], ""),
        ("samurai", 230, J_("e15", .1), J_("e17", -.3), [(0, "smile", "pat"), (wt("e15", "In 1281"), "shock", "idle"), (wt("e15", "And then"), "lookup", "idle"), (J_("e16"), "laugh", "cheer")], ""),
        ("tran", 230, J_("e17", .2), J_("e18", -.3), [(0, "deadpan", "cross")], "Đại Việt general"),
        ("samurai", 230, J_("e18", .2), J_("e20", -.3), [(0, "shock", "fight"), (J_("e19"), "shock", "shock"), (wt("e19", "copied"), "smug", "idle")], ""),
        ("samurai2", 1690, J_("e18", .4), J_("e20", -.3), [(0, "shock", "fight"), (J_("e19"), "sweat", "idle")], ""),
        ("shogun", 230, J_("e21", .1), J_("e25", .4), [(0, "deadpan", "cross"), (J_("e22"), "laugh", "cheer"), (J_("e23"), "smug", "wave"), (J_("e24") - 0.1, "deadpan", "idle"),
                                                       (J_("e25") + 1.0, "shock", "shock")], "Tokugawa Ieyasu"),
        ("perry", 1690, J_("e25", .3), J_("e26", .5), [(0, "smug", "point")], "Commodore Perry"),
        ("meiji", 230, J_("e26", .2), J_("e30", -.3), [(0, "laugh", "cheer"), (J_("e27"), "smile", "point"), (J_("e28"), "smile", "idle"), (J_("e29"), "laugh", "cheer")], "Meiji Japan"),
        ("samurai", 1690, J_("e28", .1), wt("e28", "topknot", -0.05), [(0, "sweat", "idle")], ""),
        ("meiji", 1690, wt("e28", "topknot", -0.05), J_("e29", -.2), [(0, "deadpan", "idle")], ""),
        ("admiral", 1690, J_("e29", .3), J_("e30", -.2), [(0, "smug", "spy"), (wt("e29", "Russia", -0.1), "shock", "shock")], "Russian admiral"),
        ("modern", 230, J_("e34", .3), J_("e38", -.4), [(0, "laugh", "cheer"), (J_("e35"), "laugh", "cheer"), (J_("e36"), "sweat", "idle"), (J_("e37"), "shock", "shock"),
                                                      (wt("e37", "thirty-four"), "sad", "sad")], "Modern Japan"),
        ("modern", 230, J_("e39", .3), J_("e41", -.3), [(0, "laugh", "wave")], ""),
    ]

def pose(action, t):
    if action == "scratch":
        return 8.0, -165 + math.sin(t * 14) * 8, 0.0, 0.0, 4.0
    if action == "pat":
        return 8.0, -80 + math.sin(t * 10) * 18, 0.0, 0.0, 0.0
    if action == "cross":
        return -72.0, 72.0, 0.0, 0.0, 0.0
    if action == "spy":
        return 8.0, -150.0, 0.0, 0.0, -3.0
    return J.pose(action, t)

def characters(t):
    o = []
    S_ = 1.1
    for kind, x, a, b, acts, name in G["cast"]:
        if t < a - 0.05 or t > b + 0.6:
            continue
        expr, act = acts[0][1], acts[0][2]
        for ta, e, ac in acts:
            if t >= ta:
                expr, act = e, ac
        aL, aR, hop, dy, hr = pose(act, t)
        quick = (kind == "meiji" and x > W / 2 and abs(a - wt("e28", "topknot", -0.05)) < 0.01)
        ent = 1.0 if quick else ease_back(prog(t, a, a + 0.45), 1.4)
        ex = 0.0 if (kind == "samurai" and x > W / 2 and b == wt("e28", "topknot", -0.05)) else prog(t, b, b + 0.4) ** 2
        if kind == "samurai" and x > W / 2 and b == wt("e28", "topknot", -0.05) and t >= b:
            continue
        y = 1066 + (1 - ent) * 600 + ex * 700 + dy - hop + math.sin(t * 5 + x) * 3
        sc = S_ * (1.18 if kind == "khan" else 1.0)
        sx = -sc if x > W / 2 else sc
        o.append(f'<g transform="translate({x},{y:.1f}) scale({sx:.3f},{sc:.3f})">{K.figure(kind, expr, aL, aR, t, hr)}</g>')
        if name:
            k = prog(t, a + 0.25, a + 0.5) * (1 - prog(t, a + 2.4, a + 2.8))
            if k > 0:
                o.append(f'<g opacity="{k:.2f}">' + big(x, y - 470 * sc, name, 38, "#ffffff", "#8a2a22", 9) + "</g>")
    # bong bóng thoại
    if T("e10") <= t < T("e11"):
        o.append(bubble(470, 560, "*taking notes*", prog(t, wt("e10", "notes", -0.2), wt("e10", "notes", 0.1)), 40))
    if T("e14") <= t < T("e15") - 0.2:
        o.append(bubble(1560, 520, "Next.", prog(t, wt("e14", "tried", -0.2), wt("e14", "tried", 0.1)), 46))
    if T("e21") <= t < T("e22"):
        o.append(bubble(470, 700, "*waits*", prog(t, wt("e21", "waited", -0.2), wt("e21", "waited", 0.1)), 44))
    if T("e25") <= t < T("e26"):
        o.append(bubble(1500, 560, "open up :)", prog(t, wt("e25", "open up", -0.2), wt("e25", "open up", 0.1)), 46))
    if T("e28") <= t < T("e29"):
        k = prog(t, wt("e28", "topknot", -0.1), wt("e28", "topknot", 0.1))
        if 0 < k < 1:
            o.append(f'<circle cx="1690" cy="700" r="{300 * k:.0f}" fill="#ffffff" opacity="{1 - k:.2f}"/>')
    # Khả Hãn giật mí mắt (cắt sang phản ứng, giữ 1 giây, tiếng dế)
    if E("e16") + 0.15 <= t < T("e17") - 0.15:
        o.append(f'<rect width="{W}" height="{H}" fill="#2a2118" opacity=".72"/><g transform="translate(960,1500) scale(2.6)">{K.figure("khan", "twitch", 8, -8, t)}</g>')
    return "".join(o)

def lineup(t):
    t0 = T("e41") + 1.5
    if t < t0:
        return ""
    o = []
    for k, kind in enumerate(["farmer", "court", "samurai", "khan", "tran", "shogun", "perry", "meiji", "modern"]):
        x = 150 + k * 202
        ent = ease_back(prog(t, t0 + k * .1, t0 + .45 + k * .1), 1.4)
        aL, aR, hop, dy, hr = J.pose("wave", t + k)
        y = 1090 + (1 - ent) * 500 + math.sin(t * 5 + k) * 4
        o.append(f'<g transform="translate({x},{y:.1f}) scale(0.72)">{K.figure(kind, "smile", aL, aR, t + k, hr)}</g>')
    return "".join(o)

# ---------- lớp cố định: đồng hồ 5 phút + nhãn thời kỳ ----------
def timer(t):
    t0 = wt("e01", "go", 0.2)
    a = prog(t, t0, t0 + 0.4) * (1 - serious(t))
    if a <= 0:
        return ""
    rem = 300 - (t - t0)
    m, s = int(rem // 60), int(rem % 60)
    txt = f"{m}:{s:02d}"
    hand = (t - t0) * 360 / 60
    return (f'<g opacity="{a:.2f}" transform="translate(1720,90)"><rect x="-150" y="-50" width="300" height="100" rx="50" fill="#141414" stroke="#ffffff" stroke-width="5"/>'
            f'<circle cx="-95" cy="0" r="30" fill="#ffffff"/><path d="M -95 0 L {-95 + 22 * math.sin(math.radians(hand)):.1f} {-22 * math.cos(math.radians(hand)):.1f}" stroke="#c8323c" stroke-width="6" stroke-linecap="round"/>'
            f'<text x="35" y="22" text-anchor="middle" font-family="DejaVu Sans Mono" font-weight="bold" font-size="62" fill="#ffd54a">{txt}</text></g>')

ERAS = [("e02", "JOMON", "~14,000 – 300 BC"), ("e04", "YAYOI", "~300 BC – 300 AD"), ("e05", "KOFUN", "3rd – 6th c."), ("e07", "ASUKA &amp; NARA", "538 – 794"),
        ("e08", "HEIAN", "794 – 1185"), ("e11", "KAMAKURA", "1185 – 1333"), ("e18", "WARRING STATES", "1467 – ~1600"), ("e22", "EDO", "1603 – 1868"),
        ("e26", "MEIJI", "1868 – 1912"), ("e30", "EMPIRE &amp; WAR", "1930s – 1945"), ("e34", "MODERN JAPAN", "1945 – today")]

def era_badge(t):
    if t < T("e02") - 0.1 or t > T("e41") - 0.2:
        return ""
    cur = None
    for sid, a, b in ERAS:
        if t >= T(sid) - 0.15:
            cur = (sid, a, b)
    sid, a, b = cur
    k = ease_back(prog(t, T(sid) - 0.15, T(sid) + 0.25))
    w = 40 + 30 * max(len(a.replace("&amp;", "&")) * 0.66, len(b) * 0.52)
    return (f'<g transform="translate(40,40) scale({k:.3f})"><rect x="0" y="0" width="{w:.0f}" height="124" rx="18" fill="#8a2a22" stroke="#141414" stroke-width="6"/>'
            + outlined('x="24" y="58" font-family="Inter" font-weight="900" font-size="46"', a, YEL, "#3b1d0a", 6)
            + outlined('x="24" y="102" font-family="Inter" font-weight="700" font-size="32"', b, "#ffffff", "#3b1d0a", 5) + "</g>")

def caption_hl(t):
    for a, b, txt in G["caps"]:
        if a <= t < b:
            k = ease_back(prog(t, a, a + 0.15), 2.2)
            words, f = txt.split(" "), G["font"]
            sp = f.getlength(" ")
            ws = [f.getlength(w) for w in words]
            x = -(sum(ws) + sp * (len(words) - 1)) / 2
            st = fi = ""
            for w, wl in zip(words, ws):
                col = YEL if (w in HL or any(ch.isdigit() for ch in w)) and serious(t) < 0.5 else "#ffffff"
                at = f'x="{x:.1f}" font-family="Inter" font-weight="800" font-size="66"'
                st += f'<text {at} fill="#141414" stroke="#141414" stroke-width="13" stroke-linejoin="round">{w}</text>'
                fi += f'<text {at} fill="{col}">{w}</text>'
                x += wl + sp
            return f'<g transform="translate({W / 2},{H - 92}) scale({0.6 + 0.4 * k:.3f})">{st}{fi}</g>'
    return ""

# ---------- âm thanh ----------
def sfx_events():
    d, d1 = G["sfx"], G["sfx_old"]
    e = lambda t, n, g, dd=None: (t, f"{dd or d}/{n}.mp3", g)
    ev = [e(0.0, "taiko", .8, d1), e(2.2, "whoosh", .6, d1), e(2.5, "taiko", .7, d1), e(wt("e01", "five"), "pop", .6, d1), e(wt("e01", "ready"), "pop", .6, d1),
          e(wt("e01", "go", 0.1), "jingle", .7)]
    ev += [e(T("e02") - 0.3, "whoosh", .6, d1), e(wt("e02", "oldest", -0.2), "ding", .5), e(wt("e03", "ten thousand", -0.2), "pop", .5, d1),
           e(wt("e03", "fancy", -0.2), "stinger", .5)]
    ev += [e(T("e04") - 0.3, "whoosh", .6, d1)] + [e(wt("e04", w, -0.1), "pop", .5, d1) for w in ("metal", "villages")] + [e(wt("e04", "neighbors", -0.1), "boing", .5)]
    ev += [e(T("e05") + 0.2, "thunk", .5), e(wt("e05", "Great Pyramid", -0.3), "ding", .5), e(wt("e06", "660", -0.2), "taiko", .6, d1)]
    ev += [e(wt("e07", "copying", -0.2), "tick", .7), e(wt("e07", "copying", 0.0), "tick", .7), e(T("e08") + 0.4, "whoosh", .5, d1), e(wt("e09", "Tale", -0.3), "pop", .5, d1)]
    ev += [e(wt("e10", "notes", -0.2), "pop", .5, d1), e(T("e11") + 0.3, "taiko", .6, d1), e(wt("e12", "ruled", -0.2), "stinger", .5)]
    ev += [e(T("e13") - 0.3, "whoosh", .6, d1), e(wt("e13", "arguments", -0.2), "stamp", .6, d1)]
    ev += [e(T("e14") - 0.3, "whoosh", .6, d1), e(wt("e14", "well", -0.2), "wahwah", .5)]
    t0 = T("e15") - 0.1
    ev += [e(t0 + k * 0.3, "thunk", .45) for k in range(4)] + [e(wt("e15", "wall", -0.2), "pop", .5, d1), e(wt("e15", "In 1281"), "ocean", .5, d1),
                                                                e(wt("e15", "largest", -0.1), "taiko", .6, d1)]
    ev += [e(T("e16") - 0.15, "storm", .2), e(E("e16") + 0.02, "storm", .55)] + [e(E("e16") + 0.1 + k * 0.18, "boing", .4) for k in range(3)] + [e(E("e16") + 0.15, "crickets", .6)]
    t3 = wt("e17", "three", -0.1)
    ev += [e(T("e17") - 0.2, "whoosh", .5, d1), e(t3, "tick", .7), e(t3 + 0.35, "tick", .7), e(t3 + 0.7, "stinger", .6)]
    ev += [e(T("e18") + 0.6, "taiko", .6, d1), e(wt("e18", "accurate", -0.2), "ding", .5), e(wt("e19", "copied", -0.1), "pop", .5, d1)]
    ev += [e(wt("e20", w, -0.1), "pop", .5, d1) for w in ("Oda", "Toyotomi")] + [e(wt("e21", "waited", -0.2), "crickets", .4), e(T("e22") + 0.2, "taiko", .6, d1)]
    ev += [e(wt("e23", "closed", -0.1), "shoji", .8), e(T("e24") - 0.1, "pop", .5, d1), e(T("e25") - 0.3, "shoji", .5), e(wt("e25", "open up", -0.2), "pop", .5, d1)]
    ev += [e(wt("e26", "Edo became", 0.0), "ding", .5), e(wt("e27", "railways", -0.2), "whoosh", .5, d1), e(wt("e28", "topknot", -0.1), "boing", .5)]
    ev += [e(wt("e29", "1895", -0.2), "taiko", .6, d1), e(wt("e29", "Russia", 0.1), "drop", .6)]
    ev += [e(T("e34") - 0.3, "whoosh", .5, d1), e(wt("e34", "bullet", -0.3), "whoosh", .6, d1), e(wt("e35", "second"), "ding", .5)]
    ev += [e(wt("e36", "California", -0.3), "pop", .5, d1), e(wt("e37", "popped", -0.2), "boom", .5, d1), e(wt("e37", "thirty-four", -0.2), "wahwah", .4)]
    ev += [e(T("e39") - 0.3, "whoosh", .5, d1)] + [e(wt("e39", w, -0.2), "pop", .45, d1) for w in ("cars", "electronics", "anime", "video games")]
    ev += [e(wt("e40", "close", 0.0), "ding", .55), e(T("e41") - 0.2, "whoosh", .5, d1), e(wt("e41", "This is", -0.2), "jingle", .7)]
    return ev

def mutes():
    return [(E("e15"), T("e16")), (E("e16") + 0.1, T("e17") - 0.1), (E("e23"), T("e24")), (T("e38") - 0.3, T("e39") - 0.2)]

def compose_music(out_wav):
    """nhạc nền cả tập: tinh nghịch (lặp, nối mềm) → trầm (Thế chiến II) → hiện đại (hậu chiến), chuyển cảnh mờ dần"""
    sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "full"))
    from mixer import load, SR
    n = int(G["dur"] * SR)
    out = np.zeros((n, 2), np.float32)
    def place(x, a, b, fi=1.5, fo=1.5, gain=1.0):
        i0, i1 = int(a * SR), min(n, int(b * SR))
        seg = np.zeros((i1 - i0, 2), np.float32)
        k, pos = 0, 0
        while pos < len(seg):  # lặp có nối mềm 2 giây
            take = min(len(x), len(seg) - pos)
            piece = x[:take].copy()
            if pos > 0:
                f = min(int(2 * SR), take)
                piece[:f] *= np.linspace(0, 1, f)[:, None]
                seg[pos - f:pos] *= np.linspace(1, 0, f)[:, None] if pos >= f else 1
            seg[pos:pos + take] += piece
            pos += take - int(2 * SR) if take == len(x) else take
            k += 1
        e = np.ones(len(seg), np.float32)
        a_, b_ = int(fi * SR), int(fo * SR)
        e[:a_] = np.linspace(0, 1, a_); e[-b_:] = np.linspace(1, 0, b_)
        out[i0:i1] += seg * (e * gain)[:, None]
    d = G["sfx"]
    place(load(f"{d}/m_playful2_fill.wav"), 0, T("e30") - 0.2, fi=0.3, fo=1.5)
    place(load(f"{d}/m_somber.mp3"), T("e30") - 1.0, T("e34") - 0.2, fi=1.5, fo=1.5, gain=1.3)
    place(load(f"{d}/m_modern.mp3"), T("e34") - 0.8, G["dur"], fi=1.5, fo=0.1)
    data = (np.clip(out, -1, 1) * 32767).astype("<i2").tobytes()
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ac", "2", "-ar", str(SR), "-i", "-", out_wav], input=data, check=True)

# ---------- ghép ----------
def bg_frame(kind, t):
    if kind == "globeA":
        idx = int(clamp(t * 30, 0, 339))
        return f'{G["gA"]}/f{idx:05d}.jpg', ("A", idx)
    if kind == "globeB":
        idx = int(t * 30)
        idx = min(G["Blist"], key=lambda j: abs(j - idx))
        return f'{G["gB"]}/f{idx:05d}.jpg', ("B", idx)
    if kind == "pot":
        idx = int(clamp(321 + (t - (T("e02") - 0.2)) * 15, 321, 552))
        return f'{G["art"]}/f{idx:05d}.jpg', None
    idx = int(clamp(2367 + (t - (T("e13") - 0.2)) * 30 * 0.85, 2367, 2535))
    return f'{G["art"]}/f{idx:05d}.jpg', None

def render(i):
    t = i / FPS
    kind, tb = scene_of(t)
    sr = serious(t)
    if kind == "map":
        img = np.asarray(Image.open(io.BytesIO(cairosvg.svg2png(bytestring=map_bg(t).encode()))).convert("RGB"), dtype=np.float32)
        dimc = 0.3 * max(window(t, wt("e05", "Great Pyramid", -0.3), T("e06"), .2, .2), window(t, wt("e09", "Tale", -0.3), T("e10"), .2, .2),
                         window(t, T("e35"), T("e38") - 0.2, .3, .2))
        base = np.clip(img * G["tex"], 0, 255) * (1 - dimc)
        layer = map_layer(t)
    else:
        path, gi = bg_frame(kind, t)
        base = np.clip(np.asarray(Image.open(path).convert("RGB"), dtype=np.float32) * G["tex6"], 0, 255)
        layer = globe_layer(t, gi[0], gi[1]) if gi else art_layer(t, kind)
    if sr > 0:  # đoạn nghiêm túc: tối và bớt màu
        gray = base.mean(axis=2, keepdims=True)
        base = (base * (1 - 0.6 * sr) + gray * 0.6 * sr) * (1 - 0.35 * sr)
    if 0 < t - tb < 0.08 and sr < 0.3:
        base = base * 0.6 + 255 * 0.4
    fg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}">{layer}{characters(t)}{lineup(t)}{timer(t)}{era_badge(t)}{caption_hl(t)}</svg>')
    f = np.asarray(Image.open(io.BytesIO(cairosvg.svg2png(bytestring=fg.encode()))).convert("RGBA"), dtype=np.float32)
    a = f[..., 3:4] / 255
    img = base * (1 - a) + f[..., :3] * a
    z = 1.0
    for t0 in G["punch"]:
        if t0 <= t < t0 + 0.5:
            z = max(z, 1 + 0.05 * (1 - (t - t0) / 0.5) ** 2)
    if z > 1.001:
        im = Image.fromarray(np.clip(img, 0, 255).astype("uint8"))
        w2, h2 = int(W / z), int(H / z)
        im = im.crop(((W - w2) // 2, (H - h2) // 2, (W - w2) // 2 + w2, (H - h2) // 2 + h2)).resize((W, H), Image.BILINEAR)
        return np.asarray(im).tobytes()
    return np.clip(img, 0, 255).astype("uint8").tobytes()

def init(gdir, vo):
    d = json.load(open(f"{vo}/T_{LANG}.json"))
    G["T"], G["chars"] = d["T"], d["chars"]
    G["dur"] = d["T"]["end"] + 1.8
    G["caps"] = build_captions(d["chars"], d["T"], G["dur"])
    G["cs"], G["prefs"], _ = J.load_geo(gdir, J.box(55, -15, 185, 78))
    G["calif"] = G.get("calif") or __import__("plaza_1985").load_california(f"{gdir}/ne_50m_admin_1_states_provinces.geojson")
    G["gA"], G["gB"], G["art"] = os.environ["GLOBE_A"], os.environ["GLOBE_B"], os.environ["ART"]
    ca = f'{G["gA"]}/cams.json'
    G["Acams"] = {c["i"]: c for c in json.load(open(ca))} if os.path.exists(ca) else {}
    cb = f'{G["gB"]}/cams.json'
    G["Bcams"] = {c["i"]: c for c in json.load(open(cb))} if os.path.exists(cb) else {}
    G["Blist"] = sorted(G["Bcams"]) or [0]
    tex = make_texture(W, H)
    G["tex"], G["tex6"] = tex, tex ** 0.6
    G["font"] = ImageFont.truetype("/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf", 66)
    G["sfx"], G["sfx_old"] = os.environ.get("SFX", ""), os.environ.get("SFX_OLD", "")
    G["sc"] = scenes()
    G["mkeys"] = map_keys()
    G["cast"] = cast()
    G["punch"] = [wt("e14", "well", -0.2), T("e16"), wt("e17", "three", 0.6), wt("e18", "accurate", -0.2), wt("e23", "closed", -0.1), wt("e37", "popped", -0.2)]

def main(gdir, vo, out, only=None):
    init(gdir, vo)
    if only:
        for x in only.split(","):
            fr = np.frombuffer(render(int(float(x) * FPS)), np.uint8).reshape(H, W, 3)
            Image.fromarray(fr).resize((W // 2, H // 2)).save(f"{out}_{x}.png")
        return
    sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "full"))
    from mixer import mix
    audio = out + ".mix.wav"
    music = os.environ.get("MUSIC")
    if not music:
        music = out + ".music.wav"
        compose_music(music)
    mix(f"{vo}/vo_{LANG}.wav", music, sfx_events(), audio, G["dur"], mutes=mutes())
    n = int(G["dur"] * FPS)
    ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                           "-r", str(FPS), "-i", "-", "-i", audio, "-af", "loudnorm=I=-14:TP=-2:LRA=11,apad", "-shortest",
                           "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "19", "-c:a", "aac", "-b:a", "192k", out],
                          stdin=subprocess.PIPE)
    with Pool(4, initializer=init, initargs=(gdir, vo)) as pool:
        for k, fr in enumerate(pool.imap(render, range(n), chunksize=6)):
            ff.stdin.write(fr)
            if k % 1500 == 0:
                print("khung", k, "/", n, flush=True)
    ff.stdin.close()
    ff.wait()
    os.remove(audio)

if __name__ == "__main__":
    main(*sys.argv[1:5])
