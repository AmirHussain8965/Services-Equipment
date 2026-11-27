import glob
import os

images = glob.glob('**/*.png', recursive=True) + glob.glob('**/*.jpg', recursive=True) + glob.glob('**/*.jpeg', recursive=True) + glob.glob('**/*.svg', recursive=True)
for img in images:
    if 'node_modules' not in img and '.git' not in img:
        print(img, os.path.getsize(img))
