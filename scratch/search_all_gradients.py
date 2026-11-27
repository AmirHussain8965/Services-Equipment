with open('assets/css/style.css', 'r', encoding='utf-8') as f:
    css = f.read()

import re

# Find all occurrences of 140px or repeating or stripe or 280px
matches = re.findall(r'([^{}]*140px[^{]*\{[^}]*\})', css)
print("140px matches in style.css:")
for m in matches:
    print(m)

# Check all ::before and ::after in style.css
pseudos = re.findall(r'([^{}]*::(?:before|after)[^{]*\{[^}]*\})', css)
print(f"\nTotal pseudo elements in style.css: {len(pseudos)}")
for p in pseudos:
    if 'gradient' in p or 'stripe' in p:
        print(p)
        print("-" * 40)
