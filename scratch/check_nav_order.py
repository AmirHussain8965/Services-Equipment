import glob
import re

files = sorted(glob.glob('*.html'))
for f in files:
    with open(f, 'r', encoding='utf-8') as fh:
        c = fh.read()
    
    nav_list = re.findall(r'<ul class="nav_menu_list">(.*?)</ul>', c, re.DOTALL)
    if nav_list:
        items = re.findall(r'<li[^>]*>\s*<a[^>]+href="([^"]+)"[^>]*>.*?<span[^>]*>([^<]+)</span>|<li[^>]*>\s*<a[^>]+href="([^"]+)"[^>]*>([^<]+)</a>', nav_list[0], re.DOTALL)
        clean_items = []
        for it in items:
            href = it[0] or it[2]
            text = (it[1] or it[3]).strip()
            clean_items.append((href, text))
        print(f"{f}: {clean_items}")
