import os
import glob
from PIL import Image

for root, dirs, files in os.walk('assets'):
    for f in files:
        if f.lower().endswith(('.png', '.jpg', '.jpeg', '.webp')):
            path = os.path.join(root, f)
            try:
                im = Image.open(path)
                if im.width > 500 and im.height > 300:
                    print(f"{path}: size={im.size}")
            except Exception as e:
                pass
