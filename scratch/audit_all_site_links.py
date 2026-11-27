import glob
import re
import os

files = sorted(glob.glob('*.html'))
all_hrefs = {}

for f in files:
    with open(f, 'r', encoding='utf-8') as fh:
        c = fh.read()
    
    links = re.findall(r'<a[^>]+href=["\']([^"\']+)["\']', c)
    all_hrefs[f] = links

print("Summary of links found:")
broken = []
for f, links in all_hrefs.items():
    for link in links:
        if link.startswith('http') or link.startswith('mailto:') or link.startswith('tel:') or link.startswith('javascript:'):
            continue
        # Split target and anchor
        parts = link.split('#')
        target_file = parts[0]
        anchor = parts[1] if len(parts) > 1 else None
        
        if target_file and not os.path.exists(target_file):
            broken.append((f, link, f"Target file '{target_file}' not found"))
        elif target_file and anchor:
            with open(target_file, 'r', encoding='utf-8') as tfh:
                t_content = tfh.read()
            if not re.search(rf'id=["\']{re.escape(anchor)}["\']', t_content, re.IGNORECASE):
                broken.append((f, link, f"Anchor #{anchor} not found in {target_file}"))
        elif not target_file and anchor:
            with open(f, 'r', encoding='utf-8') as current_fh:
                cur_content = current_fh.read()
            if not re.search(rf'id=["\']{re.escape(anchor)}["\']', cur_content, re.IGNORECASE):
                broken.append((f, link, f"Anchor #{anchor} not found in current file {f}"))

print(f"Total potential broken/case-mismatched links: {len(broken)}")
for b in broken:
    print(f"  [{b[0]}] {b[1]} -> {b[2]}")
