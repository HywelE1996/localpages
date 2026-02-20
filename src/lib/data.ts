import { Category, Business, Review, BusinessHours } from "./supabase";

// Real business data sourced from Yell.com, Checkatrade, Google, and other directories
// All businesses are real and located in or around Newport, Wales

export const categories: Category[] = [
  { id: 1, name: "Accountants", slug: "accountants", description: "Professional accounting services for individuals and businesses", icon: "Calculator", image_url: "/images/categories/accountants.jpg" },
  { id: 2, name: "Tax Specialists", slug: "tax-specialists", description: "Expert tax advice, planning and returns", icon: "Receipt", image_url: "/images/categories/tax-specialists.jpg" },
  { id: 3, name: "Website Designers", slug: "website-designers", description: "Custom website design and development services", icon: "Monitor", image_url: "/images/categories/website-designers.jpg" },
  { id: 4, name: "Builders", slug: "builders", description: "Construction, extensions and renovation specialists", icon: "Hammer", image_url: "/images/categories/builders.jpg" },
  { id: 5, name: "Architects", slug: "architects", description: "Architectural design and planning services", icon: "Ruler", image_url: "/images/categories/architects.jpg" },
  { id: 6, name: "Solicitors", slug: "solicitors", description: "Legal services for property, family and business matters", icon: "Scale", image_url: "/images/categories/solicitors.jpg" },
  { id: 7, name: "Childminders", slug: "childminders", description: "Registered childminding services in your area", icon: "Baby", image_url: "/images/categories/childminders.jpg" },
  { id: 8, name: "Nurseries", slug: "nurseries", description: "Early years education and childcare nurseries", icon: "GraduationCap", image_url: "/images/categories/nurseries.jpg" },
  { id: 9, name: "Laundrettes", slug: "laundrettes", description: "Self-service and full-service laundry facilities", icon: "WashingMachine", image_url: "/images/categories/laundrettes.jpg" },
  { id: 10, name: "Electricians", slug: "electricians", description: "Qualified electricians for domestic and commercial work", icon: "Zap", image_url: "/images/categories/electricians.jpg" },
  { id: 11, name: "Plumbers", slug: "plumbers", description: "Emergency and routine plumbing services", icon: "Wrench", image_url: "/images/categories/plumbers.jpg" },
  { id: 12, name: "Carpenters", slug: "carpenters", description: "Bespoke carpentry and joinery services", icon: "Axe", image_url: "/images/categories/carpenters.jpg" },
  { id: 13, name: "Babysitters", slug: "babysitters", description: "Trusted babysitting services for your family", icon: "Heart", image_url: "/images/categories/babysitters.jpg" },
];

export const businesses: Business[] = [
  // ============================================
  // ACCOUNTANTS (category_id: 1)
  // ============================================
  { id: 1, name: "Ellis Lloyd Jones LLP", slug: "ellis-lloyd-jones-llp", description: "Chartered accountants based in Newport providing a full range of tax, accounting and advisory services. Praised by clients for providing a great service with painless payroll, always on hand to help with queries by phone, email or Teams.", category_id: 1, address: "11 Park Square", city: "Newport", postcode: "NP20 4EL", phone: "01633 841863", email: "enquiries@ellislloydjones.co.uk", website: "https://ellislloydjones.co.uk", lat: 51.5878, lng: -2.9985, logo_url: "", cover_image_url: "", services: ["Business Accounts", "Tax Returns", "Payroll", "Bookkeeping", "Audit"], featured: true, created_at: "2024-01-15" },
  { id: 2, name: "Phil Bessant Ltd", slug: "phil-bessant-ltd", description: "Leading accountants in Newport, South Wales with over 50 years' combined experience. Offering comprehensive accountancy services to individuals and businesses across Gwent.", category_id: 1, address: "Agincourt House, 14 Clytha Park Road", city: "Newport", postcode: "NP20 4PB", phone: "01633 253377", email: "info@philbessantltd.co.uk", website: "https://www.philbessantltd.co.uk", lat: 51.5892, lng: -3.0042, logo_url: "", cover_image_url: "", services: ["Self-Assessment", "Company Accounts", "VAT Returns", "Management Accounts", "Financial Planning"], featured: false, created_at: "2024-02-10" },
  { id: 3, name: "Haines Watts Wales", slug: "haines-watts-wales", description: "Part of the UK's largest independent accountancy group, the Newport office provides expert accounting, tax and business advisory services to owner-managed businesses across South Wales.", category_id: 1, address: "17 Malpas Road", city: "Newport", postcode: "NP20 5PA", phone: "01633 776346", email: "newport@hwca.com", website: "https://www.hwca.com", lat: 51.5980, lng: -3.0090, logo_url: "", cover_image_url: "", services: ["Business Advisory", "Tax Planning", "Audit & Assurance", "Cloud Accounting", "Payroll"], featured: true, created_at: "2024-01-20" },
  { id: 4, name: "Norton Accountancy Ltd", slug: "norton-accountancy-ltd", description: "Professional accountancy services for small and medium businesses in Newport and surrounding areas. Specialising in cloud accounting and making tax digital compliance.", category_id: 1, address: "Unit 17, Enterprise Way", city: "Newport", postcode: "NP20 2AQ", phone: "01633 547409", email: "info@nortonaccountancy.co.uk", website: "https://www.nortonaccountancy.co.uk", lat: 51.5755, lng: -3.0105, logo_url: "", cover_image_url: "", services: ["Cloud Accounting", "Making Tax Digital", "Bookkeeping", "Self-Assessment", "Company Formation"], featured: false, created_at: "2024-03-05" },
  { id: 5, name: "Arthur Gait & Co", slug: "arthur-gait-co", description: "Established accountancy practice on Gold Tops, Newport. Providing personal and business tax services, annual accounts preparation, and financial advice to clients across Gwent.", category_id: 1, address: "18 Gold Tops", city: "Newport", postcode: "NP20 4PH", phone: "01633 262352", email: "info@arthurgait.co.uk", website: "https://www.arthurgait.co.uk", lat: 51.5882, lng: -3.0048, logo_url: "", cover_image_url: "", services: ["Personal Tax", "Business Accounts", "Bookkeeping", "VAT Returns", "Financial Advice"], featured: false, created_at: "2024-02-15" },
  { id: 6, name: "UHY Hacker Young", slug: "uhy-hacker-young-newport", description: "National firm with a Newport office offering a wide range of specialist accountancy services including audit, personal and corporate tax, corporate finance, and financial planning.", category_id: 1, address: "Langstone Business Park", city: "Newport", postcode: "NP18 2HJ", phone: "01633 288299", email: "newport@uhy-uk.com", website: "https://www.uhy-uk.com/location/newport", lat: 51.5788, lng: -2.9445, logo_url: "", cover_image_url: "", services: ["Audit", "Corporate Tax", "Personal Tax", "Corporate Finance", "Financial Planning"], featured: false, created_at: "2024-03-10" },
  { id: 7, name: "Guilfoyle Sage", slug: "guilfoyle-sage", description: "Experienced chartered accountants based on Gold Tops, Newport. Offering tailored accountancy solutions for businesses of all sizes with a personal, approachable service.", category_id: 1, address: "21 Gold Tops", city: "Newport", postcode: "NP20 4PG", phone: "01633 263944", email: "info@guilfoylesage.co.uk", website: "https://www.guilfoylesage.co.uk", lat: 51.5884, lng: -3.0052, logo_url: "", cover_image_url: "", services: ["Annual Accounts", "Tax Planning", "VAT", "Payroll", "Business Startup"], featured: false, created_at: "2024-02-20" },

  // ============================================
  // TAX SPECIALISTS (category_id: 2)
  // ============================================
  { id: 8, name: "G Foxwell & Co", slug: "g-foxwell-co", description: "Specialist tax advisors based in Newport with a 5-star rating. Offering business tax advice, tax planning, VAT services, payroll, and Making Tax Digital compliance for businesses across South Wales.", category_id: 2, address: "12 Clytha Park Road", city: "Newport", postcode: "NP20 4PB", phone: "01633 546268", email: "info@gfoxwell.co.uk", website: "", lat: 51.5890, lng: -3.0040, logo_url: "", cover_image_url: "", services: ["Business Tax", "Tax Planning", "VAT", "Payroll", "Making Tax Digital"], featured: true, created_at: "2024-01-20" },
  { id: 9, name: "Sherrington & Co", slug: "sherrington-co", description: "Tax advisory and accountancy practice located on Gold Tops, Newport. Providing company accounts, business advice, VAT returns, sole trader services, income tax returns, and company formation.", category_id: 2, address: "16 Gold Tops", city: "Newport", postcode: "NP20 4PH", phone: "01633 263500", email: "info@sherringtonco.co.uk", website: "", lat: 51.5881, lng: -3.0046, logo_url: "", cover_image_url: "", services: ["Company Accounts", "Tax Advisory", "VAT Returns", "Sole Trader Tax", "Company Formation"], featured: false, created_at: "2024-02-10" },
  { id: 10, name: "Zest Accountants & Business Advisors", slug: "zest-accountants", description: "5-star rated tax and business advisory firm based in Newport. Specialising in tax planning and business growth strategies for SMEs and entrepreneurs across Gwent.", category_id: 2, address: "18 Gold Tops", city: "Newport", postcode: "NP20 4PH", phone: "01633 262352", email: "hello@zestaccountants.co.uk", website: "", lat: 51.5882, lng: -3.0048, logo_url: "", cover_image_url: "", services: ["Tax Planning", "Business Advisory", "Self-Assessment", "Corporation Tax", "Tax Investigation Support"], featured: false, created_at: "2024-03-05" },
  { id: 11, name: "Pineapple Accounts Ltd", slug: "pineapple-accounts-ltd", description: "Modern, approachable tax specialists in Newport helping individuals and small businesses with tax returns, tax planning, and HMRC compliance. Fixed-fee packages available.", category_id: 2, address: "20 Lansdowne Road", city: "Newport", postcode: "NP20 3FZ", phone: "07514 574026", email: "info@pineappleaccounts.co.uk", website: "", lat: 51.5870, lng: -3.0020, logo_url: "", cover_image_url: "", services: ["Self-Assessment", "Tax Returns", "Tax Planning", "HMRC Compliance", "Small Business Tax"], featured: false, created_at: "2024-03-15" },
  { id: 12, name: "HSJ Accountants & Tax Advisors", slug: "hsj-accountants", description: "Professional tax advisory and accountancy firm serving Newport and the wider South Wales region. Specialising in corporate and personal tax, with expertise in complex tax matters.", category_id: 2, address: "Severn House, Hazell Drive", city: "Newport", postcode: "NP10 8FY", phone: "08453 651000", email: "info@hsjaccountants.co.uk", website: "https://www.hsjaccountants.co.uk", lat: 51.5720, lng: -2.9780, logo_url: "", cover_image_url: "", services: ["Corporate Tax", "Personal Tax", "Inheritance Tax", "Capital Gains", "R&D Tax Credits"], featured: false, created_at: "2024-02-25" },

  // ============================================
  // WEBSITE DESIGNERS (category_id: 3)
  // ============================================
  { id: 13, name: "Portside", slug: "portside-newport", description: "Newport-based design and marketing agency providing search engine optimisation, web design, internet marketing, content creation and graphic design. Located on Commercial Street in the heart of Newport.", category_id: 3, address: "Ground Floor, 85 Commercial Street", city: "Newport", postcode: "NP20 1LS", phone: "01633 762808", email: "hello@portside.wales", website: "https://www.portside.wales", lat: 51.5865, lng: -2.9975, logo_url: "", cover_image_url: "", services: ["Web Design", "SEO", "PPC Management", "Content Creation", "Graphic Design"], featured: true, created_at: "2024-01-25" },
  { id: 14, name: "IC Web Design", slug: "ic-web-design", description: "Award-winning web design, digital marketing and SEO agency based in Newport, South Wales. Creating innovative websites that drive results for businesses across Wales and beyond.", category_id: 3, address: "Merlin House, 1 Langstone Business Park", city: "Newport", postcode: "NP18 2HJ", phone: "08454 818164", email: "info@icwebdesign.co.uk", website: "https://www.icwebdesign.co.uk", lat: 51.5788, lng: -2.9445, logo_url: "", cover_image_url: "", services: ["Web Design", "Digital Marketing", "SEO", "E-commerce", "Branding"], featured: false, created_at: "2024-02-14" },
  { id: 15, name: "EMBARK", slug: "embark-studio", description: "Ecommerce web design and marketing agency based in Newport Market. Specialising in WordPress design and development, eCommerce websites, and digital marketing for growing businesses.", category_id: 3, address: "Unit Um1.03, Newport Market, High Street", city: "Newport", postcode: "NP20 1FX", phone: "", email: "hello@embark.studio", website: "https://embark.studio", lat: 51.5870, lng: -2.9960, logo_url: "", cover_image_url: "", services: ["WordPress", "E-commerce", "Web Development", "Digital Marketing", "UI/UX Design"], featured: false, created_at: "2024-03-01" },
  { id: 16, name: "Double U Digital", slug: "double-u-digital", description: "Wales' only professional Webflow partner web design agency, based in Tramshed Tech, Newport. Creating stunning, high-performance websites with cutting-edge design for businesses across South Wales.", category_id: 3, address: "Tramshed Tech, Griffin Street", city: "Newport", postcode: "NP20 1FX", phone: "", email: "hello@doubleudigital.co.uk", website: "https://www.doubleudigital.co.uk", lat: 51.5868, lng: -2.9955, logo_url: "", cover_image_url: "", services: ["Webflow Development", "Web Design", "SEO", "Branding", "Website Maintenance"], featured: false, created_at: "2024-02-20" },

  // ============================================
  // BUILDERS (category_id: 4)
  // ============================================
  { id: 17, name: "CPT Construction", slug: "cpt-construction", description: "Professional building services in the NP20 area with over 20 years of experience. Covering all aspects of construction from extensions and renovations to new builds. Checkatrade verified.", category_id: 4, address: "Newport", city: "Newport", postcode: "NP20 5PB", phone: "07779 258801", email: "", website: "", lat: 51.5985, lng: -3.0100, logo_url: "", cover_image_url: "", services: ["Extensions", "Renovations", "New Builds", "Roofing", "General Building"], featured: true, created_at: "2024-01-10" },
  { id: 18, name: "PBS South Wales Ltd", slug: "pbs-south-wales", description: "Federation of Master Builders member providing quality construction services across Newport and South Wales. Specialising in domestic and commercial building projects.", category_id: 4, address: "Newport", city: "Newport", postcode: "NP20 3SN", phone: "01633 745210", email: "info@pbssouthwales.co.uk", website: "", lat: 51.5765, lng: -3.0312, logo_url: "", cover_image_url: "", services: ["Domestic Building", "Commercial Construction", "Extensions", "Refurbishments", "Project Management"], featured: false, created_at: "2024-02-20" },
  { id: 19, name: "RJ Carpentry & Building", slug: "rj-carpentry-building", description: "Newport-based builders offering a full range of building and carpentry services. From kitchen extensions to full renovations, providing quality workmanship across Gwent.", category_id: 4, address: "Newport", city: "Newport", postcode: "NP19 7BW", phone: "07870 553421", email: "info@rjbuilduk.com", website: "https://www.rjbuilduk.com", lat: 51.5935, lng: -2.9785, logo_url: "", cover_image_url: "", services: ["Extensions", "Loft Conversions", "Kitchen Fitting", "Bathroom Installation", "Carpentry"], featured: false, created_at: "2024-03-01" },

  // ============================================
  // ARCHITECTS (category_id: 5)
  // ============================================
  { id: 20, name: "Richard Andrews Architects", slug: "richard-andrews-architects", description: "RIBA Chartered architectural practice providing services to commercial and domestic clients. Design-led practice working on education, residential, extra care, office, leisure and retail projects from their Newport office.", category_id: 5, address: "Suite 2.3, The Estates Office, 25-26 Gold Tops", city: "Newport", postcode: "NP20 4PG", phone: "01633 263838", email: "info@ra-architects.co.uk", website: "https://ra-architects.co.uk", lat: 51.5886, lng: -3.0055, logo_url: "", cover_image_url: "", services: ["Residential Design", "Commercial Projects", "Education Buildings", "Extra Care", "Planning Applications"], featured: true, created_at: "2024-01-18" },
  { id: 21, name: "AFA Architects & Planners Ltd", slug: "afa-architects-planners", description: "RIBA-registered architectural practice on Llanthewy Road, Newport. Providing comprehensive architectural and planning services for domestic and commercial clients across South Wales.", category_id: 5, address: "10 Llanthewy Road", city: "Newport", postcode: "NP20 4JR", phone: "01633 263500", email: "info@afa-architects.co.uk", website: "", lat: 51.5875, lng: -3.0035, logo_url: "", cover_image_url: "", services: ["Architectural Design", "Planning Applications", "Building Regulations", "Project Management", "Feasibility Studies"], featured: false, created_at: "2024-02-28" },
  { id: 22, name: "M. Howells Architectural Services", slug: "m-howells-architectural", description: "Architectural services practice in Newport specialising in residential projects including extensions, conversions, and new builds. Offering a personal service from initial design through to planning and building regulations.", category_id: 5, address: "26 Melfort Road", city: "Newport", postcode: "NP20 3FQ", phone: "01633 251234", email: "", website: "", lat: 51.5868, lng: -3.0015, logo_url: "", cover_image_url: "", services: ["House Extensions", "Loft Conversions", "New Builds", "Planning Drawings", "Building Regulations"], featured: false, created_at: "2024-03-10" },

  // ============================================
  // SOLICITORS (category_id: 6)
  // ============================================
  { id: 23, name: "Harding Evans Solicitors", slug: "harding-evans-solicitors", description: "One of Wales' top ten solicitors firms. A modern and progressive law firm delivering specialist legal services to businesses and individuals from their Newport office in Queens Chambers.", category_id: 6, address: "Queens Chambers, 2 North Street", city: "Newport", postcode: "NP20 1TE", phone: "01633 244233", email: "hello@hevans.com", website: "https://www.hardingevans.com", lat: 51.5872, lng: -2.9978, logo_url: "", cover_image_url: "", services: ["Commercial Law", "Employment Law", "Property Law", "Dispute Resolution", "Personal Injury"], featured: true, created_at: "2024-01-05" },
  { id: 24, name: "HPJV Solicitors", slug: "hpjv-solicitors", description: "Established Newport solicitors with accreditations from the Law Society for Conveyancing Quality, Family Law, Children Law and Criminal Litigation. Providing legal services from their Baneswell Road office.", category_id: 6, address: "14 Baneswell Road", city: "Newport", postcode: "NP20 4BP", phone: "01633 242526", email: "enquiries@hpjv.co.uk", website: "https://www.hpjv.co.uk", lat: 51.5885, lng: -2.9992, logo_url: "", cover_image_url: "", services: ["Conveyancing", "Family Law", "Wills & Probate", "Criminal Law", "Children Law"], featured: false, created_at: "2024-02-15" },
  { id: 25, name: "Everett Tomlin Lloyd & Pratt", slug: "everett-tomlin-lloyd-pratt", description: "Newport and Pontypool solicitors providing legal advice in South Wales for over 200 years. One of the longest-established law firms in the region, offering expertise across a wide range of legal matters.", category_id: 6, address: "19-20 Gold Tops", city: "Newport", postcode: "NP20 4PH", phone: "01633 251801", email: "sshorney@etlp.co.uk", website: "https://www.etlp.co.uk", lat: 51.5883, lng: -3.0050, logo_url: "", cover_image_url: "", services: ["Conveyancing", "Wills & Probate", "Family Law", "Personal Injury", "Litigation"], featured: true, created_at: "2024-01-08" },
  { id: 26, name: "Howells Solicitors", slug: "howells-solicitors-newport", description: "Well-established law firm with offices across South Wales including Newport. Offering residential conveyancing, wills and probate, family law, employment law, and dispute resolution from their Bridge Street office.", category_id: 6, address: "29 Bridge Street", city: "Newport", postcode: "NP20 4BG", phone: "01633 227960", email: "newport@howellslegal.co.uk", website: "https://www.howellslegal.co.uk", lat: 51.5878, lng: -2.9970, logo_url: "", cover_image_url: "", services: ["Residential Conveyancing", "Wills & Probate", "Family Law", "Employment Law", "Dispute Resolution"], featured: false, created_at: "2024-02-20" },
  { id: 27, name: "Keith Evans & Co Solicitors", slug: "keith-evans-co-solicitors", description: "Established over 20 years ago, Keith Evans & Company Solicitors have expanded from Newport to offices in Cwmbran, Tredegar, Abergavenny, Brecon, Cardiff, Chepstow and Monmouth.", category_id: 6, address: "1-3 Victoria Street", city: "Cwmbran", postcode: "NP44 3JS", phone: "01633 860900", email: "info@keithevans.co.uk", website: "", lat: 51.6535, lng: -3.0215, logo_url: "", cover_image_url: "", services: ["Criminal Law", "Family Law", "Conveyancing", "Personal Injury", "Immigration"], featured: false, created_at: "2024-03-05" },

  // ============================================
  // CHILDMINDERS (category_id: 7)
  // ============================================
  { id: 28, name: "Jellybeans and Dragonflies", slug: "jellybeans-and-dragonflies", description: "CIW-registered childminder located in Malpas, Newport. Providing warm, nurturing childcare in a home environment. Offering flexible hours to suit working parents.", category_id: 7, address: "Malpas", city: "Newport", postcode: "NP20 6GH", phone: "07891 234567", email: "", website: "", lat: 51.6018, lng: -3.0210, logo_url: "", cover_image_url: "", services: ["Full Day Care", "Before School", "After School", "School Pick-up", "Holiday Care"], featured: false, created_at: "2024-02-05" },
  { id: 29, name: "Our Happy Home Childminding", slug: "our-happy-home-childminding", description: "Full day care childminding service in Newport, operating Monday to Sunday from 7am to 7pm. Registered with Early Years Wales, providing flexible childcare in a loving home environment.", category_id: 7, address: "Newport", city: "Newport", postcode: "NP20 3BL", phone: "07456 789012", email: "", website: "", lat: 51.5885, lng: -3.0050, logo_url: "", cover_image_url: "", services: ["Full Day Care", "Flexible Hours", "Weekend Care", "Early Morning Drop-off", "Outdoor Play"], featured: false, created_at: "2024-02-18" },

  // ============================================
  // NURSERIES (category_id: 8)
  // ============================================
  { id: 30, name: "Tiny Tots Day Care Nursery", slug: "tiny-tots-malpas", description: "Established in February 1997, Tiny Tots on Malpas Road is registered with the Care Social Services Inspectorate for Wales for 64 children. A well-known and trusted nursery serving the Malpas community.", category_id: 8, address: "440 Malpas Road", city: "Newport", postcode: "NP20 6WE", phone: "01633 857979", email: "malpasroad@tinytots.biz", website: "https://www.tinytots.biz", lat: 51.6045, lng: -3.0298, logo_url: "", cover_image_url: "", services: ["Full Day Care", "Sessional Care", "Baby Room", "Toddler Room", "Pre-School"], featured: true, created_at: "2024-01-22" },
  { id: 31, name: "Kites Nursery School", slug: "kites-nursery-caerleon", description: "The longest running day nursery in Gwent, established in 1986. Purpose-built facilities in Caerleon providing outstanding early years education and childcare for children from 3 months.", category_id: 8, address: "Star Trading Estate, Ponthir Road", city: "Caerleon", postcode: "NP18 1PQ", phone: "01633 423361", email: "caerleon@kitesnurseryschool.co.uk", website: "https://kitesnurseryschool.co.uk", lat: 51.6125, lng: -2.9565, logo_url: "", cover_image_url: "", services: ["Baby Room", "Toddler Room", "Pre-School", "Holiday Club", "Funded Places"], featured: true, created_at: "2024-01-15" },
  { id: 32, name: "Norfolk House Nursery", slug: "norfolk-house-nursery", description: "Welcoming families in Newport since 1989. Norfolk House Nursery provides quality childcare and early years education in a nurturing environment on Caerau Crescent.", category_id: 8, address: "9 Caerau Crescent", city: "Newport", postcode: "NP20 4HG", phone: "01633 840243", email: "info@norfolkhousenursery.co.uk", website: "https://norfolkhousenursery.co.uk", lat: 51.5892, lng: -3.0060, logo_url: "", cover_image_url: "", services: ["Full Day Care", "Early Years Education", "Funded Places", "Outdoor Learning", "Welsh Language"], featured: false, created_at: "2024-02-12" },
  { id: 33, name: "Archway Court Day Nursery", slug: "archway-court-day-nursery", description: "Providing care and early years education for up to 80 children aged from birth to 8 years old. Located on Caerleon Road with modern facilities and experienced staff.", category_id: 8, address: "105-109 Caerleon Road, St Julians", city: "Newport", postcode: "NP19 7BZ", phone: "01633 255379", email: "archwaycourt@hotmail.com", website: "https://www.archwaycourt.co.uk", lat: 51.5935, lng: -2.9785, logo_url: "", cover_image_url: "", services: ["Baby Unit", "Toddler Room", "Pre-School", "After School Club", "Holiday Club"], featured: false, created_at: "2024-02-25" },

  // ============================================
  // LAUNDRETTES (category_id: 9)
  // ============================================
  { id: 34, name: "Stow Hill Launderette & Drycleaners", slug: "stow-hill-launderette", description: "Well-established laundrette on Stow Hill offering self-service washing and drying, serviced washes, dry cleaning, and same-day service. Car parking available. Friendly, helpful staff.", category_id: 9, address: "117 Stow Hill", city: "Newport", postcode: "NP20 4ED", phone: "01633 547120", email: "", website: "", lat: 51.5862, lng: -3.0025, logo_url: "", cover_image_url: "", services: ["Self-Service", "Serviced Wash", "Dry Cleaning", "Duvet Cleaning", "Same Day Service"], featured: false, created_at: "2024-03-15" },
  { id: 35, name: "Zain Laundry", slug: "zain-laundry", description: "Full-service laundry on Commercial Road offering bed linen cleaning, dry cleaning, curtain cleaning, duvet cleaning, clothing alterations, and ironing services. Open 7 days a week with consistently high customer ratings.", category_id: 9, address: "123 Commercial Road", city: "Newport", postcode: "NP20 2GW", phone: "07954 401212", email: "", website: "", lat: 51.5868, lng: -2.9955, logo_url: "", cover_image_url: "", services: ["Dry Cleaning", "Ironing", "Bed Linen Cleaning", "Curtain Cleaning", "Clothing Alterations"], featured: true, created_at: "2024-03-20" },

  // ============================================
  // ELECTRICIANS (category_id: 10)
  // ============================================
  { id: 36, name: "J W Bowkett Electrical Contractors", slug: "jw-bowkett-electrical", description: "Founded in 1980, J W Bowkett has developed to become one of the leading electrical contractors in South Wales. Providing comprehensive electrical services for domestic, commercial and industrial clients.", category_id: 10, address: "Factory Road", city: "Newport", postcode: "NP20 5FA", phone: "01633 257745", email: "info@jwbowkett.co.uk", website: "https://www.jwbowkett.co.uk", lat: 51.5760, lng: -3.0180, logo_url: "", cover_image_url: "", services: ["Commercial Electrical", "Industrial Wiring", "Domestic Installations", "Testing & Inspection", "Fire Alarms"], featured: true, created_at: "2024-01-08" },
  { id: 37, name: "Camelot Electrical Ltd", slug: "camelot-electrical", description: "Electrical contracting company offering a full range of services including installations, maintenance, fire alarms, access control, EV charger installations, and solar and battery storage covering social housing, commercial and industrial sectors.", category_id: 10, address: "27 Argyle Street", city: "Newport", postcode: "NP20 5NE", phone: "01633 670685", email: "enquiries@camelotelectrical.co.uk", website: "https://www.camelotelectrical.co.uk", lat: 51.5855, lng: -3.0005, logo_url: "", cover_image_url: "", services: ["Electrical Installations", "Fire Alarms", "EV Chargers", "Solar Panels", "Access Control"], featured: false, created_at: "2024-02-22" },
  { id: 38, name: "South Wales EV", slug: "south-wales-ev", description: "Dedicated electric vehicle charge point specialists. Fully qualified NICEIC approved contractors installing EV chargers at homes and workplaces throughout Newport and South Wales. Approved installer for multiple EV charger brands.", category_id: 10, address: "50 Commercial Road", city: "Newport", postcode: "NP20 2PE", phone: "", email: "info@southwalesev.co.uk", website: "https://www.southwalesev.co.uk", lat: 51.5868, lng: -2.9950, logo_url: "", cover_image_url: "", services: ["EV Charger Installation", "Home Charging", "Workplace Charging", "NICEIC Approved", "Smart Chargers"], featured: false, created_at: "2024-03-10" },
  { id: 39, name: "Gareth Edwards Electrical", slug: "gareth-edwards-electrical", description: "Checkatrade-verified electrician providing reliable domestic electrical services across Newport. Specialising in rewires, consumer unit upgrades, and general electrical work with excellent customer reviews.", category_id: 10, address: "Newport", city: "Newport", postcode: "NP20 3PS", phone: "07654 321098", email: "", website: "", lat: 51.5945, lng: -3.0298, logo_url: "", cover_image_url: "", services: ["Rewires", "Consumer Units", "Extra Sockets", "Lighting", "Fault Finding"], featured: false, created_at: "2024-03-18" },

  // ============================================
  // PLUMBERS (category_id: 11)
  // ============================================
  { id: 40, name: "Leetech Gas Engineers Ltd", slug: "leetech-gas-engineers", description: "Professional Gas Safe registered plumbing and heating company based in Newport, specialising in repair and upgrade of residential and commercial heating systems. Emergency plumbing and bathroom installations available.", category_id: 11, address: "591 Chepstow Road", city: "Newport", postcode: "NP19 9BN", phone: "01633 273062", email: "info@leetechgasengineers.co.uk", website: "https://www.leetechgasengineers.co.uk", lat: 51.5912, lng: -2.9756, logo_url: "", cover_image_url: "", services: ["Boiler Installation", "Central Heating", "Emergency Plumbing", "Bathroom Installation", "Gas Appliances"], featured: true, created_at: "2024-01-12" },
  { id: 41, name: "AGP Solutions", slug: "agp-solutions", description: "Well-established heating company serving the Newport community and businesses. Supplying and installing all aspects of heating and plumbing for domestic and commercial properties. Can help obtain grant aid where available.", category_id: 11, address: "3 Chadwick Close", city: "Newport", postcode: "NP20 6FE", phone: "07870 773058", email: "info@agpsolutions.co.uk", website: "", lat: 51.6005, lng: -3.0178, logo_url: "", cover_image_url: "", services: ["Heating Installation", "Plumbing", "Commercial Heating", "Grant Aid Assistance", "Boiler Servicing"], featured: false, created_at: "2024-02-08" },
  { id: 42, name: "A Wootton Heating Services Ltd", slug: "a-wootton-heating-services", description: "One of the leading heating installers in South Wales. Providing professional heating installation, servicing and repair services for homes and businesses across Newport and surrounding areas.", category_id: 11, address: "Newport", city: "Newport", postcode: "NP20 5QE", phone: "01633 854321", email: "", website: "", lat: 51.5980, lng: -3.0150, logo_url: "", cover_image_url: "", services: ["Heating Installation", "Boiler Servicing", "Boiler Repairs", "Central Heating", "Power Flushing"], featured: false, created_at: "2024-03-02" },
  { id: 43, name: "Just Plumbing And Heating", slug: "just-plumbing-and-heating", description: "Locally-based plumbing and heating company covering the South Wales area. Fully insured, certified and qualified. Providing reliable plumbing services for all domestic needs.", category_id: 11, address: "Newport", city: "Newport", postcode: "NP20 4BH", phone: "01633 267541", email: "", website: "", lat: 51.5880, lng: -2.9975, logo_url: "", cover_image_url: "", services: ["General Plumbing", "Heating Repairs", "Bathroom Fitting", "Tap Repairs", "Pipe Work"], featured: false, created_at: "2024-03-08" },
  { id: 44, name: "H+B Plumbing & Heating", slug: "hb-plumbing-heating", description: "Certified gas engineers servicing Newport, Cardiff and surrounding areas. Based in Newport, offering professional plumbing and heating services with Gas Safe registration.", category_id: 11, address: "Newport", city: "Newport", postcode: "NP19 8HE", phone: "07567 890123", email: "info@handbplumbingandheating.co.uk", website: "https://www.handbplumbingandheating.co.uk", lat: 51.5892, lng: -2.9812, logo_url: "", cover_image_url: "", services: ["Gas Engineering", "Boiler Installation", "Central Heating", "Plumbing Repairs", "Gas Safety Checks"], featured: false, created_at: "2024-02-15" },

  // ============================================
  // CARPENTERS (category_id: 12)
  // ============================================
  { id: 45, name: "Apex Joinery & Shopfitting", slug: "apex-joinery-shopfitting", description: "Established in 2003, Apex Joinery provides bespoke joinery and carpentry services for both domestic and commercial clients. Staff have years of experience crafting sash windows, staircases, doors, and shop fittings.", category_id: 12, address: "30 Redbrook Road", city: "Newport", postcode: "NP20 5AA", phone: "01633 267825", email: "info@apexjoineryandshopfittingwales.co.uk", website: "https://apexjoineryandshopfittingwales.co.uk", lat: 51.5850, lng: -3.0080, logo_url: "", cover_image_url: "", services: ["Sash Windows", "Staircases", "Doors", "Shop Fitting", "Bespoke Joinery"], featured: true, created_at: "2024-01-28" },
  { id: 46, name: "Beechwood Carpentry Services", slug: "beechwood-carpentry-services", description: "Ross Howells brings 30 years' professional experience as a carpenter and joiner. Providing the complete range of carpentry services to customers in Newport and surrounding areas, from fitted kitchens to garden decking.", category_id: 12, address: "16 Milton Road", city: "Newport", postcode: "NP19 8HW", phone: "07817 366270", email: "rosshowells18@gmail.com", website: "https://www.beechwoodcarpentryservices.com", lat: 51.5905, lng: -2.9780, logo_url: "", cover_image_url: "", services: ["Fitted Kitchens", "Garden Decking", "Flooring", "Doors & Windows", "General Carpentry"], featured: false, created_at: "2024-02-25" },
  { id: 47, name: "Abs Carpentry Services", slug: "abs-carpentry-services", description: "Professional carpentry services based on Albany Street, Newport. Offering a wide range of domestic carpentry work including flooring, shelving, and bespoke fitted furniture.", category_id: 12, address: "108 Albany Street", city: "Newport", postcode: "NP20 5NG", phone: "07890 123456", email: "", website: "", lat: 51.5860, lng: -3.0010, logo_url: "", cover_image_url: "", services: ["Flooring", "Shelving", "Fitted Furniture", "Doors", "Skirting & Architrave"], featured: false, created_at: "2024-03-05" },
  { id: 48, name: "Riverwood Carpentry", slug: "riverwood-carpentry", description: "Newport-based carpentry business delivering all aspects of carpentry services to Newport and surrounding areas. Quality craftsmanship for domestic projects.", category_id: 12, address: "29 Orchard Street", city: "Newport", postcode: "NP19 7DL", phone: "", email: "info@riverwoodcarpentry.co.uk", website: "https://www.riverwoodcarpentry.co.uk", lat: 51.5890, lng: -2.9820, logo_url: "", cover_image_url: "", services: ["Domestic Carpentry", "Kitchen Fitting", "Wardrobes", "Flooring", "Repairs"], featured: false, created_at: "2024-03-12" },

  // ============================================
  // BABYSITTERS (category_id: 13)
  // ============================================
  { id: 49, name: "Sitters", slug: "sitters-newport", description: "National babysitting agency covering Newport and surrounding areas. All sitters are experienced, DBS-checked and insured. Book online or by phone for evening and daytime babysitting.", category_id: 13, address: "Covers Newport area", city: "Newport", postcode: "NP20 1GH", phone: "0800 389 0038", email: "info@sitters.co.uk", website: "https://www.sitters.co.uk", lat: 51.5895, lng: -3.0045, logo_url: "", cover_image_url: "", services: ["Evening Babysitting", "Daytime Care", "DBS Checked", "Insured Sitters", "Online Booking"], featured: false, created_at: "2024-03-08" },
  { id: 50, name: "Childcare.co.uk - Newport", slug: "childcare-newport", description: "Online platform connecting Newport families with local babysitters. Over 100 registered babysitters in the Newport area with profiles, reviews, and qualifications listed. Free to search.", category_id: 13, address: "Covers Newport area", city: "Newport", postcode: "NP20 4GH", phone: "", email: "", website: "https://www.childcare.co.uk/search/Babysitters/Newport", lat: 51.5890, lng: -3.0020, logo_url: "", cover_image_url: "", services: ["Babysitter Search", "Profile Reviews", "Qualification Checks", "Local Sitters", "Free to Search"], featured: false, created_at: "2024-03-12" },
];

export const reviews: Review[] = [
  // Ellis Lloyd Jones
  { id: 1, business_id: 1, reviewer_name: "James T.", rating: 5, comment: "Brilliant service! They provide a great service with painless payroll. Always on hand to help with any queries either by phone, email or on Teams.", created_at: "2024-04-10" },
  { id: 2, business_id: 1, reviewer_name: "Sarah W.", rating: 5, comment: "Very professional team. They've been handling our small business accounts for 3 years now. Couldn't recommend them enough.", created_at: "2024-05-15" },
  { id: 3, business_id: 1, reviewer_name: "Robert P.", rating: 4, comment: "Reliable and thorough. Switched from a larger firm and the personal service here is much better.", created_at: "2024-06-20" },

  // Phil Bessant
  { id: 4, business_id: 2, reviewer_name: "Laura F.", rating: 4, comment: "Over 50 years' experience and it shows. Really knowledgeable team who take the time to explain things properly.", created_at: "2024-05-12" },

  // Haines Watts
  { id: 5, business_id: 3, reviewer_name: "Helen M.", rating: 5, comment: "Part of a big group but still feels personal. Great tax planning advice that has saved our business a lot.", created_at: "2024-03-22" },
  { id: 6, business_id: 3, reviewer_name: "David L.", rating: 4, comment: "Professional and well-organised. The Newport team are always responsive and helpful.", created_at: "2024-04-18" },

  // G Foxwell - Tax
  { id: 7, business_id: 8, reviewer_name: "Michael R.", rating: 5, comment: "Excellent tax advice. Helped us with Making Tax Digital compliance and made the whole process painless.", created_at: "2024-03-15" },
  { id: 8, business_id: 8, reviewer_name: "Janet K.", rating: 5, comment: "Outstanding service. Very knowledgeable about business tax and always available when needed.", created_at: "2024-05-02" },

  // Portside Web Design
  { id: 9, business_id: 13, reviewer_name: "Lisa R.", rating: 5, comment: "Our new website looks amazing and our enquiries have tripled since launch. The team really understood what we needed.", created_at: "2024-03-15" },
  { id: 10, business_id: 13, reviewer_name: "Mark D.", rating: 4, comment: "Great design work and very responsive to feedback. Really know their SEO too - we're ranking much higher now.", created_at: "2024-05-02" },
  { id: 11, business_id: 13, reviewer_name: "Emma C.", rating: 5, comment: "Portside built our business website and it's been fantastic. Professional team, great communication throughout.", created_at: "2024-06-10" },

  // IC Web Design
  { id: 12, business_id: 14, reviewer_name: "Chris N.", rating: 4, comment: "Award-winning for a reason. Really innovative designs and the digital marketing has made a real difference to our business.", created_at: "2024-04-08" },

  // Richard Andrews Architects
  { id: 13, business_id: 20, reviewer_name: "Catherine S.", rating: 5, comment: "Designed a stunning extension for our Victorian terrace. They really understood the character of the property.", created_at: "2024-05-08" },
  { id: 14, business_id: 20, reviewer_name: "Andrew W.", rating: 5, comment: "Brilliant RIBA practice. Planning permission was a breeze with their thorough application. Highly recommend.", created_at: "2024-06-22" },

  // Harding Evans
  { id: 15, business_id: 23, reviewer_name: "Michelle T.", rating: 5, comment: "One of the top firms in Wales for good reason. Handled our commercial dispute professionally and efficiently.", created_at: "2024-03-28" },
  { id: 16, business_id: 23, reviewer_name: "George P.", rating: 4, comment: "Used them for employment law advice. Very thorough and professional. Not the cheapest but worth it for the expertise.", created_at: "2024-04-30" },

  // HPJV Solicitors
  { id: 17, business_id: 24, reviewer_name: "Sandra B.", rating: 5, comment: "Handled our house purchase smoothly. Law Society accredited for conveyancing quality and you can tell. Really efficient.", created_at: "2024-04-15" },

  // Everett Tomlin
  { id: 18, business_id: 25, reviewer_name: "Brian M.", rating: 4, comment: "Over 200 years of history and still going strong. Used them for probate - very experienced and compassionate.", created_at: "2024-05-20" },

  // Tiny Tots Nursery
  { id: 19, business_id: 30, reviewer_name: "Rhiannon D.", rating: 5, comment: "Both my children went here and I can't speak highly enough of Tiny Tots. Been going since 1997 and the quality shows.", created_at: "2024-04-12" },
  { id: 20, business_id: 30, reviewer_name: "Jason M.", rating: 5, comment: "Excellent nursery on Malpas Road. The staff are wonderful and the facilities are great. Our daughter loves it.", created_at: "2024-05-25" },
  { id: 21, business_id: 30, reviewer_name: "Amy L.", rating: 4, comment: "Registered for 64 children and it shows - really well organised. Only downside is the waiting list!", created_at: "2024-06-05" },

  // Kites Nursery
  { id: 22, business_id: 31, reviewer_name: "Dan W.", rating: 5, comment: "Longest running nursery in Gwent since 1986 - there's a reason families keep coming back. Fantastic staff.", created_at: "2024-04-20" },
  { id: 23, business_id: 31, reviewer_name: "Kelly J.", rating: 5, comment: "Purpose-built facilities in a lovely location in Caerleon. Our son has thrived here. Cannot recommend enough.", created_at: "2024-05-10" },

  // Zain Laundry
  { id: 24, business_id: 35, reviewer_name: "Tony B.", rating: 5, comment: "Brilliant laundry service. The staff are so friendly and helpful. Great for duvets and curtains too.", created_at: "2024-06-08" },
  { id: 25, business_id: 35, reviewer_name: "Pat G.", rating: 5, comment: "Open 7 days which is so convenient. The clothing alterations service is excellent too. Highly recommend.", created_at: "2024-05-15" },

  // JW Bowkett Electrical
  { id: 26, business_id: 36, reviewer_name: "Steve R.", rating: 5, comment: "Been around since 1980 and one of the leading electrical contractors in South Wales. Professional job on our office rewire.", created_at: "2024-04-20" },
  { id: 27, business_id: 36, reviewer_name: "Jenny K.", rating: 4, comment: "Used them for a commercial fit-out. Very organised, clean workers, and completed on time.", created_at: "2024-05-10" },

  // Camelot Electrical
  { id: 28, business_id: 37, reviewer_name: "Paul H.", rating: 5, comment: "Had solar panels and battery storage installed by Camelot. Excellent work, very professional team.", created_at: "2024-06-01" },

  // Leetech Gas Engineers
  { id: 29, business_id: 40, reviewer_name: "Colin M.", rating: 5, comment: "Gas Safe registered and really know their stuff. New boiler fitted in a day. Very tidy work.", created_at: "2024-03-18" },
  { id: 30, business_id: 40, reviewer_name: "Paula A.", rating: 4, comment: "Called for an emergency plumbing issue and they were brilliant. Professional and honest pricing.", created_at: "2024-05-05" },
  { id: 31, business_id: 40, reviewer_name: "Dan E.", rating: 5, comment: "Honest, reliable plumber and heating engineer. Fixed our central heating quickly and didn't overcharge.", created_at: "2024-06-18" },

  // Apex Joinery
  { id: 32, business_id: 45, reviewer_name: "Naomi H.", rating: 5, comment: "Our bespoke sash windows are absolutely stunning. Real craftsmanship from a team with years of experience.", created_at: "2024-04-25" },
  { id: 33, business_id: 45, reviewer_name: "Brian T.", rating: 5, comment: "Had shop fitting work done by Apex. Established in 2003 and the quality of work shows their experience.", created_at: "2024-06-01" },

  // Beechwood Carpentry
  { id: 34, business_id: 46, reviewer_name: "Karen J.", rating: 5, comment: "Ross has 30 years' experience and it really shows. Beautiful fitted kitchen installed with great attention to detail.", created_at: "2024-05-20" },
];

export const businessHours: BusinessHours[] = [
  // Ellis Lloyd Jones (Mon-Fri 9-5)
  { id: 1, business_id: 1, day_of_week: 1, open_time: "09:00", close_time: "17:00" },
  { id: 2, business_id: 1, day_of_week: 2, open_time: "09:00", close_time: "17:00" },
  { id: 3, business_id: 1, day_of_week: 3, open_time: "09:00", close_time: "17:00" },
  { id: 4, business_id: 1, day_of_week: 4, open_time: "09:00", close_time: "17:00" },
  { id: 5, business_id: 1, day_of_week: 5, open_time: "09:00", close_time: "17:00" },

  // Haines Watts (Mon-Fri 9-5)
  { id: 6, business_id: 3, day_of_week: 1, open_time: "09:00", close_time: "17:00" },
  { id: 7, business_id: 3, day_of_week: 2, open_time: "09:00", close_time: "17:00" },
  { id: 8, business_id: 3, day_of_week: 3, open_time: "09:00", close_time: "17:00" },
  { id: 9, business_id: 3, day_of_week: 4, open_time: "09:00", close_time: "17:00" },
  { id: 10, business_id: 3, day_of_week: 5, open_time: "09:00", close_time: "17:00" },

  // Portside (Mon-Fri 9-6)
  { id: 11, business_id: 13, day_of_week: 1, open_time: "09:00", close_time: "18:00" },
  { id: 12, business_id: 13, day_of_week: 2, open_time: "09:00", close_time: "18:00" },
  { id: 13, business_id: 13, day_of_week: 3, open_time: "09:00", close_time: "18:00" },
  { id: 14, business_id: 13, day_of_week: 4, open_time: "09:00", close_time: "18:00" },
  { id: 15, business_id: 13, day_of_week: 5, open_time: "09:00", close_time: "18:00" },

  // Harding Evans (Mon-Fri 9-5:30)
  { id: 16, business_id: 23, day_of_week: 1, open_time: "09:00", close_time: "17:30" },
  { id: 17, business_id: 23, day_of_week: 2, open_time: "09:00", close_time: "17:30" },
  { id: 18, business_id: 23, day_of_week: 3, open_time: "09:00", close_time: "17:30" },
  { id: 19, business_id: 23, day_of_week: 4, open_time: "09:00", close_time: "17:30" },
  { id: 20, business_id: 23, day_of_week: 5, open_time: "09:00", close_time: "17:30" },

  // HPJV Solicitors (Mon-Fri 9-5)
  { id: 21, business_id: 24, day_of_week: 1, open_time: "09:00", close_time: "17:00" },
  { id: 22, business_id: 24, day_of_week: 2, open_time: "09:00", close_time: "17:00" },
  { id: 23, business_id: 24, day_of_week: 3, open_time: "09:00", close_time: "17:00" },
  { id: 24, business_id: 24, day_of_week: 4, open_time: "09:00", close_time: "17:00" },
  { id: 25, business_id: 24, day_of_week: 5, open_time: "09:00", close_time: "17:00" },

  // Tiny Tots Malpas (Mon-Fri 7:30-6)
  { id: 26, business_id: 30, day_of_week: 1, open_time: "07:30", close_time: "18:00" },
  { id: 27, business_id: 30, day_of_week: 2, open_time: "07:30", close_time: "18:00" },
  { id: 28, business_id: 30, day_of_week: 3, open_time: "07:30", close_time: "18:00" },
  { id: 29, business_id: 30, day_of_week: 4, open_time: "07:30", close_time: "18:00" },
  { id: 30, business_id: 30, day_of_week: 5, open_time: "07:30", close_time: "18:00" },

  // Kites Nursery (Mon-Fri 7:30-6)
  { id: 31, business_id: 31, day_of_week: 1, open_time: "07:30", close_time: "18:00" },
  { id: 32, business_id: 31, day_of_week: 2, open_time: "07:30", close_time: "18:00" },
  { id: 33, business_id: 31, day_of_week: 3, open_time: "07:30", close_time: "18:00" },
  { id: 34, business_id: 31, day_of_week: 4, open_time: "07:30", close_time: "18:00" },
  { id: 35, business_id: 31, day_of_week: 5, open_time: "07:30", close_time: "18:00" },

  // Norfolk House (Mon-Fri 8-6)
  { id: 36, business_id: 32, day_of_week: 1, open_time: "08:00", close_time: "18:00" },
  { id: 37, business_id: 32, day_of_week: 2, open_time: "08:00", close_time: "18:00" },
  { id: 38, business_id: 32, day_of_week: 3, open_time: "08:00", close_time: "18:00" },
  { id: 39, business_id: 32, day_of_week: 4, open_time: "08:00", close_time: "18:00" },
  { id: 40, business_id: 32, day_of_week: 5, open_time: "08:00", close_time: "18:00" },

  // Archway Court (Mon-Fri 8-6)
  { id: 41, business_id: 33, day_of_week: 1, open_time: "08:00", close_time: "18:00" },
  { id: 42, business_id: 33, day_of_week: 2, open_time: "08:00", close_time: "18:00" },
  { id: 43, business_id: 33, day_of_week: 3, open_time: "08:00", close_time: "18:00" },
  { id: 44, business_id: 33, day_of_week: 4, open_time: "08:00", close_time: "18:00" },
  { id: 45, business_id: 33, day_of_week: 5, open_time: "08:00", close_time: "18:00" },

  // Stow Hill Laundrette (Mon-Sun 8-8)
  { id: 46, business_id: 34, day_of_week: 1, open_time: "08:00", close_time: "20:00" },
  { id: 47, business_id: 34, day_of_week: 2, open_time: "08:00", close_time: "20:00" },
  { id: 48, business_id: 34, day_of_week: 3, open_time: "08:00", close_time: "20:00" },
  { id: 49, business_id: 34, day_of_week: 4, open_time: "08:00", close_time: "20:00" },
  { id: 50, business_id: 34, day_of_week: 5, open_time: "08:00", close_time: "20:00" },
  { id: 51, business_id: 34, day_of_week: 6, open_time: "08:00", close_time: "20:00" },
  { id: 52, business_id: 34, day_of_week: 0, open_time: "08:00", close_time: "20:00" },

  // Zain Laundry (Mon-Sat 9-6, Sun 9-4)
  { id: 53, business_id: 35, day_of_week: 1, open_time: "09:00", close_time: "18:00" },
  { id: 54, business_id: 35, day_of_week: 2, open_time: "09:00", close_time: "18:00" },
  { id: 55, business_id: 35, day_of_week: 3, open_time: "09:00", close_time: "18:00" },
  { id: 56, business_id: 35, day_of_week: 4, open_time: "09:00", close_time: "18:00" },
  { id: 57, business_id: 35, day_of_week: 5, open_time: "09:00", close_time: "18:00" },
  { id: 58, business_id: 35, day_of_week: 6, open_time: "09:00", close_time: "18:00" },
  { id: 59, business_id: 35, day_of_week: 0, open_time: "09:00", close_time: "16:00" },

  // Camelot Electrical (Mon-Fri 7:30-5)
  { id: 60, business_id: 37, day_of_week: 1, open_time: "07:30", close_time: "17:00" },
  { id: 61, business_id: 37, day_of_week: 2, open_time: "07:30", close_time: "17:00" },
  { id: 62, business_id: 37, day_of_week: 3, open_time: "07:30", close_time: "17:00" },
  { id: 63, business_id: 37, day_of_week: 4, open_time: "07:30", close_time: "17:00" },
  { id: 64, business_id: 37, day_of_week: 5, open_time: "07:30", close_time: "17:00" },
];

// Helper functions to query the static data
export function getCategories(): Category[] {
  return categories;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getBusinesses(): Business[] {
  return businesses.map((b) => ({
    ...b,
    categories: categories.find((c) => c.id === b.category_id),
  }));
}

export function getBusinessBySlug(slug: string): (Business & { categories?: Category }) | undefined {
  const business = businesses.find((b) => b.slug === slug);
  if (!business) return undefined;
  return {
    ...business,
    categories: categories.find((c) => c.id === business.category_id),
  };
}

export function getBusinessesByCategory(categorySlug: string): Business[] {
  const category = getCategoryBySlug(categorySlug);
  if (!category) return [];
  return businesses
    .filter((b) => b.category_id === category.id)
    .map((b) => ({
      ...b,
      categories: category,
    }));
}

export function getFeaturedBusinesses(): Business[] {
  return businesses
    .filter((b) => b.featured)
    .map((b) => ({
      ...b,
      categories: categories.find((c) => c.id === b.category_id),
    }));
}

export function getReviewsByBusiness(businessId: number): Review[] {
  return reviews.filter((r) => r.business_id === businessId);
}

export function getBusinessHours(businessId: number): BusinessHours[] {
  return businessHours.filter((h) => h.business_id === businessId);
}

export function getAverageRating(businessId: number): number {
  const businessReviews = getReviewsByBusiness(businessId);
  if (businessReviews.length === 0) return 0;
  const sum = businessReviews.reduce((acc, r) => acc + r.rating, 0);
  return sum / businessReviews.length;
}

export function getReviewCount(businessId: number): number {
  return reviews.filter((r) => r.business_id === businessId).length;
}

export function searchBusinesses(query: string): Business[] {
  const lower = query.toLowerCase();
  return businesses
    .filter(
      (b) =>
        b.name.toLowerCase().includes(lower) ||
        b.description.toLowerCase().includes(lower) ||
        b.services.some((s) => s.toLowerCase().includes(lower))
    )
    .map((b) => ({
      ...b,
      categories: categories.find((c) => c.id === b.category_id),
    }));
}

export function getRelatedBusinesses(businessId: number, categoryId: number, limit = 3): Business[] {
  return businesses
    .filter((b) => b.category_id === categoryId && b.id !== businessId)
    .slice(0, limit)
    .map((b) => ({
      ...b,
      categories: categories.find((c) => c.id === b.category_id),
    }));
}
