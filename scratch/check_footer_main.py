import glob
import re

files = sorted(glob.glob('*.html'))
for f in files:
    with open(f, 'r', encoding='utf-8') as fh:
        c = fh.read()
    
    for key in ['footer_link_home', 'footer_link_about', 'footer_link_services', 'footer_link_products']:
        m = re.findall(rf'<a href="([^"]+)"[^>]*>\s*<span[^>]*data-i18n="{key}"[^>]*>', c)
        if m and m[0] not in ['index.html', 'about.html', 'services.html', 'products.html', '#hero_section']:
            print(f"Mismatch in {f} for {key}: {m}")
print("Footer main links checked!")
