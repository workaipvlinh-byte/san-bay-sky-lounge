# Chọn bản đẹp trong anh-goc/ -> xuất public/assets/*.webp (ảnh nền hồng #FF00FF thì tách nền trong suốt).
#   python tools/cat-nen.py
# Đổi bản khác: sửa bảng CHON bên dưới rồi chạy lại.
from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'anh-goc'
OUT = ROOT / 'public' / 'assets'

# ảnh gốc -> (file xuất, chiều cao xuất, tách nền?)
CHON = {
    'canh-da-nang-1': ('canh/da-nang.webp', 432, False),
    'canh-phu-quoc-2': ('canh/phu-quoc.webp', 432, False),
    'canh-tokyo-2': ('canh/tokyo.webp', 432, False),
    'canh-seoul-2': ('canh/seoul.webp', 432, False),
    'canh-paris-2': ('canh/paris.webp', 432, False),
    'canh-cairo-3': ('canh/cairo.webp', 432, False),
    'canh-rome-2': ('canh/rome.webp', 432, False),
    'sanh-3': ('sanh.webp', 864, False),
    'canh-ha-noi-1': ('canh/ha-noi.webp', 432, False),
    'canh-bangkok-2': ('canh/bangkok.webp', 432, False),
    'canh-singapore-1': ('canh/singapore.webp', 432, False),
    'canh-bali-1': ('canh/bali.webp', 432, False),
    'canh-dubai-2': ('canh/dubai.webp', 432, False),
    'canh-istanbul-1': ('canh/istanbul.webp', 432, False),
    'canh-london-1': ('canh/london.webp', 432, False),
    'canh-new-york-1': ('canh/new-york.webp', 432, False),
    'canh-sydney-1': ('canh/sydney.webp', 432, False),
    'canh-rio-1': ('canh/rio.webp', 432, False),
    'canh-agra-2': ('canh/agra.webp', 432, False),
    'canh-santorini-1': ('canh/santorini.webp', 432, False),
    'canh-venice-1': ('canh/venice.webp', 432, False),
    'canh-barcelona-2': ('canh/barcelona.webp', 432, False),
    'canh-amsterdam-2': ('canh/amsterdam.webp', 432, False),
    'canh-praha-1': ('canh/praha.webp', 432, False),
    'canh-san-francisco-1': ('canh/san-francisco.webp', 432, False),
    'canh-maldives-1': ('canh/maldives.webp', 432, False),
    'canh-cape-town-2': ('canh/cape-town.webp', 432, False),
    'canh-zurich-1': ('canh/zurich.webp', 432, False),
    'canh-cusco-1': ('canh/cusco.webp', 432, False),
    'canh-reykjavik-2': ('canh/reykjavik.webp', 432, False),
    'canh-marrakech-1': ('canh/marrakech.webp', 432, False),
    'duong-bang-1': ('duong-bang.webp', 1280, False),
    'may-bay-3': ('may-bay.webp', 300, True),
    'nv-nu-1': ('nv-nu.webp', 420, True),
    'nv-nam-2': ('nv-nam.webp', 420, True),
}
# khách: lấy hết các bản có trong anh-goc (khach-*, khach-nu-*, khach-lon-*), trừ bản bị loại
BO_KHACH = set()


def is_bg(px):
    r, g, b = int(px[0]), int(px[1]), int(px[2])
    return min(r, b) - g > 70 and r > 110  # hồng / tím hồng, kể cả bóng đổ hồng đậm


def cut(im: Image.Image) -> Image.Image:
    a = np.array(im.convert('RGB'))
    h, w, _ = a.shape
    bg = np.zeros((h, w), bool)
    q = deque((y, x) for y in range(h) for x in (0, w - 1))
    q.extend((y, x) for x in range(w) for y in (0, h - 1))
    while q:  # tô loang từ mép ảnh, giữ được màu hồng bên trong nhân vật
        y, x = q.popleft()
        if bg[y, x] or not is_bg(a[y, x]):
            continue
        bg[y, x] = True
        if y > 0: q.append((y - 1, x))
        if y < h - 1: q.append((y + 1, x))
        if x > 0: q.append((y, x - 1))
        if x < w - 1: q.append((y, x + 1))
    alpha = np.where(bg, 0, 255).astype(np.uint8)
    # khử viền hồng: điểm sát nền thì kéo kênh đỏ/xanh dương về bằng xanh lá + làm mờ nhẹ
    edge = ~bg & (np.roll(bg, 1, 0) | np.roll(bg, -1, 0) | np.roll(bg, 1, 1) | np.roll(bg, -1, 1))
    rgb = a.astype(np.int16)
    spill = edge & ((np.minimum(rgb[..., 0], rgb[..., 2]) - rgb[..., 1]) > 30)
    rgb[spill, 0] = np.minimum(rgb[spill, 0], rgb[spill, 1] + 40)
    rgb[spill, 2] = np.minimum(rgb[spill, 2], rgb[spill, 1] + 40)
    alpha[edge] = 170
    out = Image.fromarray(np.dstack([rgb.clip(0, 255).astype(np.uint8), alpha]), 'RGBA')
    return out.crop(out.getbbox())


def save(im: Image.Image, rel: str, height: int):
    im = im.resize((round(im.width * height / im.height), height), Image.LANCZOS)
    p = OUT / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    im.save(p, 'WEBP', quality=88)
    print(p.relative_to(ROOT), im.size)


def main():
    for stem, (rel, height, transparent) in CHON.items():
        f = SRC / f'{stem}.png'
        if not f.exists():
            print('thiếu', f.name)
            continue
        im = Image.open(f)
        save(cut(im) if transparent else im.convert('RGB'), rel, height)
    k = 0
    for f in sorted(SRC.glob('khach*.png')):
        if f.stem in BO_KHACH:
            continue
        k += 1
        save(cut(Image.open(f)), f'khach/{k:02d}.webp', 220)
    print('khách:', k)


if __name__ == '__main__':
    main()
