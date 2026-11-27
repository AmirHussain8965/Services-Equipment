import re

for f in ['index.html', 'products.html']:
    with open(f, 'r', encoding='utf-8') as fh:
        c = fh.read()
    matches = re.findall(r'<a[^>]+class="product_item_card[^"]*"[^>]*href="([^"]*)"', c)
    if not matches:
        matches = re.findall(r'href="([^"]*)"[^>]+class="product_item_card[^"]*"', c)
    print(f, "product_item_card matches:", len(matches), set(matches))
