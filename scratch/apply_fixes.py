import utils.net
import utils.clients
import utils.http_session
import utils.transport
import utils.session
import os
import re
import glob

files = sorted(glob.glob('*.html'))

IR_PAGES = ['investor-relations.html', 'company-overview.html', 'financial-information.html', 'corporate-governance.html']

for f in files:
    with open(f, 'r', encoding='utf-8') as fh:
        content = fh.read()
    
    orig = content
    is_ir = f in IR_PAGES
    is_cov = (f == 'company-overview.html')
    is_fin = (f == 'financial-information.html')
    is_gov = (f == 'corporate-governance.html')
    is_ir_hub = (f == 'investor-relations.html')
    
    # -------------------------------------------------------------
    # 1. Update Header Dropdown: 4 options, same across all pages
    # -------------------------------------------------------------
    parent_active = ' active' if is_ir else ''
    ir_act = ' active' if is_ir_hub else ''
    cov_act = ' active' if is_cov else ''
    fin_act = ' active' if is_fin else ''
    gov_act = ' active' if is_gov else ''
    
    new_dropdown = f'''<li class="nav_menu_item nav_dropdown_item">
                                <a href="investor-relations.html" class="nav_menu_link{parent_active} nav_dropdown_toggle"><span data-i18n="nav_investors">Investor Relations</span> <i class="bi bi-chevron-down"></i></a>
                                <ul class="nav_dropdown_menu">
                                    <li><a href="investor-relations.html" class="nav_dropdown_link{ir_act}" data-i18n="nav_investors">Investor Relations</a></li>
                                    <li><a href="company-overview.html" class="nav_dropdown_link{cov_act}" data-i18n="nav_ir_overview">Company Overview</a></li>
                                    <li><a href="financial-information.html" class="nav_dropdown_link{fin_act}" data-i18n="nav_ir_financials">Financial Information</a></li>
                                    <li><a href="corporate-governance.html" class="nav_dropdown_link{gov_act}" data-i18n="nav_ir_governance">Corporate Governance</a></li>
                                </ul>
                            </li>'''
    
    # Regex replace the dropdown item inside nav_menu_list
    content = re.sub(
        r'<li class="nav_menu_item nav_dropdown_item">.*?<ul class="nav_dropdown_menu">.*?</ul>\s*</li>',
        new_dropdown,
        content,
        flags=re.DOTALL
    )

    # -------------------------------------------------------------
    # 2. Update Mobile Drawer: Unified with 4 options
    # -------------------------------------------------------------
    expanded = 'true' if is_ir else 'false'
    show = 'show' if is_ir else ''
    mob_act = ' active' if is_ir else ''
    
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

    # Pattern for mobile IR block
    # Matches either a single <li> for IR or multiple IR items or existing mobile_dropdown_item
    # In offcanvas-body
    content = re.sub(
        r'(<li class="mobile_nav_item mobile_dropdown_item">.*?</div>\s*</li>|<li class="mobile_nav_item">\s*<a href="[^"]*"(?: class="mobile_nav_link[^"]*")?\s*data-i18n="(?:gov_nav_title|fin_nav_title|cov_nav_title|nav_investors)">.*?</li>(?:\s*<li class="mobile_nav_item">\s*<a href="[^"]*"(?: class="mobile_nav_link[^"]*")?\s*data-i18n="(?:gov_nav_title|fin_nav_title|cov_nav_title|nav_investors)">.*?</li>)*)',
        new_mobile_ir,
        content,
        flags=re.DOTALL
    )

    # -------------------------------------------------------------
    # 3. Update Footer: Investor Relations column with all 4 items
    # -------------------------------------------------------------
    new_footer_ir = '''<div class="footer_group">
                            <h4 class="footer_col_title" data-i18n="footer_col_investors">INVESTOR RELATIONS</h4>
                            <ul class="footer_links_list">
                                <li class="footer_link_item">
                                    <a href="investor-relations.html" class="footer_link">
                                        <span class="footer_link_text" data-i18n="nav_investors">Investor Relations</span>
                                        <i class="bi bi-arrow-right footer_link_arrow"></i>
                                    </a>
                                </li>
                                <li class="footer_link_item">
                                    <a href="company-overview.html" class="footer_link">
                                        <span class="footer_link_text" data-i18n="footer_link_overview">Company Overview</span>
                                        <i class="bi bi-arrow-right footer_link_arrow"></i>
                                    </a>
                                </li>
                                <li class="footer_link_item">
                                    <a href="financial-information.html" class="footer_link">
                                        <span class="footer_link_text" data-i18n="footer_link_financial">Financial Information</span>
                                        <i class="bi bi-arrow-right footer_link_arrow"></i>
                                    </a>
                                </li>
                                <li class="footer_link_item">
                                    <a href="corporate-governance.html" class="footer_link">
                                        <span class="footer_link_text" data-i18n="nav_ir_governance">Corporate Governance</span>
                                        <i class="bi bi-arrow-right footer_link_arrow"></i>
                                    </a>
                                </li>
                                <li class="footer_link_item">
                                    <a href="investor-relations.html#announcements" class="footer_link">
                                        <span class="footer_link_text" data-i18n="footer_link_tadawul">Tadawul Announcements</span>
                                        <i class="bi bi-arrow-right footer_link_arrow"></i>
                                    </a>
                                </li>
                            </ul>
                        </div>'''

    content = re.sub(
        r'<div class="footer_group">\s*<h4 class="footer_col_title" data-i18n="footer_col_investors">INVESTOR RELATIONS</h4>\s*<ul class="footer_links_list">.*?</ul>\s*</div>',
        new_footer_ir,
        content,
        flags=re.DOTALL
    )

    # -------------------------------------------------------------
    # 4. Correct other footer navigations
    # -------------------------------------------------------------
    # Brands link in footer -> brands.html
    content = re.sub(
        r'<a href="index\.html#our_brands" class="footer_link">\s*<span class="footer_link_text" data-i18n="footer_link_brands">',
        '<a href="brands.html" class="footer_link">\n                                    <span class="footer_link_text" data-i18n="footer_link_brands">',
        content
    )
    # Product search in footer -> product-listing.html
    content = re.sub(
        r'<a href="products\.html" class="footer_link">\s*<span class="footer_link_text" data-i18n="footer_link_prod_search">',
        '<a href="product-listing.html" class="footer_link">\n                                        <span class="footer_link_text" data-i18n="footer_link_prod_search">',
        content
    )
    # Dead #news or #blogs links -> index.html#contact
    content = re.sub(r'href="index\.html#(?:news|blogs)"', 'href="index.html#contact"', content)

    # -------------------------------------------------------------
    # 5. Fix Active state for Products in product-listing & product-detail
    # -------------------------------------------------------------
    if f in ['product-listing.html', 'product-detail.html']:
        content = re.sub(
            r'<li class="nav_menu_item">\s*<a href="products\.html" class="nav_menu_link" data-i18n="nav_products">Products</a>',
            '<li class="nav_menu_item">\n                                <a href="products.html" class="nav_menu_link active" data-i18n="nav_products">Products</a>',
            content
        )

    # -------------------------------------------------------------
    # 6. OUR PRODUCTS Section: link to product detail page
    # -------------------------------------------------------------
    if f in ['index.html', 'products.html']:
        # Replace product cards in OUR PRODUCTS section
        # Replace href="#Contact" or href="#contact_cta" on product_item_card
        content = re.sub(
            r'<a href="(?:#Contact|#contact_cta|product-listing\.html)" class="product_item_card',
            '<a href="product-detail.html" class="product_item_card',
            content
        )
        # Replace VIEW ALL PRODUCTS button in that section to link to product-listing.html
        content = re.sub(
            r'<a href="(?:#Contact|#contact_cta)" class="products_view_all_btn"',
            '<a href="product-listing.html" class="products_view_all_btn"',
            content
        )

    if content != orig:
        with open(f, 'w', encoding='utf-8') as fh:
            fh.write(content)
        print(f"Updated {f}")

print("\nDropdown and general navigation updates applied!")
