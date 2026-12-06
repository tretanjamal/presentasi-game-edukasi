"""Builds the parallax backgrounds and the sound effects / music.
The mascot, boss and icons are hand-drawn SVG files in assets/.
Run from the project folder:  python tools/build_assets.py
"""
import math, os, random, struct, wave

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BG = os.path.join(ROOT, 'assets', 'bg')
SFX = os.path.join(ROOT, 'assets', 'sfx')
for d in (BG, SFX):
    os.makedirs(d, exist_ok=True)


# ---------------------------------------------------------------- backgrounds (smooth vector, tileable)
def ridge(w, base, amp, n, seed):
    rnd = random.Random(seed)
    pts = [(w * i / n, base - amp * (0.5 + 0.5 * math.sin(i * 1.9 + rnd.random() * 2))) for i in range(n + 1)]
    pts[-1] = (w, pts[0][1])
    d = f"M0 {pts[0][1]:.1f}"
    for i in range(1, len(pts)):
        (x0, y0), (x1, y1) = pts[i - 1], pts[i]
        mx = (x0 + x1) / 2
        d += f" C{mx:.1f} {y0:.1f} {mx:.1f} {y1:.1f} {x1:.1f} {y1:.1f}"
    return d


def trees(w, base, seed, c1, c2, count):
    rnd = random.Random(seed)
    s = ''
    for i in range(count):
        x = (i + 0.2 + rnd.random() * 0.6) * w / count
        r = 20 + rnd.random() * 14
        y = base - rnd.random() * 18
        s += (f'<rect x="{x - 4:.0f}" y="{y - 6:.0f}" width="8" height="34" rx="4" fill="#7a4a2a"/>'
              f'<circle cx="{x:.0f}" cy="{y - r:.0f}" r="{r:.0f}" fill="url(#t{seed})"/>'
              f'<circle cx="{x - r * .35:.0f}" cy="{y - r * 1.35:.0f}" r="{r * .3:.0f}" fill="#fff" opacity=".28"/>')
    grad = f'<linearGradient id="t{seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient>'
    return grad, s


def hills(name, w, h, layers, tree=None):
    defs, body = '', ''
    for k, (top, bot, rim, base, amp, n, seed) in enumerate(layers):
        gid = f'h{k}'
        defs += f'<linearGradient id="{gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{top}"/><stop offset="1" stop-color="{bot}"/></linearGradient>'
        r = ridge(w, base, amp, n, seed)
        if tree and k == len(layers) - 1:
            g, t = trees(w, base - amp * .2, *tree)
            defs += g
            body += t
        body += f'<path d="{r} L{w} {h} L0 {h}Z" fill="url(#{gid})"/>'
        if rim:
            body += f'<path d="{r}" fill="none" stroke="{rim}" stroke-width="5" opacity=".7"/>'
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" preserveAspectRatio="none">'
           f'<defs>{defs}</defs>{body}</svg>')
    open(os.path.join(BG, name), 'w', encoding='utf-8').write(svg)


hills('hills-far.svg', 1600, 400, [('#b8f0cf', '#8fdcb0', '', 220, 150, 5, 3), ('#8fdfa8', '#62c98a', '#c9f7d6', 300, 90, 7, 7)])
hills('hills-near.svg', 1600, 300, [('#5fd67a', '#2fa957', '#a6f2b4', 150, 70, 5, 11)], tree=(5, '#4fcf6e', '#1f9147', 7))
hills('hills-far-dusk.svg', 1600, 400, [('#ffb59a', '#e98a8a', '', 220, 150, 5, 3), ('#d77f8f', '#a85f86', '#ffc2b0', 300, 90, 7, 7)])
hills('hills-near-dusk.svg', 1600, 300, [('#7a5a9e', '#4b3a78', '#b394d6', 150, 70, 5, 11)], tree=(5, '#6a4d92', '#3a2c63', 7))


def cloud(x, y, s):
    parts = [(0, 18, 26), (24, 6, 30), (54, 14, 24), (76, 22, 18)]
    c = ''.join(f'<circle cx="{x + cx * s:.0f}" cy="{y + cy * s:.0f}" r="{r * s:.0f}"/>' for cx, cy, r in parts)
    base = f'<rect x="{x - 20 * s:.0f}" y="{y + 18 * s:.0f}" width="{116 * s:.0f}" height="{22 * s:.0f}" rx="{11 * s:.0f}"/>'
    shade = f'<rect x="{x - 14 * s:.0f}" y="{y + 30 * s:.0f}" width="{104 * s:.0f}" height="{10 * s:.0f}" rx="{5 * s:.0f}" fill="#d8f0ff"/>'
    return f'<g fill="#fff">{c}{base}</g>{shade}'


open(os.path.join(BG, 'clouds.svg'), 'w', encoding='utf-8').write(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 200" width="1600" height="200"><g opacity=".92">'
    + cloud(80, 60, 1.2) + cloud(560, 30, .8) + cloud(940, 80, 1.4) + cloud(1340, 40, 1) + '</g></svg>')

# ---------------------------------------------------------------- sound (soft, modern)
RATE = 32000


def nf(n):
    return 440 * 2 ** ((n - 69) / 12)


def render(events, length):
    """events: (start, dur, freq, vol, kind, glide)"""
    buf = [0.0] * int(length * RATE)
    for st, du, f, vol, kind, glide in events:
        i0, n = int(st * RATE), int(du * RATE)
        ph, lp = 0.0, 0.0
        rnd = random.Random(int(f * 13) + i0)
        for i in range(n):
            j = i0 + i
            if j >= len(buf):
                break
            t = i / n
            fr = f * (1 + glide * t)
            ph += fr / RATE
            if kind == 'sine':
                v = math.sin(2 * math.pi * ph)
            elif kind == 'bell':
                v = math.sin(2 * math.pi * ph) + .35 * math.sin(2 * math.pi * ph * 2.76) * (1 - t)
            elif kind == 'tri':
                p = ph % 1
                v = 4 * abs(p - .5) - 1
            elif kind == 'pluck':
                v = math.sin(2 * math.pi * ph) + .25 * math.sin(4 * math.pi * ph)
            else:
                lp += (rnd.uniform(-1, 1) - lp) * .25
                v = lp * 2.2
            atk = min(1, i / (RATE * .006))
            env = atk * (1 - t) ** (2.6 if kind in ('bell', 'pluck', 'noise') else 1.2)
            buf[j] += v * vol * env
    return buf


def write_wav(path, buf, gain=.8):
    peak = max(1e-6, max(abs(x) for x in buf))
    g = min(1.6, gain / peak)
    with wave.open(path, 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(RATE)
        w.writeframes(b''.join(struct.pack('<h', int(max(-1, min(1, x * g)) * 32000)) for x in buf))


def sfx(name, ev, gain=.75):
    end = max(e[0] + e[1] for e in ev) + .04
    write_wav(os.path.join(SFX, name + '.wav'), render(ev, end), gain)


sfx('coin', [(0, .18, nf(88), .6, 'bell', 0), (.07, .35, nf(95), .6, 'bell', 0)])
sfx('select', [(0, .09, 620, .7, 'sine', .9)], .55)
sfx('ok', [(0, .22, nf(72), .5, 'bell', 0), (.08, .22, nf(76), .5, 'bell', 0), (.16, .45, nf(79), .55, 'bell', 0)])
sfx('no', [(0, .22, 330, .6, 'tri', -.3), (.14, .32, 247, .6, 'tri', -.25)], .6)
sfx('win', [(i * .09, .5, nf(n), .5, 'bell', 0) for i, n in enumerate([72, 76, 79, 84, 88])] + [(.45, .9, nf(91), .5, 'bell', 0)])
sfx('jump', [(0, .18, 300, .7, 'sine', 1.6)], .6)
sfx('hit', [(0, .25, 140, .9, 'sine', -.65), (0, .18, 0, .7, 'noise', 0)], .85)
sfx('whoosh', [(0, .38, 0, .9, 'noise', 0)], .45)

# background loop: 8 bars at 112 bpm, mellow plucks over a soft bass
BPM = 112
b = 60 / BPM
chords = [(60, 64, 67), (57, 60, 64), (53, 57, 60), (55, 59, 62)] * 2
mel = [76, 79, 81, 79, 76, 74, 72, 74, 76, 79, 84, 83, 81, 79, 76, 79,
       77, 76, 74, 72, 74, 76, 79, 76, 74, 72, 71, 72, 74, 76, 74, 72]
ev = []
for bar, ch in enumerate(chords):
    t0 = bar * 4 * b
    ev.append((t0, 4 * b * .95, nf(ch[0] - 12), .34, 'tri', 0))
    for k in range(8):
        ev.append((t0 + k * b / 2, b * .45, nf(ch[k % 3] + 12), .12, 'pluck', 0))
    for k in range(4):
        ev.append((t0 + k * b + b / 2, .05, 0, .07, 'noise', 0))
for i, n in enumerate(mel):
    ev.append((i * b, b * .9, nf(n), .22, 'bell', 0))
write_wav(os.path.join(SFX, 'bgm.wav'), render(ev, 32 * b), .6)
print('assets done')
