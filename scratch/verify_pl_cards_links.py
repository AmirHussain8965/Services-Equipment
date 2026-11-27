import re

with open('product-listing.html', 'r', encoding='utf-8') as f:
    c = f.read()

cards = re.findall(r'<div class="product_card_custom">(.*?)</div>\s*</div>\s*</div>', c, re.DOTALL)
print(f"Cards count: {len(cards)}")
for i, card in enumerate(cards, 1):
    img_a = re.findall(r'<a\s+href="product-detail\.html">\s*<img[^>]*class="product_card_img"', card)
    title_a = re.findall(r'<a\s+href="product-detail\.html"\s+class="product_card_title_link"', card)
    btn_a = re.findall(r'<a\s+href="product-detail\.html"\s+class="btn_card_quote"', card)
    print(f"Card {i}: img={bool(img_a)}, title={bool(title_a)}, btn={bool(btn_a)}")
