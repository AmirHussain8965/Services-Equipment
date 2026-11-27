import re

for fname in ['index.html', 'products.html']:
    with open(fname, 'r', encoding='utf-8') as f:
        c = f.read()
    cards = re.findall(r'<a\s+href=[\'"]([^\'"]+)[\'"]\s+class=[\'"]product_item_card([^\'"]*)[\'"]', c)
    print(fname, 'cards count:', len(cards))
    for i, card in enumerate(cards, 1):
        print(f"  Card {i}: href={card[0]} classes={card[1]}")
    
    view_all = re.findall(r'<a\s+href=[\'"]([^\'"]+)[\'"]\s+class=[\'"]products_view_all_btn[\'"]', c)
    print("  VIEW ALL button href:", view_all)
