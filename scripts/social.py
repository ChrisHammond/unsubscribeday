from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import os

ROOT = Path(__file__).resolve().parents[1]
INK = "#0b0d10"
PAPER = "#f5f5f0"
LIME = "#c6ff00"
GRAY = "#aeb4b9"


def font(size, weight="bold"):
    windows = Path(os.environ.get("WINDIR", "C:/Windows")) / "Fonts"
    path = windows / ("arialbd.ttf" if weight == "bold" else "arial.ttf")
    if not path.exists():
        path = Path("/usr/share/fonts/truetype/dejavu") / ("DejaVuSans-Bold.ttf" if weight == "bold" else "DejaVuSans.ttf")
    return ImageFont.truetype(str(path), size)


def render(shape, width, height):
    image = Image.new("RGB", (width, height), INK)
    draw = ImageDraw.Draw(image)
    pad = round(min(width, height) * 0.083)
    usable = width - 2 * pad
    for x in range(pad, width - pad, 32):
        draw.line((x, pad, x, height - pad), fill="#252b25")
    for y in range(pad, height - pad, 32):
        draw.line((pad, y, width - pad, y), fill="#252b25")
    draw.rounded_rectangle((pad, pad, width - pad, height - pad), radius=22, outline="#46502c", width=2)
    left = pad + round(usable * 0.055)
    top = pad + round(usable * 0.045)
    mark = round(usable * 0.083)
    draw.rounded_rectangle((left, top, left + mark, top + mark), radius=mark // 6, fill=LIME)
    draw.rounded_rectangle((left + mark * .18, top + mark * .24, left + mark * .8, top + mark * .73), radius=mark // 13, outline=INK, width=max(2, mark // 20))
    draw.line([(left + mark * .21, top + mark * .29), (left + mark * .49, top + mark * .53), (left + mark * .78, top + mark * .29)], fill=INK, width=max(2, mark // 20))
    draw.ellipse((left + mark * .65, top + mark * .58, left + mark * .96, top + mark * .89), fill=INK)
    draw.line((left + mark * .72, top + mark * .735, left + mark * .89, top + mark * .735), fill=LIME, width=max(2, mark // 25))
    draw.text((left + mark * 1.3, top + mark / 2), "NATIONAL UNSUBSCRIBE DAY", fill=PAPER, font=font(round(usable * .029)), anchor="lm")
    headline = font(round(usable * (.105 if shape == "landscape" else .13)))
    line_height = round(headline.size * .99)
    y = max(height // 2 - line_height, top + mark + 15)
    draw.text((left, y), "RECLAIM", font=headline, fill=PAPER, anchor="lt")
    draw.text((left, y + line_height), "YOUR INBOX.", font=headline, fill=LIME, anchor="lt")
    small = font(round(usable * .035), "regular")
    draw.text((left, y + line_height * 2 + 12), "Less spam. Less noise. More life.", font=small, fill=GRAY, anchor="lt")
    draw.text((left, height - pad - round(usable * .043)), "UnsubscribeDay.com", font=small, fill=PAPER, anchor="lb")
    output = ROOT / "public" / "social"
    output.mkdir(exist_ok=True)
    image.save(output / f"{shape}.png", optimize=True)


for artwork in [("landscape", 1200, 630), ("square", 1080, 1080), ("vertical", 1080, 1920)]:
    render(*artwork)
