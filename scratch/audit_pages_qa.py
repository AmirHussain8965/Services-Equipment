import re, os

pages = [
    'index.html', 'about.html', 'services.html', 'products.html',
    'product-listing.html', 'product-detail.html', 'clients.html', 'brands.html',
    'investor-relations.html', 'company-overview.html', 'financial-information.html', 'corporate-governance.html'
]

for p in pages:
    with open(p, 'r', encoding='utf-8') as f:
        html = f.read()

    m_title = re.search(r'<title[^>]*>(.*?)</title>', html, re.DOTALL | re.IGNORECASE)
    title = m_title.group(1).strip() if m_title else 'MISSING'

    # i18n key on title
    m_t_i18n = re.search(r'<title[^>]*data-i18n=["\'](.*?)["\']', html, re.IGNORECASE)
    t_i18n = m_t_i18n.group(1) if m_t_i18n else 'NONE'

    # Meta description
    m_desc = re.search(r'<meta[^>]*name=["\']description["\'][^>]*content=["\'](.*?)["\']', html, re.IGNORECASE)
    if not m_desc:
        m_desc = re.search(r'<meta[^>]*content=["\'](.*?)["\'][^>]*name=["\']description["\']', html, re.IGNORECASE)
    desc = m_desc.group(1).strip() if m_desc else 'MISSING'

    # OG Title
    m_og_title = re.search(r'<meta[^>]*property=["\']og:title["\'][^>]*content=["\'](.*?)["\']', html, re.IGNORECASE)
    if not m_og_title:
        m_og_title = re.search(r'<meta[^>]*content=["\'](.*?)["\'][^>]*property=["\']og:title["\']', html, re.IGNORECASE)
    og_title = m_og_title.group(1).strip() if m_og_title else 'MISSING'

    # Hero Overlay
    m_overlay = re.search(r'class=["\']([^"\']*hero_overlay[^"\']*)["\']', html, re.IGNORECASE)
    overlay = m_overlay.group(1) if m_overlay else 'MISSING'

    print(f"{p}:")
    print(f"  Title: [{t_i18n}] {title}")
    print(f"  OG Title: {og_title}")
    print(f"  Desc: {desc[:75]}...")
    print(f"  Overlay: {overlay}\n")
