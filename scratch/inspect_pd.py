import re

with open('product-detail.html', 'r', encoding='utf-8') as f:
    c = f.read()

sections = re.findall(r'<section[^>]*id=["\']([^"\']+)["\']', c)
print('product-detail sections:', sections)

# Search for any product cards or links
links = re.findall(r'<a[^>]+href=["\']([^"\']+)["\'][^>]*>(.*?)</a>', c, re.DOTALL)
print(f'Total links in product-detail: {len(links)}')
for h, text in links:
    clean_t = re.sub(r'<[^>]+>', '', text).strip()
    if 'product' in h or 'listing' in h or 'detail' in h:
        print(f'  href: {h} | text: {clean_t}')
