#!/usr/bin/env python3
"""
Render real multi-command Zoth dualboot terminal sessions into crisp
1280x720 H.264 MP4s (+faststart) and WebP poster frames.

Usage:
  python3 scripts/render_terminal_demos.py --sessions /tmp/zoth_sessions_88.json --out public/videos/terminal
  python3 scripts/render_terminal_demos.py --sessions /tmp/zoth_sessions_88.json --out /tmp/pilot --only hexstrike-arsenal,zoth-memory-vault,zoth-redblue-arena
"""
import argparse
import json
import math
import os
import re
import subprocess
import sys
import textwrap
import time
from PIL import Image, ImageDraw, ImageFont

W, H = 1280, 720
FPS = 12

FONT_REG_PATH = '/usr/share/fonts/truetype/firacode/FiraCode-Regular.ttf'
FONT_BOLD_PATH = '/usr/share/fonts/truetype/firacode/FiraCode-Bold.ttf'

BG = (12, 12, 17)
CHROME_BG = (20, 20, 28)
TRACK_BG = (16, 16, 23)
FOOT_BG = (18, 18, 25)
BORDER = (212, 175, 55, 82)
GOLD = (224, 186, 68)
GOLD_DIM = (158, 130, 52)
IVORY = (232, 228, 218)
MUTED = (132, 128, 120)
EMERALD = (52, 211, 153)
AMBER = (245, 185, 66)
ROSE = (248, 113, 113)
CYAN = (125, 211, 252)
SKY = (96, 165, 250)
SAGE = (152, 195, 121)
CORAL = (230, 169, 107)

PROMPT_PREFIX = 'zoth@dualboot:~$ '
MAX_COLS = 104
LINE_H = 24
TITLE_H = 44
TRACK_H = 44
FOOT_H = 38
BODY_TOP = TITLE_H + TRACK_H + 14
BODY_BOT = H - FOOT_H - 12
MAX_VISIBLE_LINES = (BODY_BOT - BODY_TOP) // LINE_H

GLYPH_FALLBACKS = {
    '◈': '◆',
    '🔍': '>',
    '💰': '$',
    '🏦': '$',
    '🔒': '*',
    '💳': '#',
    '🔗': '>',
    '🛰': '*',
    '🚀': '>',
    '⚡': '*',
    '🛡': '#',
    '🔥': '*',
    '🧠': '*',
    '🤖': '*',
    '✅': '✓',
    '❌': '✗',
    '⚠': '!',
    '⚠️': '!',
    '📡': '*',
    '🎯': '*',
    '📦': '#',
    '🔐': '#',
    '🔑': '#',
    '📊': '#',
    '🌐': '@',
    '🧪': '*',
    '⚙': '*',
    '⚙️': '*',
    '🎮': '*',
    '🪙': '$',
    '✨': '*',
    '💡': '*',
    '📁': '/',
    '📂': '/',
    '📋': '#',
    '📝': '#',
    '⏱': '*',
    '⏱️': '*',
    '🏗': '#',
    '🏗️': '#',
    '🎨': '*',
    '🔌': '>',
    '💎': '◆',
}
EMOJI_RE = re.compile(r'[\U00010000-\U0010ffff\u2600-\u26ff\u2700-\u27bf\ufe0f]')

JSON_KV_RE = re.compile(r'^(\s*)"([^"]+)":\s*(.*)$')
HEADER_LINE_RE = re.compile(r'^(?:===|---|\+\+\+|Usage:|usage:|Commands:|Options:|Available |positional |optional |\[\+\]|◈|◆|[─═╔╗╚╝║┌┐└┘│├┤┬┴┼]+)')


def load_fonts():
    return {
        'body': ImageFont.truetype(FONT_REG_PATH, 16),
        'body_b': ImageFont.truetype(FONT_BOLD_PATH, 16),
        'ui': ImageFont.truetype(FONT_REG_PATH, 13),
        'ui_b': ImageFont.truetype(FONT_BOLD_PATH, 13),
        'sm': ImageFont.truetype(FONT_REG_PATH, 12),
    }


def sanitize_line(s):
    s = s.replace('\t', '  ').replace('\u0000', '')
    for k, v in GLYPH_FALLBACKS.items():
        if k in s:
            s = s.replace(k, v)
    # Remove any remaining non-BMP emoji glyphs that render as tofu boxes in FiraCode
    # Keep standard symbols that FiraCode actually has (✓, ✗, ◆, ─, ═, etc.)
    def _clean(m):
        ch = m.group(0)
        return ch if ch in ('✓', '✗', '✔', '✕', '◆', '▸', '▪', '•', '·', '—', '–', '…', '→', '←', '↑', '↓') else ''
    s = EMOJI_RE.sub(_clean, s)
    return s


def wrap_output_lines(lines, max_visual_lines=16):
    out = []
    used_raw = 0
    for raw in lines:
        if len(out) >= max_visual_lines:
            break
        s = sanitize_line(raw)
        used_raw += 1
        if not s.strip():
            out.append('')
            continue
        if len(s) <= MAX_COLS:
            out.append(s)
        else:
            wrapped = textwrap.wrap(
                s, width=MAX_COLS, replace_whitespace=False,
                drop_whitespace=False, subsequent_indent='  '
            )
            take = min(len(wrapped), 2, max_visual_lines - len(out))
            out.extend(wrapped[:take])
    remaining = max(0, len(lines) - used_raw)
    if remaining > 0:
        word = 'line' if remaining == 1 else 'lines'
        out.append(f'... (+{remaining} more real stdout {word} in command log below)')
    return out


def line_color_spans(line):
    """Return list of (text, color, bold) without altering a single byte of text."""
    if not line:
        return [('', IVORY, False)]
    if line.startswith('... (+'):
        return [(line, MUTED, False)]

    # JSON key-value line
    m = JSON_KV_RE.match(line)
    if m:
        indent, key, val = m.group(1), m.group(2), m.group(3)
        spans = [(indent, IVORY, False), (f'"{key}"', GOLD, True), (': ', MUTED, False)]
        vs = val.strip()
        if vs.startswith('"'):
            spans.append((val, SAGE, False))
        elif re.match(r'^(true)\b', vs, re.I):
            spans.append((val, EMERALD, True))
        elif re.match(r'^(false|null)\b', vs, re.I):
            spans.append((val, ROSE, False))
        elif re.match(r'^-?\d+(\.\d+)?', vs):
            spans.append((val, CORAL, False))
        else:
            spans.append((val, IVORY, False))
        return spans

    # Structural / heading lines
    stripped = line.lstrip()
    if HEADER_LINE_RE.match(stripped):
        if stripped.startswith('===') or stripped.startswith('usage:') or stripped.startswith('Usage:') or stripped.startswith('◈') or stripped.startswith('[+]'):
            return [(line, GOLD, True)]
        if set(stripped).issubset(set('─═╔╗╚╝║┌┐└┘│├┤┬┴┼+-| ')):
            return [(line, GOLD_DIM, False)]

    # Table separator
    if re.match(r'^\s*[-+=|]{8,}\s*$', line):
        return [(line, GOLD_DIM, False)]

    # General line tokenizing for flags, URLs, OK/WARN tokens
    spans = []
    pos = 0
    combined = re.compile(
        r'(https?://[^\s\)\]]+)'
        r'|(?<![A-Za-z0-9])(--?[A-Za-z][A-Za-z0-9_-]*)'
        r'|\b(ONLINE|PASS|PASSED|VERIFIED|CONFIGURED|ENABLED|HEALTHY|ACTIVE|READY|CONNECTED|exit 0)\b'
        r'|\b(ERROR|FAIL|FAILED|MISSING|OFFLINE|CRITICAL|DENIED|UNCOVERED|TIMEOUT)\b'
        r'|(\b\d+(?:\.\d+)?(?:ms|%|KB|MB|GB|s)\b)',
        re.I
    )
    for tok in combined.finditer(line):
        if tok.start() > pos:
            spans.append((line[pos:tok.start()], IVORY, False))
        txt = tok.group(0)
        if tok.group(1):
            spans.append((txt, SKY, False))
        elif tok.group(2):
            spans.append((txt, CYAN, False))
        elif tok.group(3):
            spans.append((txt, EMERALD, True))
        elif tok.group(4):
            spans.append((txt, ROSE, True))
        else:
            spans.append((txt, CORAL, False))
        pos = tok.end()
    if pos < len(line):
        spans.append((line[pos:], IVORY, False))
    return spans or [(line, IVORY, False)]


def draw_chrome(draw, fonts, session, cmd_states, active_idx, status_left, status_right):
    # Outer subtle border
    draw.rectangle([0, 0, W - 1, H - 1], fill=BG)
    draw.rectangle([0, 0, W - 1, TITLE_H], fill=CHROME_BG)
    draw.line([(0, TITLE_H), (W, TITLE_H)], fill=(46, 44, 52), width=1)

    # Window control dots
    for i, c in enumerate([(229, 98, 92), (229, 185, 76), (82, 196, 130)]):
        cx = 24 + i * 20
        draw.ellipse([cx - 5, 17, cx + 5, 27], fill=c)

    title = f"zoth@zoth-dualboot  —  {session['name']}  ({session['bin']})"
    draw.text((92, 14), title[:72], font=fonts['ui_b'], fill=IVORY)

    # Right badge
    badge_txt = 'LIVE DUALBOOT CAPTURE'
    bw = draw.textlength(badge_txt, font=fonts['sm']) + 22
    bx = W - bw - 18
    draw.rounded_rectangle([bx, 11, bx + bw, 33], radius=11, fill=(22, 42, 34), outline=(52, 211, 153), width=1)
    draw.ellipse([bx + 8, 19, bx + 14, 25], fill=EMERALD)
    draw.text((bx + 19, 15), badge_txt, font=fonts['sm'], fill=EMERALD)

    # Command track strip
    draw.rectangle([0, TITLE_H + 1, W - 1, TITLE_H + TRACK_H], fill=TRACK_BG)
    draw.line([(0, TITLE_H + TRACK_H), (W, TITLE_H + TRACK_H)], fill=(42, 40, 48), width=1)

    px = 20
    cmds = session['commands']
    max_pill_w = (W - 40 - 10 * max(0, len(cmds) - 1)) // max(1, len(cmds))
    for i, cmd in enumerate(cmds):
        st = cmd_states[i]  # pending | running | done
        short_cmd = cmd['command']
        if len(short_cmd) > 36:
            short_cmd = short_cmd[:33] + '…'
        suffix = f"  {cmd['durationMs']}ms" if st == 'done' else ('  …' if st == 'running' else '')
        prefix = '✓ ' if st == 'done' else ('▸ ' if st == 'running' else f'{i+1} ')
        label = f"{prefix}{short_cmd}{suffix}"
        pw = min(max_pill_w, max(160, int(draw.textlength(label, font=fonts['sm']) + 22)))
        if st == 'done':
            fill, outline, fg = (20, 36, 30), (52, 160, 118), EMERALD
        elif st == 'running':
            fill, outline, fg = (38, 32, 18), GOLD, GOLD
        else:
            fill, outline, fg = (22, 22, 28), (52, 50, 58), MUTED
        draw.rounded_rectangle([px, TITLE_H + 8, px + pw, TITLE_H + TRACK_H - 8], radius=6, fill=fill, outline=outline, width=1)
        draw.text((px + 11, TITLE_H + 14), label[:46], font=fonts['sm'], fill=fg)
        px += pw + 10

    # Bottom status bar
    fy = H - FOOT_H
    draw.rectangle([0, fy, W - 1, H - 1], fill=FOOT_BG)
    draw.line([(0, fy), (W, fy)], fill=(46, 44, 52), width=1)
    draw.text((22, fy + 12), status_left[:78], font=fonts['sm'], fill=EMERALD if 'exit 0' in status_left else AMBER)
    rw = draw.textlength(status_right, font=fonts['sm'])
    draw.text((W - rw - 22, fy + 12), status_right, font=fonts['sm'], fill=MUTED)

    # Outer gold hairline border
    draw.rectangle([0, 0, W - 1, H - 1], outline=(105, 88, 36), width=1)


def draw_terminal_lines(draw, fonts, history_lines, cursor_pos=None, show_cursor=False):
    visible = history_lines[-MAX_VISIBLE_LINES:]
    y = BODY_TOP
    for kind, content in visible:
        if kind == 'prompt':
            pw = draw.textlength(PROMPT_PREFIX, font=fonts['body_b'])
            draw.text((24, y), PROMPT_PREFIX, font=fonts['body_b'], fill=GOLD)
            draw.text((24 + pw, y), content, font=fonts['body_b'], fill=IVORY)
            if show_cursor and cursor_pos == 'end_last':
                cw = draw.textlength(content, font=fonts['body_b'])
                if (kind, content) == visible[-1]:
                    draw.rectangle([24 + pw + cw + 2, y + 2, 24 + pw + cw + 11, y + 19], fill=GOLD)
        elif kind == 'meta':
            draw.text((24, y), content, font=fonts['sm'], fill=MUTED)
        elif kind == 'gap':
            pass
        else:
            x = 24
            for txt, color, bold in line_color_spans(content):
                f = fonts['body_b'] if bold else fonts['body']
                draw.text((x, y), txt, font=f, fill=color)
                x += draw.textlength(txt, font=f)
        y += LINE_H

    if show_cursor and cursor_pos == 'below':
        pw = draw.textlength(PROMPT_PREFIX, font=fonts['body_b'])
        draw.text((24, min(y, BODY_BOT - LINE_H)), PROMPT_PREFIX, font=fonts['body_b'], fill=GOLD)
        draw.rectangle([24 + pw + 2, min(y, BODY_BOT - LINE_H) + 2, 24 + pw + 11, min(y, BODY_BOT - LINE_H) + 19], fill=GOLD)


def render_tool_video(session, out_dir, fonts, crf='27', threads='1'):
    tid = session['id']
    cmds = session['commands']
    if not cmds:
        return None

    mp4_path = os.path.join(out_dir, f'{tid}.mp4')
    posters_dir = os.path.join(out_dir, 'posters')
    logs_dir = os.path.join(out_dir, 'logs')
    os.makedirs(posters_dir, exist_ok=True)
    os.makedirs(logs_dir, exist_ok=True)
    poster_path = os.path.join(posters_dir, f'{tid}.webp')
    log_path = os.path.join(logs_dir, f'{tid}.json')

    # Pre-wrap outputs per command
    # Budget visual lines so prompt + real stdout stay framed cleanly
    per_cmd_cap = 16 if len(cmds) == 3 else (18 if len(cmds) == 2 else 20)
    wrapped = [wrap_output_lines(c['displayLines'], max_visual_lines=per_cmd_cap) for c in cmds]

    # Build timeline frames (yield raw RGB frames directly into ffmpeg stdin — fast & zero temp PNG spam!)
    ff = subprocess.Popen(
        [
            'ffmpeg', '-y', '-threads', str(threads),
            '-f', 'rawvideo', '-pix_fmt', 'rgb24',
            '-s', f'{W}x{H}', '-r', str(FPS),
            '-i', '-',
            '-c:v', 'libx264', '-preset', 'veryfast',
            '-crf', str(crf), '-pix_fmt', 'yuv420p',
            '-movflags', '+faststart',
            mp4_path,
        ],
        stdin=subprocess.PIPE,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

    frame_count = 0
    best_poster_img = None
    history = []
    cmd_states = ['pending'] * len(cmds)
    right_label = 'zoth-dualboot · real stdout · zero mocks'

    def emit(img, repeat=1):
        nonlocal frame_count
        raw = img.tobytes()
        for _ in range(repeat):
            ff.stdin.write(raw)
            frame_count += 1

    def make_frame(active_idx, status_left, cursor_pos=None, show_cursor=False):
        img = Image.new('RGB', (W, H), BG)
        draw = ImageDraw.Draw(img)
        draw_chrome(draw, fonts, session, cmd_states, active_idx, status_left, right_label)
        draw_terminal_lines(draw, fonts, history, cursor_pos=cursor_pos, show_cursor=show_cursor)
        return img

    # Brief opening prompt (0.35s)
    for k in range(4):
        im = make_frame(0, f'READY · {len(cmds)} verified commands queued', cursor_pos='below', show_cursor=(k % 2 == 0))
        emit(im, 1)

    for idx, cmd in enumerate(cmds):
        cmd_states[idx] = 'running'
        full_cmd = cmd['command']
        if idx > 0:
            history.append(('gap', ''))

        # Type command (~4 chars per frame at 12fps = 48 chars/sec)
        chars_per_frame = max(3, math.ceil(len(full_cmd) / 10))
        pos = 0
        history.append(('prompt', ''))
        while pos < len(full_cmd):
            pos = min(len(full_cmd), pos + chars_per_frame)
            history[-1] = ('prompt', full_cmd[:pos])
            status = f'CMD {idx+1}/{len(cmds)} · typing · {full_cmd[:36]}'
            emit(make_frame(idx, status, cursor_pos='end_last', show_cursor=True), 1)

        # Tiny exec beat (0.25s = 3 frames)
        status_run = f'CMD {idx+1}/{len(cmds)} · executing on zoth-dualboot…'
        for k in range(3):
            emit(make_frame(idx, status_run, cursor_pos=None, show_cursor=False), 1)

        # Reveal real stdout lines smoothly (2–3 lines per frame)
        out_lines = wrapped[idx]
        step = max(2, math.ceil(len(out_lines) / 9))
        revealed = 0
        line_word = 'line' if cmd['totalLines'] == 1 else 'lines'
        status_ok = f"CMD {idx+1}/{len(cmds)} · exit {cmd['exitCode']} · {cmd['durationMs']}ms · {cmd['totalLines']} real {line_word}"
        while revealed < len(out_lines):
            nxt = min(len(out_lines), revealed + step)
            for l in out_lines[revealed:nxt]:
                history.append(('out', l))
            revealed = nxt
            emit(make_frame(idx, status_ok), 1)

        cmd_states[idx] = 'done'
        # Hold after command completes (0.9s for cmd 1/2, 1.75s for last)
        hold_frames = 21 if idx == len(cmds) - 1 else 11
        final_im = make_frame(idx, status_ok, cursor_pos='below' if idx == len(cmds) - 1 else None, show_cursor=(idx == len(cmds) - 1))
        emit(final_im, hold_frames)
        # Save best poster: final completed frame showing ALL green checkmarks and rich real stdout!
        best_poster_img = make_frame(idx, status_ok, cursor_pos=None, show_cursor=False)

    ff.stdin.close()
    rc = ff.wait()
    if rc != 0:
        raise RuntimeError(f'ffmpeg failed for {tid} rc={rc}')

    if best_poster_img is not None:
        best_poster_img.save(poster_path, 'WEBP', quality=82, method=4)

    # Save verbatim raw stdout separately so main JS bundle stays tiny
    with open(log_path, 'w') as lf:
        json.dump(
            {
                'id': tid,
                'bin': session['bin'],
                'commands': [
                    {
                        'command': c['command'],
                        'exitCode': c['exitCode'],
                        'durationMs': c['durationMs'],
                        'totalLines': c['totalLines'],
                        'stdout': c['stdout'],
                    }
                    for c in cmds
                ],
            },
            lf,
            indent=2,
        )

    return {
        'src': f'/videos/terminal/{tid}.mp4',
        'poster': f'/videos/terminal/posters/{tid}.webp',
        'log': f'/videos/terminal/logs/{tid}.json',
        'bin': session['bin'],
        'commandCount': len(cmds),
        'durationSec': round(frame_count / FPS, 2),
        'bytes': os.path.getsize(mp4_path),
        'posterBytes': os.path.getsize(poster_path),
        'commands': [
            {
                'command': c['command'],
                'exitCode': c['exitCode'],
                'durationMs': c['durationMs'],
                'totalLines': c['totalLines'],
            }
            for c in cmds
        ],
    }


def main():
    from concurrent.futures import ThreadPoolExecutor, as_completed
    ap = argparse.ArgumentParser()
    ap.add_argument('--sessions', required=True)
    ap.add_argument('--out', required=True)
    ap.add_argument('--only', default='')
    ap.add_argument('--manifest', default='')
    ap.add_argument('--jobs', type=int, default=2)
    args = ap.parse_args()

    os.makedirs(args.out, exist_ok=True)
    with open(args.sessions) as f:
        sessions = json.load(f)

    targets = [x.strip() for x in args.only.split(',') if x.strip()] if args.only else sorted(sessions.keys())
    fonts = load_fonts()
    manifest = {}
    total_mp4 = 0
    total_webp = 0
    t0 = time.monotonic()

    def _work(tid):
        return tid, render_tool_video(sessions[tid], args.out, fonts, threads='1' if args.jobs > 1 else '2')

    with ThreadPoolExecutor(max_workers=max(1, args.jobs)) as ex:
        futs = [ex.submit(_work, tid) for tid in targets]
        done = 0
        for fut in as_completed(futs):
            tid, meta = fut.result()
            done += 1
            if meta:
                manifest[tid] = meta
                total_mp4 += meta['bytes']
                total_webp += meta['posterBytes']
            if done % 10 == 0 or done == len(targets) or len(targets) <= 5:
                print(f'[{done}/{len(targets)}] {tid}: {meta["bytes"]//1024}KB mp4, {meta["posterBytes"]//1024}KB webp, {meta["durationSec"]}s ({meta["commandCount"]} cmds)', flush=True)

    if args.manifest:
        ordered = {k: manifest[k] for k in sorted(manifest.keys())}
        with open(args.manifest, 'w') as f:
            json.dump(ordered, f, indent=2)
            f.write('\n')

    elapsed = time.monotonic() - t0
    print(f'DONE count={len(manifest)} mp4={total_mp4/(1024*1024):.2f}MB webp={total_webp/(1024*1024):.2f}MB elapsed={elapsed:.1f}s')


if __name__ == '__main__':
    main()
