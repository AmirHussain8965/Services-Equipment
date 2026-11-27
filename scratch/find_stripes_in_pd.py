with open('product-detail.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
matches = re.findall(r'<div[^>]*class="[^"]*(?:stripe|column|bar|bg|overlay|light)[^"]*"[^>]*>', c, re.IGNORECASE)
print(f"Matches in product-detail.html: {len(matches)}")
for m in matches:
    print(m)
