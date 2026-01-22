from pathlib import Path

from PIL import Image
from pillow_heif import register_heif_opener


register_heif_opener()

PROJECT_ROOT = Path(__file__).parent
DEST = PROJECT_ROOT / "assets" / "images"
DEST.mkdir(parents=True, exist_ok=True)

sources = [
    Path(r"C:\Users\jesus\Downloads\ctbgarage_Slider--6_564147123_18534955228050951_3540359366267055548_n.heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_Testimonial--1_571897559_18538613335050951_494787064007416333_n.heic"),
    Path(r"C:\Users\jesus\Downloads\p_Slider--5_563096338_18019986797780434_2176141247791816589_n.jpg"),
]

# New HEIC files to convert to PNG
png_sources = [
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1753711024_3686717739720848709_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1749772921_3653682541484212756_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1745945056_3621572077941990173_1412402950.heic"),
]


def convert_to_jpeg(src: Path, dest_dir: Path) -> Path:
    dest_dir.mkdir(parents=True, exist_ok=True)

    if not src.exists():
        raise FileNotFoundError(src)

    # Keep a clean simple name in workspace
    name = src.name
    # Strip weird long prefixes if you like; for now keep name
    out_name = Path(name).with_suffix(".jpg")
    out_path = dest_dir / out_name

    if src.suffix.lower() in {".heic", ".heif"}:
        with Image.open(src) as im:
            rgb = im.convert("RGB")
            rgb.save(out_path, "JPEG", quality=90)
    else:
        with Image.open(src) as im:
            rgb = im.convert("RGB")
            rgb.save(out_path, "JPEG", quality=90)

    return out_path


def convert_to_png(src: Path, dest_dir: Path) -> Path:
    dest_dir.mkdir(parents=True, exist_ok=True)

    if not src.exists():
        raise FileNotFoundError(src)

    # Keep a clean simple name in workspace
    name = src.name
    out_name = Path(name).with_suffix(".png")
    out_path = dest_dir / out_name

    if src.suffix.lower() in {".heic", ".heif"}:
        with Image.open(src) as im:
            rgb = im.convert("RGBA")
            rgb.save(out_path, "PNG")
    else:
        with Image.open(src) as im:
            rgb = im.convert("RGBA")
            rgb.save(out_path, "PNG")

    return out_path


def main() -> None:
    for src in sources:
        try:
            out = convert_to_jpeg(src, DEST)
            print(f"Converted {src} -> {out}")
        except FileNotFoundError:
            print(f"Missing source file: {src}")
    
    for src in png_sources:
        try:
            out = convert_to_png(src, DEST)
            print(f"Converted {src} -> {out}")
        except FileNotFoundError:
            print(f"Missing source file: {src}")


if __name__ == "__main__":
    main()
