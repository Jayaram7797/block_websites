# generate_icons.py
import os
from PIL import Image, ImageDraw, ImageFont

def create_icon(size):
    # Create image with transparent background
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Outer circle (spiritual glowing gold border)
    # HSL gold is approximately (45, 100%, 50%) -> RGB (255, 191, 0)
    gold_color = (255, 191, 0, 255)
    dark_blue_color = (20, 24, 38, 255) # Sleek premium dark blue
    
    # Padding based on size
    padding = max(1, size // 16)
    
    # Draw dark blue circle background
    draw.ellipse(
        [padding, padding, size - padding, size - padding],
        fill=dark_blue_color
    )
    
    # Draw gold border line
    border_width = max(1, size // 16)
    draw.ellipse(
        [padding + border_width//2, padding + border_width//2, 
         size - padding - border_width//2, size - padding - border_width//2],
        outline=gold_color,
        width=border_width
    )
    
    # Draw stylized white letter 'S' in the center
    # Find center
    center_x = size // 2
    center_y = size // 2
    
    # Draw simple lotus-like or focus-like lines if no font,
    # or just a clean stylized "S" using shapes if text font is not guaranteed
    # Let's draw an elegant "S" using curves/lines or text.
    # To be safe and font-independent, we can draw a stylized symbol.
    # Let's draw three horizontal glowing rings or a lotus shape.
    # A simple lotus can be drawn using 3 overlapping ellipses.
    # Let's draw a beautiful glowing lotus symbol:
    # Central petal: vertical ellipse
    petal_width = max(2, size // 5)
    petal_height = max(4, size // 3)
    
    # Central petal
    draw.ellipse(
        [center_x - petal_width//2, center_y - petal_height//2,
         center_x + petal_width//2, center_y + petal_height//2],
        fill=gold_color
    )
    
    # Left petal (tilted or offset)
    draw.ellipse(
        [center_x - petal_width, center_y - petal_height//3,
         center_x, center_y + petal_height//2],
        fill=(255, 215, 0, 200) # Slightly translucent gold
    )
    
    # Right petal (tilted or offset)
    draw.ellipse(
        [center_x, center_y - petal_height//3,
         center_x + petal_width, center_y + petal_height//2],
        fill=(255, 215, 0, 200)
    )
    
    # Save the file
    os.makedirs('icons', exist_ok=True)
    img.save(f'icons/icon-{size}.png')
    print(f"Created icons/icon-{size}.png ({size}x{size})")

if __name__ == '__main__':
    for size in [16, 48, 128]:
        create_icon(size)
