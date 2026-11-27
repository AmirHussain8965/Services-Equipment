import glob
import re

files = sorted(glob.glob('*.html'))
for f in files:
    with open(f, 'r', encoding='utf-8') as fh:
        c = fh.read()
    
    print(f"=== {f} ===")
    
    # 1. Main nav toggle item
    nav_toggle = re.findall(r'<li class="[^"]*nav_dropdown_item[^"]*">\s*<a href="([^"]*)" class="([^"]*)">\s*<span[^>]*>([^<]*)</span>\s*<i class="bi bi-chevron-down">', c)
    print("  Toggle:", nav_toggle)
    
    # 2. Dropdown menu links
    dd_matches = re.findall(r'<ul class="nav_dropdown_menu">(.*?)</ul>', c, re.DOTALL)
    if dd_matches:
        for m in dd_matches:
            links = re.findall(r'<a href="([^"]*)"[^>]*data-i18n="([^"]*)"[^>]*>([^<]*)</a>', m)
            print("  Dropdown menu links:", links)
    
    # 3. Mobile drawer items
    mobile_items = re.findall(r'<li class="mobile_nav_item[^"]*">\s*<a href="([^"]*)"[^>]*data-i18n="([^"]*)"[^>]*>([^<]*)</a>', c)
    ir_mobile = [item for item in mobile_items if 'gov' in item[1] or 'fin' in item[1] or 'cov' in item[1] or 'investor' in item[1]]
    print("  Mobile IR items:", ir_mobile)
    
    # 4. Product links
    prod_links = re.findall(r'class="product_item_card[^"]*"[^>]*href="([^"]*)"', c)
    if not prod_links:
        prod_links = re.findall(r'href="([^"]*)"[^>]*class="product_item_card[^"]*"', c)
    if prod_links:
        print(f"  Product item card links count: {len(prod_links)}, targets: {set(prod_links)}")
