import json
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
CONFIG = json.loads((ROOT / "assets" / "site-config.json").read_text(encoding="utf-8"))
OUTPUT = ROOT / "assets" / "images" / "og-image.png"
WIDTH, HEIGHT = 1200, 630


def font(size, bold=False):
    candidates = [
        Path("C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf"),
        Path("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"),
    ]
    for candidate in candidates:
        if candidate.exists():
            return ImageFont.truetype(str(candidate), size=size)
    return ImageFont.load_default()


def wrap(draw, text, selected_font, max_width):
    lines, line = [], ""
    for word in text.split():
        candidate = f"{line} {word}".strip()
        if draw.textbbox((0, 0), candidate, font=selected_font)[2] <= max_width:
            line = candidate
        else:
            if line:
                lines.append(line)
            line = word
    if line:
        lines.append(line)
    return lines


accent = CONFIG.get("accentColor", "#16845B")
image = Image.new("RGB", (WIDTH, HEIGHT), "#FAFAF9")
draw = ImageDraw.Draw(image)
draw.rectangle((865, 0, WIDTH, HEIGHT), fill="#EEF2ED")
draw.ellipse((924, 125, 1162, 363), outline="#CAD8CE", width=2)
draw.ellipse((968, 169, 1118, 319), outline="#B7CDBD", width=2)
draw.ellipse((1003, 204, 1083, 284), fill=accent)
draw.text((1043, 242), "SH", anchor="mm", fill="#FFFFFF", font=font(31, True))
draw.text((80, 83), CONFIG["name"].upper(), fill=accent, font=font(19, True))

heading_font = font(57, True)
text = CONFIG["headline"].replace(" | ", " · ")
lines = wrap(draw, text, heading_font, 740)
y = 176
for line in lines[:3]:
    draw.text((80, y), line, fill="#0B0B0C", font=heading_font)
    y += 78

draw.text((82, 463), CONFIG.get("location", "Remote"), fill="#555752", font=font(20))
draw.rectangle((82, 535, 252, 539), fill=accent)
draw.text((82, 558), CONFIG.get("baseUrl", "").replace("https://", "").rstrip("/"), fill="#555752", font=font(16))
image.save(OUTPUT, format="PNG", optimize=True)
print(f"Generated {OUTPUT} ({WIDTH}x{HEIGHT})")
