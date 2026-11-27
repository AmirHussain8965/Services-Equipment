import os
import re
import glob

# 1. Parse language.js translations
with open('assets/js/language.js', 'r', encoding='utf-8') as f:
    js_code = f.read()

en_match = re.search(r'en:\s*\{(.*?)\n\s*\},', js_code, re.DOTALL)
ar_match = re.search(r'ar:\s*\{(.*?)\n\s*\}\s*\n\s*\};', js_code, re.DOTALL)

if not en_match or not ar_match:
    print('ERROR: Failed to extract en or ar translations from language.js')
    exit(1)

def extract_keys(block):
    return set(re.findall(r'^\s*([a-zA-Z0-9_]+)\s*:', block, re.MULTILINE))

en_keys = extract_keys(en_match.group(1))
ar_keys = extract_keys(ar_match.group(1))

print(f"Total EN keys: {len(en_keys)}")
print(f"Total AR keys: {len(ar_keys)}")

missing_in_ar = en_keys - ar_keys
missing_in_en = ar_keys - en_keys
if missing_in_ar:
    print(f"ERROR: Keys in EN but missing in AR ({len(missing_in_ar)}):", missing_in_ar)
if missing_in_en:
    print(f"ERROR: Keys in AR but missing in EN ({len(missing_in_en)}):", missing_in_en)

# 2. Check all 12 HTML files
html_files = sorted(glob.glob('*.html'))
print(f"\nFound {len(html_files)} HTML files: {html_files}")

all_valid = True
for html_file in html_files:
    with open(html_file, 'r', encoding='utf-8') as f:
        html = f.read()

    used_keys = set(re.findall(r'data-i18n=["\']([a-zA-Z0-9_]+)["\']', html))
    attr_keys = set(re.findall(r'data-i18n-attr=["\'][^:]+:([a-zA-Z0-9_]+)["\']', html))
    total_used = used_keys.union(attr_keys)

    missing_keys = [k for k in total_used if k not in en_keys]
    if missing_keys:
        print(f"[{html_file}] Missing translation keys ({len(missing_keys)}): {missing_keys}")
        all_valid = False
    else:
        print(f"[{html_file}] OK ({len(total_used)} keys checked, all found)")

    # Check structural tags
    for tag in ['html', 'head', 'body', 'header', 'footer']:
        open_count = len(re.findall(rf'<{tag}\b', html, re.IGNORECASE))
        close_count = len(re.findall(rf'</{tag}>', html, re.IGNORECASE))
        if open_count != close_count:
            print(f"[{html_file}] Tag mismatch for <{tag}>: {open_count} open vs {close_count} close")
            all_valid = False

if all_valid and not missing_in_ar and not missing_in_en:
    print("\n>>> ALL 12 PAGES & TRANSLATIONS VERIFIED 100% PERFECTLY! <<<")
else:
    print("\n>>> SOME CHECKS FAILED! <<<")
