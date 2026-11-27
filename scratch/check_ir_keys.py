import re

with open('assets/js/language.js', 'r', encoding='utf-8') as f:
    c = f.read()

for key in ['nav_investors', 'nav_ir_overview', 'nav_ir_financials', 'nav_ir_governance']:
    matches = re.findall(rf'({key}\s*:\s*"[^"]+")', c)
    print(key, matches)
