/* Namma Concrete app — public screens (Home, Grades, My requests, Help).
 * Customers order without logging in: every request opens WhatsApp to the
 * call centre with a pre-filled message, exactly like the website. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var GRADES = ["M5", "M10", "M15", "M20", "M25", "M30", "M35", "M40"];
  var POPULAR = ["M20", "M25", "M30", "M15"];
  var cfg = NC.cfg || {};
  var WA_NUMBER = String(cfg.WHATSAPP_NUMBER || cfg.CALL_NUMBER || "+919844872892").replace(/\D/g, "");
  var RMC = [{"t": ["Precision & Quality", "ನಿಖರತೆ ಮತ್ತು ಗುಣಮಟ್ಟ"], "rmc": ["Fully automated computerized batching plant controls precise water-cement ratio and aggregate grading (IS 456 compliant).", "ಸಂಪೂರ್ಣ ಸ್ವಯಂಚಾಲಿತ ಗಣಕೀಕೃತ ಬ್ಯಾಚಿಂಗ್ ಪ್ಲಾಂಟ್ ನಿಖರವಾದ ನೀರು-ಸಿಮೆಂಟ್ ಅನುಪಾತ ಮತ್ತು ಒಟ್ಟು ಶ್ರೇಣಿಯನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ (IS 456 ಅನುಸರಣೆ)."], "conv": ["Manual volumetric mixing on-site leads to high strength variation, improper ratios, and human error.", "ಹಸ್ತಚಾಲಿತ ವಾಲ್ಯೂಮೆಟ್ರಿಕ್ ಮಿಕ್ಸಿಂಗ್ ಆನ್-ಸೈಟ್ ಹೆಚ್ಚಿನ ಸಾಮರ್ಥ್ಯದ ವ್ಯತ್ಯಾಸ, ಅನುಚಿತ ಅನುಪಾತಗಳು ಮತ್ತು ಮಾನವ ದೋಷವನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ."]}, {"t": ["Speed & Pour Efficiency", "ವೇಗ ಮತ್ತು ಸುರಿಯುವ ದಕ್ಷತೆ"], "rmc": ["Delivered ready-to-pour by transit mixers. Continuous pouring cuts slab completion time by more than 50%.", "ತಕ್ಷಣವೇ ಸುರಿಯಲು ಸಿದ್ಧವಾಗಿರುವ ಟ್ರಾನ್ಸಿಟ್ ಮಿಕ್ಸರ್‌ಗಳಿಂದ ವಿತರಿಸಲಾಗಿದೆ. ನಿರಂತರ ಸುರಿಯುವಿಕೆಯೊಂದಿಗೆ ಸ್ಲ್ಯಾಬ್ ಪೂರ್ಣಗೊಳಿಸುವ ಸಮಯವನ್ನು 50% ಕ್ಕಿಂತ ಹೆಚ್ಚು ಕಡಿತಗೊಳಿಸುತ್ತದೆ."], "conv": ["Slow manual batching extends pour duration, risking cold joints, weak spots, and project delays.", "ನಿಧಾನಗತಿಯ ಹಸ್ತಚಾಲಿತ ಬ್ಯಾಚಿಂಗ್ ಸುರಿಯುವ ಅವಧಿಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ, ಶೀತ ಕೀಲುಗಳು, ದುರ್ಬಲ ತಾಣಗಳು ಮತ್ತು ಯೋಜನೆಯ ವಿಳಂಬಗಳನ್ನು ಅಪಾಯಕ್ಕೆ ತರುತ್ತದೆ."]}, {"t": ["Durability & Compressive Strength", "ಬಾಳಿಕೆ ಮತ್ತು ಸಂಕೋಚನ ಸಾಮರ್ಥ್ಯ"], "rmc": ["Guaranteed cube strength verified through lab testing, optimal compaction, and long structural durability.", "ಪ್ರಯೋಗಾಲಯದ ಪರೀಕ್ಷೆಗಳ ಮೂಲಕ ಖಚಿತಪಡಿಸಲಾದ ನಿಗದಿತ ಕ್ಯೂಬ್ ಸಾಮರ್ಥ್ಯ, ಅತ್ಯುತ್ತಮ ಸಂಕೋಚನ ಮತ್ತು ದೀರ್ಘ ರಚನಾತ್ಮಕ ಬಾಳಿಕೆ."], "conv": ["High moisture variation causes segregation, honeycomb formation, micro-cracks, and reduced durability.", "ತೇವಾಂಶದಲ್ಲಿನ ಹೆಚ್ಚಿನ ವ್ಯತ್ಯಾಸವು ಘಟಕಗಳ ಪ್ರತ್ಯೇಕತೆ (segregation), ಜೇನುಗೂಡಿನಂತಹ ರಚನೆ (honeycomb formation), ಸೂಕ್ಷ್ಮ ಬಿರುಕುಗಳು ಮತ್ತು ಬಾಳಿಕೆ ಕಡಿಮೆಯಾಗಲು ಕಾರಣವಾಗುತ್ತದೆ."]}, {"t": ["Site Space & Cleanliness", "ಸ್ಥಳಾವಕಾಶ ಮತ್ತು ಸ್ವಚ್ಛತೆ"], "rmc": ["No need to stockpile raw materials at the construction site. Keeps your site clean, spacious, and dust-free.", "ನಿರ್ಮಾಣ ಸ್ಥಳದಲ್ಲಿ ಕಚ್ಚಾ ವಸ್ತುಗಳನ್ನು ಸಂಗ್ರಹಿಸುವ ಅಗತ್ಯವಿರುವುದಿಲ್ಲ. ಇದು ನಿಮ್ಮ ನಿರ್ಮಾಣ ಸ್ಥಳವನ್ನು ಸ್ವಚ್ಛವಾಗಿ, ವಿಶಾಲವಾಗಿ ಮತ್ತು ಧೂಳು-ಮುಕ್ತವಾಗಿರಿಸುತ್ತದೆ."], "conv": ["Large stockpiles of sand, aggregate, and cement bags must be stored on-site, obstructing site access and causing dust pollution.", "ಮರಳು, ಜಲ್ಲಿ ಮತ್ತು ಸಿಮೆಂಟ್ ಚೀಲಗಳ ದೊಡ್ಡ ರಾಶಿಗಳನ್ನು ಸಂಗ್ರಹಿಸಿ ಇರಿಸಬೇಕಾಗುತ್ತದೆ; ಇವು ನಿರ್ಮಾಣ ಸ್ಥಳಕ್ಕೆ ಪ್ರವೇಶಕ್ಕೆ ಅಡ್ಡಿಯುಂಟುಮಾಡುವುದಲ್ಲದೆ, ಧೂಳಿನ ಮಾಲಿನ್ಯಕ್ಕೂ ಕಾರಣವಾಗುತ್ತವೆ."]}, {"t": ["Labor Efficiency & Safety", "ಕಾರ್ಮಿಕ ದಕ್ಷತೆ ಮತ್ತು ಸುರಕ್ಷತೆ"], "rmc": ["Minimal labor required on pour day. Transit mixers and concrete pumps handle heavy discharge with maximum safety.", "ಸುರಿಯುವ ದಿನದಂದು ಕನಿಷ್ಠ ಕಾರ್ಮಿಕರ ಅಗತ್ಯವಿದೆ. ಸಾಗಣೆ ಮಿಕ್ಸರ್‌ಗಳು ಮತ್ತು ಕಾಂಕ್ರೀಟ್ ಪಂಪ್‌ಗಳು ಗರಿಷ್ಠ ಸುರಕ್ಷತೆಯೊಂದಿಗೆ ಭಾರೀ ವಿಸರ್ಜನೆಯನ್ನು ನಿರ್ವಹಿಸುತ್ತವೆ."], "conv": ["Requires a large number of laborers for mixing and transporting, increasing labor cost, management burden, and safety risks.", "ಮಿಶ್ರಣ ಮಾಡಲು ಮತ್ತು ಸಾಗಿಸಲು ಹೆಚ್ಚಿನ ಸಂಖ್ಯೆಯ ಕೈಯಾಳುಗಳ ಅಗತ್ಯವಿರುತ್ತದೆ; ಇದು ಕಾರ್ಮಿಕ ವೆಚ್ಚ, ನಿರ್ವಹಣೆಯ ಹೊರೆ ಮತ್ತು ಸುರಕ್ಷತಾ ಅಪಾಯಗಳನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ."]}, {"t": ["Material Wastage & Cost Control", "ವಸ್ತು ವ್ಯರ್ಥ ಮತ್ತು ವೆಚ್ಚ ನಿಯಂತ್ರಣ"], "rmc": ["Order exactly the cubic meter (m³) quantity you need, with zero material wastage, accurate pricing, and lower overall costs.", "ವಸ್ತುಗಳ ವ್ಯರ್ಥವಿಲ್ಲದಂತೆ, ನಿಖರವಾದ ಬೆಲೆ ಹಾಗೂ ಕಡಿಮೆ ಒಟ್ಟಾರೆ ವೆಚ್ಚಗಳೊಂದಿಗೆ, ನಿಖರವಾಗಿ ಅಗತ್ಯವಿರುವ ಘನ ಮೀಟರ್ (m³) ಪ್ರಮಾಣವನ್ನು ಆರ್ಡರ್ ಮಾಡಿ."], "conv": ["10–15% material loss occurs due to spillage, rain damage, cement bags hardening, theft, and inaccurate on-site mixing.", "ಚೆಲ್ಲುವಿಕೆ, ಮಳೆಯಿಂದಾಗುವ ಹಾನಿ, ಸಿಮೆಂಟ್ ಚೀಲಗಳು ಗಟ್ಟಿಯಾಗುವುದು, ಕಳ್ಳತನ ಮತ್ತು ಸ್ಥಳದಲ್ಲಿನ ಮಿಶ್ರಣದಲ್ಲಿನ ನಿಖರತೆಯ ಕೊರತೆಯಿಂದಾಗಿ ಶೇ. 10–15 ರಷ್ಟು ಸಾಮಗ್ರಿ ನಷ್ಟವಾಗುತ್ತದೆ."]}, {"t": ["Environmental Impact", "ಪರಿಸರದ ಪರಿಣಾಮ"], "rmc": ["Eco-friendly plant operations with wet-dust collectors, controlled noise levels, and optimized water conservation.", "ಆರ್ದ್ರ-ಧೂಳು ಸಂಗ್ರಾಹಕಗಳು (wet-dust collectors), ನಿಯಂತ್ರಿತ ಶಬ್ದ ಮಟ್ಟಗಳು ಮತ್ತು ಅತ್ಯುತ್ತಮವಾಗಿಸಿದ ನೀರಿನ ಸಂರಕ್ಷಣೆಯೊಂದಿಗೆ ಪರಿಸರ ಸ್ನೇಹಿ ಘಟಕ ಕಾರ್ಯಾಚರಣೆಗಳು."], "conv": ["Airborne cement dust pollution at the worksite, high noise levels, and slurry runoff into nearby areas without proper management.", "ಕಾರ್ಯಸ್ಥಳದಲ್ಲಿ ಗಾಳಿಯಲ್ಲಿ ಹರಡುವ ಸಿಮೆಂಟ್ ಧೂಳಿನ ಮಾಲಿನ್ಯ, ತೀವ್ರ ಶಬ್ದದ ಮಟ್ಟ ಮತ್ತು ಸಮರ್ಪಕ ನಿರ್ವಹಣೆಯಿಲ್ಲದೆ ಹತ್ತಿರದ ಪ್ರದೇಶಗಳಿಗೆ ಹರಿದುಹೋಗುವ ಸ್ಲರಿ (ಸಿಮೆಂಟ್ ಮಿಶ್ರಿತ ದ್ರವ)."]}, {"t": ["Testing & Quality Certification", "ಪರೀಕ್ಷೆ ಮತ್ತು ಗುಣಮಟ್ಟ ಪ್ರಮಾಣೀಕರಣ"], "rmc": ["Computerized batch dockets, slump verification, and certified 7-day and 28-day cube test reports for structural compliance.", "ಕಂಪ್ಯೂಟರೀಕೃತ ಬ್ಯಾಚ್ ಡಾಕೆಟ್‌ಗಳು, ಸ್ಲಂಪ್ (slump) ಪರಿಶೀಲನೆ ಮತ್ತು ರಚನಾತ್ಮಕ ಅನುಸರಣೆಗಾಗಿ ಪ್ರಮಾಣೀಕೃತ 7 ಹಾಗೂ 28 ದಿನಗಳ ಕ್ಯೂಬ್ ಪರೀಕ್ಷಾ ವರದಿಗಳು."], "conv": ["No batching records, no lab test reports, and unverified water-cement ratios — everything relies purely on visual guesswork.", "ಬ್ಯಾಚಿಂಗ್ ದಾಖಲೆಗಳಿಲ್ಲ, ಪ್ರಯೋಗಾಲಯ ಪರೀಕ್ಷಾ ವರದಿಗಳಿಲ್ಲ ಮತ್ತು ಪರಿಶೀಲಿಸದ ನೀರು-ಸಿಮೆಂಟ್ ಅನುಪಾತಗಳು — ಇವೆಲ್ಲವೂ ಸಂಪೂರ್ಣವಾಗಿ ಕೇವಲ ದೃಶ್ಯ ಆಧಾರಿತ ಊಹೆಗಳನ್ನೇ ಅವಲಂಬಿಸಿವೆ."]}];

  NC.addStrings({
    en: {
      hero_title: "Ready-mix concrete, delivered to your site.",
      hero_badge: "Hassan & across Karnataka",
      hero_cta_title: "Order in under a minute",
      hero_cta_sub: "Our team calls back to confirm",
      order_now: "Order now",
      q_order: "Order",
      q_callback: "Callback",
      q_callback_long: "Request a callback",
      callback_sub: "Custom quote or technical help",
      popular_grades: "Popular grades",
      see_all: "See all",
      why_title: "Why ready-mix concrete?",
      why_sub: "8 ways RMC beats site-mixing",
      why_lead: "Plant-engineered RMC outperforms traditional site-mixed concrete on every key point.",
      why_rmc: "RMC (Namma Concrete)",
      why_conv: "Site-mix",
      dealer_q: "Namma dealer?",
      dealer_sub: "Log in to track orders and targets",
      grades_title: "Concrete grades",
      grades_sub: "Tap a grade to order. Not sure which one? Call us and we'll help.",
      orders_title: "My requests",
      dealer_track: "Dealers: live order tracking",
      dealer_track_sub: "Log in to place orders and see status & targets",
      sent_from_phone: "Sent from this phone",
      no_requests: "No requests yet. Orders you send from this app will show here.",
      sent_wa: "Sent on WhatsApp",
      help_title: "Help & contact",
      wa_sub: "Chat with our sales team",
      plant: "Plant location",
      plant_sub: "Hassan, Karnataka",
      about_title: "Built to last",
      about_text: "Our fully automated batching plant in Hassan engineers every mix for strength and consistency, from house footings to heavy infrastructure.",
      f1: "Quality assured", f1s: "IS 456 compliant mixes with strict QC",
      f2: "Precision batching", f2s: "Automated plant, exact proportions",
      f3: "In-house lab", f3s: "Cube testing by trained staff",
      f4: "Delivered to pour", f4s: "Transit mixers to your site",
      faq_title: "Questions",
      terms: "Terms & conditions",
      privacy: "Privacy policy",
      tab_home: "Home", tab_grades: "Grades", tab_orders: "Orders", tab_help: "Help", tab_account: "Account",
      o_title: "Order {g}",
      qty_label: "Quantity",
      your_name: "Your name",
      phone: "Phone",
      pick: "Pick date",
      send_request: "Send order request",
      send_hint: "Opens WhatsApp · our team calls to confirm price & time",
      almost_title: "Almost done!",
      almost_text: "Tap Send in WhatsApp to submit. Our team will call you shortly.",
      wa_again: "Open WhatsApp again",
      dm_title: "Design mix request",
      dm_sub: "Tell us what you need — our lab engineers will call you.",
      target_strength: "Target strength (N/mm²)",
      slump: "Slump (mm)",
      application: "Where will it be used?",
      application_ph: "e.g. raft foundation, water tank",
      admixture: "Admixture",
      mix_more: "More mix details (optional)",
      cement: "Cement (kg/m³)", water: "Water (L/m³)", fine: "Fine aggregate (kg/m³)", coarse: "Coarse aggregate (kg/m³)", wc: "W/C ratio",
      est_qty: "Estimated quantity (m³)",
      send_dm: "Send design mix request",
      cb_sub: "Leave your details and our engineers will call you back.",
      name_company: "Name / company",
      requirement: "What do you need? (optional)",
      send_cb: "Request callback",
      req_order: "Order request", req_dm: "Design mix", req_cb: "Callback request",
      send_again: "Send again on WhatsApp",
      order_again: "Order again",
      remove: "Remove",
      err_phone_short: "Enter a valid 10-digit phone number.",
      err_name2: "Enter your name.",
      popular_tag: "Popular",
      wa_hello: "Hello Namma Concrete, I'd like to know more about ready-mix concrete.",
    },
    kn: {
      hero_title: "ರೆಡಿ-ಮಿಕ್ಸ್ ಕಾಂಕ್ರೀಟ್, ನಿಮ್ಮ ಸೈಟ್‌ಗೇ ತಲುಪಿಸುತ್ತೇವೆ.",
      hero_badge: "ಹಾಸನ ಮತ್ತು ಕರ್ನಾಟಕದಾದ್ಯಂತ",
      hero_cta_title: "ಒಂದು ನಿಮಿಷದಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡಿ",
      hero_cta_sub: "ದೃಢೀಕರಿಸಲು ನಮ್ಮ ತಂಡ ಕರೆ ಮಾಡುತ್ತದೆ",
      order_now: "ಆರ್ಡರ್ ಮಾಡಿ",
      q_order: "ಆರ್ಡರ್",
      q_callback: "ಕಾಲ್‌ಬ್ಯಾಕ್",
      q_callback_long: "ಕಾಲ್‌ಬ್ಯಾಕ್ ವಿನಂತಿಸಿ",
      callback_sub: "ಕಸ್ಟಮ್ ದರ ಅಥವಾ ತಾಂತ್ರಿಕ ಸಹಾಯ",
      popular_grades: "ಜನಪ್ರಿಯ ಗ್ರೇಡ್‌ಗಳು",
      see_all: "ಎಲ್ಲಾ ನೋಡಿ",
      why_title: "ರೆಡಿ-ಮಿಕ್ಸ್ ಕಾಂಕ್ರೀಟ್ ಏಕೆ?",
      why_sub: "ಸೈಟ್ ಮಿಶ್ರಣಕ್ಕಿಂತ RMC ಉತ್ತಮವಾದ 8 ಕಾರಣಗಳು",
      why_lead: "ಪ್ಲಾಂಟ್‌ನಲ್ಲಿ ತಯಾರಿಸಿದ RMC ಎಲ್ಲಾ ಮುಖ್ಯ ಅಂಶಗಳಲ್ಲಿ ಸೈಟ್‌ನಲ್ಲಿ ಮಿಶ್ರಣ ಮಾಡುವ ಕಾಂಕ್ರೀಟ್‌ಗಿಂತ ಉತ್ತಮ.",
      why_rmc: "RMC (ನಮ್ಮ ಕಾಂಕ್ರೀಟ್)",
      why_conv: "ಸೈಟ್ ಮಿಶ್ರಣ",
      dealer_q: "ನಮ್ಮ ಡೀಲರ್ ಆಗಿದ್ದೀರಾ?",
      dealer_sub: "ಆರ್ಡರ್ ಮತ್ತು ಗುರಿ ನೋಡಲು ಲಾಗಿನ್ ಮಾಡಿ",
      grades_title: "ಕಾಂಕ್ರೀಟ್ ಗ್ರೇಡ್‌ಗಳು",
      grades_sub: "ಆರ್ಡರ್ ಮಾಡಲು ಗ್ರೇಡ್ ಒತ್ತಿ. ಯಾವುದು ಬೇಕು ಎಂದು ಖಚಿತವಿಲ್ಲವೇ? ನಮಗೆ ಕರೆ ಮಾಡಿ, ಸಹಾಯ ಮಾಡುತ್ತೇವೆ.",
      orders_title: "ನನ್ನ ವಿನಂತಿಗಳು",
      dealer_track: "ಡೀಲರ್‌ಗಳಿಗೆ: ಆರ್ಡರ್ ಸ್ಥಿತಿ ನೇರವಾಗಿ",
      dealer_track_sub: "ಆರ್ಡರ್ ಮಾಡಲು, ಸ್ಥಿತಿ ಮತ್ತು ಗುರಿ ನೋಡಲು ಲಾಗಿನ್ ಮಾಡಿ",
      sent_from_phone: "ಈ ಫೋನ್‌ನಿಂದ ಕಳುಹಿಸಿದವು",
      no_requests: "ಇನ್ನೂ ವಿನಂತಿಗಳಿಲ್ಲ. ಈ ಆ್ಯಪ್‌ನಿಂದ ಕಳುಹಿಸಿದ ಆರ್ಡರ್‌ಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
      sent_wa: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಲಾಗಿದೆ",
      help_title: "ಸಹಾಯ ಮತ್ತು ಸಂಪರ್ಕ",
      wa_sub: "ನಮ್ಮ ಮಾರಾಟ ತಂಡದೊಂದಿಗೆ ಚಾಟ್ ಮಾಡಿ",
      plant: "ಪ್ಲಾಂಟ್ ಸ್ಥಳ",
      plant_sub: "ಹಾಸನ, ಕರ್ನಾಟಕ",
      about_title: "ದೀರ್ಘಕಾಲ ಬಾಳುವಂತೆ",
      about_text: "ಹಾಸನದಲ್ಲಿರುವ ನಮ್ಮ ಸಂಪೂರ್ಣ ಸ್ವಯಂಚಾಲಿತ ಬ್ಯಾಚಿಂಗ್ ಪ್ಲಾಂಟ್, ಮನೆಯ ಅಡಿಪಾಯದಿಂದ ಭಾರೀ ಮೂಲಸೌಕರ್ಯದವರೆಗೆ ಪ್ರತಿ ಮಿಶ್ರಣವನ್ನು ಸಾಮರ್ಥ್ಯ ಮತ್ತು ಸ್ಥಿರತೆಗಾಗಿ ತಯಾರಿಸುತ್ತದೆ.",
      f1: "ಗುಣಮಟ್ಟ ಖಾತರಿ", f1s: "ಕಟ್ಟುನಿಟ್ಟಾದ ಗುಣಮಟ್ಟ ನಿಯಂತ್ರಣದೊಂದಿಗೆ IS 456 ಅನುಸಾರ ಮಿಶ್ರಣ",
      f2: "ನಿಖರ ಬ್ಯಾಚಿಂಗ್", f2s: "ಸ್ವಯಂಚಾಲಿತ ಪ್ಲಾಂಟ್, ನಿಖರ ಪ್ರಮಾಣ",
      f3: "ಸ್ವಂತ ಪ್ರಯೋಗಾಲಯ", f3s: "ತರಬೇತಿ ಪಡೆದ ಸಿಬ್ಬಂದಿಯಿಂದ ಕ್ಯೂಬ್ ಪರೀಕ್ಷೆ",
      f4: "ಸುರಿಯಲು ಸಿದ್ಧ", f4s: "ಟ್ರಾನ್ಸಿಟ್ ಮಿಕ್ಸರ್ ಮೂಲಕ ನಿಮ್ಮ ಸೈಟ್‌ಗೆ",
      faq_title: "ಪ್ರಶ್ನೆಗಳು",
      terms: "ನಿಯಮ ಮತ್ತು ಷರತ್ತುಗಳು",
      privacy: "ಗೌಪ್ಯತಾ ನೀತಿ",
      tab_home: "ಮುಖಪುಟ", tab_grades: "ಗ್ರೇಡ್‌ಗಳು", tab_orders: "ಆರ್ಡರ್‌ಗಳು", tab_help: "ಸಹಾಯ", tab_account: "ಖಾತೆ",
      o_title: "{g} ಆರ್ಡರ್",
      qty_label: "ಪ್ರಮಾಣ",
      your_name: "ನಿಮ್ಮ ಹೆಸರು",
      phone: "ಫೋನ್",
      pick: "ದಿನಾಂಕ ಆರಿಸಿ",
      send_request: "ಆರ್ಡರ್ ವಿನಂತಿ ಕಳುಹಿಸಿ",
      send_hint: "ವಾಟ್ಸಾಪ್ ತೆರೆಯುತ್ತದೆ · ಬೆಲೆ ಮತ್ತು ಸಮಯ ದೃಢೀಕರಿಸಲು ನಮ್ಮ ತಂಡ ಕರೆ ಮಾಡುತ್ತದೆ",
      almost_title: "ಬಹುತೇಕ ಮುಗಿದಿದೆ!",
      almost_text: "ಸಲ್ಲಿಸಲು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ Send ಒತ್ತಿ. ನಮ್ಮ ತಂಡ ಶೀಘ್ರದಲ್ಲೇ ಕರೆ ಮಾಡುತ್ತದೆ.",
      wa_again: "ವಾಟ್ಸಾಪ್ ಮತ್ತೆ ತೆರೆಯಿರಿ",
      dm_title: "ಡಿಸೈನ್ ಮಿಕ್ಸ್ ವಿನಂತಿ",
      dm_sub: "ನಿಮಗೆ ಬೇಕಾದುದನ್ನು ತಿಳಿಸಿ — ನಮ್ಮ ಲ್ಯಾಬ್ ಎಂಜಿನಿಯರ್‌ಗಳು ಕರೆ ಮಾಡುತ್ತಾರೆ.",
      target_strength: "ಗುರಿ ಸಾಮರ್ಥ್ಯ (N/mm²)",
      slump: "ಸ್ಲಂಪ್ (mm)",
      application: "ಎಲ್ಲಿ ಬಳಸಲಾಗುತ್ತದೆ?",
      application_ph: "ಉದಾ: ರಾಫ್ಟ್ ಅಡಿಪಾಯ, ನೀರಿನ ಟ್ಯಾಂಕ್",
      admixture: "ಮಿಶ್ರಕ (ಅಡ್ಮಿಕ್ಸ್ಚರ್)",
      mix_more: "ಇನ್ನಷ್ಟು ಮಿಶ್ರಣ ವಿವರ (ಐಚ್ಛಿಕ)",
      cement: "ಸಿಮೆಂಟ್ (kg/m³)", water: "ನೀರು (L/m³)", fine: "ಮರಳು (kg/m³)", coarse: "ಜಲ್ಲಿ (kg/m³)", wc: "ನೀರು/ಸಿಮೆಂಟ್ ಅನುಪಾತ",
      est_qty: "ಅಂದಾಜು ಪ್ರಮಾಣ (m³)",
      send_dm: "ಡಿಸೈನ್ ಮಿಕ್ಸ್ ವಿನಂತಿ ಕಳುಹಿಸಿ",
      cb_sub: "ನಿಮ್ಮ ವಿವರ ನೀಡಿ, ನಮ್ಮ ಎಂಜಿನಿಯರ್‌ಗಳು ಮರಳಿ ಕರೆ ಮಾಡುತ್ತಾರೆ.",
      name_company: "ಹೆಸರು / ಕಂಪನಿ",
      requirement: "ನಿಮಗೆ ಏನು ಬೇಕು? (ಐಚ್ಛಿಕ)",
      send_cb: "ಕಾಲ್‌ಬ್ಯಾಕ್ ವಿನಂತಿಸಿ",
      req_order: "ಆರ್ಡರ್ ವಿನಂತಿ", req_dm: "ಡಿಸೈನ್ ಮಿಕ್ಸ್", req_cb: "ಕಾಲ್‌ಬ್ಯಾಕ್ ವಿನಂತಿ",
      send_again: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಮತ್ತೆ ಕಳುಹಿಸಿ",
      order_again: "ಮತ್ತೆ ಆರ್ಡರ್ ಮಾಡಿ",
      remove: "ತೆಗೆದುಹಾಕಿ",
      err_phone_short: "ಸರಿಯಾದ 10 ಅಂಕಿಯ ಫೋನ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.",
      err_name2: "ನಿಮ್ಮ ಹೆಸರು ನಮೂದಿಸಿ.",
      popular_tag: "ಜನಪ್ರಿಯ",
      wa_hello: "ನಮಸ್ಕಾರ ನಮ್ಮ ಕಾಂಕ್ರೀಟ್, ರೆಡಿ-ಮಿಕ್ಸ್ ಕಾಂಕ್ರೀಟ್ ಬಗ್ಗೆ ತಿಳಿಯಬೇಕು.",
    },
  });

  var FAQ = [
    ["What is the delivery time for a standard order?", "ಸಾಮಾನ್ಯ ಆರ್ಡರ್‌ಗೆ ವಿತರಣೆ ಸಮಯ ಎಷ್ಟು?",
     "Delivery time depends on your location and the plant schedule. Typically we deliver within 1 to 2 hours of order confirmation. For bulk or scheduled pours, please book at least 24 hours in advance.",
     "ವಿತರಣೆ ಸಮಯ ನಿಮ್ಮ ಸ್ಥಳ ಮತ್ತು ಪ್ಲಾಂಟ್ ವೇಳಾಪಟ್ಟಿಯನ್ನು ಅವಲಂಬಿಸಿದೆ. ಸಾಮಾನ್ಯವಾಗಿ ಆರ್ಡರ್ ದೃಢೀಕರಣದ 1 ರಿಂದ 2 ಗಂಟೆಗಳೊಳಗೆ ತಲುಪಿಸುತ್ತೇವೆ. ದೊಡ್ಡ ಪ್ರಮಾಣ ಅಥವಾ ನಿಗದಿತ ಸುರಿಯುವಿಕೆಗೆ ಕನಿಷ್ಠ 24 ಗಂಟೆ ಮುಂಚಿತವಾಗಿ ಬುಕ್ ಮಾಡಿ."],
    ["Do you provide custom mix designs?", "ಕಸ್ಟಮ್ ಮಿಶ್ರಣ ವಿನ್ಯಾಸ ಒದಗಿಸುತ್ತೀರಾ?",
     "Yes. Our laboratory can engineer custom concrete formulations for your project, including the water-cement ratio, target strength and special admixtures.",
     "ಹೌದು. ನಮ್ಮ ಪ್ರಯೋಗಾಲಯ ನಿಮ್ಮ ಯೋಜನೆಗೆ ತಕ್ಕಂತೆ ನೀರು-ಸಿಮೆಂಟ್ ಅನುಪಾತ, ಗುರಿ ಸಾಮರ್ಥ್ಯ ಮತ್ತು ವಿಶೇಷ ಮಿಶ್ರಕಗಳೊಂದಿಗೆ ಕಸ್ಟಮ್ ಕಾಂಕ್ರೀಟ್ ಮಿಶ್ರಣ ತಯಾರಿಸುತ್ತದೆ."],
    ["What are the payment terms?", "ಪಾವತಿ ನಿಯಮಗಳು ಏನು?",
     "Payment terms depend on the size of the project and your relationship with us. New customers usually pay in advance; credit is available for long-term partners.",
     "ಯೋಜನೆಯ ಗಾತ್ರ ಮತ್ತು ನಮ್ಮೊಂದಿಗಿನ ವ್ಯವಹಾರವನ್ನು ಅವಲಂಬಿಸಿ ಪಾವತಿ ನಿಯಮಗಳಿವೆ. ಹೊಸ ಗ್ರಾಹಕರು ಸಾಮಾನ್ಯವಾಗಿ ಮುಂಗಡ ಪಾವತಿಸುತ್ತಾರೆ; ದೀರ್ಘಕಾಲದ ಪಾಲುದಾರರಿಗೆ ಸಾಲ ಸೌಲಭ್ಯ ಲಭ್ಯ."],
    ["How do you ensure the quality of concrete?", "ಕಾಂಕ್ರೀಟ್ ಗುಣಮಟ್ಟವನ್ನು ಹೇಗೆ ಖಚಿತಪಡಿಸುತ್ತೀರಿ?",
     "Our fully automated batching plant keeps material proportions exact. We also run in-house cube tests and follow IS 456 standards for all regular and special grades.",
     "ನಮ್ಮ ಸ್ವಯಂಚಾಲಿತ ಬ್ಯಾಚಿಂಗ್ ಪ್ಲಾಂಟ್ ನಿಖರ ಪ್ರಮಾಣವನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ. ಜೊತೆಗೆ ಸ್ವಂತ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಕ್ಯೂಬ್ ಪರೀಕ್ಷೆ ನಡೆಸುತ್ತೇವೆ ಮತ್ತು ಎಲ್ಲಾ ಗ್ರೇಡ್‌ಗಳಿಗೂ IS 456 ಮಾನದಂಡ ಪಾಲಿಸುತ್ತೇವೆ."],
  ];

  var ic = window.NCIcon;
  var esc = NC.esc;
  var kn = function () { return NC.lang === "kn" ? 1 : 0; };

  /* ---------------- storage ---------------- */
  function load(key, def) { try { var v = JSON.parse(localStorage.getItem(key)); return v == null ? def : v; } catch (e) { return def; } }
  function save(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
  var me = load("nc-me", {});
  function remember(o) { Object.keys(o).forEach(function (k) { if (o[k]) me[k] = o[k]; }); save("nc-me", me); }

  /* ---------------- tabs ---------------- */
  var current = "home";
  function go(tab) {
    current = tab;
    document.querySelectorAll("[data-view]").forEach(function (v) { v.hidden = v.getAttribute("data-view") !== tab; });
    document.querySelectorAll(".tabbar [data-go]").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-go") === tab); });
    if (tab === "orders") { save("nc-req-unseen", 0); renderRequests(); }
    updateDot();
    window.scrollTo(0, 0);
  }
  NC.backHandlers.push(function () {
    if (current !== "home") { go("home"); return true; }
    return false;
  });

  /* ---------------- grades ---------------- */
  function gInfo(g) { return NC.gradeInfo(g); }

  function renderPopular() {
    $("popular").innerHTML = POPULAR.map(function (g) {
      var info = gInfo(g);
      return '<button class="grade-mini" data-order="' + g + '"><span class="top"><b>' + g + "</b>" +
        (g === "M20" ? '<span class="badge">' + esc(NC.t("popular_tag")) + "</span>" : "") + "</span>" +
        "<span>" + esc(info[1]) + "</span></button>";
    }).join("");
  }

  function renderGrades() {
    var rows = GRADES.map(function (g) {
      var info = gInfo(g);
      return '<button class="grade-row' + (g === "M20" ? " popular" : "") + '" data-order="' + g + '">' +
        '<span class="g">' + g + "</span>" +
        '<span class="info"><b>' + esc(info[0]) + (g === "M20" ? ' <span class="badge" style="margin-left:4px">' + esc(NC.t("popular_tag")) + "</span>" : "") +
        "</b><small>" + esc(info[1]) + "</small></span>" +
        '<span class="go">' + ic("chevron", "sm") + "</span></button>";
    });
    rows.push('<button class="grade-row" data-dm><span class="g dm">Design<br>Mix</span>' +
      '<span class="info"><b>' + esc(NC.t("design_mix_desc")) + "</b><small>" + esc(NC.t("design_mix_use")) + "</small></span>" +
      '<span class="go" style="background:var(--yellow-soft);color:var(--yellow-ink)">' + ic("flask", "sm") + "</span></button>");
    $("grade-list").innerHTML = rows.join("");
  }

  function renderFaq() {
    $("faq").innerHTML = FAQ.map(function (f) {
      return "<details><summary>" + esc(f[kn()]) + ic("down", "sm") + "</summary><p>" + esc(f[2 + kn()]) + "</p></details>";
    }).join("");
  }

  /* ---------------- WhatsApp ---------------- */
  var lastWa = "";
  function openWhatsApp(message) {
    lastWa = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(message);
    window.open(lastWa, "_blank", "noopener,noreferrer");
  }
  function lines(pairs) {
    return pairs.filter(function (p) { return !(p[2] && !p[1]); })
      .map(function (p) { return "*" + p[0] + ":* " + (p[1] || "Not specified"); }).join("\n");
  }
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function fmtD(iso) { var d = new Date(iso + "T00:00:00"); return d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear(); }

  /* request history (this phone only) */
  function addRequest(r) {
    var list = load("nc-requests", []);
    r.id = Date.now();
    r.at = new Date().toISOString();
    list.unshift(r);
    save("nc-requests", list.slice(0, 40));
    save("nc-req-unseen", (load("nc-req-unseen", 0) || 0) + 1);
    updateDot();
  }
  function updateDot() {
    var n = load("nc-req-unseen", 0) || 0;
    var dot = $("req-dot");
    if (!dot) return;
    dot.hidden = !n || current === "orders";
    dot.textContent = n > 9 ? "9+" : n;
  }

  /* ---------------- order sheet ---------------- */
  function openOrder(grade) {
    if (grade === "Design Mix") return openDesignMix();
    NC.orderForm({
      grade: grade,
      prefill: { name: me.name, phone: me.phone, site: me.site },
      submitHtml: ic("whatsapp", "sm") + " " + esc(NC.t("send_request")),
      hint: NC.t("send_hint"),
      onDesignMix: openDesignMix,
      onSubmit: function (v, ctx) {
        remember({ name: v.name, phone: v.phone, site: v.site });
        var msg = "*New Concrete Order - Namma Concrete*\n\n" + lines([
          ["Name", v.name], ["Phone", v.phone], ["Grade", v.grade], ["Quantity", NC.fmtQty(v.qty) + " m³"],
          ["Preferred Date", fmtD(v.date)], ["Site Address", v.site], ["Notes", v.notes, true],
        ]);
        openWhatsApp(msg);
        addRequest({ kind: "order", grade: v.grade, qty: v.qty, date: v.date, site: v.site, msg: msg });
        success(ctx.el, ctx.sheet);
      },
    });
  }

  function success(el, s) {
    el.innerHTML = '<div class="success-panel"><div class="tick">' + ic("check") + "</div>" +
      "<h3>" + esc(NC.t("almost_title")) + "</h3><p>" + esc(NC.t("almost_text")) + "</p>" +
      '<button class="btn btn-primary btn-block" data-wa-again>' + ic("whatsapp", "sm") + " " + esc(NC.t("wa_again")) + "</button>" +
      '<a class="btn btn-ghost btn-block" data-call>' + ic("phone", "sm") + " " + esc(NC.t("call_us")) + "</a>" +
      '<button class="btn btn-ghost btn-block" data-close>' + esc(NC.t("done")) + "</button></div>";
    el.querySelector("[data-call]").href = NC.telHref(cfg.CALL_NUMBER);
    el.querySelector("[data-wa-again]").addEventListener("click", function () { if (lastWa) window.open(lastWa, "_blank", "noopener,noreferrer"); });
  }

  /* ---------------- design mix ---------------- */
  function openDesignMix() {
    var f = function (id, key, type, ph) {
      return '<label class="field"><span>' + esc(NC.t(key)) + '</span><input id="' + id + '" class="input" type="' + (type || "text") + '"' +
        (type === "number" ? ' inputmode="decimal" step="any"' : "") + (ph ? ' placeholder="' + esc(ph) + '"' : "") + " /></label>";
    };
    var s = NC.openSheet(
      '<div class="sheet-head"><h2>' + esc(NC.t("dm_title")) + '</h2><button class="x" data-close aria-label="Close">' + ic("close", "sm") + "</button></div>" +
      '<p class="sub">' + esc(NC.t("dm_sub")) + "</p>" +
      '<form id="dm-form" novalidate><div id="dm-err" class="error-box" hidden></div>' +
      '<div class="two">' + f("dm-strength", "target_strength", "number", "35") + f("dm-slump", "slump", "number", "100") + "</div>" +
      f("dm-app", "application", "text", NC.t("application_ph")) +
      '<div class="two">' + f("dm-qty", "est_qty", "number", "50") + f("dm-admix", "admixture", "text", "") + "</div>" +
      '<details class="card" style="padding:0 14px;margin-bottom:16px"><summary style="list-style:none;padding:14px 0;font-weight:600;display:flex;justify-content:space-between;align-items:center">' +
      esc(NC.t("mix_more")) + ic("down", "sm") + "</summary>" +
      '<div class="two">' + f("dm-cement", "cement", "number", "350") + f("dm-water", "water", "number", "175") + "</div>" +
      '<div class="two">' + f("dm-fine", "fine", "number", "700") + f("dm-coarse", "coarse", "number", "1100") + "</div>" +
      f("dm-wc", "wc", "number", "0.45") + "</details>" +
      '<label class="field"><span>' + esc(NC.t("notes")) + '</span><textarea id="dm-notes" class="input" rows="2"></textarea></label>' +
      '<div class="two"><label class="field"><span>' + esc(NC.t("name_company")) + '</span><input id="dm-name" class="input" type="text" autocomplete="name" /></label>' +
      '<label class="field"><span>' + esc(NC.t("phone")) + '</span><input id="dm-phone" class="input" type="tel" inputmode="tel" maxlength="16" autocomplete="tel" /></label></div>' +
      '<div class="sheet-foot"><button class="btn btn-primary btn-block" type="submit">' + ic("whatsapp", "sm") + " " + esc(NC.t("send_dm")) + "</button>" +
      '<p class="hint">' + esc(NC.t("send_hint")) + "</p></div></form>"
    );
    var el = s.el, v = function (id) { return el.querySelector("#" + id).value.trim(); };
    el.querySelector("#dm-name").value = me.name || "";
    el.querySelector("#dm-phone").value = me.phone || "";
    el.querySelector("#dm-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var err = el.querySelector("#dm-err"); err.hidden = true;
      if (v("dm-name").length < 2) { err.textContent = NC.t("err_name2"); err.hidden = false; el.scrollTop = 0; return; }
      if (!NC.validPhone(v("dm-phone"))) { err.textContent = NC.t("err_phone_short"); err.hidden = false; el.scrollTop = 0; return; }
      remember({ name: v("dm-name"), phone: v("dm-phone") });
      var u = function (val, unit) { return val ? val + " " + unit : ""; };
      var msg = "*Design Mix Request - Namma Concrete*\n\n" + lines([
        ["Name / Company", v("dm-name")], ["Phone", v("dm-phone")], ["Estimated Quantity", u(v("dm-qty"), "m³"), true],
      ]) + "\n\n*Mix Details*\n" + lines([
        ["Target Strength", u(v("dm-strength"), "N/mm²"), true], ["Slump", u(v("dm-slump"), "mm"), true],
        ["Application", v("dm-app"), true], ["Admixture", v("dm-admix"), true],
        ["Cement", u(v("dm-cement"), "kg/m³"), true], ["Water", u(v("dm-water"), "L/m³"), true],
        ["Fine Aggregate", u(v("dm-fine"), "kg/m³"), true], ["Coarse Aggregate", u(v("dm-coarse"), "kg/m³"), true],
        ["W/C Ratio", v("dm-wc"), true], ["Notes", v("dm-notes"), true],
      ]);
      openWhatsApp(msg);
      addRequest({ kind: "dm", grade: "Design Mix", qty: parseFloat(v("dm-qty")) || null, msg: msg });
      success(el, s);
    });
  }

  /* ---------------- callback ---------------- */
  function openCallback() {
    var s = NC.openSheet(
      '<div class="sheet-head"><h2>' + esc(NC.t("q_callback_long")) + '</h2><button class="x" data-close aria-label="Close">' + ic("close", "sm") + "</button></div>" +
      '<p class="sub">' + esc(NC.t("cb_sub")) + "</p>" +
      '<form id="cb-form" novalidate><div id="cb-err" class="error-box" hidden></div>' +
      '<label class="field"><span>' + esc(NC.t("name_company")) + '</span><input id="cb-name" class="input" type="text" autocomplete="name" /></label>' +
      '<label class="field"><span>' + esc(NC.t("phone")) + '</span><input id="cb-phone" class="input" type="tel" inputmode="tel" maxlength="16" autocomplete="tel" /></label>' +
      '<label class="field"><span>' + esc(NC.t("requirement")) + '</span><textarea id="cb-req" class="input" rows="3"></textarea></label>' +
      '<div class="sheet-foot"><button class="btn btn-primary btn-block" type="submit">' + ic("whatsapp", "sm") + " " + esc(NC.t("send_cb")) + "</button>" +
      '<p class="hint">' + esc(NC.t("send_hint")) + "</p></div></form>"
    );
    var el = s.el, v = function (id) { return el.querySelector("#" + id).value.trim(); };
    el.querySelector("#cb-name").value = me.name || "";
    el.querySelector("#cb-phone").value = me.phone || "";
    el.querySelector("#cb-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var err = el.querySelector("#cb-err"); err.hidden = true;
      if (v("cb-name").length < 2) { err.textContent = NC.t("err_name2"); err.hidden = false; return; }
      if (!NC.validPhone(v("cb-phone"))) { err.textContent = NC.t("err_phone_short"); err.hidden = false; return; }
      remember({ name: v("cb-name"), phone: v("cb-phone") });
      var msg = "*Callback Request - Namma Concrete*\n\n" + lines([
        ["Name / Company", v("cb-name")], ["Phone", v("cb-phone")], ["Requirement", v("cb-req"), true],
      ]);
      openWhatsApp(msg);
      addRequest({ kind: "cb", msg: msg });
      success(el, s);
    });
  }

  /* ---------------- my requests ---------------- */
  function renderRequests() {
    var list = load("nc-requests", []);
    if (!list.length) {
      $("req-list").innerHTML = '<div class="card empty">' + ic("box") + esc(NC.t("no_requests")) +
        '<div style="margin-top:16px"><button class="btn btn-primary btn-pill" data-order="M20">' + esc(NC.t("order_now")) + "</button></div></div>";
      return;
    }
    $("req-list").innerHTML = '<div class="list-card">' + list.map(function (r) {
      var title = r.kind === "order" ? r.grade + " · " + NC.fmtQty(r.qty) + " m³" : r.kind === "dm" ? NC.t("req_dm") : NC.t("req_cb");
      var sub = (r.kind === "order" ? fmtD(r.date) + " · " + (r.site || "") : NC.t("sent_wa")) ;
      var tile = r.kind === "order" ? r.grade : r.kind === "dm" ? ic("flask", "sm") : ic("message", "sm");
      return '<button class="list-row" data-req="' + r.id + '"><span class="gtile ' + (r.kind === "order" ? "received" : "neutral") + '">' + tile + "</span>" +
        '<span class="main"><b>' + esc(title) + "</b><small>" + esc(sub) + "</small></span>" +
        '<span class="muted" style="font-size:12px;white-space:nowrap">' + esc(NC.fmtDate(r.at).replace(/ \d{4}$/, "")) + "</span></button>";
    }).join("") + "</div>";
  }

  function openRequest(id) {
    var list = load("nc-requests", []);
    var r = list.filter(function (x) { return String(x.id) === String(id); })[0];
    if (!r) return;
    var title = r.kind === "order" ? NC.t("req_order") : r.kind === "dm" ? NC.t("req_dm") : NC.t("req_cb");
    var s = NC.openSheet(
      '<div class="sheet-head"><h2>' + esc(title) + '</h2><button class="x" data-close aria-label="Close">' + ic("close", "sm") + "</button></div>" +
      '<div class="card" style="white-space:pre-wrap;font-size:14px;background:var(--field);border:0">' + esc(String(r.msg || "").replace(/\*/g, "")) + "</div>" +
      '<p class="muted" style="font-size:13px;margin:10px 0 16px">' + esc(NC.t("sent_wa")) + " · " + esc(NC.fmtDateTime(r.at)) + "</p>" +
      (r.kind === "order" ? '<button class="btn btn-primary btn-block" data-again>' + esc(NC.t("order_again")) + "</button>" : "") +
      '<button class="btn btn-ghost btn-block" style="margin-top:10px" data-resend>' + ic("whatsapp", "sm") + " " + esc(NC.t("send_again")) + "</button>" +
      '<button class="link-btn" style="width:100%;margin-top:6px;color:var(--muted)" data-remove>' + esc(NC.t("remove")) + "</button>"
    );
    var el = s.el;
    el.querySelector("[data-resend]").addEventListener("click", function () { openWhatsApp(r.msg); });
    var again = el.querySelector("[data-again]");
    if (again) again.addEventListener("click", function () { s.close(); openOrder(r.grade); });
    el.querySelector("[data-remove]").addEventListener("click", function () {
      save("nc-requests", load("nc-requests", []).filter(function (x) { return String(x.id) !== String(r.id); }));
      s.close(); renderRequests();
    });
  }

  /* ---------------- why RMC + policies ---------------- */
  function openWhy() {
    NC.openSheet(
      '<div class="sheet-head"><h2>' + esc(NC.t("why_title")) + '</h2><button class="x" data-close aria-label="Close">' + ic("close", "sm") + "</button></div>" +
      '<p class="sub">' + esc(NC.t("why_lead")) + "</p>" +
      '<div class="compare">' + RMC.map(function (p, i) {
        return '<div class="pt"><h4>' + (i + 1) + ". " + esc(p.t[kn()]) + "</h4>" +
          '<div class="row yes">' + ic("check", "sm") + "<span><b>" + esc(NC.t("why_rmc")) + ":</b> " + esc(p.rmc[kn()]) + "</span></div>" +
          '<div class="row no">' + ic("close", "sm") + "<span><b>" + esc(NC.t("why_conv")) + ":</b> " + esc(p.conv[kn()]) + "</span></div></div>";
      }).join("") + "</div>" +
      '<div class="sheet-foot"><button class="btn btn-primary btn-block" data-order="M20" data-close>' + esc(NC.t("order_now")) + "</button></div>"
    );
  }
  function openPolicy(which) {
    var tpl = $("tpl-" + which);
    NC.openSheet(
      '<div class="sheet-head"><h2>' + esc(NC.t(which)) + '</h2><button class="x" data-close aria-label="Close">' + ic("close", "sm") + "</button></div>" +
      (tpl ? tpl.innerHTML : "")
    );
  }

  /* ---------------- language ---------------- */
  function syncLangButtons() {
    document.querySelectorAll("[data-lang-glyph]").forEach(function (g) {
      g.textContent = NC.lang === "kn" ? "EN" : "ಕ";
      g.className = NC.lang === "kn" ? "" : "kn-glyph";
    });
  }
  function renderAll() { renderPopular(); renderGrades(); renderFaq(); if (current === "orders") renderRequests(); syncLangButtons(); }
  document.addEventListener("nc-lang", renderAll);

  /* ---------------- clicks ---------------- */
  document.addEventListener("click", function (e) {
    var t = e.target;
    var b;
    if ((b = t.closest("[data-order]"))) { e.preventDefault(); var g = b.getAttribute("data-order"); setTimeout(function () { openOrder(g); }, 0); return; }
    if ((b = t.closest("[data-dm]"))) { e.preventDefault(); openDesignMix(); return; }
    if ((b = t.closest("[data-callback]"))) { e.preventDefault(); openCallback(); return; }
    if ((b = t.closest("[data-why]"))) { e.preventDefault(); openWhy(); return; }
    if ((b = t.closest("[data-policy]"))) { e.preventDefault(); openPolicy(b.getAttribute("data-policy")); return; }
    if ((b = t.closest("[data-req]"))) { openRequest(b.getAttribute("data-req")); return; }
    if ((b = t.closest("[data-go]"))) { go(b.getAttribute("data-go")); return; }
    if ((b = t.closest("[data-toggle-lang]"))) { NC.setLang(NC.lang === "kn" ? "en" : "kn"); return; }
    if ((b = t.closest("[data-wa-chat]"))) { e.preventDefault(); window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(NC.t("wa_hello")), "_blank", "noopener,noreferrer"); }
  });

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-call-text]").forEach(function (el) { el.textContent = NC.fmtPhone(cfg.CALL_NUMBER); });
    renderAll();
    updateDot();
    var start = (location.hash || "").replace("#", "");
    if (["grades", "orders", "help"].indexOf(start) !== -1) go(start);
  });
})();
