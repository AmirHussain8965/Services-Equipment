import re

with open('product-listing.html', 'r', encoding='utf-8') as f:
    pl = f.read()

print("=== product-listing.html ===")
# Breadcrumbs
bc = re.findall(r'<nav[^>]*aria-label="breadcrumb"[^>]*>(.*?)</nav>', pl, re.DOTALL)
print("Breadcrumbs in product-listing:", bc)

# Cards in catalog
cards = re.findall(r'<div class="product_card_custom">(.*?)</div>\s*</div>\s*</div>', pl, re.DOTALL)
print(f"Cards found in product-listing: {len(cards)}")
for i, card in enumerate(cards, 1):
    links = re.findall(r'href="([^"]+)"', card)
    print(f"  Listing card {i} hrefs:", links)

with open('product-detail.html', 'r', encoding='utf-8') as f:
    pd = f.read()

print("\n=== product-detail.html ===")
bc_pd = re.findall(r'<nav[^>]*aria-label="breadcrumb"[^>]*>(.*?)</nav>', pd, re.DOTALL)
print("Breadcrumbs in product-detail:", bc_pd)

rel = re.findall(r'class="related_card[^"]*"[^>]*href="([^"]+)"', pd)
if not rel:
    rel = re.findall(r'href="([^"]+)"[^>]*class="related_card[^"]*"', pd)
print("Related products in product-detail:", rel)
