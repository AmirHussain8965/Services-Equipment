import glob
import re

files = sorted(glob.glob('*.html'))
for f in files:
    with open(f, 'r', encoding='utf-8') as fh:
        c = fh.read()
    m = re.findall(r'<a href="([^"]+)"[^>]*>\s*<span[^>]*data-i18n="footer_link_prod_search"[^>]*>', c)
    print(f, "prod_search link:", m)
