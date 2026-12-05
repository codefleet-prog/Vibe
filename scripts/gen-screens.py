#!/usr/bin/env python3
"""Build the phone screens the site shows from the App Store captures.

Source: appstore/raw/*.png (1320 x 2868, clean app captures, no captions).
Writes public/assets/screens/<name>-<width>w.webp. Run by hand after
re-capturing, then commit the output. Not part of `npm run build`.

nginx caches /assets/ for 30 days: when a screen changes, give it a new name
here and in the component that uses it.

    pip install pillow
    python3 scripts/gen-screens.py ../appstore/raw
"""
import os
import sys

from PIL import Image

# Keep in sync with SCREEN_WIDTHS in app/components/Phone.tsx.
WIDTHS = (480, 880)

# site name -> capture
SCREENS = {
    "map-tonight": "01-map.png",
    "timetable-live": "03-timetable.png",
    "offgrid": "07-offgrid.png",
    "lineup": "alternates/A4-event-ostrom-lineup.png",
    "qr-pass": "05-pass.png",
    "rate-night": "09-rate.png",
    "artist-page": "06-artist.png",
    "tickets-from": "02-event.png",
}

raw = sys.argv[1] if len(sys.argv) > 1 else "../appstore/raw"
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "assets", "screens")
os.makedirs(out, exist_ok=True)
for name, src in SCREENS.items():
    im = Image.open(os.path.join(raw, src)).convert("RGB")
    for w in WIDTHS:
        h = round(im.height * w / im.width)
        im.resize((w, h), Image.LANCZOS).save(os.path.join(out, f"{name}-{w}w.webp"), "WEBP", quality=82, method=6)
        print(f"screens/{name}-{w}w.webp")
