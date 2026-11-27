import re

with open('assets/js/language.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Split into en and ar sections
en_part = content.split('ar: {')[0]
ar_part = content.split('ar: {')[1]

en_keys = set(re.findall(r'^\s*([a-zA-Z0-9_]+)\s*:', en_part, re.MULTILINE))
ar_keys = set(re.findall(r'^\s*([a-zA-Z0-9_]+)\s*:', ar_part, re.MULTILINE))

# Filter out JS keywords if any
ignore = {'const', 'translations', 'en', 'ar', 'let', 'var', 'function'}
en_keys -= ignore
ar_keys -= ignore

missing_in_ar = en_keys - ar_keys
missing_in_en = ar_keys - en_keys

print(f"Total keys in EN: {len(en_keys)}")
print(f"Total keys in AR: {len(ar_keys)}")
print(f"Keys missing in AR: {len(missing_in_ar)} -> {missing_in_ar}")
print(f"Keys missing in EN: {len(missing_in_en)} -> {missing_in_en}")

# Also check for any undefined in HTML
pages = [
    'index.html', 'about.html', 'services.html', 'products.html',
    'product-listing.html', 'product-detail.html', 'clients.html', 'brands.html',
    'investor-relations.html', 'company-overview.html', 'financial-information.html', 'corporate-governance.html'
]

untranslated_keys = {}
for p in pages:
    with open(p, 'r', encoding='utf-8') as f:
        html = f.read()
    keys_in_page = re.findall(r'data-i18n=["\']([a-zA-Z0-9_]+)["\']', html)
    missing = [k for k in keys_in_page if k not in en_keys]
    if missing:
        untranslated_keys[p] = missing

print("\nMissing keys in HTML pages:")
if untranslated_keys:
    for p, keys in untranslated_keys.items():
        print(f"  {p}: {keys}")
else:
    print("  NONE! All data-i18n keys are defined in language.js!")
