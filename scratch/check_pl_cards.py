import re

with open('product-listing.html', 'r', encoding='utf-8') as f:
    c = f.read()

# Let's inspect each card in the grid
cards = re.findall(r'<div class="product_card_custom">(.*?)</div>\s*</div>\s*</div>', c, re.DOTALL)
print(f"product-listing.html has {len(cards)} cards")

for i, card in enumerate(cards, 1):
    has_img_link = bool(re.search(r'<div class="product_card_img_wrap">\s*<a', card))
    has_title_link = bool(re.search(r'<h4 class="product_card_title">\s*<a', card))
    btn_link = re.findall(r'class="btn_card_quote"[^>]*href="([^"]*)"', card)
    print(f"Card {i}: img_link={has_img_link}, title_link={has_title_link}, btn_href={btn_link}")
