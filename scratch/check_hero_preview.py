from PIL import Image

im = Image.open('assets/imgs/hero_preview.png')
print("hero_preview.png size:", im.size, "mode:", im.mode)
thumb = im.resize((800, int(im.height * 800 / im.width)))
thumb.save('scratch/hero_preview_thumb.png')
print("hero_preview saved")
