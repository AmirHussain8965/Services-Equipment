from PIL import Image

im = Image.open('assets/imgs/Hero_bg.png')
print("Image width:", im.width, "height:", im.height)

# Check average brightness of vertical strips across width at y=300..500
strip_width = im.width // 14
for i in range(14):
    box = (i * strip_width, 300, (i + 1) * strip_width, 500)
    crop = im.crop(box)
    # calculate average color
    colors = crop.getcolors(maxcolors=100000)
    avg_r = sum(c[0] * c[1][0] for c in colors) / (crop.width * crop.height)
    avg_g = sum(c[0] * c[1][1] for c in colors) / (crop.width * crop.height)
    avg_b = sum(c[0] * c[1][2] for c in colors) / (crop.width * crop.height)
    print(f"Column strip {i} (x={i*strip_width}..{(i+1)*strip_width}): RGB=({avg_r:.1f}, {avg_g:.1f}, {avg_b:.1f})")
