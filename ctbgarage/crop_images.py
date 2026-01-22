from PIL import Image, ImageChops
import os

# Path to images folder
images_path = r"c:\Users\jesus\OneDrive\Documents\Work\HTML Preview\ctbgarage\assets\images"

# List of service images to crop
service_images = ["service_1.jpg", "service_2.jpg", "service_3.jpg"]

def trim_black_borders(img):
    """Remove black borders from image"""
    bg = Image.new(img.mode, img.size, (0, 0, 0))
    diff = ImageChops.difference(img, bg)
    diff = ImageChops.add(diff, diff, 2.0, -100)
    bbox = diff.getbbox()
    if bbox:
        return img.crop(bbox)
    return img

for img_name in service_images:
    img_path = os.path.join(images_path, img_name)
    
    # Open image
    img = Image.open(img_path)
    width, height = img.size
    
    print(f"Processing {img_name} - Original size: {width}x{height}")
    
    # Trim black borders
    img_trimmed = trim_black_borders(img)
    new_width, new_height = img_trimmed.size
    
    # Make it square by padding to the larger dimension
    max_size = max(new_width, new_height)
    img_square = Image.new('RGB', (max_size, max_size), (0, 0, 0))
    
    # Center the trimmed image
    x_offset = (max_size - new_width) // 2
    y_offset = (max_size - new_height) // 2
    img_square.paste(img_trimmed, (x_offset, y_offset))
    
    # Save cropped image
    img_square.save(img_path, quality=95)
    print(f"Cropped {img_name} from {width}x{height} to {max_size}x{max_size} (content: {new_width}x{new_height})")

print("\nAll images cropped successfully!")
