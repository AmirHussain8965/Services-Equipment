from PIL import Image

im = Image.open('assets/imgs/Hero_bg.png')
# resize to 800x525
thumb = im.resize((800, int(im.height * 800 / im.width)))
thumb.save('scratch/hero_bg_full.png')
print("Saved hero_bg_full.png")
