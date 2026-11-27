import glob
import re

files = sorted(glob.glob('*.html'))
IR_PAGES = ['investor-relations.html', 'company-overview.html', 'financial-information.html', 'corporate-governance.html']

for f in files:
    with open(f, 'r', encoding='utf-8') as fh:
        content = fh.read()
    
    is_ir = f in IR_PAGES
    is_cov = (f == 'company-overview.html')
    is_fin = (f == 'financial-information.html')
    is_gov = (f == 'corporate-governance.html')
    is_ir_hub = (f == 'investor-relations.html')
    
    expanded = 'true' if is_ir else 'false'
    show = 'show' if is_ir else ''
    mob_act = ' active' if is_ir else ''
    ir_act = ' active' if is_ir_hub else ''
    cov_act = ' active' if is_cov else ''
    fin_act = ' active' if is_fin else ''
    gov_act = ' active' if is_gov else ''

    new_mobile_ir = f'''<li class="mobile_nav_item mobile_dropdown_item">
                    <a href="javascript:void(0)" class="mobile_nav_link mobile_dropdown_toggle d-flex justify-content-between align-items-center{mob_act}" data-bs-toggle="collapse" data-bs-target="#mobileIrMenu" aria-expanded="{expanded}">
                        <span data-i18n="nav_investors">Investor Relations</span> <i class="bi bi-chevron-down"></i>
                    </a>
                    <div class="collapse {show}" id="mobileIrMenu">
                        <ul class="mobile_sub_list">
                            <li><a href="investor-relations.html" class="mobile_sub_link{ir_act}" data-i18n="nav_investors">Investor Relations</a></li>
                            <li><a href="company-overview.html" class="mobile_sub_link{cov_act}" data-i18n="nav_ir_overview">Company Overview</a></li>
                            <li><a href="financial-information.html" class="mobile_sub_link{fin_act}" data-i18n="nav_ir_financials">Financial Information</a></li>
                            <li><a href="corporate-governance.html" class="mobile_sub_link{gov_act}" data-i18n="nav_ir_governance">Corporate Governance</a></li>
                        </ul>
                    </div>
                </li>'''

    # Replace existing single investor-relations item or mobile_dropdown_item in mobile nav
    content = re.sub(
        r'<li class="mobile_nav_item">\s*<a href="investor-relations\.html"[^>]*data-i18n="nav_investors">.*?</a>\s*</li>',
        new_mobile_ir,
        content,
        flags=re.DOTALL
    )

    with open(f, 'w', encoding='utf-8') as fh:
        fh.write(content)

print("Mobile drawers updated across all files!")
