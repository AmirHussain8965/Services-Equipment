import re

with open('assets/css/style.css', 'r', encoding='utf-8') as f:
    css = f.read()

# Check for overflow-x on body/html
print("Checking body overflow in CSS:")
for line in css.split('\n'):
    if 'overflow-x' in line:
        print(f"  {line.strip()}")

# Check all media queries
print("\nMedia queries present in style.css:")
mqs = re.findall(r'@media\s*\([^\)]+\)', css)
for q in sorted(set(mqs)):
    print(f"  {q}")
