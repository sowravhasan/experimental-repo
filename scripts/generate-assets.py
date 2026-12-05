from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
IMAGE_ROOT = ROOT / "assets" / "images"


def generate_responsive_formats(source, widths):
    with Image.open(source) as original:
        image = ImageOps.exif_transpose(original).convert("RGB")
        for width in widths:
            if width > image.width:
                continue
            height = round(image.height * width / image.width)
            resized = image.resize((width, height), Image.Resampling.LANCZOS)
            stem = source.with_suffix("")
            resized.save(f"{stem}-{width}.webp", format="WEBP", quality=78, method=6)
            resized.save(f"{stem}-{width}.avif", format="AVIF", quality=52, speed=6)


def generate_jpeg(source):
    with Image.open(source) as original:
        image = ImageOps.exif_transpose(original).convert("RGB")
        image.save(
            source.with_suffix(".jpg"),
            format="JPEG",
            quality=90,
            optimize=True,
            progressive=True,
            subsampling=0,
        )


def generate_webp(source):
    with Image.open(source) as original:
        image = ImageOps.exif_transpose(original).convert("RGB")
        image.save(source.with_suffix(".webp"), format="WEBP", quality=90, method=6)


def generate_project_images():
    project_dir = IMAGE_ROOT / "projects"
    for source in sorted(project_dir.glob("0*.png")):
        generate_responsive_formats(source, (600, 1200))

    dark_dir = IMAGE_ROOT / "dark theme images"
    for source in sorted(dark_dir.glob("*-dark.png")):
        generate_responsive_formats(source, (600, 1200))


def generate_portrait_images():
    generate_responsive_formats(IMAGE_ROOT / "headshot.jpg", (450, 900))
    generate_responsive_formats(
        IMAGE_ROOT / "dark theme images" / "headshot-glow-dark-portrait.webp",
        (450, 900),
    )


def generate_social_images():
    for source in sorted((IMAGE_ROOT / "og").glob("*.png")):
        generate_jpeg(source)

    for source in sorted((IMAGE_ROOT / "social-preview-template").glob("*.png")):
        generate_webp(source)


generate_project_images()
generate_portrait_images()
generate_social_images()
print("Generated responsive project and portrait formats, OG JPEGs, and social-template WebPs.")
