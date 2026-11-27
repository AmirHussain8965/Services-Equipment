import re

with open('product-detail.html', 'r', encoding='utf-8') as f:
    c = f.read()

# Check any other buttons or links in product-detail
btns = re.findall(r'<a[^>]+href="([^"]*)"[^>]*>(.*?)</a>', c, re.DOTALL)
print(f"Total links in product-detail: {len(btns)}")
for h, t in btns:
    clean_t = re.sub(r'<[^>]+>', '', t).strip()
    if '#' in h or 'product' in h:
        print(f"  {h} -> {clean_t}")
