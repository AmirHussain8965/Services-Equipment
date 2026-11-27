import re

with open('product-listing.html', 'r', encoding='utf-8') as f:
    c = f.read()

# Let's inspect each product card custom
matches = list(re.finditer(r'<div class="product_card_custom">(.*?)<div class="product_card_actions">', c, re.DOTALL))
print(f"Total card bodies in product-listing: {len(matches)}")
for i, m in enumerate(matches, 1):
    sub = m.group(1)
    has_a = '<a' in sub
    print(f"Card {i} has link in img/title: {has_a}")
