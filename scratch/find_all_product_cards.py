import glob
import re

files = sorted(glob.glob('*.html'))
for f in files:
    with open(f, 'r', encoding='utf-8') as fh:
        c = fh.read()
    
    # check for product card classes
    prod_cards = re.findall(r'class=["\'][^"\']*(?:product_item_card|product_card_custom|product_card)[^"\']*["\']', c)
    if prod_cards:
        print(f"{f}: {len(prod_cards)} product cards")
