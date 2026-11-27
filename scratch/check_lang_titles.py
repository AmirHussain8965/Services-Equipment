import re

with open('assets/js/language.js', 'r', encoding='utf-8') as f:
    text = f.read()

keys = re.findall(r'^\s*([a-zA-Z0-9_]*page_title[a-zA-Z0-9_]*)\s*:', text, re.MULTILINE)
print("Page title keys in language.js:")
for k in sorted(set(keys)):
    print(f"  {k}")

# Also check how language.js updates document.title
print("\nDocument title handling in language.js:")
lines = text.split('\n')
for i, line in enumerate(lines):
    if 'document.title' in line or 'title' in line and 'i18n' in line:
        print(f"  Line {i+1}: {line.strip()}")
