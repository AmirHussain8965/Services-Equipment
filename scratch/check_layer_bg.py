from PIL import Image

im = Image.open('assets/imgs/layer_bg.png')
print("layer_bg.png size:", im.size, "mode:", im.mode)
crop = im.crop((0, 0, min(800, im.width), min(500, im.height)))
crop.save('scratch/layer_bg_sample.png')
print("layer_bg saved")
