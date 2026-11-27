import re

with open('assets/css/style.css', 'r', encoding='utf-8') as f:
    css = f.read()

# Search for any rule matching heroside_padding or detail_hero
matches = re.findall(r'([^{}]*(?:detail_hero|heroside_padding)[^{]*\{[^}]*\})', css)
for m in matches:
    print(m)
    print("=" * 40)
