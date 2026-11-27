import re

with open('assets/js/language.js', 'r', encoding='utf-8') as f:
    c = f.read()

for k in ['footer_link_overview', 'footer_link_financial', 'footer_link_tadawul', 'nav_ir_governance']:
    matches = re.findall(rf'({k}\s*:\s*"[^"]+")', c)
    print(k, matches)
