import re

with open('assets/css/style.css', 'r', encoding='utf-8') as f:
    css = f.read()

heroes = re.findall(r'(\.[a-zA-Z0-9_]*hero[a-zA-Z0-9_]*\s*\{[^}]*background[^}]*\})', css)
for h in heroes:
    print(h)
    print("-" * 50)
