import glob
import re

files = sorted(glob.glob('*.html'))
for f in files:
    with open(f, 'r', encoding='utf-8') as fh:
        c = fh.read()
    
    # footer investor relations group
    ir_footer = re.findall(r'<div class="footer_group">(.*?)</div>', c, re.DOTALL)
    print(f"=== {f} ===")
    if ir_footer:
        links = re.findall(r'<a href="([^"]+)"[^>]*>(.*?)</a>', ir_footer[0], re.DOTALL)
        for h, t in links:
            clean_t = re.sub(r'<[^>]+>', '', t).strip()
            print(f"  Footer IR link: {h} | {clean_t}")
