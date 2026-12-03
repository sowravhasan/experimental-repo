import json
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
CONFIG = json.loads((ROOT / "assets" / "site-config.json").read_text(encoding="utf-8"))
IMAGE_DIR = ROOT / "assets" / "images"
PROJECT_DIR = IMAGE_DIR / "projects"
ACCENT = CONFIG.get("accentColor", "#16845B")
PAPER = "#FAFAF9"
INK = "#0B0B0C"
MUTED = "#555752"


def font(size, bold=False):
    candidates = [
        Path("C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf"),
        Path("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"),
    ]
    for candidate in candidates:
        if candidate.exists():
            return ImageFont.truetype(str(candidate), size=size)
    return ImageFont.load_default()


def wrapped_lines(draw, text, selected_font, max_width):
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


def draw_flow(draw, bounds, color):
    left, top, width, height = bounds
    y = top + height // 2
    x1, x2, x3 = left + int(width * .2), left + int(width * .5), left + int(width * .8)
    radius = int(min(width, height) * .12)
    line = "#C7D7CD"
    draw.line((x1 + radius, y, x2 - radius, y), fill=line, width=max(2, radius // 14))
    draw.line((x2 + radius, y, x3 - radius, y), fill=line, width=max(2, radius // 14))
    draw.rounded_rectangle((x1 - radius, y - radius, x1 + radius, y + radius), radius=radius // 6, outline=color, width=max(3, radius // 12))
    draw.ellipse((x2 - radius, y - radius, x2 + radius, y + radius), outline=color, width=max(3, radius // 12))
    draw.ellipse((x3 - radius, y - radius, x3 + radius, y + radius), outline=color, width=max(3, radius // 12))
    draw.line((x2, y - radius // 2, x2 + radius // 3, y, x2, y + radius // 2, x2 - radius // 3, y), fill=color, width=max(3, radius // 12), joint="curve")
    draw.line((x3 - radius // 2, y, x3 - radius // 8, y + radius // 3, x3 + radius // 2, y - radius // 3), fill=color, width=max(3, radius // 12), joint="curve")


def make_social_image(path, size, label):
    width, height = size
    image = Image.new("RGB", size, PAPER)
    draw = ImageDraw.Draw(image)
    panel_x = int(width * .72)
    draw.rectangle((panel_x, 0, width, height), fill="#EEF2ED")
    draw_flow(draw, (panel_x + int(width * .02), int(height * .18), int(width * .25), int(height * .56)), ACCENT)
    pad = int(width * .067)
    draw.text((pad, int(height * .14)), CONFIG["name"].upper(), fill=ACCENT, font=font(max(16, int(width * .018)), True))
    title = CONFIG["headline"].replace(" | ", " · ")
    if label:
        title = f"{label}\n{title}"
    title_font = font(max(32, int(height * .09)), True)
    lines = []
    for part in title.splitlines():
        lines.extend(wrapped_lines(draw, part, title_font, panel_x - pad * 2))
    y = int(height * .32)
    line_gap = int(height * .13)
    for line in lines[:4]:
        draw.text((pad, y), line, fill=INK, font=title_font)
        y += line_gap
    draw.text((pad, int(height * .77)), CONFIG["location"], fill=MUTED, font=font(max(15, int(height * .032))))
    draw.rectangle((pad, int(height * .87), pad + int(width * .12), int(height * .87) + max(3, int(height * .006))), fill=ACCENT)
    draw.text((pad, int(height * .91)), CONFIG["baseUrl"].replace("https://", "").rstrip("/"), fill=MUTED, font=font(max(13, int(height * .026))))
    image.save(path, format="PNG", optimize=True)


def draw_icon(size, path, square=False):
    image = Image.new("RGBA", (size, size), (250, 250, 249, 255))
    draw = ImageDraw.Draw(image)
    margin = size * .12
    radius = size * .1
    if square:
        draw.rounded_rectangle((margin, margin, size - margin, size - margin), radius=radius, fill=PAPER)
    scale = size / 100
    def point(x, y):
        return (int(x * scale), int(y * scale))
    line_width = max(2, int(size * .08))
    path_points = [point(x, y) for x, y in [(38, 20), (26, 20), (19, 26), (18, 35), (24, 41), (38, 43), (52, 48), (58, 56), (56, 63), (48, 67), (38, 68), (24, 68)]]
    draw.line(path_points, fill=ACCENT, width=line_width, joint="curve")
    draw.line([point(38, 68), point(65, 68)], fill=ACCENT, width=line_width)
    draw.line([point(65, 20), point(65, 68)], fill=ACCENT, width=line_width)
    draw.line([point(65, 43), point(85, 43)], fill=ACCENT, width=line_width)
    draw.line([point(85, 20), point(85, 68)], fill=ACCENT, width=line_width)
    node = max(2, int(size * .06))
    for x, y in [(20, 20), (85, 68)]:
        px, py = point(x, y)
        draw.ellipse((px - node, py - node, px + node, py + node), fill=ACCENT)
    image.save(path)
    return image


def generate_icons():
    draw_icon(192, ROOT / "icon-192.png", True)
    draw_icon(512, ROOT / "icon-512.png", True)
    draw_icon(180, ROOT / "apple-touch-icon.png", True)
    base = draw_icon(512, ROOT / "favicon.ico", True)
    base.save(ROOT / "favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])


def generate_project_images():
    for source in sorted(PROJECT_DIR.glob("0*.png")):
        with Image.open(source) as image:
            image = image.convert("RGB")
            stem = source.with_suffix("")
            for width in (600, 1200):
                height = round(image.height * width / image.width)
                resized = image.resize((width, height), Image.Resampling.LANCZOS)
                resized.save(f"{stem}-{width}.webp", format="WEBP", quality=78, method=6)
                resized.save(f"{stem}-{width}.avif", format="AVIF", quality=52, speed=6)


generate_icons()
generate_project_images()
make_social_image(IMAGE_DIR / "og-image.png", (1200, 630), "")
make_social_image(IMAGE_DIR / "projects-og.png", (1200, 630), "Selected projects")
make_social_image(IMAGE_DIR / "cv-og.png", (1200, 630), "Curriculum vitae")
make_social_image(IMAGE_DIR / "linkedin-banner.png", (1500, 500), "")
make_social_image(IMAGE_DIR / "instagram-template.png", (1080, 1080), "")
print("Generated brand icons, social images, and project image formats.")
