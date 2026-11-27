import glob
import re

files = sorted(glob.glob('*.html'))
expected_dd_hrefs = [
    'investor-relations.html',
    'company-overview.html',
    'financial-information.html',
    'corporate-governance.html'
]

all_ok = True

for f in files:
    with open(f, 'r', encoding='utf-8') as fh:
        c = fh.read()
    
    # 1. Desktop dropdown
    dd = re.findall(r'<ul class="nav_dropdown_menu">(.*?)</ul>', c, re.DOTALL)
    if not dd:
        print(f"[{f}] ERROR: nav_dropdown_menu not found!")
        all_ok = False
        continue
    
    items = re.findall(r'<a\s+href="([^"]+)"\s+class="([^"]+)"\s+data-i18n="([^"]+)">([^<]+)</a>', dd[0])
    hrefs = [it[0] for it in items]
    if hrefs != expected_dd_hrefs:
        print(f"[{f}] ERROR: Dropdown hrefs mismatch: {hrefs}")
        all_ok = False
    else:
        # Check active class
        active_items = [it[0] for it in items if 'active' in it[1]]
        if f in expected_dd_hrefs:
            if active_items != [f]:
                print(f"[{f}] WARNING: Expected active dropdown item [{f}], got {active_items}")
                all_ok = False
        else:
            if active_items:
                print(f"[{f}] WARNING: Expected no active dropdown item, got {active_items}")
                all_ok = False
    
    # Check parent toggle
    parent = re.findall(r'<a\s+href="investor-relations\.html"\s+class="([^"]*nav_dropdown_toggle[^"]*)"', c)
    if not parent:
        print(f"[{f}] ERROR: nav_dropdown_toggle not found!")
        all_ok = False
    else:
        is_active = 'active' in parent[0]
        expected_active = (f in expected_dd_hrefs)
        if is_active != expected_active:
            print(f"[{f}] WARNING: Parent toggle active={is_active}, expected={expected_active}")
            all_ok = False

    # 2. Mobile drawer
    mob_sub = re.findall(r'<ul class="mobile_sub_list">(.*?)</ul>', c, re.DOTALL)
    if not mob_sub:
        print(f"[{f}] ERROR: mobile_sub_list not found!")
        all_ok = False
    else:
        mob_hrefs = re.findall(r'<a\s+href="([^"]+)"', mob_sub[0])
        if mob_hrefs != expected_dd_hrefs:
            print(f"[{f}] ERROR: Mobile sub hrefs mismatch: {mob_hrefs}")
            all_ok = False

    # 3. Footer IR
    ft_ir = re.findall(r'<div class="footer_group">\s*<h4 class="footer_col_title" data-i18n="footer_col_investors">INVESTOR RELATIONS</h4>\s*<ul class="footer_links_list">(.*?)</ul>', c, re.DOTALL)
    if not ft_ir:
        print(f"[{f}] ERROR: Footer IR group not found!")
        all_ok = False
    else:
        ft_hrefs = re.findall(r'<a\s+href="([^"]+)"', ft_ir[0])
        expected_ft = expected_dd_hrefs + ['investor-relations.html#announcements']
        if ft_hrefs != expected_ft:
            print(f"[{f}] ERROR: Footer IR hrefs mismatch: {ft_hrefs}")
            all_ok = False

if all_ok:
    print(">>> ALL 12 PAGES PASSED DROPDOWN, MOBILE, AND FOOTER VERIFICATION! <<<")
else:
    print(">>> SOME VERIFICATION CHECKS FAILED! <<<")
