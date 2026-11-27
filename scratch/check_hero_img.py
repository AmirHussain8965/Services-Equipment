from PIL import Image

im = Image.open('assets/imgs/Hero_bg.png')
print("Hero_bg.png size:", im.size, "mode:", im.mode)

# Let's crop a middle region and save to scratch/hero_bg_sample.png to see what it looks like
crop = im.crop((0, 0, min(1000, im.width), min(600, im.height)))
crop.save('scratch/hero_bg_sample.png')
print("Sample saved")
