import re

with open('product-listing.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Wrap unlinked images in product_card_img_wrap
def wrap_img(match):
    full = match.group(0)
    # Check if already inside an <a> tag
    if '<a href=' in full:
        return full
    # wrap <img ...> with <a href="product-detail.html">...</a>
    wrapped = re.sub(r'(<img\s+src="assets/imgs/Product_image\.png"[^>]*>)', r'<a href="product-detail.html">\1</a>', full)
    return wrapped

content = re.sub(r'<div class="product_card_img_wrap">.*?</div>', wrap_img, content, flags=re.DOTALL)

# 2. Wrap unlinked titles
# Replace <h4 class="product_card_title" data-i18n="([^"]+)">([^<]+)</h4>
content = re.sub(
    r'<h4 class="product_card_title" data-i18n="([^"]+)">([^<]+)</h4>',
    r'<h4 class="product_card_title"><a href="product-detail.html" class="product_card_title_link" data-i18n="\1">\2</a></h4>',
    content
)

# 3. Replace btn_card_quote href="#contact_cta" with href="product-detail.html"
content = re.sub(
    r'<a href="#contact_cta" class="btn_card_quote"',
    r'<a href="product-detail.html" class="btn_card_quote"',
    content
)

with open('product-listing.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("product-listing.html updated successfully!")
