from pathlib import Path
from PIL import Image
from pillow_heif import register_heif_opener

register_heif_opener()

PROJECT_ROOT = Path(__file__).parent
DEST = PROJECT_ROOT / "assets" / "images"
DEST.mkdir(parents=True, exist_ok=True)

# New gallery images
gallery_sources = [
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1761577526_3752706743810749425_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1761577526_3752706744020465741_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1761577526_3752706743777211819_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1761577526_3752706743777212613_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1761577526_3752706743793944991_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1761577526_3752706743785589536_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1761577526_3752706743819149816_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1761577526_3752706743768818935_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1761577526_3752706744012056745_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\vw_dawid_1761833037_3754850126285365138_1590596829 (1).jpg"),
    Path(r"C:\Users\jesus\Downloads\vw_dawid_1761833037_3754850126369242928_1590596829 (1).jpg"),
    Path(r"C:\Users\jesus\Downloads\vw_dawid_1761833037_3754850126285339508_1590596829 (1).jpg"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1761577526_3752706743768781066_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1761577526_3752706743777216586_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\vw_dawid_1761833037_3754850126276967089_1590596829 (1).jpg"),
    Path(r"C:\Users\jesus\Downloads\vw_dawid_1761833037_3754850126285309349_1590596829 (1).jpg"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1761577526_3752706743768793079_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1761577526_3752706743785559253_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1761577526_3752706743852726386_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\vw_dawid_1761833037_3754850126302098891_1590596829 (1).jpg"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1761577526_3752706743777196707_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1761577526_3752706743777225438_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1761577526_3752706744028852524_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1761577526_3752706744095949177_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\vw_dawid_1761833037_3754850126302146323_1590596829 (1).jpg"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1761577526_3752706743768785665_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1761577526_3752706743768829683_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\vw_dawid_1761833037_3754850126318874992_1590596829 (1).jpg"),
    Path(r"C:\Users\jesus\Downloads\vw_dawid_1761833037_3754850126318911038_1590596829 (1).jpg"),
    Path(r"C:\Users\jesus\Downloads\vw_dawid_1761833037_3754850126285315570_1590596829 (1).jpg"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1762095342_3757050498881794142_1412402950 (1).heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1762095342_3757050498890144789_1412402950 (1).heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1762095342_3757050498957301642_1412402950 (1).heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1762095342_3757050499057963458_1412402950 (1).heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1738538623_3559442421438265498_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1739809655_3570104606034035880_1412402950.heic"),
    Path(r"C:\Users\jesus\Downloads\ctbgarage_1739809655_3570104606042425161_1412402950.heic"),
]


def convert_image(src: Path, dest_path: Path) -> Path:
    if not src.exists():
        raise FileNotFoundError(src)

    if src.suffix.lower() in {".heic", ".heif"}:
        with Image.open(src) as im:
            rgb = im.convert("RGB")
            rgb.save(dest_path, "JPEG", quality=90)
    else:
        # Already JPG, just copy and convert
        with Image.open(src) as im:
            rgb = im.convert("RGB")
            rgb.save(dest_path, "JPEG", quality=90)

    return dest_path


def main() -> None:
    converted_count = 0
    
    for idx, src in enumerate(gallery_sources, start=1):
        try:
            # Name them gallery_1.jpg, gallery_2.jpg, etc.
            out_path = DEST / f"gallery_{idx}.jpg"
            convert_image(src, out_path)
            print(f"Converted gallery_{idx}.jpg")
            converted_count += 1
        except FileNotFoundError:
            print(f"Missing: {src.name}")
    
    print(f"\nTotal converted: {converted_count} images")


if __name__ == "__main__":
    main()
