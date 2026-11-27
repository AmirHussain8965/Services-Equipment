import re

with open('assets/css/style.css', 'r', encoding='utf-8') as f:
    css = f.read()

# Search for any references to detail_hero or heroside_padding or repeating gradients
for pattern in [r'detail_hero[^{]*\{[^}]*\}', r'heroside_padding[^{]*\{[^}]*\}', r'stripe', r'repeating-linear-gradient', r'column']:
    matches = re.findall(pattern, css, re.IGNORECASE)
    print(f"Pattern '{pattern}' found {len(matches)} matches")
    if matches and pattern in ['repeating-linear-gradient', r'heroside_padding[^{]*\{[^}]*\}']:
        for m in matches[:5]:
            print("  ", m)
