/**
 * Language Translation Handler
 * Supports: English (default, LTR) & Arabic (RTL)
 */

const translations = {
    en: {
        page_title: "Service Equipment Co. - Advanced Equipment & Integrated Solutions",
        meta_desc: "Delivering high-quality garage equipment, fuel station systems, and technical solutions backed by specialized services and dependable after-sales support.",
        
        // Navigation
        nav_home: "Home",
        nav_about: "About",
        nav_services: "Services",
        nav_products: "Products",
        nav_clients: "Clients",
        nav_investors: "Investor Relations",
        nav_contact: "Contact",
        search_aria: "Search",
        lang_code: "EN",

        // About Page Specific Keys
        about_page_title: "About Us | Service Equipment Co.",
        about_hero_badge: "SERVICE EQUIPMENT CO.",
        about_hero_title: "About US",
        about_hero_subtitle: "Automotive Service Equipment & Fuel Station Solutions",
        about_hero_desc: "Four Decades of Excellence: Established in 1980, SEC combines deep technical expertise with advanced technologies to supply professional workshop equipment and integrated solutions across Saudi Arabia.",
        about_story_title: `More Than <span class="highlight_text">Four Decades</span><br>of Industry Experience`,
        about_story_p1: "Service Equipment Company (SEC) was established in 1980, in line with the rapid growth of the automotive sector in the Kingdom of Saudi Arabia. SEC's journey began with a pioneering service center developed according to high technical standards and equipped with advanced technologies. This successful experience laid a strong foundation for SEC's expansion into the supply of professional workshop equipment and integrated service center solutions.",
        about_story_p2: "Over the years, SEC broadened its activities to include fuel station equipment and systems alongside its core automotive service solutions. By continuously developing its portfolio and partnering with leading international brands, SEC has been able to serve a diverse range of customers and projects across the Kingdom.",
        about_story_p3: "In addition to supplying equipment, SEC provides comprehensive support throughout the entire project lifecycle — including consultation, planning, installation, commissioning, training, maintenance, and technical assistance enabling customers to operate efficiently while maintaining high standards of quality, safety, and reliability.",
        about_story_p4: "In addition to supplying equipment, SEC provides comprehensive support throughout the entire project lifecycle — including consultation, planning, installation, commissioning, training, maintenance, and technical assistance enabling customers to operate efficiently while maintaining high standards of quality, safety, and reliability.",
        about_story_p5: "Today, with headquarters in Jeddah and branches in Riyadh and Dammam, SEC serves customers throughout Saudi Arabia — combining more than four decades of industry experience with innovation and technical expertise.",
        about_story_img_alt: "Automotive service technician performing maintenance on a vehicle in modern SEC workshop bay",

        // Mission & Vision Section
        mission_badge: "MISSION & VISION",
        mission_title: `Our <span class="highlight_text">Mission</span>`,
        mission_desc: "To offer more than just high-quality products; we are committed to providing exceptional after-sales services, including maintenance, warranty coverage, and training, to ensure our clients receive thorough support at every stage.",
        vision_title: `Our <span class="highlight_text">Vision</span>`,
        vision_desc: "To be the top provider of after-sales service, delivering dependable support and expert training to fulfill customer needs, while offering equipment that aligns with market demands.",
        mission_img_alt: "Service technician performing mechanical precision assembly in modern automotive workshop",
        vision_img_alt: "Engineers and technicians working on vehicle lifts in high-tech SEC service center",

        // Our Values Section
        values_badge: "OUR VALUES",
        values_title: `Our <span class="highlight_text">Values</span>`,
        values_desc: "Guided by operational excellence and integrity, our core values define how we partner with our clients, maintain industry-leading service benchmarks, and deliver dependable lifecycle solutions across the Kingdom.",
        val_1_title: "Professionalism",
        val_1_desc: "We maintain the highest standards of performance and quality, bringing four decades of technical expertise, discipline, and certified practices to every project we deliver.",
        val_1_img_alt: "Two automotive engineers collaborating with digital tablet beside workshop vehicle lift",
        val_2_title: "Quality",
        val_2_desc: "We provide products and services that exceed expectations, partnering with leading international brands and utilizing advanced technologies to ensure unmatched operational reliability.",
        val_2_img_alt: "High-precision automotive suspension and chassis engineering mechanism",
        val_3_title: "Commitment",
        val_3_desc: "We stand by our promises and guarantee timely delivery of services, offering dedicated lifecycle support, rigorous maintenance, and dependable after-sales care at every stage.",
        val_3_img_alt: "Technician operating specialized fuel station service equipment with service fleet vans",

        // Services Page Specific Keys
        services_page_title: "Services | Service Equipment Co.",
        services_hero_badge: "OUR SERVICES",
        services_hero_title: `Services Built<br>Around Your<br><span class="highlight_text">Operation</span>`,
        services_hero_desc: "From first consultation to long-term maintenance, SEC delivers complete equipment solutions sourced, installed, and supported by certified technicians across the Kingdom.",
        services_hero_btn_products: `EXPLORE OUR PRODUCTS <i class="bi bi-arrow-right"></i>`,
        services_hero_btn_contact: `CONTACT US <i class="bi bi-arrow-right"></i>`,

        // Services Page Timeline Section
        timeline_badge: "OUR SERVICES",
        timeline_title: `Comprehensive Support at <span class="highlight_text">Every Stage</span>`,
        timeline_desc: "From first consultation to long-term maintenance, SEC supports every stage of your equipment lifecycle.",

        step_1_num: "01",
        step_1_title: "Consultation & Design",
        step_1_desc: "Advising clients on optimal layouts, equipment specifications, and system integration based on operational requirements and project objectives.",
        step_1_icon_alt: "Consultation and system design icon",

        step_2_num: "02",
        step_2_title: "Procurement & Delivery",
        step_2_desc: "Sourcing equipment from trusted international manufacturers and ensuring secure, timely delivery to any location across the Kingdom.",
        step_2_icon_alt: "Procurement and delivery logistics icon",

        step_3_num: "03",
        step_3_title: "Installation & Commissioning",
        step_3_desc: "Complete setup, calibration, and testing of equipment by certified technicians, including safety checks and compliance verification.",
        step_3_icon_alt: "Equipment installation and commissioning icon",

        step_4_num: "04",
        step_4_title: "Training & Handover",
        step_4_desc: "Comprehensive operator training to ensure safe and efficient use of equipment, supported by in-house training programs, manuals, and technical documentation.",
        step_4_icon_alt: "Professional operator training and handover icon",

        step_5_num: "05",
        step_5_title: "Maintenance & Repair",
        step_5_desc: "Preventive maintenance and rapid-response support delivered by skilled technicians to minimize downtime, backed by a stocked spare-parts inventory and digital tools to monitor performance and anticipate issues.",
        step_5_icon_alt: "Preventive maintenance and rapid repair support icon",

        // Products Page Specific Keys
        products_page_title: "Products | Service Equipment Co.",
        products_hero_badge: "OUR PRODUCTS",
        products_hero_title: `Equipment for<br><span class="highlight_text">Every</span><br>Requirement`,
        products_hero_desc: "From wheel alignment to EV service technology, SEC supplies the complete range of workshop and fuel station equipment your operation needs.",
        products_hero_btn_products: `EXPLORE OUR PRODUCTS <i class="bi bi-arrow-right"></i>`,
        products_hero_btn_contact: `CONTACT US <i class="bi bi-arrow-right"></i>`,
        
        // Hero Section
        hero_badge: "SERVICE EQUIPMENT CO.",
        hero_title: `Advanced Equipment.<br>Integrated <span class="highlight_text">Solutions.</span><br>Reliable Support.`,
        hero_desc: "Delivering high-quality garage equipment, fuel station systems, and technical solutions backed by specialized services and dependable after-sales support.",
        hero_btn_products: `EXPLORE OUR PRODUCTS <i class="bi bi-arrow-right"></i>`,
        hero_btn_services: `OUR SERVICES <i class="bi bi-arrow-right"></i>`,
        
        // Floating Preview Card
        hero_card_tag: `<span class="label_highlight">Expertise</span> Behind Every Solution &darr;`,
        hero_card_alt: "Professional technical and engineering support team",

        // Brands Section
        brands_title: "LEADING BRANDS. TRUSTED EQUIPMENT.",

        // About Us Section
        about_badge: "ABOUT US",
        about_title: `More Than <span class="highlight_text">Four<br>Decades</span> of Industry<br>Experience`,
        about_desc: "Service Equipment Company (SEC) was established in 1980 to meet the growing demand created by the Kingdom of Saudi Arabia's rapid development and the expansion of its automotive industry. Today, with more than four decades of experience, SEC combines industry expertise with innovation to deliver high-quality equipment and integrated technical solutions backed by specialized services and dependable after-sales support.",
        
        stat_1_title: "Experience",
        stat_1_number: "46+",
        stat_1_desc: "Years of experience serving the Saudi market.",
        
        stat_2_title: "Technical Team",
        stat_2_number: "50+",
        stat_2_desc: "Technicians and engineers supporting our customers.",
        
        stat_3_title: "Established",
        stat_3_number: "1980",
        stat_3_desc: "The year Service Equipment Co. was established.",
        
        stat_4_title: "Saudi Coverage",
        stat_4_number: "3",
        stat_4_desc: "Major Saudi cities with SEC locations.",

        // Services Section
        services_badge: "OUR SERVICES",
        services_title: `<span class="highlight_text">Integrated Solutions</span><br>Beyond Equipment`,
        services_desc: "From consultation and procurement to installation, training, maintenance and repair, SEC provides end-to-end support throughout the equipment lifecycle.",
        services_alt: "Technical consultation and system integration planning",

        service_1_title: "CONSULTATION & DESIGN",
        service_1_desc: "Optimal layouts, equipment specifications and system integration based on operational requirements.",

        service_2_title: "PROCUREMENT & DELIVERY",
        service_2_desc: "Equipment sourced from trusted international manufacturers and delivered across the Kingdom.",

        service_3_title: "INSTALLATION & COMMISSIONING",
        service_3_desc: "Complete setup, calibration, testing and compliance verification by qualified technicians.",

        service_4_title: "TRAINING & HANDOVER",
        service_4_desc: "Professional operator training supported by manuals and technical documentation.",

        service_5_title: "MAINTENANCE & REPAIR",
        service_5_desc: "Preventive maintenance, rapid-response support and spare-parts availability to minimize downtime.",

        // Projects Section
        projects_badge: "OUR PROJECTS",
        projects_title: `<span class="highlight_text">Solutions Delivered</span><br>in the Real World`,
        projects_desc: "Explore selected projects delivered through our equipment, installation and technical solutions across Saudi Arabia.",
        projects_view_all: `VIEW ALL PROJECTS <i class="bi bi-arrow-up-right"></i>`,
        
        project_1_tag: "PROJECT / AUTOMOTIVE SERVICE",
        project_1_title: `ARKAN Mobility &mdash; <span class="title_bold">Mobil Truck Tire Service</span>`,
        project_1_desc: "Mobile truck tire service solutions designed to provide fast and reliable support for fleet operators while minimizing operational downtime.",
        project_1_link: `View Project <i class="bi bi-arrow-right"></i>`,
        project_1_main_alt: "ARKAN Mobility commercial vehicle service facility",
        project_1_detail_alt: "Truck tire maintenance and robotic mounting system",

        project_2_tag: "PROJECT / INDUSTRIAL SOLUTIONS",
        project_2_title: `PetroServe &mdash; <span class="title_bold">Automated Fuel Dispensing</span>`,
        project_2_desc: "Turnkey fuel management and automated diagnostic systems installed for comprehensive logistics and fleet maintenance centers.",
        project_2_link: `View Project <i class="bi bi-arrow-right"></i>`,
        project_2_main_alt: "Automated fuel dispensing logistics center",
        project_2_detail_alt: "Electronic diagnostic and fuel monitoring systems",

        project_3_tag: "PROJECT / COMMERCIAL FLEET",
        project_3_title: `National Transit &mdash; <span class="title_bold">Heavy Lifting Bay Setup</span>`,
        project_3_desc: "High-capacity in-ground hydraulic vehicle lifts engineered for rapid bus and heavy commercial vehicle service turnaround.",
        project_3_link: `View Project <i class="bi bi-arrow-right"></i>`,
        project_3_main_alt: "High-capacity commercial heavy lifting bays",
        project_3_detail_alt: "Hydraulic vehicle lifts and safety calibration",

        // Products Section
        products_badge: "OUR PRODUCTS",
        products_title: `<span class="highlight_text">Quality Equipment</span><br>for Every Requirement`,
        products_view_all: `VIEW ALL PRODUCTS <i class="bi bi-arrow-right"></i>`,

        prod_1_title: "Wheel Alignment & Tire Service",
        prod_2_title: "Car Washing Systems",
        prod_3_title: "EV service & maintenance equipment",
        prod_4_title: "Fuel Station & Petroleum",
        prod_5_title: "Vehicle Lifts & Hydraulics",
        prod_6_title: "Diesel Engine Service",
        prod_7_title: "Lubrication & Fluid Control",
        prod_8_title: "Mechanical Hand Tools",
        prod_9_title: "Air Compressors & Airlines",
        prod_10_title: "Smart workshop & digital service management",
        prod_11_title: "Paint Booths & Body Shop",
        prod_12_title: "Electrical & A/C Service",
        prod_13_title: "Diagnostic & Engine tuning Equipment",
        prod_14_title: "ADAS calibration & advance diagnostic",

        // Blogs Section
        blogs_badge: "BLOGS",
        blogs_title: `Inside <span class="highlight_text">Service Equipment</span>`,
        blogs_desc: "News, partnerships, industry developments and insights from Service Equipment Co.",
        blogs_view_all: `VIEW ALL NEWS <i class="bi bi-arrow-up-right"></i>`,
        
        blog_category_news: "NEWS",
        blog_read_more: `Read Article <i class="bi bi-arrow-right"></i>`,

        blog_1_date: "29 / 07 / 2025",
        blog_1_title: "COMPAC is Back - Premium Workshop Equipment Now Available",
        blog_1_desc: "We are proud to announce the return of COMPAC high-precision hydraulic jacks and lifting solutions to our commercial lineup, backed by complete local training and service support.",
        blog_1_alt: "COMPAC hydraulic workshop equipment lineup",

        blog_2_date: "23 / 06 / 2025",
        blog_2_title: "Partnership in Motion with Ravaglioli Team",
        blog_2_desc: "Strengthening our service capabilities through strategic collaboration and shared expertise in workshop equipment and diagnostics.",
        blog_2_alt: "Engineering team collaboration with Ravaglioli",

        blog_3_date: "23 / 06 / 2025",
        blog_3_title: "Strengthening Collaboration with Leading SAMOA Industrial",
        blog_3_desc: "Expanding our reach and service capabilities through a deeper partnership with SAMOA Industrial, focused on reliability and support.",
        blog_3_alt: "Business partnership handshake at SAMOA Industrial facility",

        // Our Brands (Manufacturers) Section
        brands_grid_badge: "OUR BRANDS",
        brands_grid_title: `The Manufacturers Behind Our <span class="highlight_text">Equipment</span>`,
        brands_grid_desc: "A portfolio of trusted international brands, backed by SEC's local expertise and after-sales support.",
        brands_grid_btn: `VIEW ALL BRANDS <i class="bi bi-arrow-right"></i>`,

        // CTA / Work Together Section
        cta_tagline: "LET'S WORK TOGETHER",
        cta_title: `Ready to Find the<br><span class="highlight_text">Right Solution?</span>`,
        cta_desc: "Talk to our team about your equipment, service or project requirements.",
        cta_btn_quote: `REQUEST A QUOTE <i class="bi bi-arrow-right"></i>`,
        cta_btn_contact: `CONTACT US <i class="bi bi-arrow-right"></i>`,

        // Footer Section
        // Col 1: Main Pages
        footer_col_main: "MAIN PAGES",
        footer_link_home: "Home",
        footer_link_about: "About Us",
        footer_link_services: "Services",
        footer_link_products: "Products",
        footer_link_projects: "Projects",
        footer_link_clients: "Our Clients",
        footer_link_brands: "Brands",
        footer_link_contact: "Contact Us",

        // Col 2: Investor Relations & Corporate
        footer_col_investors: "INVESTOR RELATIONS",
        footer_link_overview: "Company Overview",
        footer_link_financial: "Financial Information",
        footer_link_tadawul: "Tadawul Announcements",
        footer_col_corporate: "CORPORATE",
        footer_link_careers: "Careers",
        footer_link_news: "News",
        footer_link_blog: "Blog",

        // Col 3: Resources & Legal
        footer_col_resources: "RESOURCES",
        footer_link_prod_search: "Product Search",
        footer_link_quote: "Request a Quote",
        footer_link_catalogues: "Download Catalogues",
        footer_link_datasheets: "Datasheets",
        footer_col_legal: "LEGAL",
        footer_link_privacy: "Privacy & PDPL Policy",
        footer_link_terms: "Terms & Conditions",

        // Col 4: Contact
        footer_col_contact: "CONTACT",
        footer_email: "info@serviceequipment.com.sa",
        footer_website: "serviceequipment.com.sa",

        // Tier 2: Blue Info Bar
        footer_brand_desc: "Advanced equipment, integrated solutions and reliable support for businesses across Saudi Arabia.",
        footer_info_contact: "CONTACT",
        footer_info_office: "HEAD OFFICE",
        footer_office_address: "Jeddah, Al Sulaymaniyah, King Abdullah Road",
        footer_info_locations: "LOCATIONS",
        footer_loc_jeddah: "Jeddah",
        footer_loc_dammam: "Dammam",
        footer_loc_riyadh: "Riyadh",
        footer_info_hours: "WORKING HOURS",
        footer_hours_val: "Sun-Thu: 8:00am-5:00pm",

        // Tier 3: Bottom Copyright & Legal
        footer_copyright: "© 2026 Service Equipment Co. All Rights Reserved.",
        footer_bottom_privacy: "Privacy Policy",
        footer_bottom_terms: "Terms & Conditions",
        footer_bottom_pdpl: "PDPL",
        
        // Product Listing Page Specific Keys
        listing_page_title: "Two-Post Lifts | Vehicle Lifts & Hydraulics | Service Equipment Co.",
        listing_hero_badge: "VEHICLE LIFTS & HYDRAULICS",
        listing_hero_title: `Two-Post <span class="highlight_text">Lifts</span>`,
        listing_hero_desc: "Heavy-duty and light-duty two-post lifts for every workshop bay, from leading global brands and backed by SEC installation and after-sales service.",
        listing_hero_btn_quote: `REQUEST A QUOTE <i class="bi bi-arrow-right"></i>`,
        listing_hero_btn_contact: `CONTACT US <i class="bi bi-arrow-right"></i>`,

        // Breadcrumb & Range Header
        crumb_home: "Home",
        crumb_products: "Products",
        crumb_category: "Vehicle Lifts & Hydraulics",
        crumb_subcategory: "Two-Post Lifts",
        listing_range_badge: "PRODUCT RANGE",
        listing_range_title: `Find the Right Lift for <span class="highlight_text">Every Bay</span>`,
        listing_range_desc: "Filter by brand, review key specifications and request a quotation in a few clicks.",

        // Subcategory Pills
        subcat_two_post: "Two-Post Lifts",
        subcat_four_post: "Four-Post Lifts",
        subcat_scissor: "Scissor Lifts",
        subcat_mobile: "Mobile Column Lifts",
        subcat_inground: "In-Ground Lifts",
        subcat_jacks: "Hydraulic Jacks & Stands",

        // Sidebar Categories & Filters
        catalog_categories_title: "Categories",
        catalog_filters_title: "Filters",
        catalog_clear_all: "Clear All",
        catalog_filter_brand: "Brand",
        catalog_filter_category: "Category",

        // Top Controls Bar
        catalog_count_text: "69 products",
        catalog_sort_label: "Sort by:",
        catalog_sort_recommended: "Recommended",
        catalog_sort_popular: "Most Popular",
        catalog_sort_capacity_high: "Capacity: High to Low",
        catalog_sort_capacity_low: "Capacity: Low to High",

        // Product Cards Common
        card_badge_new: "New",
        card_badge_bestseller: "Best Seller",
        card_sku_prefix: "SKU:",
        card_btn_quote: "REQUEST A QUOTE",
        card_btn_whatsapp: "WhatsApp",
        catalog_pagination_next: `Next <i class="bi bi-arrow-right"></i>`,
        catalog_showing_count: "Showing 12 of 69 products",

        // Product Item 1
        prod_item_1_title: "Two-Post Lift 4.0T Clear-Floor",
        prod_item_1_f1: "4.0 T lifting capacity",
        prod_item_1_f2: "Clear-floor design",
        prod_item_1_f3: "Electro-hydraulic",

        // Product Item 2
        prod_item_2_title: "Two-Post Lift 4.5T Asymmetric",
        prod_item_2_f1: "4.5 T lifting capacity",
        prod_item_2_f2: "Asymmetric arms",
        prod_item_2_f3: "3-stage swing arms",

        // Product Item 3
        prod_item_3_title: "Two-Post Lift 3.5T Base-Plate",
        prod_item_3_f1: "3.5 T lifting capacity",
        prod_item_3_f2: "Base-plate design",
        prod_item_3_f3: "Single-point release",

        // Product Item 4
        prod_item_4_title: "Two-Post Lift 5.0T Heavy-Duty",
        prod_item_4_f1: "5.0 T lifting capacity",
        prod_item_4_f2: "Heavy-duty columns",
        prod_item_4_f3: "Dual safety locks",

        // Product Item 5
        prod_item_5_title: "Two-Post Lift 4.2T Symmetric",
        prod_item_5_f1: "4.2 T lifting capacity",
        prod_item_5_f2: "Symmetric arms",
        prod_item_5_f3: "Electro-hydraulic",

        // Product Item 6
        prod_item_6_title: "Two-Post Lift 4.0T Clear-Floor",
        prod_item_6_f1: "4.0 T lifting capacity",
        prod_item_6_f2: "Clear-floor design",
        prod_item_6_f3: "Dual-cylinder drive",

        // Product Item 7
        prod_item_7_title: "Two-Post Lift 4.5T Gantry",
        prod_item_7_f1: "4.5 T lifting capacity",
        prod_item_7_f2: "Gantry top beam",
        prod_item_7_f3: "Auto arm lock",

        // Product Item 8
        prod_item_8_title: "Two-Post Lift 3.2T Compact",
        prod_item_8_f1: "3.2 T lifting capacity",
        prod_item_8_f2: "Compact footprint",
        prod_item_8_f3: "Manual lock release",

        // Product Item 9
        prod_item_9_title: "Two-Post Lift 5.5T Heavy-Duty",
        prod_item_9_f1: "5.5 T lifting capacity",
        prod_item_9_f2: "Heavy-duty columns",
        prod_item_9_f3: "Dual safety locks",

        // Product Item 10
        prod_item_10_title: "Two-Post Lift 4.0T Symmetric",
        prod_item_10_f1: "4.0 T lifting capacity",
        prod_item_10_f2: "Symmetric arms",
        prod_item_10_f3: "Electro-hydraulic",

        // Product Item 11
        prod_item_11_title: "Two-Post Lift 3.8T Clear-Floor",
        prod_item_11_f1: "3.8 T lifting capacity",
        prod_item_11_f2: "Clear-floor design",
        prod_item_11_f3: "Single-point release",

        // Product Item 12
        prod_item_12_title: "Two-Post Lift 4.8T Asymmetric",
        prod_item_12_f1: "4.8 T lifting capacity",
        prod_item_12_f2: "Asymmetric arms",
        prod_item_12_f3: "3-stage swing arms",

        // Section 3: Trusted Brands & Related Categories
        trusted_brands_badge: "SHOP BY BRAND",
        trusted_brands_title: `Browse by Trusted <span class="highlight_text">Brand</span>`,
        trusted_brands_btn_all: `View All Brands <i class="bi bi-arrow-right"></i>`,
        related_cats_badge: "YOU MAY ALSO LIKE",
        related_cats_title: `Explore <span class="highlight_text">Related</span> Categories`,

        // Section 4: About This Category & FAQ
        about_cat_badge: "ABOUT THIS CATEGORY",
        about_cat_title: `Two-Post Lifts for Every <span class="highlight_text">Workshop</span>`,
        about_cat_p1: "Two-post lifts are the most versatile way to raise a vehicle for tire, brake, suspension and underbody service. They free up the floor around the vehicle and give technicians full access to the wheels and chassis.",
        about_cat_p2: "SEC supplies two-post lifts from leading international brands, in symmetric and asymmetric arm configurations and a range of lifting capacities, with installation, training and after-sales support across the Kingdom.",
        faq_box_title: "Frequently Asked Questions",
        faq_q1: "What is the difference between symmetric and asymmetric two-post lifts?",
        faq_a1: "Symmetric lifts position the vehicle centrally between the columns, which suits vans and light trucks. Asymmetric lifts shift the vehicle back so the front doors open wider on passenger cars.",
        faq_q2: "Does SEC install and service the lifts it supplies?",
        faq_a2: "Yes, SEC provides turnkey delivery including professional civil-works guidance, mechanical installation, electrical connection, certified load testing, and comprehensive maintenance contracts.",
        faq_q3: "How do I choose the right lifting capacity?",
        faq_a3: "Lifting capacity depends on your fleet profile. Passenger vehicles generally require 3.2T to 4.0T, while commercial vans, SUVs, and heavy light trucks require 4.5T to 5.5T. Our engineers help assess your bay requirements.",
        faq_q4: "Can I request a quotation for more than one lift?",
        faq_a4: "Absolutely. You can request multi-bay packages with customized pricing, delivery schedules, and warranty packages tailored to your commercial facility.",

        
        // Product Detail Page Specific Keys
        detail_page_title: "Two-Post Lift 4.0T | Vehicle Lifts & Hydraulics | Service Equipment Co.",
        detail_hero_badge: "PRODUCT DETAILS",
        detail_hero_title: `Two-Post <span class="highlight_text">Lift</span> 4.0T`,
        detail_hero_desc: "A heavy-duty two-post vehicle lift for passenger cars and light commercial vehicles, supplied, installed and serviced by SEC.",
        detail_hero_btn_quote: `REQUEST A QUOTE <i class="bi bi-arrow-right"></i>`,
        detail_hero_btn_contact: `CONTACT US <i class="bi bi-arrow-right"></i>`,

        crumb_model: "Two-Post Lift 4.0T",
        detail_back_results: `<i class="bi bi-arrow-left"></i> Back to results`,
        detail_view_brand_products: `View all GLOBAL products <i class="bi bi-arrow-right"></i>`,

        detail_badge_new: "New",
        detail_gallery_caption: "Real workshop and installation photos are included in the gallery.",
        detail_gallery_video: "Video",
        detail_gallery_more_photos: "+5 Photos",
        detail_title: `Two-Post <span class="highlight_text">Lift</span> 4.0T`,
        detail_model_label: "Model:",
        detail_category_label: "Category:",
        detail_desc: "A heavy-duty clear-floor two-post lift for passenger cars and light commercial vehicles, with synchronized electro-hydraulic lifting and automatic safety locks.",
        detail_price_title: "Price on Request",
        detail_price_desc: "Send us your requirements and our team will prepare a tailored quotation for your workshop.",
        detail_btn_quote: `REQUEST A QUOTE <i class="bi bi-arrow-right"></i>`,
        detail_btn_whatsapp: "WhatsApp",
        detail_btn_call: "Call",
        detail_btn_catalog: "Download Catalog",

        badge_warranty: "Warranty",
        badge_installation: "Installation",
        badge_aftersales: "After-Sales Service",
        badge_delivery: "Delivery across KSA",

        quote_banner_badge: "Two-Post Lift 4.0T · GL-2P-4000 (pre-filled)",
        quote_banner_title: `Request a Quote for this <span class="highlight_text">product</span>`,
        quote_banner_subtitle: "Tell us what you need and our team will respond with a tailored quotation.",

        tab_highlights: "Key Highlights",
        tab_overview: "Overview",
        tab_warranty: "Warranty & Service",
        tab_faq: "FAQ",

        highlights_badge: "KEY HIGHLIGHTS",
        highlights_title: `Built for Everyday <span class="highlight_text">Performance</span>`,
        high_1_title: "4.0 T Capacity",
        high_1_desc: "Lifts most passenger cars and light commercial vehicles with confidence.",
        high_2_title: "Clear-Floor Design",
        high_2_desc: "No floor-level crossbar, so vehicles and equipment move freely through the bay.",
        high_3_title: "Electro-Hydraulic Drive",
        high_3_desc: "Smooth, quiet lifting with synchronized columns.",
        high_4_title: "Dual Safety Locks",
        high_4_desc: "Automatic mechanical locks engage at multiple lifting heights.",
        high_5_title: "Adjustable Swing Arms",
        high_5_desc: "Three-stage arms adapt to different wheelbases and vehicle types.",
        high_6_title: "SEC Installation",
        high_6_desc: "Installed and commissioned on site by SEC engineers.",

        overview_badge: "OVERVIEW",
        overview_title: `Product <span class="highlight_text">Overview</span>`,
        overview_p1: "The Two-Post Lift 4.0T is designed for busy workshops that need reliable, repeatable lifting for passenger cars and light commercial vehicles. Its clear-floor design keeps the bay free of obstructions and makes vehicle positioning quick and safe.",
        overview_p2: "Synchronized electro-hydraulic lifting provides smooth, quiet operation, while automatic mechanical safety locks hold the vehicle securely at every working height. Adjustable three-stage swing arms accommodate a wide range of wheelbases.",
        overview_p3: "Every unit is supplied, installed and commissioned by SEC engineers, with operator training and after-sales support available across the Kingdom.",

        warranty_badge: "WARRANTY & SERVICE",
        warranty_title: `Warranty & <span class="highlight_text">Service</span>`,
        warranty_portal_btn: `Visit the After-Sales Portal <i class="bi bi-arrow-right"></i>`,
        warr_card1_title: "Warranty",
        warr_card1_desc: "Manufacturer warranty on structure and hydraulics. Full terms are provided in the product warranty document.",
        warr_card2_title: "Installation & Commissioning",
        warr_card2_desc: "Professional installation, safety inspection and operator training carried out by SEC engineers.",
        warr_card3_title: "Maintenance Contracts",
        warr_card3_desc: "Scheduled maintenance plans and genuine spare parts to keep your equipment safe and productive.",

        prod_faq_badge: "FAQ",
        prod_faq_title: `Product <span class="highlight_text">FAQ</span>`,
        pfaq_q1: "What is the lifting capacity of this lift?",
        pfaq_a1: "The Two-Post Lift 4.0T lifts vehicles up to 4,000 kg when used with the correct arm configuration.",
        pfaq_q2: "Is installation included?",
        pfaq_a2: "Yes, SEC provides complete delivery, professional installation, safety testing, and operator training by certified technicians.",
        pfaq_q3: "What power supply does it need?",
        pfaq_a3: "It operates on a standard 380V 3-phase industrial power supply, with optional 220V configurations available on request.",
        pfaq_q4: "Can it be used for light commercial vehicles?",
        pfaq_a4: "Yes, the 4.0T capacity and adjustable 3-stage arms easily accommodate short- and medium-wheelbase vans and light commercial vehicles.",
        pfaq_q5: "Where can I get spare parts and service?",
        pfaq_a5: "SEC maintains regional parts hubs in Jeddah, Riyadh, and Dammam, providing rapid on-site dispatch and genuine OEM parts.",

        footer_lang_label: "EN | العربية",

        // Section 23: Clients Page
        clients_page_title: "Our Clients | Service Equipment Co.",
        clients_hero_badge: "OUR CLIENTS",
        clients_hero_title: "Trusted by Leading Brands Across Saudi Arabia",
        clients_hero_title_p1: "Trusted by Leading Brands",
        clients_hero_title_highlight: "Across",
        clients_hero_title_p2: "Saudi Arabia",
        clients_hero_desc: "From mobility and automotive rental leaders to major industrial and national partners, SEC is proud to support businesses across the Kingdom with reliable equipment and dependable service.",
        clients_hero_btn_quote: `REQUEST A QUOTE <i class="bi bi-arrow-right"></i>`,
        clients_hero_btn_contact: `CONTACT US <i class="bi bi-arrow-right"></i>`,
        clients_partners_badge: "OUR CLIENTS",
        clients_partners_title_p1: "Partners Who Trust Our",
        clients_partners_title_highlight: "Equipment",
        clients_partners_desc: "Providing premium workshop systems, car lifts, and diagnostic lines to the Kingdom's premier automotive, transport, and rental leaders.",
        client_sec_public_p1: "PUBLIC",
        client_sec_public_highlight: "SECTOR",
        client_sec_fleet_p1: "FLEET &",
        client_sec_fleet_highlight: "TRADING",
        client_sec_oil_p1: "OIL &",
        client_sec_oil_highlight: "LUBRICANTS",
        client_sec_tire_p1: "TIRE",
        client_sec_tire_highlight: "SECTOR",
        client_sec_auto_p1: "AUTOMOTIVE",
        client_sec_auto_highlight: "SECTOR",
        client_sec_gas_p1: "GAS",
        client_sec_gas_highlight: "STATIONS",
        client_sec_manuf_p1: "TRADING &",
        client_sec_manuf_highlight: "MANUF",

        // Section 24: Brands Page
        brands_page_title: "Our Brands | Service Equipment Co.",
        nav_brands: "Brands",
        brands_hero_badge: "OUR BRANDS",
        brands_hero_title_p1: "Trusted Global Brands.",
        brands_hero_title_highlight: "Reliable",
        brands_hero_title_p2: "Equipment.",
        brands_hero_desc: "We partner with leading international manufacturers to bring the Kingdom equipment built on decades of engineering excellence and proven performance.",
        brands_hero_btn_quote: `REQUEST A QUOTE <i class="bi bi-arrow-right"></i>`,
        brands_hero_btn_contact: `CONTACT US <i class="bi bi-arrow-right"></i>`,
        brands_page_badge: "OUR BRANDS",
        brands_page_title_p1: "The Manufacturers Behind Our",
        brands_page_title_highlight: "Equipment",
        brands_page_desc: "A portfolio of trusted international brands, backed by SEC's local expertise and after-sales support.",

        // Section 25: Investor Relations Page
        ir_page_title: "Investor Relations | Service Equipment Co.",
        nav_ir_overview: "Company Overview",
        nav_ir_financials: "Financial Information",
        nav_ir_governance: "Corporate Governance",
        ir_hero_badge: "Investor Relations",
        ir_hero_title_p1: "Investor",
        ir_hero_title_highlight: "Relations",
        ir_hero_desc: "Transparent reporting, responsible governance and timely market information for SEC shareholders and the investment community.",
        ir_hero_btn_quote: `REQUEST A QUOTE <i class="bi bi-arrow-right"></i>`,
        ir_hero_btn_contact: `CONTACT US <i class="bi bi-arrow-right"></i>`,
        ir_overview_badge: "OVERVIEW",
        ir_overview_title_p1: "Investor Relations",
        ir_overview_title_highlight: "Overview",
        ir_overview_desc: "SEC provides clear, timely information to support informed investment decisions and long-term shareholder confidence.",
        ir_card_partner_title: "A dependable industrial partner since 1980",
        ir_card_partner_desc: "Our Investor Relations program connects shareholders with SEC's strategy, performance, governance and disclosures. We aim to maintain an open dialogue and make essential information easy to access.",
        ir_metric_1_val: "SAR 240M",
        ir_metric_1_label: "Paid-up capital",
        ir_metric_1_sub: "As of FY 2025",
        ir_metric_2_val: "24.0M",
        ir_metric_2_label: "Listed Shares",
        ir_metric_2_sub: "Nominal value SAR 10",
        ir_metric_3_val: "31.8%",
        ir_metric_3_label: "Free float",
        ir_metric_3_sub: "Tadawul market data",
        ir_metric_4_val: "6,420+",
        ir_metric_4_label: "Listed Shares",
        ir_metric_4_sub: "Nominal value SAR 10",
        ir_chart_1_title: "Shares Price",
        ir_chart_1_val: "SAR 76.80",
        ir_chart_2_title: "Trading volume",
        ir_chart_2_val: "428.3K",
        ir_chart_3_title: "Key Figures",
        ir_chart_3_sub: "FY 2025",
        ir_chart_3_cap_label: "Market cap",
        ir_chart_3_cap_val: "SAR 1.84B",
        ir_chart_3_float_label: "Free float",
        ir_chart_3_pe_label: "P/E ratio",
        ir_announcements_badge: "ANNOUNCEMENTS",
        ir_announcements_title_p1: "Company",
        ir_announcements_title_highlight: "Announcements",
        ir_announcements_desc: "Official company news, disclosures and market updates.",
        ir_announcements_source: "DATA SOURCE Tadawul Announcements – SEC",
        ir_ann_th_date: "DATE",
        ir_ann_th_ann: "ANNOUNCEMENT",
        ir_ann_th_action: "ACTION",
        ir_ann_1_title: "SEC announces contract award for integrated service centers",
        ir_ann_2_title: "Interim financial results for the six-month period",
        ir_ann_3_title: "Results of the Ordinary General Assembly Meeting",
        ir_ann_4_title: "Invitation to attend the General Assembly Meeting",
        ir_ann_5_title: "Annual financial results for the year ended 31 December 2025",
        ir_ann_view: "View",
        ir_page_next: "Next",
        ir_opp_badge: "INVESTMENT OPPORTUNITIES",
        ir_opp_title_p1: "Investment Opportunities",
        ir_opp_title_highlight: "Industrial Center",
        ir_opp_desc: "Explore partnership and investment opportunities within SEC's planned industrial center designed to expand local capability, technical training and lifecycle support for advanced equipment.",
        ir_opp_btn: `EXPLORE THE OPPORTUNITY <i class="bi bi-arrow-right"></i>`,
        ir_gov_badge: "GOVERNANCE",
        ir_gov_title_p1: "Governance at a",
        ir_gov_title_highlight: "Glance",
        ir_gov_desc: "An accountable structure built around effective oversight, transparent disclosure and the protection of shareholder rights.",
        ir_gov_sub1: "General Assembly information & updates",
        ir_gov_ga1_title: "Ordinary General Assembly",
        ir_gov_ga1_status: "Meeting concluded",
        ir_gov_ga1_action: "View update",
        ir_gov_ga2_title: "Extraordinary General Assembly",
        ir_gov_ga2_status: "Resolutions published",
        ir_gov_ga2_action: "Download MOM",
        ir_gov_ga3_title: "Ordinary General Assembly",
        ir_gov_ga3_status: "Annual agenda approved",
        ir_gov_ga3_action: "Download MOM",
        ir_gov_sub2: "Organizational structure",
        ir_org_l1: "Shareholders' General Assembly",
        ir_org_l2: "Board of Directors",
        ir_org_l3_audit: "Audit Committee",
        ir_org_l3_ceo: "Chief Executive Officer",
        ir_org_l3_nom: "Nomination & Rewards",
        ir_org_l4_fin: "Finance",
        ir_org_l4_ops: "Operations",
        ir_org_l4_com: "Commercial",
        ir_org_l4_shared: "Shared Services",
        ir_gov_sub3: "Corporate governance framework",
        ir_framework_1_title: "Board oversight",
        ir_framework_1_desc: "Clear accountabilities and independent oversight.",
        ir_framework_2_title: "Risk & compliance",
        ir_framework_2_desc: "Integrated enterprise risk and compliance controls.",
        ir_framework_3_title: "Audit assurance",
        ir_framework_3_desc: "Independent audit committee and assurance program.",
        ir_framework_4_title: "Disclosure",
        ir_framework_4_desc: "Timely reporting, market disclosure and transparency.",
        ir_framework_5_title: "Stakeholder rights",
        ir_framework_5_desc: "Equitable treatment and protected shareholder rights.",
        ir_framework_6_title: "Ethics",
        ir_framework_6_desc: "Code-led conduct and responsible business practices.",
        ir_gov_sub4: "Yearly reports",
        ir_report_bod: "Board of Directors' Report",
        ir_report_audit: "Audit Committee Report",
        ir_report_fs: "Financial Statements",
        ir_contact_badge: "INVESTOR RELATIONS CONTACT",
        ir_contact_title: "Let's start a conversation",
        ir_contact_email_label: "EMAIL",
        ir_contact_phone_label: "PHONE",
        ir_contact_address_label: "ADDRESS",
        ir_contact_address_val: "King Fahd Road, Riyadh, KSA",
        ir_contact_hours_label: "OFFICE HOURS",
        ir_contact_hours_val: "Sunday–Thursday · 08:00–17:00",
        ir_meeting_title: "Schedule a Meeting",
        ir_meeting_desc: "Tell our Investor Relations team how we can help.",
        ir_form_name_label: "Name",
        ir_form_name_ph: "Your full name",
        ir_form_email_label: "Email",
        ir_form_msg_label: "Message",
        ir_form_msg_ph: "How can our Investor Relations team help?",
        ir_form_date_label: "Preferred date",
        ir_form_date_ph: "DD / MM / YYYY",
        ir_form_submit: "SUBMIT MEETING REQUEST",

        // Section 26: Financial Information Page
        fin_page_title: "Financial Information | Service Equipment Co.",
        fin_nav_title: "Financial Information",
        fin_hero_badge: "Financial Information",
        fin_hero_title_p1: "Financial",
        fin_hero_title_highlight: "Information",
        fin_hero_desc: "Access SEC's statements, financial results and performance indicators in one clear, consistent reporting center.",
        fin_hero_btn_quote: `REQUEST A QUOTE <i class="bi bi-arrow-right"></i>`,
        fin_hero_btn_contact: `CONTACT US <i class="bi bi-arrow-right"></i>`,

        // Performance Section
        fin_perf_badge: "PERFORMANCE",
        fin_perf_title_p1: "Financial",
        fin_perf_title_highlight: "Performance",
        fin_perf_desc: "Placeholder dashboard for key operating and financial measures. Figures shown for layout demonstration.",
        fin_card1_label: "Revenue",
        fin_card1_badge: "+12.4%",
        fin_card1_val: "SAR 684M",
        fin_card2_label: "Gross profit",
        fin_card2_badge: "+8.7%",
        fin_card2_val: "SAR 148M",
        fin_card3_label: "EBITDA margin",
        fin_card3_badge: "+1.9 pts",
        fin_card3_val: "16.8%",
        fin_card4_label: "Revenue",
        fin_card4_badge: "+12.4%",
        fin_card4_val: "SAR 684M",

        // Financial Results Section
        fin_res_badge: "RESULTS",
        fin_res_title_p1: "Financial",
        fin_res_title_highlight: "Results",
        fin_res_desc: "Management presentations and key results for each reporting period.",
        fin_col_h1: "H1",
        fin_col_h2: "H2",
        fin_files_count: "3 FILES · PDF",
        fin_btn_download: `Download <i class="bi bi-download"></i>`,

        fin_res_h1_2026_title: "H1 2026 Financial Results Presentation",
        fin_res_h1_2026_meta: "H1 2026 · PDF · 2.1 MB",
        fin_res_h1_2025_title: "H1 2025 Financial Results Presentation",
        fin_res_h1_2025_meta: "H1 2025 · PDF · 2.9 MB",
        fin_res_h1_2024_title: "H1 2024 Financial Results Presentation",
        fin_res_h1_2024_meta: "H1 2024 · PDF · 3.7 MB",

        fin_res_h2_2025_title: "H2 2025 Financial Results Presentation",
        fin_res_h2_2025_meta: "H2 2026 · PDF · 2.1 MB",
        fin_res_h2_2024_title: "H2 2024 Financial Results Presentation",
        fin_res_h2_2024_meta: "H2 2025 · PDF · 2.9 MB",
        fin_res_h2_2023_title: "H2 2023 Financial Results Presentation",
        fin_res_h2_2023_meta: "H2 2024 · PDF · 3.7 MB",

        // Financial Statements Section
        fin_stmt_badge: "REPORTING",
        fin_stmt_title_p1: "Financial",
        fin_stmt_title_highlight: "Statements",
        fin_stmt_desc: "Interim and audited statements organized by half-year reporting period.",

        fin_stmt_h1_2026_title: "H1 2026 Interim Financial Statements",
        fin_stmt_h1_2026_meta: "H1 2026 · PDF · 2.1 MB",
        fin_stmt_h1_2025_title: "H1 2025 Interim Financial Statements",
        fin_stmt_h1_2025_meta: "H1 2025 · PDF · 2.9 MB",
        fin_stmt_h1_2024_title: "H1 2024 Interim Financial Statements",
        fin_stmt_h1_2024_meta: "H1 2024 · PDF · 3.7 MB",

        fin_stmt_h2_2025_title: "H2 2025 Audited Financial Statements",
        fin_stmt_h2_2025_meta: "H2 2026 · PDF · 2.1 MB",
        fin_stmt_h2_2024_title: "H2 2024 Audited Financial Statements",
        fin_stmt_h2_2024_meta: "H2 2025 · PDF · 2.9 MB",
        fin_stmt_h2_2023_title: "H2 2023 Audited Financial Statements",
        fin_stmt_h2_2023_meta: "H2 2024 · PDF · 3.7 MB",

        // Section 27: Corporate Governance Page
        gov_page_title: "Corporate Governance | Service Equipment Co.",
        gov_nav_title: "Corporate Governance",
        gov_hero_badge: "Corporate Governance",
        gov_hero_title_p1: "Corporate",
        gov_hero_title_highlight: "Governance",
        gov_hero_desc: "SEC's governance practices support ethical leadership, clear accountability and the long-term interests of shareholders and stakeholders.",
        gov_hero_btn_quote: `REQUEST A QUOTE <i class="bi bi-arrow-right"></i>`,
        gov_hero_btn_contact: `CONTACT US <i class="bi bi-arrow-right"></i>`,

        // Section 2: Leadership
        gov_leader_badge: "LEADERSHIP",
        gov_leader_title_p1: "Board of Directors & Executive",
        gov_leader_title_highlight: "Management",
        gov_leader_desc: "Experienced leaders combining industry knowledge, independent oversight and a shared commitment to sustainable growth.",
        gov_cat_board: "BOARD OF DIRECTORS",
        gov_cat_exec: "EXECUTIVE MANAGEMENT",

        // 10 Leaders
        gov_leader1_initials: "AR",
        gov_leader1_name: "Eng. Abdullah Al Rashid",
        gov_leader1_role: "Chairman of the Board",
        gov_leader1_bio: "Provides strategic leadership and oversight of long-term value creation.",

        gov_leader2_initials: "KO",
        gov_leader2_name: "Mr. Khalid Al Otaibi",
        gov_leader2_role: "Vice Chairman",
        gov_leader2_bio: "Supports board effectiveness and investment strategy.",

        gov_leader3_initials: "NS",
        gov_leader3_name: "Ms. Noura Al Saud",
        gov_leader3_role: "Independent Director",
        gov_leader3_bio: "Brings expertise in finance, governance and capital markets.",

        gov_leader4_initials: "FH",
        gov_leader4_name: "Dr. Fahad Al Harbi",
        gov_leader4_role: "Independent Director",
        gov_leader4_bio: "Advises on industrial development, risk and sustainability.",

        gov_leader5_initials: "SQ",
        gov_leader5_name: "Mr. Sami Al Qahtani",
        gov_leader5_role: "Board Member",
        gov_leader5_bio: "Contributes commercial and operational experience across Saudi Industry.",

        gov_leader6_initials: "RM",
        gov_leader6_name: "Ms. Reem Al Mansour",
        gov_leader6_role: "Board Member",
        gov_leader6_bio: "Provides expertise in people, transformation and organizational strategy.",

        gov_leader7_initials: "MN",
        gov_leader7_name: "Eng. Majed Al Nasser",
        gov_leader7_role: "Chief Executive Officer",
        gov_leader7_bio: "Leads SEC's growth strategy and integrated operating model.",

        gov_leader8_initials: "OZ",
        gov_leader8_name: "Mr. Omar Al Zahrani",
        gov_leader8_role: "Chief Financial Officer",
        gov_leader8_bio: "Leads finance, planning, treasury and investor reporting.",

        gov_leader9_initials: "SM",
        gov_leader9_name: "Eng. Sara Al Mutairi",
        gov_leader9_role: "Chief Operating Officer",
        gov_leader9_bio: "Oversees service operations, quality and lifecycle support.",

        gov_leader10_initials: "YD",
        gov_leader10_name: "Mr. Yasser Al Dossari",
        gov_leader10_role: "Chief Commercial Officer",
        gov_leader10_bio: "Leads market development, partnerships and customer growth.",

        // Section 3: Ethics & Shareholders' Rights
        gov_ethics_badge: "ETHICS",
        gov_ethics_title_p1: "Code of Conduct & Business",
        gov_ethics_title_highlight: "Ethics",
        gov_ethics_desc: "Our code defines the standards of integrity, accountability, confidentiality and professional conduct expected across SEC and its business relationships.",
        gov_ethics_file: "SEC Code of Conduct & Business Ethics.pdf",
        gov_btn_download_doc: `Download Document <i class="bi bi-download"></i>`,

        gov_rights_badge: "SHAREHOLDERS' RIGHTS",
        gov_rights_title_p1: "Articles of",
        gov_rights_title_highlight: "Association",
        gov_rights_desc: "SEC safeguards shareholders' rights to equitable treatment, transparent information, participation and voting in General Assembly meetings, and access to company documents.",
        gov_rights_file: "SEC Articles of Association.pdf",

        // Section 4: Meeting Minutes
        gov_minutes_badge: "GENERAL ASSEMBLY",
        gov_minutes_title_p1: "Meeting",
        gov_minutes_title_highlight: "Minutes",
        gov_minutes_desc: "Minutes of Ordinary and Extraordinary General Assembly meetings.",
        gov_th_date: "DATE",
        gov_th_type: "MEETING TYPE",
        gov_th_file: "MOM FILE",
        gov_th_action: "ACTION",
        gov_btn_download_simple: "Download",

        gov_mom1_date: "03 Jun 2026",
        gov_mom1_type: "Ordinary General Assembly",
        gov_mom1_file: "MOM-OGA-2026.pdf",

        gov_mom2_date: "19 Nov 2025",
        gov_mom2_type: "Extraordinary General Assembly",
        gov_mom2_file: "MOM-EGA-2025.pdf",

        gov_mom3_date: "22 May 2025",
        gov_mom3_type: "Ordinary General Assembly",
        gov_mom3_file: "MOM-OGA-2025.pdf",

        gov_mom4_date: "16 May 2024",
        gov_mom4_type: "Ordinary General Assembly",
        gov_mom4_file: "MOM-OGA-2024.pdf",

        gov_mom5_date: "07 Dec 2023",
        gov_mom5_type: "Extraordinary General Assembly",
        gov_mom5_file: "MOM-EGA-2023.pdf",

        // Section 5: Policies & Procedures
        gov_policies_badge: "POLICIES & PROCEDURES",
        gov_policies_title: "Governance Regulations, Policies & Procedures",
        gov_policies_count: "10 DOCUMENTS",

        gov_doc1_title: "Corporate Governance Regulations",
        gov_doc1_meta: "Governance policy 01 · Current approved version",

        gov_doc2_title: "Board Charter",
        gov_doc2_meta: "Governance policy 02 · Current approved version",

        gov_doc3_title: "Audit Committee Charter",
        gov_doc3_meta: "Governance policy 03 · Current approved version",

        gov_doc4_title: "Nomination & Remuneration Committee Charter",
        gov_doc4_meta: "Governance policy 04 · Current approved version",

        gov_doc5_title: "Risk Management Policy",
        gov_doc5_meta: "Governance policy 05 · Current approved version",

        gov_doc6_title: "Disclosure & Transparency Policy",
        gov_doc6_meta: "Governance policy 06 · Current approved version",

        gov_doc7_title: "Conflict of Interest Policy",
        gov_doc7_meta: "Governance policy 07 · Current approved version",

        gov_doc8_title: "Related Party Transactions Policy",
        gov_doc8_meta: "Governance policy 08 · Current approved version",

        gov_doc9_title: "Whistleblowing Policy",
        gov_doc9_meta: "Governance policy 09 · Current approved version",

        gov_doc10_title: "Dividend Distribution Policy",
        gov_doc10_meta: "Governance policy 10 · Current approved version",

        // Section 28: Company Overview Page
        cov_page_title: "Company Overview | Service Equipment Co.",
        cov_nav_title: "Company Overview",
        cov_hero_badge: "Company Overview",
        cov_hero_title_p1: "Company",
        cov_hero_title_highlight: "Overview",
        cov_hero_desc: "A Saudi industrial partner delivering equipment, integrated solutions and dependable lifecycle support since 1980.",
        cov_hero_btn_quote: `REQUEST A QUOTE <i class="bi bi-arrow-right"></i>`,
        cov_hero_btn_contact: `CONTACT US <i class="bi bi-arrow-right"></i>`,

        cov_about_badge: "ABOUT SEC",
        cov_about_title_p1: "About the",
        cov_about_title_highlight: "Company",
        cov_about_desc: "More than four decades of industry experience, technical capability and trusted partnerships.",

        cov_history_badge: "OUR BUSINESS HISTORY",
        cov_history_title_p1: "Built on service. Growing through integrated",
        cov_history_title_highlight: "solutions.",
        cov_history_p1: "Service Equipment Company (SEC) was established in 1980 to meet the growing demand created by the Kingdom's rapid industrial development. What began as an equipment supply business has evolved into an integrated solutions partner serving workshops, service centers, fuel stations and industrial facilities.",
        cov_history_p2: "Today, SEC combines established international brands with local engineering, installation, training, maintenance and after-sales support—helping customers improve safety, uptime and performance.",

        cov_stat1_val: "1980",
        cov_stat1_label: "Established",
        cov_stat2_val: "46+",
        cov_stat2_label: "Years of experience",
        cov_stat3_val: "50+",
        cov_stat3_label: "Technical specialists",

        cov_gov_badge: "GOVERNANCE",
        cov_gov_title_p1: "Governance",
        cov_gov_title_highlight: "Framework",
        cov_gov_desc: "Our framework connects shareholder interests, board oversight and accountable management through clear decision rights and controls.",

        cov_gov_box_title: "Responsible leadership at every level",
        cov_gov_box_p1: "The General Assembly exercises core shareholder rights. The Board sets direction and oversees performance. Committees provide focused assurance, while executive management implements strategy within approved policies and delegated authorities.",
        cov_gov_box_p2: "This structure is supported by transparent disclosure, risk management, internal controls and independent audit.",

        cov_tree_assembly: "Shareholders' General Assembly",
        cov_tree_board: "Board of Directors",
        cov_tree_audit: "Audit Committee",
        cov_tree_ceo: "Chief Executive Officer",
        cov_tree_nom: "Nomination & Rewards",
        cov_tree_fin: "Finance",
        cov_tree_ops: "Operations",
        cov_tree_com: "Commercial",
        cov_tree_shared: "Shared Services",

        cov_obj_badge: "OUR OBJECTIVES",
        cov_obj_title_p1: "Company",
        cov_obj_title_highlight: "Objectives",
        cov_obj_desc: "The priorities guiding SEC's next phase of growth.",

        cov_obj1_title: "Sustainable growth",
        cov_obj1_desc: "Expand high-value solutions and partnerships across Saudi Arabia.",
        cov_obj2_title: "Customer excellence",
        cov_obj2_desc: "Deliver reliable service throughout the equipment lifecycle.",
        cov_obj3_title: "Operational quality",
        cov_obj3_desc: "Strengthen safety, quality and execution across every operation.",
        cov_obj4_title: "Local capability",
        cov_obj4_desc: "Invest in people, technical skills and industrial localization.",
        cov_obj5_title: "Long-term value",
        cov_obj5_desc: "Create resilient returns for shareholders and stakeholders.",

        cov_mission_badge: "OUR MISSION",
        cov_mission_title_p1: "Enabling better",
        cov_mission_title_highlight: "performance",
        cov_mission_desc: "To deliver high-quality equipment and integrated technical solutions with dependable service, specialist expertise and long-term support—helping our customers operate safely, efficiently and with confidence.",
    },
    ar: {
        page_title: "شركة آلات الصيانة - معدات متطورة وحلول متكاملة",
        meta_desc: "نوفر معدات الورش وأنظمة محطات الوقود والحلول الفنية عالية الجودة، مدعومة بخدمات متخصصة ودعم موثوق بعد البيع.",
        
        // Navigation
        nav_home: "الرئيسية",
        nav_about: "من نحن",
        nav_services: "خدماتنا",
        nav_products: "المنتجات",
        nav_clients: "عملاؤنا",
        nav_investors: "علاقات المستثمرين",
        nav_contact: "اتصل بنا",
        search_aria: "بحث",
        lang_code: "AR",

        // About Page Specific Keys
        about_page_title: "من نحن | شركة آلات الصيانة",
        about_hero_badge: "شركة آلات الصيانة",
        about_hero_title: "من نحن",
        about_hero_subtitle: "معدات خدمات السيارات وحلول محطات الوقود",
        about_hero_desc: "أربعة عقود من التميز: تأسست SEC عام 1980، وتجمع بين الخبرة الفنية العميقة والتقنيات المتقدمة لتوريد معدات الورش الاحترافية والحلول المتكاملة في جميع أنحاء المملكة العربية السعودية.",
        about_story_title: `أكثر من <span class="highlight_text">أربعة عقود</span> من الخبرة<br>في القطاع`,
        about_story_p1: "تأسست شركة آلات الصيانة (SEC) عام 1980 تماشيًا مع النمو السريع لقطاع السيارات في المملكة العربية السعودية. بدأت مسيرة SEC بمركز خدمة رائد أُنشئ وفق معايير فنية عالية وجُهّز بتقنيات متقدمة. وقد شكّلت هذه التجربة الناجحة أساسًا متينًا لتوسع SEC في توريد معدات الورش الاحترافية وحلول مراكز الخدمة المتكاملة.",
        about_story_p2: "وعلى مر السنين، وسّعت SEC أنشطتها لتشمل معدات وأنظمة محطات الوقود إلى جانب حلول خدمة السيارات الأساسية. ومن خلال التطوير المستمر لمحفظتها والشراكة مع علامات عالمية رائدة، استطاعت SEC خدمة تنوع كبير من العملاء والمشاريع في أنحاء المملكة.",
        about_story_p3: "إلى جانب توريد المعدات، تقدم SEC دعمًا شاملاً على امتداد دورة حياة المشروع بأكملها، يشمل الاستشارات والتخطيط والتركيب والتشغيل والتدريب والصيانة والدعم الفني، بما يمكّن العملاء من التشغيل بكفاءة مع الحفاظ على أعلى معايير الجودة والسلامة والموثوقية.",
        about_story_p4: "إلى جانب توريد المعدات، تقدم SEC دعمًا شاملاً على امتداد دورة حياة المشروع بأكملها، يشمل الاستشارات والتخطيط والتركيب والتشغيل والتدريب والصيانة والدعم الفني، بما يمكّن العملاء من التشغيل بكفاءة مع الحفاظ على أعلى معايير الجودة والسلامة والموثوقية.",
        about_story_p5: "واليوم، ومع مقرها الرئيسي في جدة وفروعها في الرياض والدمام، تخدم SEC العملاء في جميع أنحاء المملكة العربية السعودية، جامعةً بين أكثر من أربعة عقود من الخبرة في القطاع والابتكار والخبرة الفنية.",
        about_story_img_alt: "فني متخصص في صيانة السيارات في ورشة متطورة لشركة آلات الصيانة",

        // Mission & Vision Section
        mission_badge: "الرسالة والرؤية",
        mission_title: `<span class="highlight_text">رسالتنا</span>`,
        mission_desc: "أن نقدم أكثر من مجرد منتجات عالية الجودة؛ فنحن ملتزمون بتقديم خدمات استثنائية بعد البيع، تشمل الصيانة وتغطية الضمان والتدريب، لنضمن حصول عملائنا على دعم شامل في كل مرحلة.",
        vision_title: `<span class="highlight_text">رؤيتنا</span>`,
        vision_desc: "أن نكون المزود الأول لخدمات ما بعد البيع، بتقديم دعم موثوق وتدريب متخصص يلبي احتياجات العملاء، مع توفير معدات تتوافق مع متطلبات السوق.",
        mission_img_alt: "فني صيانة يقوم بأعمال التجميع الميكانيكي الدقيق في ورشة سيارات متطورة",
        vision_img_alt: "مهندسون وفنيون يعملون على رافعات المركبات في مركز خدمة متقدم لشركة آلات الصيانة",

        // Our Values Section
        values_badge: "قيمنا",
        values_title: `<span class="highlight_text">قيمنا</span>`,
        values_desc: "انطلاقًا من التميز التشغيلي والنزاهة، تحدد قيمنا الأساسية كيف نتعاون مع عملائنا، ونحافظ على أرقى معايير الخدمة في القطاع، ونقدم حلولاً موثوقة طوال دورة الحياة في أنحاء المملكة.",
        val_1_title: "الاحترافية",
        val_1_desc: "نحافظ على أعلى معايير الأداء والجودة، ونقدم أربعة عقود من الخبرة الفنية والانضباط والممارسات المعتمدة في كل مشروع ننفذه.",
        val_1_img_alt: "مهندسان متخصصان يتعاونان باستخدام جهاز لوحي رقمي بجوار رافعة سيارات في الورشة",
        val_2_title: "الجودة",
        val_2_desc: "نقدم منتجات وخدمات تفوق التوقعات، بالشراكة مع علامات عالمية رائدة واستخدام تقنيات متقدمة لضمان موثوقية تشغيلية لا مثيل لها.",
        val_2_img_alt: "آلية هندسية دقيقة لنظام تعليق وهيكل سيارات متطور",
        val_3_title: "الالتزام",
        val_3_desc: "نفي بوعودنا ونضمن تسليم الخدمات في وقتها، مع دعم متكامل طوال دورة الحياة وصيانة دقيقة ورعاية موثوقة بعد البيع في كل مرحلة.",
        val_3_img_alt: "فني يشغّل معدات متخصصة لخدمات محطات الوقود مع أسطول شاحنات الخدمة",

        // Services Page Specific Keys
        services_page_title: "خدماتنا | شركة آلات الصيانة",
        services_hero_badge: "خدماتنا",
        services_hero_title: `خدمات مصممة<br>حول <span class="highlight_text">عملياتك</span>`,
        services_hero_desc: "من الاستشارة الأولى إلى الصيانة طويلة الأمد، تقدم SEC حلول معدات متكاملة، يتم توريدها وتركيبها ودعمها بواسطة فنيين معتمدين في أنحاء المملكة.",
        services_hero_btn_products: `استكشف منتجاتنا <i class="bi bi-arrow-left"></i>`,
        services_hero_btn_contact: `تواصل معنا <i class="bi bi-arrow-left"></i>`,

        // Services Page Timeline Section
        timeline_badge: "خدماتنا",
        timeline_title: `دعم شامل في <span class="highlight_text">كل مرحلة</span>`,
        timeline_desc: "من الاستشارة الأولى إلى الصيانة طويلة الأمد، تدعم SEC كل مرحلة من دورة حياة معداتك.",

        step_1_num: "01",
        step_1_title: "الاستشارات والتصميم",
        step_1_desc: "تقديم المشورة للعملاء حول التخطيط الأمثل ومواصفات المعدات وتكامل الأنظمة بناءً على متطلبات التشغيل وأهداف المشروع.",
        step_1_icon_alt: "أيقونة الاستشارات والتصميم الهندسي",

        step_2_num: "02",
        step_2_title: "التوريد والتسليم",
        step_2_desc: "توريد المعدات من شركات مصنّعة عالمية موثوقة وضمان تسليمها بأمان وفي الوقت المحدد إلى أي موقع في أنحاء المملكة.",
        step_2_icon_alt: "أيقونة التوريد والتسليم وسلاسل الإمداد",

        step_3_num: "03",
        step_3_title: "التركيب والتشغيل",
        step_3_desc: "تجهيز كامل ومعايرة واختبار للمعدات بواسطة فنيين معتمدين، بما يشمل فحوصات السلامة والتحقق من الامتثال.",
        step_3_icon_alt: "أيقونة التركيب والمعايرة والتشغيل الفني",

        step_4_num: "04",
        step_4_title: "التدريب والتسليم",
        step_4_desc: "تدريب شامل للمشغلين لضمان الاستخدام الآمن والفعال للمعدات، مدعوم ببرامج تدريب داخلية وأدلة ووثائق فنية.",
        step_4_icon_alt: "أيقونة التدريب الاحترافي وتسليم المشاريع",

        step_5_num: "05",
        step_5_title: "الصيانة والإصلاح",
        step_5_desc: "صيانة وقائية ودعم سريع الاستجابة يقدمه فنيون مهرة لتقليل فترات التوقف، مدعومًا بمخزون من قطع الغيار وأدوات رقمية لمراقبة الأداء واستباق الأعطال.",
        step_5_icon_alt: "أيقونة الصيانة الوقائية والإصلاح الفوري",

        // Products Page Specific Keys
        products_page_title: "المنتجات | شركة آلات الصيانة",
        products_hero_badge: "منتجاتنا",
        products_hero_title: `معدات <span class="highlight_text">لكل</span> احتياج`,
        products_hero_desc: "من معدات ضبط الزوايا إلى تقنيات خدمة المركبات الكهربائية، توفر SEC المجموعة الكاملة من معدات الورش ومحطات الوقود التي تحتاجها عملياتك.",
        products_hero_btn_products: `استكشف منتجاتنا <i class="bi bi-arrow-left"></i>`,
        products_hero_btn_contact: `تواصل معنا <i class="bi bi-arrow-left"></i>`,
        
        // Hero Section
        hero_badge: "شركة آلات الصيانة",
        hero_title: `معدات متطورة. <span class="highlight_text">حلول</span><br><span class="highlight_text">متكاملة.</span> دعم موثوق.`,
        hero_desc: "نوفر معدات الورش وأنظمة محطات الوقود والحلول الفنية عالية الجودة، مدعومة بخدمات متخصصة ودعم موثوق بعد البيع.",
        hero_btn_products: `استكشف منتجاتنا <i class="bi bi-arrow-left"></i>`,
        hero_btn_services: `خدماتنا <i class="bi bi-arrow-left"></i>`,
        
        // Floating Preview Card
        hero_card_tag: `<span class="label_highlight">الخبرة</span> وراء كل حل &darr;`,
        hero_card_alt: "فريق الدعم الفني والهندسي المتخصص",

        // Brands Section
        brands_title: "علامات رائدة. معدات موثوقة.",

        // About Us Section
        about_badge: "من نحن",
        about_title: `أكثر من <span class="highlight_text">أربعة عقود</span> من الخبرة<br>في القطاع`,
        about_desc: "تأسست شركة آلات الصيانة (SEC) عام 1980 لتلبية الطلب المتنامي الناتج عن التطور السريع الذي شهدته المملكة العربية السعودية وتوسع قطاع السيارات فيها. واليوم، وبخبرة تزيد على أربعة عقود، تجمع SEC بين الخبرة الصناعية والابتكار لتقديم معدات عالية الجودة وحلول فنية متكاملة، مدعومة بخدمات متخصصة ودعم موثوق بعد البيع.",
        
        stat_1_title: "الخبرة",
        stat_1_number: "46+",
        stat_1_desc: "سنوات من الخبرة في خدمة السوق السعودي.",
        
        stat_2_title: "الفريق الفني",
        stat_2_number: "50+",
        stat_2_desc: "فنيون ومهندسون يدعمون عملاءنا.",
        
        stat_3_title: "التأسيس",
        stat_3_number: "1980",
        stat_3_desc: "سنة تأسيس شركة آلات الصيانة.",
        
        stat_4_title: "التغطية في السعودية",
        stat_4_number: "3",
        stat_4_desc: "مدن سعودية رئيسية تضم فروع SEC.",

        // Services Section
        services_badge: "خدماتنا",
        services_title: `<span class="highlight_text">حلول متكاملة</span> تتجاوز المعدات`,
        services_desc: "من الاستشارات والتوريد إلى التركيب والتدريب والصيانة والإصلاح، تقدم SEC دعمًا شاملاً طوال دورة حياة المعدات.",
        services_alt: "استشارات فنية وتخطيط مشاريع وتكامل الأنظمة",

        service_1_title: "الاستشارات والتصميم",
        service_1_desc: "تخطيط مثالي ومواصفات معدات وتكامل للأنظمة بناءً على متطلبات التشغيل.",

        service_2_title: "التوريد والتسليم",
        service_2_desc: "معدات من كبرى الشركات المصنّعة العالمية الموثوقة، تُسلّم في جميع أنحاء المملكة.",

        service_3_title: "التركيب والتشغيل",
        service_3_desc: "تجهيز كامل ومعايرة واختبار والتحقق من الامتثال على يد فنيين مؤهلين.",

        service_4_title: "التدريب والتسليم",
        service_4_desc: "تدريب احترافي للمشغلين مدعوم بالأدلة والوثائق الفنية.",

        service_5_title: "الصيانة والإصلاح",
        service_5_desc: "صيانة وقائية ودعم سريع الاستجابة وتوافر قطع الغيار لتقليل فترات التوقف.",

        // Projects Section
        projects_badge: "مشاريعنا",
        projects_title: `<span class="highlight_text">حلول منفّذة على أرض</span><br>الواقع`,
        projects_desc: "استعرض مشاريع مختارة نفّذناها من خلال معداتنا وخدمات التركيب والحلول الفنية في أنحاء المملكة العربية السعودية.",
        projects_view_all: `عرض كل المشاريع <i class="bi bi-arrow-up-left"></i>`,
        
        project_1_tag: "مشروع / خدمات السيارات",
        project_1_title: `أركان للتنقل &mdash; <span class="title_bold">خدمة إطارات الشاحنات المتنقلة</span>`,
        project_1_desc: "حلول متنقلة لخدمة إطارات الشاحنات تقدم دعمًا سريعًا وموثوقًا لمشغلي الأساطيل مع تقليل فترات التوقف التشغيلي.",
        project_1_link: `عرض المشروع <i class="bi bi-arrow-left"></i>`,
        project_1_main_alt: "مركز صيانة أركان للتنقل لخدمات المركبات التجارية",
        project_1_detail_alt: "معدات صيانة وتركيب إطارات الشاحنات المتقدمة",

        project_2_tag: "مشروع / حلول صناعية",
        project_2_title: `بتروسيرف &mdash; <span class="title_bold">أنظمة تزويد الوقود الآلية</span>`,
        project_2_desc: "أنظمة متكاملة لإدارة الوقود والفحص الآلي تم تركيبها في مراكز الصيانة والخدمات اللوجستية.",
        project_2_link: `عرض المشروع <i class="bi bi-arrow-left"></i>`,
        project_2_main_alt: "مركز تزويد الوقود الآلي اللوجستي",
        project_2_detail_alt: "أنظمة مراقبة وتشخيص الوقود الإلكترونية",

        project_3_tag: "مشروع / أساطيل النقل التجاري",
        project_3_title: `النقل الوطني &mdash; <span class="title_bold">تجهيز رافعات المركبات الثقيلة</span>`,
        project_3_desc: "رافعات هيدروليكية أرضية عالية الحمولة مصممة لخدمة الحافلات والمركبات الثقيلة بكفاءة وسرعة فائقة.",
        project_3_link: `عرض المشروع <i class="bi bi-arrow-left"></i>`,
        project_3_main_alt: "منصات الرفع الثقيل التجارية عالية السعة",
        project_3_detail_alt: "رافعات هيدروليكية وفحص أمان متقدم",

        // Products Section
        products_badge: "منتجاتنا",
        products_title: `<span class="highlight_text">معدات عالية الجودة</span><br>لكل احتياج`,
        products_view_all: `عرض كل المنتجات <i class="bi bi-arrow-left"></i>`,

        prod_1_title: "ضبط الزوايا وخدمة الإطارات",
        prod_2_title: "أنظمة غسيل السيارات",
        prod_3_title: "معدات خدمة وصيانة المركبات الكهربائية",
        prod_4_title: "محطات الوقود والبترول",
        prod_5_title: "رافعات المركبات والهيدروليك",
        prod_6_title: "خدمة محركات الديزل",
        prod_7_title: "التشحيم والتحكم في السوائل",
        prod_8_title: "العدد اليدوية الميكانيكية",
        prod_9_title: "ضواغط الهواء وخطوط الهواء",
        prod_10_title: "الورشة الذكية وإدارة الخدمة الرقمية",
        prod_11_title: "أفران الدهان وورش السمكرة",
        prod_12_title: "خدمة الكهرباء والتكييف",
        prod_13_title: "معدات التشخيص وضبط المحركات",
        prod_14_title: "معايرة أنظمة ADAS والتشخيص المتقدم",

        // Blogs Section
        blogs_badge: "المدونة",
        blogs_title: `داخل <span class="highlight_text">آلات الصيانة</span>`,
        blogs_desc: "أخبار وشراكات وتطورات القطاع ورؤى من شركة آلات الصيانة.",
        blogs_view_all: `عرض كل الأخبار <i class="bi bi-arrow-up-left"></i>`,

        blog_category_news: "الأخبار",
        blog_read_more: `قراءة المقال <i class="bi bi-arrow-left"></i>`,

        blog_1_date: "29 / 07 / 2025",
        blog_1_title: "عودة COMPAC - معدات ورش متميزة متاحة الآن",
        blog_1_desc: "يسعدنا الإعلان عن عودة رافعات COMPAC الهيدروليكية عالية الدقة وحلول الرفع إلى تشكيلتنا التجارية، مع تدريب محلي ودعم خدمي متكامل.",
        blog_1_alt: "معدات ورش هيدروليكية من كومباك",

        blog_2_date: "23 / 06 / 2025",
        blog_2_title: "شراكة في حركة مع فريق Ravaglioli",
        blog_2_desc: "تعزز قدراتنا الخدمية عبر التعاون الاستراتيجي وتبادل الخبرات في معدات الورش وأجهزة التشخيص.",
        blog_2_alt: "تعاون الفريق الهندسي مع فريق رافاليولي",

        blog_3_date: "23 / 06 / 2025",
        blog_3_title: "تعزيز التعاون مع شركة SAMOA Industrial الرائدة",
        blog_3_desc: "نوسع نطاق خدماتنا ووصولنا من خلال شراكة أعمق مع SAMOA Industrial، تركز على الموثوقية والدعم.",
        blog_3_alt: "مصافحة شراكة أعمال في منشأة ساموا الصناعية",

        // Our Brands (Manufacturers) Section
        brands_grid_badge: "علاماتنا التجارية",
        brands_grid_title: `الشركات المصنّعة وراء <span class="highlight_text">معداتنا</span>`,
        brands_grid_desc: "مجموعة من العلامات العالمية الموثوقة، مدعومة بخبرة SEC المحلية ودعم ما بعد البيع.",
        brands_grid_btn: `عرض كل العلامات <i class="bi bi-arrow-left"></i>`,

        // CTA / Work Together Section
        cta_tagline: "لنعمل معًا",
        cta_title: `جاهز لإيجاد<br><span class="highlight_text">الحل المناسب؟</span>`,
        cta_desc: "تحدث مع فريقنا حول احتياجاتك من المعدات أو الخدمات أو المشاريع.",
        cta_btn_quote: `اطلب عرض سعر <i class="bi bi-arrow-left"></i>`,
        cta_btn_contact: `تواصل معنا <i class="bi bi-arrow-left"></i>`,

        // Footer Section
        // Col 1: Main Pages
        footer_col_main: "الصفحات الرئيسية",
        footer_link_home: "الرئيسية",
        footer_link_about: "من نحن",
        footer_link_services: "خدماتنا",
        footer_link_products: "المنتجات",
        footer_link_projects: "المشاريع",
        footer_link_clients: "عملاؤنا",
        footer_link_brands: "العلامات التجارية",
        footer_link_contact: "اتصل بنا",

        // Col 2: Investor Relations & Corporate
        footer_col_investors: "علاقات المستثمرين",
        footer_link_overview: "نظرة عامة على الشركة",
        footer_link_financial: "المعلومات المالية",
        footer_link_tadawul: "إعلانات تداول",
        footer_col_corporate: "الشركة",
        footer_link_careers: "الوظائف",
        footer_link_news: "الأخبار",
        footer_link_blog: "المدونة",

        // Col 3: Resources & Legal
        footer_col_resources: "المصادر",
        footer_link_prod_search: "البحث عن المنتجات",
        footer_link_quote: "طلب عرض سعر",
        footer_link_catalogues: "تحميل الكتالوجات",
        footer_link_datasheets: "صحائف البيانات",
        footer_col_legal: "قانوني",
        footer_link_privacy: "سياسة الخصوصية وحماية البيانات (PDPL)",
        footer_link_terms: "الشروط والأحكام",

        // Col 4: Contact
        footer_col_contact: "اتصل بنا",
        footer_email: "info@serviceequipment.com.sa",
        footer_website: "serviceequipment.com.sa",

        // Tier 2: Blue Info Bar
        footer_brand_desc: "معدات متطورة وحلول متكاملة ودعم موثوق للشركات في جميع أنحاء المملكة العربية السعودية.",
        footer_info_contact: "اتصل بنا",
        footer_info_office: "المقر الرئيسي",
        footer_office_address: "جدة، السليمانية، طريق الملك عبدالله",
        footer_info_locations: "المواقع",
        footer_loc_jeddah: "جدة",
        footer_loc_dammam: "الدمام",
        footer_loc_riyadh: "الرياض",
        footer_info_hours: "ساعات العمل",
        footer_hours_val: "الأحد - الخميس<br>8:00 ص - 5:00 م",

        // Tier 3: Bottom Copyright & Legal
        footer_copyright: "© 2026 شركة آلات الصيانة. جميع الحقوق محفوظة.",
        footer_bottom_privacy: "سياسة الخصوصية",
        footer_bottom_terms: "الشروط والأحكام",
        footer_bottom_pdpl: "PDPL",
        
        // Product Listing Page Specific Keys (Arabic)
        listing_page_title: "رافعات ذات عمودين | رافعات المركبات والهيدروليك | شركة آلات الصيانة",
        listing_hero_badge: "رافعات المركبات والهيدروليك",
        listing_hero_title: `<span class="highlight_text">رافعات</span> ذات عمودين`,
        listing_hero_desc: "رافعات ذات عمودين للأحمال الثقيلة والخفيفة لكل منطقة خدمة في الورشة، من علامات عالمية رائدة وبدعم من خدمات التركيب وما بعد البيع لدى SEC.",
        listing_hero_btn_quote: `طلب عرض سعر <i class="bi bi-arrow-left"></i>`,
        listing_hero_btn_contact: `تواصل معنا <i class="bi bi-arrow-left"></i>`,

        // Breadcrumb & Range Header
        crumb_home: "الرئيسية",
        crumb_products: "المنتجات",
        crumb_category: "رافعات المركبات والهيدروليك",
        crumb_subcategory: "رافعات ذات عمودين",
        listing_range_badge: "تشكيلة المنتجات",
        listing_range_title: `اعثر على الرافعة المناسبة <span class="highlight_text">لكل منطقة خدمة</span>`,
        listing_range_desc: "صفّ حسب العلامة التجارية، واطلع على المواصفات الرئيسية، واطلب عرض سعر ببضع نقرات.",

        // Subcategory Pills
        subcat_two_post: "رافعات ذات عمودين",
        subcat_four_post: "رافعات بأربعة أعمدة",
        subcat_scissor: "رافعات مقصية",
        subcat_mobile: "رافعات أعمدة متنقلة",
        subcat_inground: "رافعات أرضية مدفونة",
        subcat_jacks: "رافعات هيدروليكية وحوامل",

        // Sidebar Categories & Filters
        catalog_categories_title: "الفئات",
        catalog_filters_title: "التصفية",
        catalog_clear_all: "مسح الكل",
        catalog_filter_brand: "العلامة التجارية",
        catalog_filter_category: "الفئة",

        // Top Controls Bar
        catalog_count_text: "69 منتجاً",
        catalog_sort_label: "ترتيب حسب:",
        catalog_sort_recommended: "الموصى به",
        catalog_sort_popular: "الأكثر شيوعاً",
        catalog_sort_capacity_high: "السعة: من الأعلى إلى الأدنى",
        catalog_sort_capacity_low: "السعة: من الأدنى إلى الأعلى",

        // Product Cards Common
        card_badge_new: "جديد",
        card_badge_bestseller: "الأكثر مبيعاً",
        card_sku_prefix: "رقم المنتج:",
        card_btn_quote: "اطلب عرض سعر",
        card_btn_whatsapp: "واتساب",
        catalog_pagination_next: `<i class="bi bi-arrow-left"></i> التالي`,
        catalog_showing_count: "عرض 12 من أصل 69 منتجاً",

        // Product Item 1
        prod_item_1_title: "رافعة ذات عمودين 4.0 طن بأرضية خالية",
        prod_item_1_f1: "سعة رفع 4.0 طن",
        prod_item_1_f2: "تصميم بأرضية خالية",
        prod_item_1_f3: "كهروهيدروليكية",

        // Product Item 2
        prod_item_2_title: "رافعة ذات عمودين 4.5 طن غير متماثلة",
        prod_item_2_f1: "سعة رفع 4.5 طن",
        prod_item_2_f2: "أذرع غير متماثلة",
        prod_item_2_f3: "أذرع دوارة ثلاثية المراحل",

        // Product Item 3
        prod_item_3_title: "رافعة ذات عمودين 3.5 طن بقاعدة أرضية",
        prod_item_3_f1: "سعة رفع 3.5 طن",
        prod_item_3_f2: "تصميم بقاعدة أرضية",
        prod_item_3_f3: "تحرير من نقطة واحدة",

        // Product Item 4
        prod_item_4_title: "رافعة ذات عمودين 5.0 طن للأحمال الثقيلة",
        prod_item_4_f1: "سعة رفع 5.0 طن",
        prod_item_4_f2: "أعمدة للأحمال الثقيلة",
        prod_item_4_f3: "قفلا أمان مزدوجان",

        // Product Item 5
        prod_item_5_title: "رافعة ذات عمودين 4.2 طن متماثلة",
        prod_item_5_f1: "سعة رفع 4.2 طن",
        prod_item_5_f2: "أذرع متماثلة",
        prod_item_5_f3: "كهروهيدروليكية",

        // Product Item 6
        prod_item_6_title: "رافعة ذات عمودين 4.0 طن بأرضية خالية",
        prod_item_6_f1: "سعة رفع 4.0 طن",
        prod_item_6_f2: "تصميم بأرضية خالية",
        prod_item_6_f3: "محرك باسطوانتين",

        // Product Item 7
        prod_item_7_title: "رافعة ذات عمودين 4.5 طن بعارضة علوية",
        prod_item_7_f1: "سعة رفع 4.5 طن",
        prod_item_7_f2: "عارضة علوية",
        prod_item_7_f3: "قفل أذرع تلقائي",

        // Product Item 8
        prod_item_8_title: "رافعة ذات عمودين 3.2 طن مدمجة",
        prod_item_8_f1: "سعة رفع 3.2 طن",
        prod_item_8_f2: "مساحة تركيب مدمجة",
        prod_item_8_f3: "تحرير القفل يدوياً",

        // Product Item 9
        prod_item_9_title: "رافعة ذات عمودين 5.5 طن للأحمال الثقيلة",
        prod_item_9_f1: "سعة رفع 5.5 طن",
        prod_item_9_f2: "أعمدة للأحمال الثقيلة",
        prod_item_9_f3: "قفلا أمان مزدوجان",

        // Product Item 10
        prod_item_10_title: "رافعة ذات عمودين 4.0 طن متماثلة",
        prod_item_10_f1: "سعة رفع 4.0 طن",
        prod_item_10_f2: "أذرع متماثلة",
        prod_item_10_f3: "كهروهيدروليكية",

        // Product Item 11
        prod_item_11_title: "رافعة ذات عمودين 3.8 طن بأرضية خالية",
        prod_item_11_f1: "سعة رفع 3.8 طن",
        prod_item_11_f2: "تصميم بأرضية خالية",
        prod_item_11_f3: "تحرير من نقطة واحدة",

        // Product Item 12
        prod_item_12_title: "رافعة ذات عمودين 4.8 طن غير متماثلة",
        prod_item_12_f1: "سعة رفع 4.8 طن",
        prod_item_12_f2: "أذرع غير متماثلة",
        prod_item_12_f3: "أذرع دوارة ثلاثية المراحل",

        // Section 3: Trusted Brands & Related Categories (Arabic)
        trusted_brands_badge: "تسوق حسب العلامة",
        trusted_brands_title: `تصفح حسب <span class="highlight_text">العلامة</span> التجارية الموثوقة`,
        trusted_brands_btn_all: `<i class="bi bi-arrow-left"></i> عرض كل العلامات`,
        related_cats_badge: "قد يعجبك أيضاً",
        related_cats_title: `استكشف <span class="highlight_text">الفئات</span> ذات الصلة`,

        // Section 4: About This Category & FAQ (Arabic)
        about_cat_badge: "عن هذه الفئة",
        about_cat_title: `رافعات ذات عمودين لكل <span class="highlight_text">ورشة</span>`,
        about_cat_p1: "تُعد الرافعات ذات العمودين الخيار الأكثر تنوعًا لرفع المركبة أثناء صيانة الإطارات والفرامل والتعليق وأسفل المركبة. فهي تحرّر مساحة الأرضية حول المركبة وتتيح للفنيين وصولاً كاملاً إلى العجلات والهيكل.",
        about_cat_p2: "توفر SEC رافعات ذات عمودين من علامات دولية رائدة، بتكوينات أذرع متماثلة وغير متماثلة وسعات رفع متعددة، مع التركيب والتدريب ودعم ما بعد البيع في أنحاء المملكة.",
        faq_box_title: "الأسئلة الشائعة",
        faq_q1: "ما الفرق بين الرافعات المتماثلة وغير المتماثلة ذات العمودين؟",
        faq_a1: "تضع الرافعات المتماثلة المركبة في منتصف المسافة بين العمودين، وهي مناسبة للفانات والشاحنات الصغيرة. أما غير المتماثلة فتُزيح المركبة للخلف لتتيح فتح الأبواب الأمامية بشكل أوسع في سيارات الركاب.",
        faq_q2: "هل تقوم SEC بتركيب وصيانة الرافعات التي توردها؟",
        faq_a2: "نعم، تقدم SEC حلولاً متكاملة تشمل التوجيه الهندسي، والتركيب الميكانيكي، والتوصيلات الكهربائية، واختبارات التحميل المعتمدة، وعقود صيانة شاملة.",
        faq_q3: "كيف أختار سعة الرفع المناسبة؟",
        faq_a3: "تعتمد سعة الرفع على أسطول المركبات في ورشتك. تتطلب سيارات الركاب عموماً 3.2 إلى 4.0 طن، بينما تتطلب مركبات النقل وسيارات الدفع الرباعي 4.5 إلى 5.5 طن. يساعدك مهندسونا في اختيار الأنسب.",
        faq_q4: "هل يمكنني طلب عرض سعر لأكثر من رافعة؟",
        faq_a4: "بالتأكيد. يمكنك طلب عروض مجمعة للورش متعددة المناطق بأسعار مخصصة، وجداول توريد، وباقات ضمان تلائم منشأتك.",

        
        // Product Detail Page Specific Keys (Arabic)
        detail_page_title: "رافعة ذات عمودين 4.0 طن | رافعات المركبات والهيدروليك | شركة آلات الصيانة",
        detail_hero_badge: "تفاصيل المنتج",
        detail_hero_title: `<span class="highlight_text">رافعة</span> ذات عمودين 4.0 طن`,
        detail_hero_desc: "رافعة ذات عمودين للأحمال الثقيلة مخصصة لسيارات الركاب والمركبات التجارية الخفيفة، توردها SEC وتركبها وتقدم لها خدمات الصيانة.",
        detail_hero_btn_quote: `طلب عرض سعر <i class="bi bi-arrow-left"></i>`,
        detail_hero_btn_contact: `تواصل معنا <i class="bi bi-arrow-left"></i>`,

        crumb_model: "رافعة ذات عمودين 4.0 طن",
        detail_back_results: `<i class="bi bi-arrow-right"></i> العودة إلى النتائج`,
        detail_view_brand_products: `<i class="bi bi-arrow-left"></i> عرض كل منتجات GLOBAL`,

        detail_badge_new: "جديد",
        detail_gallery_caption: "يتضمن المعرض صوراً حقيقية للورش وعمليات التركيب.",
        detail_gallery_video: "فيديو",
        detail_gallery_more_photos: "+5 صور",
        detail_title: `<span class="highlight_text">رافعة</span> ذات عمودين 4.0 طن`,
        detail_model_label: "الموديل:",
        detail_category_label: "الفئة:",
        detail_desc: "رافعة ذات عمودين بأرضية خالية للأحمال الثقيلة لسيارات الركاب والمركبات التجارية الخفيفة، مع رفع كهروهيدروليكي متزامن وأقفال أمان تلقائية.",
        detail_price_title: "السعر عند الطلب",
        detail_price_desc: "أرسل إلينا متطلباتك وسيعد فريقنا عرض سعر مخصصاً لورشتك.",
        detail_btn_quote: `طلب عرض سعر <i class="bi bi-arrow-left"></i>`,
        detail_btn_whatsapp: "واتساب",
        detail_btn_call: "اتصال",
        detail_btn_catalog: "تحميل الكتالوج",

        badge_warranty: "الضمان",
        badge_installation: "التركيب",
        badge_aftersales: "خدمة ما بعد البيع",
        badge_delivery: "التوصيل في أنحاء المملكة",

        quote_banner_badge: "رافعة ذات عمودين 4.0 طن · GL-2P-4000 (معبأ مسبقاً)",
        quote_banner_title: `اطلب عرض سعر <span class="highlight_text">لهذا المنتج</span>`,
        quote_banner_subtitle: "أخبرنا بما تحتاجه وسيرد فريقنا بعرض سعر مخصص.",

        tab_highlights: "أبرز المزايا",
        tab_overview: "نظرة عامة",
        tab_warranty: "الضمان والخدمة",
        tab_faq: "الأسئلة الشائعة",

        highlights_badge: "أبرز المزايا",
        highlights_title: `مصمم <span class="highlight_text">لأداء</span> يومي متميز`,
        high_1_title: "سعة 4.0 طن",
        high_1_desc: "ترفع معظم سيارات الركاب والمركبات التجارية الخفيفة بثقة.",
        high_2_title: "تصميم بأرضية خالية",
        high_2_desc: "بلا عارضة على مستوى الأرضية، لتتحرك المركبات والمعدات بحرية داخل منطقة الخدمة.",
        high_3_title: "محرك كهروهيدروليكي",
        high_3_desc: "رفع سلس وهادئ بأعمدة متزامنة.",
        high_4_title: "قفلا أمان مزدوجان",
        high_4_desc: "تنشط أقفال ميكانيكية تلقائية عند عدة ارتفاعات للرفع.",
        high_5_title: "أذرع دوارة قابلة للضبط",
        high_5_desc: "أذرع ثلاثية المراحل تتكيف مع مختلف قواعد العجلات وأنواع المركبات.",
        high_6_title: "تركيب من SEC",
        high_6_desc: "يتم التركيب والتشغيل في الموقع على يد مهندسي SEC.",

        overview_badge: "نظرة عامة",
        overview_title: `نظرة عامة على <span class="highlight_text">المنتج</span>`,
        overview_p1: "صُممت الرافعة ذات العمودين 4.0 طن للورش المزدحمة التي تحتاج إلى رفع موثوق ومتكرر لسيارات الركاب والمركبات التجارية الخفيفة. ويحافظ تصميمها بأرضية خالية على منطقة الخدمة خالية من العوائق ويجعل وضع المركبة سريعاً وآمناً.",
        overview_p2: "يوفر الرفع الكهروهيدروليكي المتزامن تشغيلاً سلساً وهادئاً، بينما تثبّت أقفال الأمان الميكانيكية التلقائية المركبة بإحكام عند كل ارتفاع عمل. وتتسع الأذرع الدوارة ثلاثية المراحل القابلة للضبط لمجموعة واسعة من قواعد العجلات.",
        overview_p3: "تُورّد كل وحدة وتُركّب وتُشغّل على يد مهندسي SEC، مع تدريب للمشغلين ودعم ما بعد البيع متاح في أنحاء المملكة.",

        warranty_badge: "الضمان والخدمة",
        warranty_title: `الضمان <span class="highlight_text">والخدمة</span>`,
        warranty_portal_btn: `<i class="bi bi-arrow-left"></i> زيارة بوابة خدمة ما بعد البيع`,
        warr_card1_title: "الضمان",
        warr_card1_desc: "ضمان الشركة المصنعة على الهيكل والنظام الهيدروليكي. تتوفر الشروط الكاملة في وثيقة ضمان المنتج.",
        warr_card2_title: "التركيب والتشغيل",
        warr_card2_desc: "تركيب احترافي وفحص للسلامة وتدريب للمشغلين على يد مهندسي SEC.",
        warr_card3_title: "عقود الصيانة",
        warr_card3_desc: "خطط صيانة دورية وقطع غيار أصلية للحفاظ على معداتك آمنة ومنتجة.",

        prod_faq_badge: "الأسئلة الشائعة",
        prod_faq_title: `أسئلة شائعة حول <span class="highlight_text">المنتج</span>`,
        pfaq_q1: "ما سعة الرفع لهذه الرافعة؟",
        pfaq_a1: "ترفع الرافعة ذات العمودين 4.0 طن مركبات حتى 4,000 كجم عند استخدام تكوين الأذرع الصحيح.",
        pfaq_q2: "هل التركيب مشمول؟",
        pfaq_a2: "نعم، توفر SEC توريداً شاملاً، وتركيباً احترافياً، واختبارات سلامة، وتدريباً للمشغلين بواسطة فنيين معتمدين.",
        pfaq_q3: "ما مصدر الطاقة المطلوب؟",
        pfaq_a3: "تعمل الرافعة على مصدر طاقة صناعي قياسي 380 فولت ثلاثي الطور، مع توفر خيارات 220 فولت عند الطلب.",
        pfaq_q4: "هل يمكن استخدامها للمركبات التجارية الخفيفة؟",
        pfaq_a4: "نعم، سعة 4.0 طن والأذرع ثلاثية المراحل القابلة للضبط تلائم بسهولة الفانات والمركبات التجارية الخفيفة ذات قواعد العجلات القصيرة والمتوسطة.",
        pfaq_q5: "أين أحصل على قطع الغيار والخدمة؟",
        pfaq_a5: "تحتفظ SEC بمراكز إقليمية لقطع الغيار في جدة والرياض والدمام، مما يضمن إرسالاً سريعاً للموقع وقطع غيار أصلية.",

        footer_lang_label: "العربية | EN",

        // Section 23: Clients Page
        clients_page_title: "عملاؤنا | شركة آلات الصيانة",
        clients_hero_badge: "عملاؤنا",
        clients_hero_title: "علامات رائدة تثق بنا في أنحاء المملكة العربية السعودية",
        clients_hero_title_p1: "علامات رائدة تثق بنا",
        clients_hero_title_highlight: "في أنحاء",
        clients_hero_title_p2: "المملكة العربية السعودية",
        clients_hero_desc: "من رواد التنقل وتأجير السيارات إلى الشركاء الصناعيين والوطنيين الكبار، تفخر SEC بدعم الأعمال في أنحاء المملكة بمعدات موثوقة وخدمة يعتمد عليها.",
        clients_hero_btn_quote: `طلب عرض سعر <i class="bi bi-arrow-left"></i>`,
        clients_hero_btn_contact: `تواصل معنا <i class="bi bi-arrow-left"></i>`,
        clients_partners_badge: "عملاؤنا",
        clients_partners_title_p1: "شركاء يثقون في",
        clients_partners_title_highlight: "معداتنا",
        clients_partners_desc: "نوفر أنظمة ورش متميزة ورافعات سيارات وخطوط تشخيص لرواد قطاعات السيارات والنقل والتأجير في المملكة.",
        client_sec_public_p1: "القطاع",
        client_sec_public_highlight: "الحكومي",
        client_sec_fleet_p1: "الأساطيل",
        client_sec_fleet_highlight: "والتجارة",
        client_sec_oil_p1: "النفط",
        client_sec_oil_highlight: "والزيوت",
        client_sec_tire_p1: "قطاع",
        client_sec_tire_highlight: "الإطارات",
        client_sec_auto_p1: "قطاع",
        client_sec_auto_highlight: "السيارات",
        client_sec_gas_p1: "محطات",
        client_sec_gas_highlight: "الوقود",
        client_sec_manuf_p1: "التجارة",
        client_sec_manuf_highlight: "والتصنيع",

        // Section 24: Brands Page
        brands_page_title: "العلامات التجارية | شركة آلات الصيانة",
        nav_brands: "العلامات التجارية",
        brands_hero_badge: "علاماتنا التجارية",
        brands_hero_title_p1: "علامات عالمية موثوقة. معدات",
        brands_hero_title_highlight: "يُعتمد عليها.",
        brands_hero_title_p2: "",
        brands_hero_desc: "نتعاون مع كبرى الشركات المصنعة الدولية لنوفّر للمملكة معدات بُنيت على عقود من التميز الهندسي والأداء المثبت.",
        brands_hero_btn_quote: `طلب عرض سعر <i class="bi bi-arrow-left"></i>`,
        brands_hero_btn_contact: `تواصل معنا <i class="bi bi-arrow-left"></i>`,
        brands_page_badge: "علاماتنا التجارية",
        brands_page_title_p1: "الشركات المصنّعة وراء",
        brands_page_title_highlight: "معداتنا",
        brands_page_desc: "مجموعة من العلامات العالمية الموثوقة، مدعومة بخبرة SEC المحلية ودعم ما بعد البيع.",

        // Section 25: Investor Relations Page
        ir_page_title: "علاقات المستثمرين | شركة آلات الصيانة",
        nav_ir_overview: "نظرة عامة على الشركة",
        nav_ir_financials: "المعلومات المالية",
        nav_ir_governance: "حوكمة الشركات",
        ir_hero_badge: "علاقات المستثمرين",
        ir_hero_title_p1: "علاقات",
        ir_hero_title_highlight: "المستثمرين",
        ir_hero_desc: "تقارير شفافة وحوكمة مسؤولة ومعلومات سوقية في وقتها لمساهمي SEC ومجتمع المستثمرين.",
        ir_hero_btn_quote: `طلب عرض سعر <i class="bi bi-arrow-left"></i>`,
        ir_hero_btn_contact: `تواصل معنا <i class="bi bi-arrow-left"></i>`,
        ir_overview_badge: "نظرة عامة",
        ir_overview_title_p1: "نظرة عامة على",
        ir_overview_title_highlight: "علاقات المستثمرين",
        ir_overview_desc: "توفر SEC معلومات واضحة وفي وقتها لدعم قرارات الاستثمار المدروسة وتعزيز ثقة المساهمين على المدى الطويل.",
        ir_card_partner_title: "شريك صناعي موثوق منذ عام 1980",
        ir_card_partner_desc: "يربط برنامج علاقات المستثمرين لدينا المساهمين باستراتيجية SEC وأدائها وحوكمتها وإفصاحاتها. ونسعى إلى الحفاظ على حوار مفتوح وإتاحة المعلومات الأساسية بسهولة.",
        ir_metric_1_val: "240 مليون ر.س",
        ir_metric_1_label: "رأس المال المدفوع",
        ir_metric_1_sub: "حتى السنة المالية 2025",
        ir_metric_2_val: "24.0 مليون",
        ir_metric_2_label: "الأسهم المدرجة",
        ir_metric_2_sub: "القيمة الاسمية 10 ر.س",
        ir_metric_3_val: "31.8%",
        ir_metric_3_label: "الأسهم الحرة",
        ir_metric_3_sub: "بيانات سوق تداول",
        ir_metric_4_val: "6,420+",
        ir_metric_4_label: "الأسهم المدرجة",
        ir_metric_4_sub: "القيمة الاسمية 10 ر.س",
        ir_chart_1_title: "سعر السهم",
        ir_chart_1_val: "76.80 ر.س",
        ir_chart_2_title: "حجم التداول",
        ir_chart_2_val: "428.3 ألف",
        ir_chart_3_title: "أبرز الأرقام",
        ir_chart_3_sub: "السنة المالية 2025",
        ir_chart_3_cap_label: "القيمة السوقية",
        ir_chart_3_cap_val: "1.84 مليار ر.س",
        ir_chart_3_float_label: "الأسهم الحرة",
        ir_chart_3_pe_label: "مكرر الربحية",
        ir_announcements_badge: "الإعلانات",
        ir_announcements_title_p1: "إعلانات",
        ir_announcements_title_highlight: "الشركة",
        ir_announcements_desc: "أخبار الشركة الرسمية وإفصاحاتها وتحديثات السوق.",
        ir_announcements_source: "مصدر البيانات إعلانات تداول – SEC",
        ir_ann_th_date: "التاريخ",
        ir_ann_th_ann: "الإعلان",
        ir_ann_th_action: "الإجراء",
        ir_ann_1_title: "تعلن عن ترسية عقد لمراكز الخدمة المتكاملة SEC",
        ir_ann_2_title: "النتائج المالية الأولية لفترة الستة أشهر",
        ir_ann_3_title: "نتائج اجتماع الجمعية العامة العادية",
        ir_ann_4_title: "دعوة لحضور اجتماع الجمعية العامة",
        ir_ann_5_title: "النتائج المالية السنوية للسنة المنتهية في 31 ديسمبر 2025",
        ir_ann_view: "عرض",
        ir_page_next: "التالي",
        ir_opp_badge: "فرص الاستثمار",
        ir_opp_title_p1: "فرص الاستثمار في",
        ir_opp_title_highlight: "المركز الصناعي",
        ir_opp_desc: "استكشف فرص الشراكة والاستثمار ضمن المركز الصناعي المخطط لدى SEC، المصمم لتوسيع القدرات المحلية والتدريب الفني ودعم دورة حياة المعدات المتقدمة.",
        ir_opp_btn: `استكشف الفرصة <i class="bi bi-arrow-left"></i>`,
        ir_gov_badge: "الحوكمة",
        ir_gov_title_p1: "الحوكمة في",
        ir_gov_title_highlight: "لمحة",
        ir_gov_desc: "هيكل خاضع للمساءلة قائم على رقابة فعالة وإفصاح شفاف وحماية حقوق المساهمين.",
        ir_gov_sub1: "معلومات الجمعية العامة وتحديثاتها",
        ir_gov_ga1_title: "الجمعية العامة العادية",
        ir_gov_ga1_status: "انتهى الاجتماع",
        ir_gov_ga1_action: "عرض التحديث",
        ir_gov_ga2_title: "الجمعية العامة غير العادية",
        ir_gov_ga2_status: "تم نشر القرارات",
        ir_gov_ga2_action: "تحميل محضر الاجتماع",
        ir_gov_ga3_title: "الجمعية العامة العادية",
        ir_gov_ga3_status: "تم اعتماد جدول الأعمال السنوي",
        ir_gov_ga3_action: "تحميل محضر الاجتماع",
        ir_gov_sub2: "الهيكل التنظيمي",
        ir_org_l1: "الجمعية العامة للمساهمين",
        ir_org_l2: "مجلس الإدارة",
        ir_org_l3_audit: "لجنة المراجعة",
        ir_org_l3_ceo: "الرئيس التنفيذي",
        ir_org_l3_nom: "الترشيحات والمكافآت",
        ir_org_l4_fin: "المالية",
        ir_org_l4_ops: "العمليات",
        ir_org_l4_com: "التجارية",
        ir_org_l4_shared: "الخدمات المشتركة",
        ir_gov_sub3: "إطار حوكمة الشركة",
        ir_framework_1_title: "رقابة مجلس الإدارة",
        ir_framework_1_desc: "مسؤوليات واضحة ورقابة مستقلة.",
        ir_framework_2_title: "المخاطر والامتثال",
        ir_framework_2_desc: "ضوابط متكاملة لإدارة المخاطر والامتثال على مستوى الشركة.",
        ir_framework_3_title: "ضمان المراجعة",
        ir_framework_3_desc: "لجنة مراجعة مستقلة وبرنامج لضمان الجودة.",
        ir_framework_4_title: "الإفصاح",
        ir_framework_4_desc: "تقارير في وقتها وإفصاح للسوق وشفافية.",
        ir_framework_5_title: "حقوق أصحاب المصلحة",
        ir_framework_5_desc: "معاملة عادلة وحماية لحقوق المساهمين.",
        ir_framework_6_title: "الأخلاقيات",
        ir_framework_6_desc: "سلوك قائم على مدونة قواعد وممارسات أعمال مسؤولة.",
        ir_gov_sub4: "التقارير السنوية",
        ir_report_bod: "تقرير مجلس الإدارة",
        ir_report_audit: "تقرير لجنة المراجعة",
        ir_report_fs: "القوائم المالية",
        ir_contact_badge: "التواصل مع علاقات المستثمرين",
        ir_contact_title: "لنبدأ حوارًا",
        ir_contact_email_label: "البريد الإلكتروني",
        ir_contact_phone_label: "الهاتف",
        ir_contact_address_label: "العنوان",
        ir_contact_address_val: "طريق الملك فهد، الرياض، المملكة العربية السعودية",
        ir_contact_hours_label: "ساعات العمل",
        ir_contact_hours_val: "الأحد – الخميس · 08:00 – 17:00",
        ir_meeting_title: "حدد موعد اجتماع",
        ir_meeting_desc: "أخبر فريق علاقات المستثمرين لدينا كيف يمكننا مساعدتك.",
        ir_form_name_label: "الاسم",
        ir_form_name_ph: "اسمك الكامل",
        ir_form_email_label: "البريد الإلكتروني",
        ir_form_msg_label: "الرسالة",
        ir_form_msg_ph: "كيف يمكن لفريق علاقات المستثمرين مساعدتك؟",
        ir_form_date_label: "التاريخ المفضل",
        ir_form_date_ph: "يوم / شهر / سنة",
        ir_form_submit: "إرسال طلب الاجتماع",

        // Section 26: Financial Information Page
        fin_page_title: "المعلومات المالية | شركة آلات الصيانة",
        fin_nav_title: "المعلومات المالية",
        fin_hero_badge: "المعلومات المالية",
        fin_hero_title_p1: "المعلومات",
        fin_hero_title_highlight: "المالية",
        fin_hero_desc: "اطلع على قوائم SEC المالية ونتائجها ومؤشرات أدائها في مركز تقارير واحد واضح ومتسق.",
        fin_hero_btn_quote: `طلب عرض سعر <i class="bi bi-arrow-left"></i>`,
        fin_hero_btn_contact: `تواصل معنا <i class="bi bi-arrow-left"></i>`,

        // Performance Section
        fin_perf_badge: "الأداء",
        fin_perf_title_p1: "الأداء",
        fin_perf_title_highlight: "المالي",
        fin_perf_desc: "لوحة بيانات تجريبية للمؤشرات التشغيلية والمالية الرئيسية. الأرقام معروضة لأغراض التصميم فقط.",
        fin_card1_label: "الإيرادات",
        fin_card1_badge: "+12.4%",
        fin_card1_val: "684 مليون ر.س",
        fin_card2_label: "مجمل الربح",
        fin_card2_badge: "+8.7%",
        fin_card2_val: "148 مليون ر.س",
        fin_card3_label: "هامش EBITDA",
        fin_card3_badge: "+1.9 نقطة مئوية",
        fin_card3_val: "16.8%",
        fin_card4_label: "الإيرادات",
        fin_card4_badge: "+12.4%",
        fin_card4_val: "684 مليون ر.س",

        // Financial Results Section
        fin_res_badge: "النتائج",
        fin_res_title_p1: "النتائج",
        fin_res_title_highlight: "المالية",
        fin_res_desc: "عروض الإدارة وأبرز النتائج لكل فترة تقرير.",
        fin_col_h1: "النصف الأول",
        fin_col_h2: "النصف الثاني",
        fin_files_count: "3 ملفات · PDF",
        fin_btn_download: `تحميل <i class="bi bi-download"></i>`,

        fin_res_h1_2026_title: "عرض النتائج المالية للنصف الأول 2026",
        fin_res_h1_2026_meta: "النصف الأول 2026 · PDF · 2.1 ميجابايت",
        fin_res_h1_2025_title: "عرض النتائج المالية للنصف الأول 2025",
        fin_res_h1_2025_meta: "النصف الأول 2025 · PDF · 2.9 ميجابايت",
        fin_res_h1_2024_title: "عرض النتائج المالية للنصف الأول 2024",
        fin_res_h1_2024_meta: "النصف الأول 2024 · PDF · 3.7 ميجابايت",

        fin_res_h2_2025_title: "عرض النتائج المالية للنصف الثاني 2025",
        fin_res_h2_2025_meta: "النصف الثاني 2026 · PDF · 2.1 ميجابايت",
        fin_res_h2_2024_title: "عرض النتائج المالية للنصف الثاني 2024",
        fin_res_h2_2024_meta: "النصف الثاني 2025 · PDF · 2.9 ميجابايت",
        fin_res_h2_2023_title: "عرض النتائج المالية للنصف الثاني 2023",
        fin_res_h2_2023_meta: "النصف الثاني 2024 · PDF · 3.7 ميجابايت",

        // Financial Statements Section
        fin_stmt_badge: "التقارير",
        fin_stmt_title_p1: "القوائم",
        fin_stmt_title_highlight: "المالية",
        fin_stmt_desc: "قوائم مالية أولية ومدققة منظمة حسب فترة التقرير نصف السنوية.",

        fin_stmt_h1_2026_title: "القوائم المالية الأولية للنصف الأول 2026",
        fin_stmt_h1_2026_meta: "النصف الأول 2026 · PDF · 2.1 ميجابايت",
        fin_stmt_h1_2025_title: "القوائم المالية الأولية للنصف الأول 2025",
        fin_stmt_h1_2025_meta: "النصف الأول 2025 · PDF · 2.9 ميجابايت",
        fin_stmt_h1_2024_title: "القوائم المالية الأولية للنصف الأول 2024",
        fin_stmt_h1_2024_meta: "النصف الأول 2024 · PDF · 3.7 ميجابايت",

        fin_stmt_h2_2025_title: "القوائم المالية المدققة للنصف الثاني 2025",
        fin_stmt_h2_2025_meta: "النصف الثاني 2026 · PDF · 2.1 ميجابايت",
        fin_stmt_h2_2024_title: "القوائم المالية المدققة للنصف الثاني 2024",
        fin_stmt_h2_2024_meta: "النصف الثاني 2025 · PDF · 2.9 ميجابايت",
        fin_stmt_h2_2023_title: "القوائم المالية المدققة للنصف الثاني 2023",
        fin_stmt_h2_2023_meta: "النصف الثاني 2024 · PDF · 3.7 ميجابايت",

        // Section 27: Corporate Governance Page
        gov_page_title: "حوكمة الشركة | شركة آلات الصيانة",
        gov_nav_title: "حوكمة الشركة",
        gov_hero_badge: "حوكمة الشركة",
        gov_hero_title_p1: "حوكمة",
        gov_hero_title_highlight: "الشركة",
        gov_hero_desc: "تدعم ممارسات الحوكمة في SEC القيادة الأخلاقية والمساءلة الواضحة والمصالح طويلة الأجل للمساهمين وأصحاب المصلحة.",
        gov_hero_btn_quote: `طلب عرض سعر <i class="bi bi-arrow-left"></i>`,
        gov_hero_btn_contact: `تواصل معنا <i class="bi bi-arrow-left"></i>`,

        // Section 2: Leadership
        gov_leader_badge: "القيادة",
        gov_leader_title_p1: "مجلس الإدارة والإدارة",
        gov_leader_title_highlight: "التنفيذية",
        gov_leader_desc: "قيادات ذات خبرة تجمع بين المعرفة بالقطاع والرقابة المستقلة والالتزام المشترك بالنمو المستدام.",
        gov_cat_board: "مجلس الإدارة",
        gov_cat_exec: "الإدارة التنفيذية",

        // 10 Leaders
        gov_leader1_initials: "ع ر",
        gov_leader1_name: "م. عبدالله الراشد",
        gov_leader1_role: "رئيس مجلس الإدارة",
        gov_leader1_bio: "يقدم قيادة استراتيجية ويشرف على خلق القيمة على المدى الطويل.",

        gov_leader2_initials: "خ ع",
        gov_leader2_name: "أ. خالد العتيبي",
        gov_leader2_role: "نائب رئيس مجلس الإدارة",
        gov_leader2_bio: "يدعم فعالية المجلس والاستراتيجية الاستثمارية.",

        gov_leader3_initials: "ن س",
        gov_leader3_name: "أ. نورة آل سعود",
        gov_leader3_role: "عضو مستقل",
        gov_leader3_bio: "تقدم خبرة في المالية والحوكمة وأسواق المال.",

        gov_leader4_initials: "ف ح",
        gov_leader4_name: "د. فهد الحربي",
        gov_leader4_role: "عضو مستقل",
        gov_leader4_bio: "يقدم المشورة في التنمية الصناعية والمخاطر والاستدامة.",

        gov_leader5_initials: "س ق",
        gov_leader5_name: "أ. سامي القحطاني",
        gov_leader5_role: "عضو مجلس إدارة",
        gov_leader5_bio: "يسهم بخبرة تجارية وتشغيلية في القطاع الصناعي السعودي.",

        gov_leader6_initials: "ر م",
        gov_leader6_name: "أ. ريم المنصور",
        gov_leader6_role: "عضو مجلس إدارة",
        gov_leader6_bio: "تقدم خبرة في إدارة الكفاءات والتحول والاستراتيجية التنظيمية.",

        gov_leader7_initials: "م ن",
        gov_leader7_name: "م. ماجد الناصر",
        gov_leader7_role: "الرئيس التنفيذي",
        gov_leader7_bio: "يقود استراتيجية نمو SEC ونموذج التشغيل المتكامل.",

        gov_leader8_initials: "ع ز",
        gov_leader8_name: "أ. عمر الزهراني",
        gov_leader8_role: "الرئيس المالي",
        gov_leader8_bio: "يقود المالية والتخطيط والخزينة وتقارير المستثمرين.",

        gov_leader9_initials: "س م",
        gov_leader9_name: "م. سارة المطيري",
        gov_leader9_role: "الرئيس التشغيلي",
        gov_leader9_bio: "تشرف على عمليات الخدمة والجودة ودعم دورة الحياة.",

        gov_leader10_initials: "ي د",
        gov_leader10_name: "أ. ياسر الدوسري",
        gov_leader10_role: "الرئيس التجاري",
        gov_leader10_bio: "يقود تطوير السوق والشراكات ونمو العملاء.",

        // Section 3: Ethics & Shareholders' Rights
        gov_ethics_badge: "الأخلاقيات",
        gov_ethics_title_p1: "مدونة قواعد السلوك و",
        gov_ethics_title_highlight: "أخلاقيات العمل",
        gov_ethics_desc: "تحدد مدونتنا معايير النزاهة والمساءلة والسرية والسلوك المهني المتوقعة في SEC وعلاقاتها التجارية.",
        gov_ethics_file: "SEC Code of Conduct & Business Ethics.pdf",
        gov_btn_download_doc: `<i class="bi bi-download"></i> تحميل المستند`,

        gov_rights_badge: "حقوق المساهمين",
        gov_rights_title_p1: "النظام",
        gov_rights_title_highlight: "الأساسي",
        gov_rights_desc: "تحمي SEC حقوق المساهمين في المعاملة العادلة والمعلومات الشفافة والمشاركة والتصويت في اجتماعات الجمعية العامة والاطلاع على مستندات الشركة.",
        gov_rights_file: "SEC Articles of Association.pdf",

        // Section 4: Meeting Minutes
        gov_minutes_badge: "الجمعية العامة",
        gov_minutes_title_p1: "محاضر",
        gov_minutes_title_highlight: "الاجتماعات",
        gov_minutes_desc: "محاضر اجتماعات الجمعية العامة العادية وغير العادية.",
        gov_th_date: "التاريخ",
        gov_th_type: "نوع الاجتماع",
        gov_th_file: "ملف المحضر",
        gov_th_action: "الإجراء",
        gov_btn_download_simple: "تحميل",

        gov_mom1_date: "03 يونيو 2026",
        gov_mom1_type: "الجمعية العامة العادية",
        gov_mom1_file: "MOM-OGA-2026.pdf",

        gov_mom2_date: "19 نوفمبر 2025",
        gov_mom2_type: "الجمعية العامة غير العادية",
        gov_mom2_file: "MOM-EGA-2025.pdf",

        gov_mom3_date: "22 مايو 2025",
        gov_mom3_type: "الجمعية العامة العادية",
        gov_mom3_file: "MOM-OGA-2025.pdf",

        gov_mom4_date: "16 مايو 2024",
        gov_mom4_type: "الجمعية العامة العادية",
        gov_mom4_file: "MOM-OGA-2024.pdf",

        gov_mom5_date: "07 ديسمبر 2023",
        gov_mom5_type: "الجمعية العامة غير العادية",
        gov_mom5_file: "MOM-EGA-2023.pdf",

        // Section 5: Policies & Procedures
        gov_policies_badge: "السياسات والإجراءات",
        gov_policies_title: "لوائح الحوكمة والسياسات والإجراءات",
        gov_policies_count: "10 مستندات",

        gov_doc1_title: "لوائح حوكمة الشركة",
        gov_doc1_meta: "سياسة الحوكمة 01 · النسخة المعتمدة الحالية",

        gov_doc2_title: "ميثاق مجلس الإدارة",
        gov_doc2_meta: "سياسة الحوكمة 02 · النسخة المعتمدة الحالية",

        gov_doc3_title: "ميثاق لجنة المراجعة",
        gov_doc3_meta: "سياسة الحوكمة 03 · النسخة المعتمدة الحالية",

        gov_doc4_title: "ميثاق لجنة الترشيحات والمكافآت",
        gov_doc4_meta: "سياسة الحوكمة 04 · النسخة المعتمدة الحالية",

        gov_doc5_title: "سياسة إدارة المخاطر",
        gov_doc5_meta: "سياسة الحوكمة 05 · النسخة المعتمدة الحالية",

        gov_doc6_title: "سياسة الإفصاح والشفافية",
        gov_doc6_meta: "سياسة الحوكمة 06 · النسخة المعتمدة الحالية",

        gov_doc7_title: "سياسة تعارض المصالح",
        gov_doc7_meta: "سياسة الحوكمة 07 · النسخة المعتمدة الحالية",

        gov_doc8_title: "سياسة التعاملات مع الأطراف ذات العلاقة",
        gov_doc8_meta: "سياسة الحوكمة 08 · النسخة المعتمدة الحالية",

        gov_doc9_title: "سياسة الإبلاغ عن المخالفات",
        gov_doc9_meta: "سياسة الحوكمة 09 · النسخة المعتمدة الحالية",

        gov_doc10_title: "سياسة توزيع الأرباح",
        gov_doc10_meta: "سياسة الحوكمة 10 · النسخة المعتمدة الحالية",

        // Section 28: Company Overview Page
        cov_page_title: "نظرة عامة على الشركة | شركة آلات الصيانة",
        cov_nav_title: "نظرة عامة على الشركة",
        cov_hero_badge: "نظرة عامة على الشركة",
        cov_hero_title_p1: "نظرة عامة",
        cov_hero_title_highlight: "على الشركة",
        cov_hero_desc: "شريك صناعي سعودي يقدم المعدات والحلول المتكاملة ودعماً موثوقاً طوال دورة الحياة منذ عام 1980.",
        cov_hero_btn_quote: `اطلب عرض سعر <i class="bi bi-arrow-right"></i>`,
        cov_hero_btn_contact: `تواصل معنا <i class="bi bi-arrow-right"></i>`,

        cov_about_badge: "عن SEC",
        cov_about_title_p1: "نبذة عن",
        cov_about_title_highlight: "الشركة",
        cov_about_desc: "أكثر من أربعة عقود من الخبرة في القطاع والقدرات الفنية والشراكات الموثوقة.",

        cov_history_badge: "تاريخ أعمالنا",
        cov_history_title_p1: "بُنيت على الخدمة.",
        cov_history_title_highlight: "تنمو بالحلول المتكاملة.",
        cov_history_p1: "تأسست شركة آلات الصيانة (SEC) عام 1980 لتلبية الطلب المتنامي الناتج عن التطور الصناعي السريع في المملكة. وما بدأ كنشاط لتوريد المعدات تطور إلى شريك للحلول المتكاملة يخدم الورش ومراكز الخدمة ومحطات الوقود والمنشآت الصناعية.",
        cov_history_p2: "واليوم، تجمع SEC بين العلامات الدولية الراسخة والهندسة المحلية والتركيب والتدريب والصيانة ودعم ما بعد البيع، لمساعدة العملاء على تحسين السلامة وزمن التشغيل والأداء.",

        cov_stat1_val: "1980",
        cov_stat1_label: "التأسيس",
        cov_stat2_val: "+46",
        cov_stat2_label: "عاماً من الخبرة",
        cov_stat3_val: "+50",
        cov_stat3_label: "أخصائياً فنياً",

        cov_gov_badge: "الحوكمة",
        cov_gov_title_p1: "إطار",
        cov_gov_title_highlight: "الحوكمة",
        cov_gov_desc: "يربط إطارنا بين مصالح المساهمين ورقابة المجلس والإدارة المسؤولة من خلال صلاحيات قرار وضوابط واضحة.",

        cov_gov_box_title: "قيادة مسؤولة على كل المستويات",
        cov_gov_box_p1: "تمارس الجمعية العامة حقوق المساهمين الأساسية. ويضع المجلس التوجه ويشرف على الأداء. وتوفر اللجان ضماناً مركزاً، بينما تنفذ الإدارة التنفيذية الاستراتيجية ضمن السياسات المعتمدة والصلاحيات المفوضة.",
        cov_gov_box_p2: "ويدعم هذا الهيكل الإفصاح الشفاف وإدارة المخاطر والرقابة الداخلية والمراجعة المستقلة.",

        cov_tree_assembly: "الجمعية العامة للمساهمين",
        cov_tree_board: "مجلس الإدارة",
        cov_tree_audit: "لجنة المراجعة",
        cov_tree_ceo: "الرئيس التنفيذي",
        cov_tree_nom: "الترشيحات والمكافآت",
        cov_tree_fin: "المالية",
        cov_tree_ops: "العمليات",
        cov_tree_com: "التجارية",
        cov_tree_shared: "الخدمات المشتركة",

        cov_obj_badge: "أهدافنا",
        cov_obj_title_p1: "أهداف",
        cov_obj_title_highlight: "الشركة",
        cov_obj_desc: "الأولويات التي توجه المرحلة القادمة من نمو SEC.",

        cov_obj1_title: "النمو المستدام",
        cov_obj1_desc: "توسيع الحلول والشراكات عالية القيمة في أنحاء المملكة العربية السعودية.",
        cov_obj2_title: "تميز العملاء",
        cov_obj2_desc: "تقديم خدمة موثوقة طوال دورة حياة المعدات.",
        cov_obj3_title: "الجودة التشغيلية",
        cov_obj3_desc: "تعزيز السلامة والجودة والتنفيذ في كل عملية.",
        cov_obj4_title: "القدرات المحلية",
        cov_obj4_desc: "الاستثمار في الكفاءات والمهارات الفنية وتوطين الصناعة.",
        cov_obj5_title: "القيمة طويلة الأجل",
        cov_obj5_desc: "تحقيق عوائد مرنة للمساهمين وأصحاب المصلحة.",

        cov_mission_badge: "رسالتنا",
        cov_mission_title_p1: "تمكين أداء",
        cov_mission_title_highlight: "أفضل",
        cov_mission_desc: "تقديم معدات عالية الجودة وحلول فنية متكاملة مع خدمة موثوقة وخبرات متخصصة ودعم طويل الأجل، لمساعدة عملائنا على العمل بأمان وكفاءة وثقة.",
    }
};

class TranslationManager {
    constructor() {
        this.currentLang = localStorage.getItem('site_lang') || 'en';
        this.init();
    }

    init() {
        this.applyLanguage(this.currentLang);
        this.bindEvents();
    }

    applyLanguage(lang) {
        if (!translations[lang]) return;
        this.currentLang = lang;
        localStorage.setItem('site_lang', lang);

        const htmlEl = document.documentElement;
        const bodyEl = document.body;

        // Set attributes
        htmlEl.setAttribute('lang', lang);
        htmlEl.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

        if (lang === 'ar') {
            bodyEl.classList.add('rtl_mode');
        } else {
            bodyEl.classList.remove('rtl_mode');
        }

        // Update Page Title & Meta
        const titleEl = document.querySelector('title');
        const titleKey = titleEl ? titleEl.getAttribute('data-i18n') : null;
        if (titleKey && translations[lang][titleKey]) {
            document.title = translations[lang][titleKey];
        } else if (translations[lang].page_title) {
            document.title = translations[lang].page_title;
        }
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc && translations[lang].meta_desc) {
            metaDesc.setAttribute('content', translations[lang].meta_desc);
        }

        // Update text nodes with data-i18n
        document.querySelectorAll('[data-i18n]').forEach((element) => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang][key] !== undefined) {
                element.innerHTML = translations[lang][key];
            }
        });

        // Update attribute values with data-i18n-attr (e.g. aria-label:search_aria)
        document.querySelectorAll('[data-i18n-attr]').forEach((element) => {
            const mappings = element.getAttribute('data-i18n-attr').split(';');
            mappings.forEach((mapping) => {
                const [attr, key] = mapping.split(':');
                if (attr && key && translations[lang][key] !== undefined) {
                    element.setAttribute(attr.trim(), translations[lang][key].trim());
                }
            });
        });

        // Update Language Switcher Button Text & Aria
        document.querySelectorAll('.lang_switch_text').forEach((el) => {
            el.textContent = translations[lang].lang_code;
        });

        // Trigger custom event for other components if needed
        window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
    }

    toggleLanguage() {
        const nextLang = this.currentLang === 'en' ? 'ar' : 'en';
        this.applyLanguage(nextLang);
    }

    bindEvents() {
        const langToggleBtn = document.getElementById('langToggleBtn');
        if (langToggleBtn) {
            langToggleBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleLanguage();
            });
        }

        const footerLangBtn = document.getElementById('footerLangBtn');
        if (footerLangBtn) {
            footerLangBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleLanguage();
            });
        }
    }
}

// Initialize on DOM load or immediately if already loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.translationManager = new TranslationManager();
    });
} else {
    window.translationManager = new TranslationManager();
}
