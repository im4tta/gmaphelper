// ==UserScript==
// @name         Google Local Guides Khmer Helper
// @namespace    https://github.com/im4tta/gmaphelper
// @version      1.7.1
// @description  Mapping companion for the Google Local Guides ខ្មែរ community. Features dual light/dark styling, contribution audit, shortcuts, auto-scrolling edits tracking with advanced filters, and official Prakas 77 postal matchers.
// @author       im4tta&Gemini
// @match        https://www.google.com/maps*
// @match        https://www.google.com.kh/maps*
// @grant        GM_setValue
// @grant        GM_getValue
// @run-at       document-end
// ==/UserScript==

(function() {
    'use strict';

    const i18n = {
        en: {
            title: "Google Local Guides Khmer",
            subtitle: "Community Suite v1.7.1",
            tabMap: "Map Tools",
            tabAudit: "Completeness Audit",
            tabZip: "Postal Codes",
            tabTracker: "My Edits",
            tabLinks: "Links",
            tabSettings: "Settings",
            btnScrape: "Analyze Active Place",
            lblAddress: "Khmer Address Validation",
            lblCoords: "Coordinates Details",
            lblMissing: "Missing Admin Levels:",
            lblValid: "Address structure looks complete!",
            lblNoKhmer: "Warning: Missing Khmer script characters!",
            btnCopy: "Copy Details",
            btnCopied: "Copied!",
            lat: "Latitude",
            lng: "Longitude",
            clgPortal: "Cambodia Local Guides Portal",
            validationRun: "Select a place in Google Maps to audit its attributes.",
            noPlaceSelected: "No active place details detected. Click a marker or search for a place.",
            saved: "Settings Saved!",
            zipTitle: "Cambodia Zip Lookup & Matcher",
            zipDesc: "Search or browse official Cambodian postal codes (Prakas 77):",
            zipSearchPlaceholder: "Search province...",
            auditTitle: "Local Guides Completeness Audit",
            auditComplete: "Excellent! All key attributes are present.",
            auditMissingPhone: "Missing Phone Number - Consider adding it!",
            auditMissingHours: "Missing Opening Hours - Great target for an edit!",
            auditMissingWeb: "Missing Website - High-value local guide contribution!",
            reviewDrafterTitle: "Review Helper & Character Counter",
            reviewCharCount: "Character Count:",
            reviewPlaceholder: "Draft your review here... (Over 200 characters earns bonus points!)",
            btnCopyForum: "Copy Forum Markdown",
            spamDetectorTitle: "Spam & Guidelines Check",
            spamClean: "Name guidelines look great!",
            spamPhoneWarning: "Spam Alert: Phone number detected in place title! Recommend clean edit.",
            spamEmojiWarning: "Spam Alert: Emoji characters detected in place title. Standard guidelines discourage this.",
            spamKeywordsWarning: "Spam Alert: Sales keywords (Free, cheap, sale, etc.) found in the title.",
            bilingualTitle: "Bilingual Title Check",
            bilingualOk: "Bilingual naming confirmed (Khmer + Latin script)!",
            bilingualMissingKhmer: "Name lacks Khmer script! Consider suggesting a bilingual name.",
            bilingualMissingLatin: "Name lacks English/Latin script! Consider adding a bilingual format: ឈ្មោះខ្មែរ (English Name).",
            suggestedZipLabel: "Suggested Zip Codes for this Province (Prakas 77):",
            socialAuditTitle: "Digital Presence Audit",
            socialWebOk: "Dedicated website is registered.",
            socialSmeLink: "SME Social Link detected (Facebook/Telegram). Excellent for local Cambodian context!",
            socialNoPresence: "No web links detected. Try researching a Facebook/Telegram link to add!",

            // Contributions Tracker Additions
            trackerTitle: "My Contributions Monitor",
            trackerDesc: "Analyze, slice, and filter your map edits on your Google Contributions page.",
            trackerNoPage: "To use this, open your Contributions -> Edits page on Google Maps.",
            trackerTotal: "Total Edits Scraped",
            trackerApproved: "Approved/Applied",
            trackerPending: "In Review/Pending",
            trackerRejected: "Not Applied/Rejected",
            btnAutoScrollOn: "Enable Auto Load",
            btnAutoScrollOff: "Stop Auto Load",
            lblSearchEdits: "Search Edits Name/Type:",
            lblThemeLight: "Light Mode",
            lblThemeDark: "Dark Mode",
            mapLinks: "Open Viewport In:",
            osm: "OpenStreetMap",
            gearth: "Google Earth Web",
            gmaps: "Clean Maps Link",
            lblFilterType: "Filter by Edit Type:",
            lblFilterDate: "Filter by Date Range:",
            lblStartDate: "Start Date:",
            lblEndDate: "End Date:",
            btnToday: "Today",
            btnYesterday: "Yesterday",
            btnLast7: "7 Days",
            btnLast30: "30 Days",
            btnClearDate: "Clear Date Filter",
            lblGoToEdit: "Go to visible edit number:",
            btnGo: "Go",
            btnShowNumbers: "Show Card Numbers",
            btnHideNumbers: "Hide Card Numbers"
        },
        kh: {
            title: "Google Local Guides ខ្មែរ",
            subtitle: "ជំនួយការសហគមន៍ v1.7.1",
            tabMap: "ឧបករណ៍ផែនទី",
            tabAudit: "ការវាយតម្លៃភាពពេញលេញ",
            tabZip: "លេខកូដប្រៃសណីយ៍",
            tabTracker: "ការកែសម្រួលរបស់ខ្ញុំ",
            tabLinks: "តំណភ្ជាប់",
            tabSettings: "ការកំណត់",
            btnScrape: "វិភាគទីតាំងសកម្ម",
            lblAddress: "ការផ្ទៀងផ្ទាត់អាសយដ្ឋានខ្មែរ",
            lblCoords: "ព័ត៌មានកូអរដោនេ",
            lblMissing: "កម្រិតរដ្ឋបាលដែលខ្វះខាត៖",
            lblValid: "រចនាសម្ព័ន្ធអាសយដ្ឋានត្រឹមត្រូវ!",
            lblNoKhmer: "ប្រយ័ត្ន៖ ខ្វះតួអក្សរភាសាខ្មែរ!",
            btnCopy: "ចម្លងទិន្នន័យ",
            btnCopied: "បានចម្លង!",
            lat: "ខ្សែស្រប (Lat)",
            lng: "ខ្សែទទឹង (Lng)",
            clgPortal: "គេហទំព័រសហគមន៍ Local Guides ខ្មែរ",
            validationRun: "សូមជ្រើសរើសទីតាំងណាមួយលើ Google Maps ដើម្បីចាប់ផ្ដើមការវិភាគ។",
            noPlaceSelected: "មិនទាន់រកឃើញទីតាំងសកម្មឡើយ។ សូមចុចលើទីតាំង ឬស្វែងរកជាមុនសិន។",
            saved: "រក្សាទុកការកំណត់ជោគជ័យ!",
            zipTitle: "ស្វែងរក & ផ្ទៀងផ្ទាត់លេខកូដប្រៃសណីយ៍",
            zipDesc: "ស្វែងរកលេខកូដប្រៃសណីយ៍ផ្លូវការតាមបណ្តាខេត្ត/ក្រុង (ប្រកាស ៧៧)៖",
            zipSearchPlaceholder: "វាយឈ្មោះខេត្តដើម្បីស្វែងរក...",
            auditTitle: "ការវាយតម្លៃភាពពេញលេញនៃទីតាំង",
            auditComplete: "ល្អណាស់! ព័ត៌មានសំខាន់ៗត្រូវបានបំពេញពេញលេញ។",
            auditMissingPhone: "ខ្វះលេខទូរស័ព្ទ - គួរស្វែងរកបន្ថែម!",
            auditMissingHours: "ខ្វះម៉ោងបើក/បិទ - ជាឱកាសកែសម្រួលដើម្បីបានពិន្ទុ!",
            auditMissingWeb: "ខ្វះគេហទំព័រផ្លូវការ - ការចូលរួមចំណែកដ៏មានតម្លៃ!",
            reviewDrafterTitle: "ជំនួយការសរសេរមតិយោបល់ & រាប់តួអក្សរ",
            reviewCharCount: "ចំនួនតួអក្សរ៖",
            reviewPlaceholder: "សរសេរការវាយតម្លៃរបស់អ្នកនៅទីនេះ... (លើសពី ២០០ តួអក្សរ ដើម្បីទទួលបានពិន្ទុបន្ថែម!)",
            btnCopyForum: "ចម្លងទម្រង់ Markdown សម្រាប់ផុស",
            spamDetectorTitle: "ការពិនិត្យខ្លឹមសារស្ពែម & គោលការណ៍ណែនាំ",
            spamClean: "ឈ្មោះទីតាំងស្របតាមគោលការណ៍ណែនាំល្អ!",
            spamPhoneWarning: "ប្រកាសអាសន្ន៖ មានលេខទូរស័ព្ទក្នុងឈ្មោះទីតាំង! គួរតែស្នើកែសម្រួលដកចេញ។",
            spamEmojiWarning: "ប្រកាសអាសន្ន៖ មានប្រើប្រាស់រូបសញ្ញា Emojis ក្នុងឈ្មោះទីតាំង ដែលផ្ទុយពីគោលការណ៍ណែនាំ។",
            spamKeywordsWarning: "ប្រកាសអាសន្ន៖ មានពាក្យផ្សព្វផ្សាយពាណិជ្ជកម្ម (លក់, ថោក, បញ្ចុះតម្លៃ...) ក្នុងឈ្មោះទីតាំង។",
            bilingualTitle: "ការពិនិត្យឈ្មោះពីរភាសា (ខ្មែរ-អង់គ្លេស)",
            bilingualOk: "ឈ្មោះមានពីរភាសាត្រឹមត្រូវ (ខ្មែរ + ឡាតាំង)!",
            bilingualMissingKhmer: "ឈ្មោះខ្វះតួអក្សរខ្មែរ! គួរតែស្នើបន្ថែមឈ្មោះជាភាសាខ្មែរ។",
            bilingualMissingLatin: "ឈ្មោះខ្វះតួអក្សរឡាតាំង/អង់គ្លេស! គួរតែស្នើបន្ថែមទម្រង់៖ ឈ្មោះខ្មែរ (English Name)។",
            suggestedZipLabel: "លេខកូដប្រៃសណីយ៍ផ្លូវការសម្រាប់ខេត្តនេះ (ប្រកាស ៧៧)៖",
            socialAuditTitle: "ការពិនិត្យបណ្តាញទំនាក់ទំនងឌីជីថល",
            socialWebOk: "មានចុះបញ្ជីគេហទំព័រផ្លូវការច្បាស់លាស់។",
            socialSmeLink: "រកឃើញតំណភ្ជាប់បណ្តាញសង្គម (Facebook/Telegram) ដែលសមស្របបំផុតសម្រាប់អាជីវកម្មនៅកម្ពុជា!",
            socialNoPresence: "មិនមានតំណភ្ជាប់គេហទំព័រទេ។ គួរតែស្វែងរកគណនី Facebook ឬ Telegram មកដាក់បន្ថែម!",

            // Contributions Tracker Additions Khmer
            trackerTitle: "ការត្រួតពិនិត្យការរួមចំណែក",
            trackerDesc: "វិភាគ និងតម្រងការកែសម្រួលផែនទីរបស់អ្នកនៅលើទំព័រ Google Contributions។",
            trackerNoPage: "ដើម្បីប្រើប្រាស់មុខងារនេះ សូមបើកទំព័រ Contributions -> Edits នៅលើ Google Maps។",
            trackerTotal: "ការកែសម្រួលដែលបានវិភាគ",
            trackerApproved: "បានអនុវត្ត/យល់ព្រម",
            trackerPending: "កំពុងត្រួតពិនិត្យ",
            trackerRejected: "មិនបានអនុវត្ត/ច្រានចោល",
            btnAutoScrollOn: "ចាប់ផ្តើមទាញយកស្វ័យប្រវត្ត",
            btnAutoScrollOff: "បញ្ឈប់ទាញយកស្វ័យប្រវត្ត",
            lblSearchEdits: "ស្វែងរកឈ្មោះ/ប្រភេទកែសម្រួល៖",
            lblThemeLight: "ពន្លឺ",
            lblThemeDark: "ងងឹត",
            mapLinks: "បើកក្នុង៖",
            osm: "OpenStreetMap",
            gearth: "Google Earth Web",
            gmaps: "លីង Maps ស្អាត",
            lblFilterType: "តម្រងតាមប្រភេទកែសម្រួល៖",
            lblFilterDate: "តម្រងតាមកាលបរិច្ឆេទ៖",
            lblStartDate: "ថ្ងៃចាប់ផ្ដើម៖",
            lblEndDate: "ថ្ងៃបញ្ចប់៖",
            btnToday: "ថ្ងៃនេះ",
            btnYesterday: "ម្សិលមិញ",
            btnLast7: "៧ ថ្ងៃមុន",
            btnLast30: "៣០ ថ្ងៃមុន",
            btnClearDate: "សម្អាតតម្រងថ្ងៃខែ",
            lblGoToEdit: "ស្វែងរកទៅកាន់លេខរៀបតាមលំដាប់៖",
            btnGo: "ទៅកាន់",
            btnShowNumbers: "បង្ហាញលេខរៀបតាមលំដាប់",
            btnHideNumbers: "លាក់លេខរៀបតាមលំដាប់"
        }
    };

    const postalCodes = {
        "Phnom Penh (ភ្នំពេញ)": { code6: "120000", code8: "12000000" },
        "Siem Reap (សៀមរាប)": { code6: "170000", code8: "17000000" },
        "Battambang (បាត់ដំបង)": { code6: "020000", code8: "02000000" },
        "Preah Sihanouk (ព្រះសីហនុ)": { code6: "180000", code8: "18000000" },
        "Kampot (កំពត)": { code6: "070000", code8: "07000000" },
        "Kandal (កណ្តាល)": { code6: "080000", code8: "08000000" },
        "Banteay Meanchey (បន្ទាយមានជ័យ)": { code6: "010000", code8: "01000000" },
        "Kampong Cham (កំពង់ចាម)": { code6: "030000", code8: "03000000" },
        "Kampong Chhnang (កំពង់ឆ្នាំង)": { code6: "040000", code8: "04000000" },
        "Kampong Speu (កំពង់ស្ពឺ)": { code6: "050000", code8: "05000000" },
        "Kampong Thom (កំពង់ធំ)": { code6: "060000", code8: "06000000" },
        "Koh Kong (កោះកុង)": { code6: "090000", code8: "09000000" },
        "Kratie (ក្រចេះ)": { code6: "100000", code8: "10000000" },
        "Mondulkiri (មណ្ឌលគិរី)": { code6: "110000", code8: "11000000" },
        "Preah Vihear (ព្រះវិហារ)": { code6: "130000", code8: "13000000" },
        "Prey Veng (ព្រៃវែង)": { code6: "140000", code8: "14000000" },
        "Pursat (ពោធិ៍សាត់)": { code6: "150000", code8: "15000000" },
        "Ratanakiri (រតនគិរី)": { code6: "160000", code8: "16000000" },
        "Stung Treng (ស្ទឹងត្រែង)": { code6: "190000", code8: "19000000" },
        "Svay Rieng (ស្វាយរៀង)": { code6: "200000", code8: "20000000" },
        "Takeo (តាកែវ)": { code6: "210000", code8: "21000000" },
        "Kep (កែប)": { code6: "220000", code8: "22000000" },
        "Pailin (ប៉ៃលិន)": { code6: "230000", code8: "23000000" },
        "Oddar Meanchey (ឧត្តរមានជ័យ)": { code6: "240000", code8: "24000000" },
        "Tboung Khmum (ត្បូងឃ្មុំ)": { code6: "250000", code8: "25000000" }
    };

    const provinceKeywords = {
        "phnom penh": "Phnom Penh (ភ្នំពេញ)", "siem reap": "Siem Reap (សៀមរាប)", "battambang": "Battambang (បាត់ដំបង)", "sihanouk": "Preah Sihanouk (ព្រះសីហនុ)", "kampot": "Kampot (កំពត)", "kandal": "Kandal (កណ្តាល)", "banteay meanchey": "Banteay Meanchey (បន្ទាយមានជ័យ)", "kampong cham": "Kampong Cham (កំពង់ចាម)", "kampong chhnang": "Kampong Chhnang (កំពង់ឆ្នាំង)", "kampong speu": "Kampong Speu (កំពង់ស្ពឺ)", "kampong thom": "Kampong Thom (កំពង់ធំ)", "koh kong": "Koh Kong (កោះកុង)", "kratie": "Kratie (ក្រចេះ)", "mondulkiri": "Mondulkiri (មណ្ឌលគិរី)", "preah vihear": "Preah Vihear (ព្រះវិហារ)", "prey veng": "Prey Veng (ព្រៃវែង)", "pursat": "Pursat (ពោធិ៍សាត់)", "ratanakiri": "Ratanakiri (រតនគិរី)", "stung treng": "Stung Treng (ស្ទឹងត្រែង)", "svay rieng": "Svay Rieng (ស្វាយរៀង)", "takeo": "Takeo (តាកែវ)", "kep": "Kep (កែប)", "pailin": "Pailin (ប៉ៃលិន)", "oddar meanchey": "Oddar Meanchey (ឧត្តរមានជ័យ)", "tboung khmum": "Tboung Khmum (ត្បូងឃ្មុំ)",
        "ភ្នំពេញ": "Phnom Penh (ភ្នំពេញ)", "សៀមរាប": "Siem Reap (សៀមរាប)", "បាត់ដំបង": "Battambang (បាត់ដំបង)", "ព្រះសីហនុ": "Preah Sihanouk (ព្រះសីហនុ)", "កំពត": "Kampot (កំពត)", "កណ្តាល": "Kandal (កណ្តាល)", "បន្ទាយមានជ័យ": "Banteay Meanchey (បន្ទាយមានជ័យ)", "កំពង់ចាម": "Kampong Cham (កំពង់ចាម)", "កំពង់ឆ្នាំង": "Kampong Chhnang (កំពង់ឆ្នាំង)", "កំពង់ស្ពឺ": "Kampong Speu (កំពង់ស្ពឺ)", "កំពង់ធំ": "Kampong Thom (កំពង់ធំ)", "កោះកុង": "Koh Kong (កោះកុង)", "ក្រចេះ": "Kratie (ក្រចេះ)", "មណ្ឌលគិរី": "Mondulkiri (មណ្ឌលគិរី)", "ព្រះវិហារ": "Preah Vihear (ព្រះវិហារ)", "ព្រៃវែង": "Prey Veng (ព្រៃវែង)", "ពោធិ៍សាត់": "Pursat (ពោធិ៍សាត់)", "រតនគិរី": "Ratanakiri (រតនគិរី)", "ស្ទឹងត្រែង": "Stung Treng (ស្ទឹងត្រែង)", "ស្វាយរៀង": "Svay Rieng (ស្វាយរៀង)", "តាកែវ": "Takeo (តាកែវ)", "កែប": "Kep (កែប)", "ប៉ៃលិន": "Pailin (ប៉ៃលិន)", "ឧត្តរមានជ័យ": "Oddar Meanchey (ឧត្តរមានជ័យ)", "ត្បូងឃ្មុំ": "Tboung Khmum (ត្បូងឃ្មុំ)"
    };

    let currentLang = GM_getValue("gmaps_kh_lang", "kh");
    let currentTheme = GM_getValue("gmaps_kh_theme", "");

    if (!currentTheme) {
        currentTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }

    let activePlaceData = { name: "", fullAddress: "", lat: "", lng: "" };

    let autoScrollInterval = null;
    let editsMutationObserver = null;
    let editCardsList = [];
    let activeTrackerFilter = "all";
    let activeTypeFilter = "all";
    let currentDateFilterStart = null;
    let currentDateFilterEnd = null;
    let numberingEnabled = GM_getValue("gmaps_kh_numbering", true);
    let accumulatedEdits = new Map();

    const container = document.createElement('div');
    container.id = 'gmaps-kh-helper-root';
    document.body.appendChild(container);
    const shadow = container.attachShadow({ mode: 'open' });

    const cssStyle = `
        @import url('https://fonts.googleapis.com/css2?family=Kantumruy+Pro:wght@300;400;600;700&family=Plus+Jakarta+Sans:wght@300;400;600;700&display=swap');

        :host {
            --kh-gold: #D4AF37;
            --kh-gold-hover: #F3CD57;
            --kh-teal: #10B981;
            --kh-blue: #2563EB;
            font-family: 'Kantumruy Pro', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
            transition: all 0.3s ease;
        }

        :host([theme="dark"]) {
            --kh-bg: rgba(18, 18, 22, 0.98);
            --kh-card-bg: rgba(255, 255, 255, 0.04);
            --kh-border: rgba(255, 255, 255, 0.08);
            --kh-text-main: #F3F4F6;
            --kh-text-muted: #9CA3AF;
            --kh-scroll-track: rgba(255, 255, 255, 0.02);
            --kh-scroll-thumb: rgba(255, 255, 255, 0.12);
            --kh-input-bg: rgba(0, 0, 0, 0.5);
            --kh-badge-success-bg: rgba(16, 185, 129, 0.15);
            --kh-badge-success-text: #34D399;
            --kh-badge-warning-bg: rgba(245, 158, 11, 0.15);
            --kh-badge-warning-text: #FBBF24;
            --kh-badge-danger-bg: rgba(239, 68, 68, 0.15);
            --kh-badge-danger-text: #F87171;
            --kh-header-bg: rgba(15, 23, 42, 0.9);
        }

        :host([theme="light"]) {
            --kh-bg: rgba(255, 255, 255, 0.98);
            --kh-card-bg: rgba(0, 0, 0, 0.03);
            --kh-border: rgba(0, 0, 0, 0.08);
            --kh-text-main: #111827;
            --kh-text-muted: #4B5563;
            --kh-scroll-track: rgba(0, 0, 0, 0.02);
            --kh-scroll-thumb: rgba(0, 0, 0, 0.15);
            --kh-input-bg: rgba(255, 255, 255, 0.9);
            --kh-badge-success-bg: rgba(16, 185, 129, 0.12);
            --kh-badge-success-text: #059669;
            --kh-badge-warning-bg: rgba(245, 158, 11, 0.12);
            --kh-badge-warning-text: #D97706;
            --kh-badge-danger-bg: rgba(239, 68, 68, 0.12);
            --kh-badge-danger-text: #DC2626;
            --kh-header-bg: rgba(241, 245, 249, 0.95);
        }

        .viewport-hud {
            position: fixed;
            bottom: 24px;
            left: 80px;
            background: var(--kh-bg);
            border: 1px solid var(--kh-border);
            color: var(--kh-text-main);
            padding: 8px 14px;
            border-radius: 12px;
            font-size: 11.5px;
            z-index: 9999;
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
            backdrop-filter: blur(10px);
            display: none;
            align-items: center;
            gap: 10px;
            font-weight: 600;
        }

        .helper-trigger {
            position: fixed;
            bottom: 110px;
            right: 12px;
            width: 58px;
            height: 58px;
            background: linear-gradient(135deg, #1e3a8a, #0f172a);
            border: 2px solid var(--kh-gold);
            border-radius: 50%;
            cursor: pointer;
            box-shadow: 0 10px 25px rgba(0,0,0,0.5);
            z-index: 99999;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 26px;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            animation: pulse-ring 3.5s infinite;
        }

        .helper-trigger:hover {
            transform: scale(1.1) rotate(8deg);
            box-shadow: 0 15px 30px rgba(212, 175, 55, 0.45);
        }

        @keyframes pulse-ring {
            0% { box-shadow: 0 0 0 0 rgba(212, 175, 55, 0.5); }
            70% { box-shadow: 0 0 0 12px rgba(212, 175, 55, 0); }
            100% { box-shadow: 0 0 0 0 rgba(212, 175, 55, 0); }
        }

        .sidebar {
            position: fixed;
            top: 60px;
            right: -425px;
            width: 395px;
            height: calc(100vh - 120px);
            background: var(--kh-bg);
            border-left: 2px solid var(--kh-border);
            border-radius: 20px 0 0 20px;
            box-shadow: -12px 0 45px rgba(0, 0, 0, 0.5);
            z-index: 99998;
            transition: right 0.45s cubic-bezier(0.16, 1, 0.3, 1);
            backdrop-filter: blur(20px);
            display: flex;
            flex-direction: column;
            color: var(--kh-text-main);
            overflow: hidden;
        }

        .sidebar.open { right: 0; }

        .header {
            padding: 16px 20px;
            background: var(--kh-header-bg);
            border-bottom: 2px solid rgba(212, 175, 55, 0.2);
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .header-title-area { display: flex; align-items: center; gap: 12px; }
        .header-flag { font-size: 32px; }
        .header h1 { margin: 0; font-size: 16px; font-weight: 700; color: var(--kh-gold); letter-spacing: 0.5px; }
        .header p { margin: 2px 0 0 0; font-size: 11px; color: var(--kh-text-muted); }
        .close-btn { background: none; border: none; color: var(--kh-text-muted); font-size: 24px; cursor: pointer; transition: color 0.2s; }
        .close-btn:hover { color: #EF4444; }

        .tab-bar { display: flex; background: rgba(0,0,0,0.15); border-bottom: 1px solid var(--kh-border); overflow-x: auto; }
        .tab { flex: 1; padding: 12px 6px; text-align: center; font-size: 11px; font-weight: 600; cursor: pointer; border-bottom: 2px solid transparent; color: var(--kh-text-muted); transition: all 0.2s; white-space: nowrap; }
        .tab.active { color: var(--kh-gold); border-bottom-color: var(--kh-gold); background: rgba(255,255,255,0.04); }

        .content-panel { flex: 1; padding: 16px; overflow-y: auto; display: flex; flex-direction: column; gap: 14px; }
        .tab-content { display: none; flex-direction: column; gap: 12px; }
        .tab-content.active { display: flex; }

        .card { background: var(--kh-card-bg); border: 1px solid var(--kh-border); border-radius: 12px; padding: 12px 14px; }
        .card-title { font-size: 12.5px; font-weight: 700; color: var(--kh-gold); margin-bottom: 8px; display: flex; align-items: center; gap: 6px; }
        
        .btn-row { display: flex; gap: 8px; margin-top: 6px; }
        .btn-primary { background: linear-gradient(135deg, var(--kh-gold) 0%, #B89020 100%); color: #111; font-weight: 700; border: none; border-radius: 8px; padding: 8px 12px; cursor: pointer; transition: all 0.2s; font-size: 11px; text-align: center; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
        .btn-primary:hover { opacity: 0.95; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(212,175,55,0.3); }
        .btn-secondary { background: rgba(255, 255, 255, 0.07); color: var(--kh-text-main); font-weight: 600; border: 1px solid var(--kh-border); border-radius: 8px; padding: 8px 12px; cursor: pointer; transition: all 0.2s; font-size: 11px; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
        .btn-secondary:hover { background: rgba(255, 255, 255, 0.14); }

        input[type="text"], input[type="number"], input[type="date"], textarea, select { width: 100%; background: var(--kh-input-bg); border: 1px solid var(--kh-border); border-radius: 8px; padding: 8px 12px; color: var(--kh-text-main); font-size: 12px; box-sizing: border-box; outline: none; transition: border-color 0.2s; }
        input[type="text"]:focus, input[type="number"]:focus, input[type="date"]:focus, textarea:focus, select:focus { border-color: var(--kh-gold); }

        .zip-grid { display: grid; grid-template-columns: 1fr auto auto; gap: 6px; max-height: 250px; overflow-y: auto; padding-right: 4px; }
        .zip-row { display: contents; }
        .zip-name { font-size: 11.5px; padding: 6px; border-bottom: 1px solid var(--kh-border); }
        .zip-code { font-family: monospace; font-weight: 700; color: var(--kh-gold); padding: 6px; border-bottom: 1px solid var(--kh-border); text-align: right; cursor: pointer; }
        .zip-code:hover { color: var(--kh-gold-hover); text-decoration: underline; }

        .review-status-bar { display: flex; justify-content: space-between; align-items: center; font-size: 11px; margin-top: 4px; }
        .status-badge { padding: 2px 6px; border-radius: 4px; font-weight: bold; }

        .badge { display: inline-flex; align-items: center; padding: 4px 8px; border-radius: 6px; font-size: 10.5px; font-weight: bold; margin: 2px 0; width: fit-content; }
        .badge-success { background: var(--kh-badge-success-bg); color: var(--kh-badge-success-text); border: 1px solid rgba(16, 185, 129, 0.3); }
        .badge-warning { background: var(--kh-badge-warning-bg); color: var(--kh-badge-warning-text); border: 1px solid rgba(245, 158, 11, 0.3); }
        .badge-danger { background: var(--kh-badge-danger-bg); color: var(--kh-badge-danger-text); border: 1px solid rgba(239, 68, 68, 0.3); }

        .link-list { display: flex; flex-direction: column; gap: 8px; }
        .map-link-btn { display: flex; align-items: center; justify-content: space-between; background: var(--kh-card-bg); border: 1px solid var(--kh-border); border-radius: 10px; padding: 10px 14px; color: var(--kh-text-main); text-decoration: none; font-size: 12.5px; transition: all 0.2s; }
        .map-link-btn:hover { background: rgba(212, 175, 55, 0.08); border-color: var(--kh-gold); transform: translateX(4px); }

        .footer { padding: 10px 18px; background: var(--kh-header-bg); border-top: 1px solid var(--kh-border); display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: var(--kh-text-muted); }
        .community-link { color: var(--kh-gold); text-decoration: none; font-weight: 700; }
        .community-link:hover { text-decoration: underline; }
        .lang-toggle, .theme-toggle { cursor: pointer; color: var(--kh-gold); font-weight: bold; }

        .info-row { display: flex; justify-content: space-between; align-items: center; font-size: 11.5px; margin-bottom: 6px; border-bottom: 1px dashed var(--kh-border); padding-bottom: 6px; }
        .info-label { color: var(--kh-text-muted); }
        .info-value { color: var(--kh-text-main); font-weight: 600; font-family: monospace; }

        .stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 10px; }
        .stat-item { background: rgba(0, 0, 0, 0.05); border: 1px solid var(--kh-border); border-radius: 8px; padding: 8px; text-align: center; }
        .stat-val { font-size: 16px; font-weight: bold; color: var(--kh-gold); margin-bottom: 2px; }
        .stat-lbl { font-size: 9px; color: var(--kh-text-muted); }

        .filter-badges { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
        .filter-badge { padding: 4px 10px; border-radius: 20px; font-size: 10px; font-weight: bold; cursor: pointer; border: 1px solid var(--kh-border); background: var(--kh-card-bg); color: var(--kh-text-muted); transition: all 0.2s; }
        .filter-badge.active { background: var(--kh-gold); color: #111; border-color: var(--kh-gold); }

        .nested-filter-title { font-size: 11px; font-weight: bold; margin-top: 8px; margin-bottom: 4px; color: var(--kh-gold); }
        .date-btn-grid { display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 4px; margin-top: 4px; }
        .date-quick-btn { padding: 4px; font-size: 10px; font-weight: bold; border-radius: 4px; border: 1px solid var(--kh-border); background: rgba(255,255,255,0.05); color: var(--kh-text-main); cursor: pointer; text-align: center; }
        .date-quick-btn:hover { background: rgba(255,255,255,0.15); }

        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: var(--kh-scroll-track); }
        ::-webkit-scrollbar-thumb { background: var(--kh-scroll-thumb); border-radius: 3px; }
    `;

    const styleSheet = document.createElement('style');
    styleSheet.type = 'text/css';
    styleSheet.appendChild(document.createTextNode(cssStyle));
    shadow.appendChild(styleSheet);

    container.setAttribute('theme', currentTheme);

    const uiDOM = document.createElement('div');
    uiDOM.innerHTML = `
        <button class="helper-trigger" id="kh-fab">🇰🇭</button>
        <div class="viewport-hud" id="clg-hud"></div>

        <div class="sidebar" id="kh-sidebar">
            <div class="header">
                <div class="header-title-area">
                    <span class="header-flag">🇰🇭</span>
                    <div>
                        <h1 id="txt-header-title">Google Local Guides ខ្មែរ</h1>
                        <p id="txt-header-subtitle">Community Suite v1.7.1</p>
                    </div>
                </div>
                <button class="close-btn" id="kh-close">×</button>
            </div>

            <div class="tab-bar">
                <div class="tab active" data-tab="tab-map" id="tab-btn-map">Map Tools</div>
                <div class="tab" data-tab="tab-lg" id="tab-btn-lg">Completeness Audit</div>
                <div class="tab" data-tab="tab-zip" id="tab-btn-zip">Postal Codes</div>
                <div class="tab" data-tab="tab-tracker" id="tab-btn-tracker">My Edits</div>
                <div class="tab" data-tab="tab-links" id="tab-btn-links">Links</div>
                <div class="tab" data-tab="tab-settings" id="tab-btn-settings">Settings</div>
            </div>

            <div class="content-panel">

                <!-- TAB 1: Map Tools -->
                <div class="tab-content active" id="tab-map">
                    <button class="btn-primary" id="btn-manual-scrape" style="width: 100%;">Analyze Active Place</button>

                    <div class="card">
                        <div class="card-title">📍 <span id="txt-lbl-coords">Coordinates Details</span></div>
                        <div class="info-row">
                            <span class="info-label">Decimal Degrees</span>
                            <span class="info-value" id="val-coords-dd">-</span>
                        </div>
                        <div class="info-row" style="border:none; padding-bottom:0;">
                            <span class="info-label">GeoJSON Point</span>
                            <span class="info-value" id="val-coords-geojson" style="font-size:9.5px; max-width:180px; overflow:hidden; text-overflow:ellipsis;">-</span>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-title">🗺️ <span id="txt-lbl-address">Khmer Address Validation</span></div>
                        <div id="validation-panel">
                            <p style="font-size: 12px; color: var(--kh-text-muted);" id="txt-validation-run">
                                Select a place in Google Maps to audit its attributes.
                            </p>
                        </div>
                        <div id="scraped-place-details" style="display:none; margin-top:10px;">
                            <div class="info-row" style="border:none; padding-bottom:0;">
                                <span class="info-label">Place Name:</span>
                                <span class="info-value" id="val-scraped-name" style="font-family:inherit; color:var(--kh-gold);">-</span>
                            </div>
                        </div>
                    </div>

                    <!-- Suggested Postal Code Context Card -->
                    <div class="card" id="card-suggested-zip" style="display:none;">
                        <div class="card-title">📮 <span id="txt-suggested-zip-label">Suggested Zip Codes for this Province (Prakas 77):</span></div>
                        <div class="info-row">
                            <span class="info-label" id="val-suggested-province-name">-</span>
                            <span style="display: flex; gap: 8px;">
                                <span class="info-value" id="val-suggested-zip-6" style="color:var(--kh-gold); font-size:12px; font-weight:bold; cursor:pointer;" title="Click to Copy (6-Digit)">-</span>
                                <span style="color:var(--kh-text-muted)">|</span>
                                <span class="info-value" id="val-suggested-zip-8" style="color:var(--kh-gold); font-size:12px; font-weight:bold; cursor:pointer;" title="Click to Copy (8-Digit)">-</span>
                            </span>
                        </div>
                    </div>

                    <div class="btn-row">
                        <button class="btn-secondary" id="btn-copy-all" style="flex:1; display:none;">Copy Details</button>
                        <button class="btn-primary" id="btn-copy-forum" style="flex:1; display:none;">Copy Forum Markdown</button>
                    </div>
                </div>

                <!-- TAB 2: Completeness & Quality Audits -->
                <div class="tab-content" id="tab-lg">
                    <div class="card">
                        <div class="card-title">⚠️ <span id="txt-spam-title">Spam & Guidelines Check</span></div>
                        <div id="spam-audit-results-panel">
                            <p style="font-size:11.5px; color:var(--kh-text-muted); margin:0;">Run an active place analysis to perform spelling & spam audit.</p>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-title">🌐 <span id="txt-bilingual-title">Bilingual Title Check</span></div>
                        <div id="bilingual-results-panel">
                            <p style="font-size:11.5px; color:var(--kh-text-muted); margin:0;">Analyze a place to inspect bilingual title formats.</p>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-title">🛡️ <span id="txt-audit-title">Local Guides Completeness Audit</span></div>
                        <div id="audit-results-panel">
                            <p style="font-size:11.5px; color:var(--kh-text-muted); margin:0;">Run an active place analysis to see profile gap parameters.</p>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-title">📱 <span id="txt-social-title">Digital Presence Audit</span></div>
                        <div id="social-audit-results-panel">
                            <p style="font-size:11.5px; color:var(--kh-text-muted); margin:0;">Analyze a place to verify website & social channels.</p>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-title">✍️ <span id="txt-review-title">Review Helper & Character Counter</span></div>
                        <textarea id="review-draft-area" rows="4" placeholder="Draft your review here... (Over 200 characters earns bonus points!)"></textarea>
                        <div class="review-status-bar">
                            <span style="font-size:11.5px;"><span id="txt-char-count">Character Count:</span> <strong id="lbl-char-val">0</strong></span>
                            <span class="status-badge" id="lbl-char-status" style="background:rgba(239, 68, 68, 0.15); color:#F87171;">Short</span>
                        </div>
                        <div class="btn-row" style="margin-top:10px;">
                            <button class="btn-secondary" id="chip-template-food" style="padding:4px 8px; font-size:10px;">🍔 Food Spot Template</button>
                            <button class="btn-secondary" id="chip-template-heritage" style="padding:4px 8px; font-size:10px;">🏯 Temple/Heritage Template</button>
                        </div>
                    </div>
                </div>

                <!-- TAB 3: Postal Codes Lookup -->
                <div class="tab-content" id="tab-zip">
                    <div class="card">
                        <div class="card-title">📮 <span id="txt-zip-title">Cambodia Zip Lookup & Matcher</span></div>
                        <p style="font-size:11px; color:var(--kh-text-muted); margin-top:0;" id="txt-zip-desc">
                            Search or browse official Cambodian postal codes:
                        </p>
                        <div style="margin-bottom: 12px;">
                            <input type="text" id="input-zip-search" placeholder="Search province..." />
                        </div>
                        <div class="zip-grid" id="zip-code-list-container"></div>
                    </div>
                </div>

                <!-- TAB 4: Contributions & Edits Tracker -->
                <div class="tab-content" id="tab-tracker">
                    <div class="card">
                        <div class="card-title">📊 <span id="txt-tracker-title">My Contributions Monitor</span></div>
                        <p style="font-size:11.5px; color:var(--kh-text-muted); margin-top:0; line-height:1.4;" id="txt-tracker-desc">
                            Analyze, count, and export your map edits on your Google Contributions page.
                        </p>

                        <div id="tracker-page-warning" class="badge badge-warning" style="width:100%; box-sizing:border-box; margin-bottom:10px; text-align:center;">
                            ⚠️ <span id="txt-tracker-no-page">To use this, open your Contributions -> Edits page on Google Maps.</span>
                        </div>

                        <div style="display:flex; gap:8px; margin-bottom:12px;">
                            <button class="btn-primary" id="btn-tracker-scroll" style="flex:1;">Enable Auto Load</button>
                            <button class="btn-secondary" id="btn-tracker-export" style="flex:1;">Export to CSV</button>
                        </div>

                        <div class="stats-grid">
                            <div class="stat-item"><div class="stat-val" id="stat-total">0</div><div class="stat-lbl" id="lbl-stat-total">Total Scraped</div></div>
                            <div class="stat-item"><div class="stat-val" id="stat-approved">0</div><div class="stat-lbl" id="lbl-stat-approved" style="color:#10B981;">Approved</div></div>
                            <div class="stat-item"><div class="stat-val" id="stat-pending">0</div><div class="stat-lbl" id="lbl-stat-pending" style="color:#F59E0B;">Pending</div></div>
                            <div class="stat-item"><div class="stat-val" id="stat-rejected">0</div><div class="stat-lbl" id="lbl-stat-rejected" style="color:#EF4444;">Rejected</div></div>
                        </div>

                        <!-- Text Search Filter -->
                        <div style="margin-bottom:10px;">
                            <label style="font-size:11px; font-weight:600; display:block; margin-bottom:4px;" id="lbl-search-edits">Search Edits:</label>
                            <input type="text" id="input-tracker-search" placeholder="Type name to filter..." />
                        </div>

                        <!-- Status badges filter row -->
                        <div class="filter-badges">
                            <span class="filter-badge active" data-filter="all">All</span>
                            <span class="filter-badge" data-filter="approved">Approved</span>
                            <span class="filter-badge" data-filter="pending">Pending</span>
                            <span class="filter-badge" data-filter="rejected">Rejected</span>
                        </div>

                        <!-- Dynamic Type Filter Dropdown Selector -->
                        <div style="margin-bottom:10px;">
                            <label class="nested-filter-title" id="lbl-tracker-filter-type">Filter by Edit Type:</label>
                            <select id="select-tracker-type">
                                <option value="all" selected>All Types</option>
                            </select>
                        </div>

                        <!-- Date Range Filters -->
                        <div style="margin-bottom:12px; border-top: 1px dashed var(--kh-border); padding-top:8px;">
                            <label class="nested-filter-title" id="lbl-tracker-filter-date">Filter by Date Range:</label>
                            <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-top:4px;">
                                <div>
                                    <span style="font-size:9.5px; color:var(--kh-text-muted);" id="lbl-tracker-start-date">Start Date:</span>
                                    <input type="date" id="input-date-start" />
                                </div>
                                <div>
                                    <span style="font-size:9.5px; color:var(--kh-text-muted);" id="lbl-tracker-end-date">End Date:</span>
                                    <input type="date" id="input-date-end" />
                                </div>
                            </div>
                            <div class="date-btn-grid">
                                <button class="date-quick-btn" id="btn-date-today">Today</button>
                                <button class="date-quick-btn" id="btn-date-yesterday">Y'day</button>
                                <button class="date-quick-btn" id="btn-date-7d">7 Days</button>
                                <button class="date-quick-btn" id="btn-date-30d">30 Days</button>
                            </div>
                            <button class="btn-secondary" id="btn-date-clear" style="width:100%; margin-top:6px; padding:4px; font-size:10px;">Clear Date Filter</button>
                        </div>

                        <!-- Go To Card Position Index Module -->
                        <div style="margin-bottom:10px; border-top: 1px dashed var(--kh-border); padding-top:8px;">
                            <label class="nested-filter-title" id="lbl-tracker-goto">Go to visible edit number:</label>
                            <div style="display:flex; gap:6px; margin-top:4px;">
                                <input type="number" id="input-goto-index" placeholder="e.g. 1" min="1" style="flex:1;" />
                                <button class="btn-primary" id="btn-goto-run" style="padding:4px 14px;">Go</button>
                            </div>
                        </div>

                        <!-- List numbering switch button -->
                        <button class="btn-secondary" id="btn-toggle-numbering" style="width:100%; font-size:10.5px; padding:6px; margin-top:4px;">Hide Card Numbers</button>
                    </div>
                </div>

                <!-- TAB 5: Links -->
                <div class="tab-content" id="tab-links">
                    <div style="font-size: 12px; margin-bottom: 10px;" id="txt-map-links">Open Viewport In:</div>
                    <div class="link-list">
                        <a href="https://cambodialocalguides.net" target="_blank" class="map-link-btn" style="border-color:var(--kh-gold); background:rgba(212,175,55,0.05);">
                            <span>🇰🇭 <strong id="lbl-link-clg">Cambodia Local Guides Portal</strong></span>
                            <span>➔</span>
                        </a>
                        <a href="#" target="_blank" class="map-link-btn" id="link-osm">
                            <span>🗺️ <strong id="lbl-link-osm">OpenStreetMap</strong></span>
                            <span>➔</span>
                        </a>
                        <a href="#" target="_blank" class="map-link-btn" id="link-gearth">
                            <span>🌍 <strong id="lbl-link-gearth">Google Earth Web</strong></span>
                            <span>➔</span>
                        </a>
                        <a href="#" target="_blank" class="map-link-btn" id="link-gmaps-clean">
                            <span>📍 <strong id="lbl-link-gmaps">Google Maps (Clean Link)</strong></span>
                            <span>➔</span>
                        </a>
                    </div>
                </div>

                <!-- TAB 6: Settings -->
                <div class="tab-content" id="tab-settings">
                    <div class="card">
                        <div class="card-title">⚙️ Preferences</div>
                        <div class="info-row" style="margin-bottom:12px;">
                            <span class="info-label">Active Language</span>
                            <span class="info-value" id="val-pref-lang" style="color:var(--kh-gold); cursor:pointer;">English</span>
                        </div>
                        <div class="info-row" style="margin-bottom:12px;">
                            <span class="info-label">Theme Mode</span>
                            <span class="info-value" id="val-pref-theme" style="color:var(--kh-gold); cursor:pointer;">Dark</span>
                        </div>
                        <p style="font-size:11px; color:var(--kh-text-muted); line-height:1.4;">
                            Adjusting settings modifies elements immediately. Keep track of your map metrics dynamically!
                        </p>
                    </div>
                </div>

            </div>

            <!-- Dashboard Footer -->
            <div class="footer">
                <div>Powered by <a href="https://cambodialocalguides.net" target="_blank" class="community-link">CLG Community</a></div>
                <div style="display:flex; gap:8px;">
                    <div class="theme-toggle" id="btn-toggle-theme">🌙 Dark</div>
                    <div style="color:var(--kh-text-muted)">|</div>
                    <div class="lang-toggle" id="btn-toggle-lang">🌐 English</div>
                </div>
            </div>
        </div>
    `;
    shadow.appendChild(uiDOM);

    const fab = shadow.getElementById('kh-fab');
    const sidebar = shadow.getElementById('kh-sidebar');
    const closeBtn = shadow.getElementById('kh-close');
    const tabs = shadow.querySelectorAll('.tab');
    const tabContents = shadow.querySelectorAll('.tab-content');
    const btnToggleLang = shadow.getElementById('btn-toggle-lang');
    const btnToggleTheme = shadow.getElementById('btn-toggle-theme');
    const valPrefLang = shadow.getElementById('val-pref-lang');
    const valPrefTheme = shadow.getElementById('val-pref-theme');

    const btnManualScrape = shadow.getElementById('btn-manual-scrape');
    const valCoordsDd = shadow.getElementById('val-coords-dd');
    const valCoordsGeojson = shadow.getElementById('val-coords-geojson');

    const validationPanel = shadow.getElementById('validation-panel');
    const scrapedPlaceDetails = shadow.getElementById('scraped-place-details');
    const valScrapedName = shadow.getElementById('val-scraped-name');
    const btnCopyAll = shadow.getElementById('btn-copy-all');
    const btnCopyForum = shadow.getElementById('btn-copy-forum');

    // Audit elements
    const spamAuditResultsPanel = shadow.getElementById('spam-audit-results-panel');
    const bilingualResultsPanel = shadow.getElementById('bilingual-results-panel');
    const auditResultsPanel = shadow.getElementById('audit-results-panel');
    const socialAuditResultsPanel = shadow.getElementById('social-audit-results-panel');
    const reviewDraftArea = shadow.getElementById('review-draft-area');
    const lblCharVal = shadow.getElementById('lbl-char-val');
    const lblCharStatus = shadow.getElementById('lbl-char-status');
    const chipTemplateFood = shadow.getElementById('chip-template-food');
    const chipTemplateHeritage = shadow.getElementById('chip-template-heritage');

    // Postal Search elements
    const inputZipSearch = shadow.getElementById('input-zip-search');
    const zipCodeListContainer = shadow.getElementById('zip-code-list-container');
    const cardSuggestedZip = shadow.getElementById('card-suggested-zip');
    const valSuggestedProvinceName = shadow.getElementById('val-suggested-province-name');
    const valSuggestedZip6 = shadow.getElementById('val-suggested-zip-6');
    const valSuggestedZip8 = shadow.getElementById('val-suggested-zip-8');

    // Tracker UI Elements
    const btnTrackerScroll = shadow.getElementById('btn-tracker-scroll');
    const btnTrackerExport = shadow.getElementById('btn-tracker-export');
    const trackerPageWarning = shadow.getElementById('tracker-page-warning');
    const valStatTotal = shadow.getElementById('stat-total');
    const valStatApproved = shadow.getElementById('stat-approved');
    const valStatPending = shadow.getElementById('stat-pending');
    const valStatRejected = shadow.getElementById('stat-rejected');
    const inputTrackerSearch = shadow.getElementById('input-tracker-search');
    const filterBadges = shadow.querySelectorAll('.filter-badge');

    // Advanced Input Hooks
    const selectTrackerType = shadow.getElementById('select-tracker-type');
    const inputDateStart = shadow.getElementById('input-date-start');
    const inputDateEnd = shadow.getElementById('input-date-end');
    const btnDateToday = shadow.getElementById('btn-date-today');
    const btnDateYesterday = shadow.getElementById('btn-date-yesterday');
    const btnDate7d = shadow.getElementById('btn-date-7d');
    const btnDate30d = shadow.getElementById('btn-date-30d');
    const btnDateClear = shadow.getElementById('btn-date-clear');
    const inputGotoIndex = shadow.getElementById('input-goto-index');
    const btnGotoRun = shadow.getElementById('btn-goto-run');
    const btnToggleNumbering = shadow.getElementById('btn-toggle-numbering');

    // External Maps links
    const linkOsm = shadow.getElementById('link-osm');
    const linkGearth = shadow.getElementById('link-gearth');
    const linkGmapsClean = shadow.getElementById('link-gmaps-clean');

    renderZipCodeGrid();
    updateLanguageUI();
    updateThemeUI();

    fab.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        if (sidebar.classList.contains('open')) {
            scrapeMapCoordinates();
            scrapeActivePlaceDetails();
            checkContributionsPageStatus();
        }
    });

    closeBtn.addEventListener('click', () => { sidebar.classList.remove('open'); });

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(tc => tc.classList.remove('active'));

            tab.classList.add('active');
            const contentId = tab.getAttribute('data-tab');
            shadow.getElementById(contentId).classList.add('active');

            if (contentId === 'tab-links') {
                updateExternalMapLinks();
            } else if (contentId === 'tab-tracker') {
                checkContributionsPageStatus();
            }
        });
    });

    btnToggleLang.addEventListener('click', toggleLanguageState);
    valPrefLang.addEventListener('click', toggleLanguageState);
    btnToggleTheme.addEventListener('click', toggleThemeState);
    valPrefTheme.addEventListener('click', toggleThemeState);

    function toggleLanguageState() {
        currentLang = currentLang === "en" ? "kh" : "en";
        GM_setValue("gmaps_kh_lang", currentLang);
        updateLanguageUI();
        scrapeActivePlaceDetails();
        checkContributionsPageStatus();
    }

    function toggleThemeState() {
        currentTheme = currentTheme === "dark" ? "light" : "dark";
        GM_setValue("gmaps_kh_theme", currentTheme);
        container.setAttribute('theme', currentTheme);
        updateThemeUI();
    }

    function updateThemeUI() {
        const isDark = currentTheme === "dark";
        btnToggleTheme.textContent = isDark ? "🌙 Dark" : "☀️ Light";
        valPrefTheme.textContent = isDark ? "Dark" : "Light";
    }

    function showNotification(message) {
        let toast = shadow.getElementById('clg-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'clg-toast';
            toast.style.cssText = `
                position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%) translateY(20px);
                background: var(--kh-header-bg); color: var(--kh-text-main); border: 2px solid var(--kh-gold);
                padding: 10px 18px; border-radius: 12px; font-size: 12px; font-weight: 700;
                box-shadow: 0 10px 30px rgba(0,0,0,0.5); z-index: 100000;
                transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); pointer-events: none; opacity: 0;
                display: flex; align-items: center; gap: 8px;
            `;
            shadow.appendChild(toast);
        }
        toast.innerHTML = `<span>🇰🇭</span> ${message}`;
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(-50%) translateY(0)';
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-50%) translateY(20px)';
        }, 2200);
    }

    document.addEventListener('keydown', (e) => {
        const target = e.target;
        if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) return;
        if (e.key === '`') { e.preventDefault(); fab.click(); }
        if (e.key === 's' || e.key === 'S') { e.preventDefault(); btnManualScrape.click(); }
        if (e.key === 'c' || e.key === 'C') { e.preventDefault(); if (activePlaceData.name) btnCopyForum.click(); }
    });

    function renderZipCodeGrid(filterText = "") {
        zipCodeListContainer.innerHTML = "";
        const query = filterText.toLowerCase().trim();

        Object.keys(postalCodes).forEach(prov => {
            if (query && !prov.toLowerCase().includes(query) && !postalCodes[prov].code6.includes(query)) return;

            const row = document.createElement('div');
            row.className = 'zip-row';
            row.innerHTML = `
                <span class="zip-name" style="font-size:11px;">${prov}</span>
                <span class="zip-code" style="font-size:11px; padding:6px 3px;" title="Click to Copy (6-Digit)">${postalCodes[prov].code6}</span>
                <span class="zip-code" style="font-size:11px; padding:6px 3px; color: var(--kh-text-muted);" title="Click to Copy (8-Digit)">${postalCodes[prov].code8}</span>
            `;
            const spans = row.querySelectorAll('.zip-code');
            spans[0].addEventListener('click', (e) => { copyTextToClipboard(e.target.textContent, e.target); });
            spans[1].addEventListener('click', (e) => { copyTextToClipboard(e.target.textContent, e.target); });
            zipCodeListContainer.appendChild(row);
        });
    }

    inputZipSearch.addEventListener('input', (e) => { renderZipCodeGrid(e.target.value); });

    chipTemplateFood.addEventListener('click', () => {
        reviewDraftArea.value = currentLang === "kh"
            ? "ទីតាំងនេះមានសេវាកម្មល្អ និងម្ហូបឆ្ងាញ់ៗ! ខ្ញុំពិតជាចូលចិត្តការរៀបចំហាងខ្លាំងណាស់។ បុគ្គលិករួសរាយរាក់ទាក់ និងមានអនាម័យល្អ។ សមរម្យសម្រាប់ការជួបជុំមិត្តភក្តិ និងគ្រួសារ។ ណែនាំឱ្យមកសាកល្បង!"
            : "This place serves delicious food with excellent service! I really love the atmosphere and decoration. The staff members are friendly, and everything is clean. Highly recommended for dining out with friends and family!";
        triggerReviewAnalysis();
    });

    chipTemplateHeritage.addEventListener('click', () => {
        reviewDraftArea.value = currentLang === "kh"
            ? "ជាកន្លែងប្រវត្តិសាស្ត្រដ៏ស្រស់ស្អាត និងគួរឱ្យគោរព។ មានការថែរក្សាបានល្អ និងផ្តល់ចំណេះដឹងទាក់ទងនឹងវប្បធម៌ខ្មែរ។ ស័ក្តិសមសម្រាប់អ្នកចង់ស្វែងយល់ពីប្រវត្តិសាស្ត្រ។ ទេសភាពស្រស់ស្អាតខ្លាំងណាស់!"
            : "A beautiful and highly respectful heritage site. It is extremely well-preserved and offers deep insights into Khmer cultural history. Perfect for anyone interested in exploring the historical heritage. Amazing scenery!";
        triggerReviewAnalysis();
    });

    reviewDraftArea.addEventListener('input', triggerReviewAnalysis);

    function triggerReviewAnalysis() {
        const text = reviewDraftArea.value;
        const count = text.length;
        lblCharVal.textContent = count;

        if (count >= 200) {
            lblCharStatus.textContent = currentLang === "kh" ? "ល្អឥតខ្ចោះ (ពិន្ទុបន្ថែម)" : "Excellent (Bonus Points)";
            lblCharStatus.style.background = "rgba(16, 185, 129, 0.15)"; lblCharStatus.style.color = "#34D399";
        } else if (count >= 80) {
            lblCharStatus.textContent = currentLang === "kh" ? "មធ្យម" : "Good Progress";
            lblCharStatus.style.background = "rgba(245, 158, 11, 0.15)"; lblCharStatus.style.color = "#FBBF24";
        } else {
            lblCharStatus.textContent = currentLang === "kh" ? "ខ្លីពេក" : "Too Short";
            lblCharStatus.style.background = "rgba(239, 68, 68, 0.15)"; lblCharStatus.style.color = "#F87171";
        }
    }

    function scrapeMapCoordinates() {
        try {
            const url = window.location.href;
            let match = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
            if (!match) match = url.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);

            if (match && match.length >= 3) {
                activePlaceData.lat = parseFloat(match[1]).toFixed(6);
                activePlaceData.lng = parseFloat(match[2]).toFixed(6);

                valCoordsDd.textContent = `${activePlaceData.lat}, ${activePlaceData.lng}`;
                valCoordsGeojson.textContent = `{"type":"Point","coordinates":[${activePlaceData.lng},${activePlaceData.lat}]}`;

                updateExternalMapLinks();
                updateViewportHud();
            } else {
                valCoordsDd.textContent = "-"; valCoordsGeojson.textContent = "-";
            }
        } catch (e) { console.error("Error capturing coords: ", e); }
    }

    function updateViewportHud() {
        const url = window.location.href;
        const match = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+),(\d+(?:\.\d+)?)z/);
        const hudEl = shadow.getElementById('clg-hud');
        if (match && hudEl) {
            hudEl.innerHTML = `<span style="color:var(--kh-gold); font-weight:700;">📍 GLG KH</span> <span>${parseFloat(match[1]).toFixed(6)}, ${parseFloat(match[2]).toFixed(6)}</span> <span style="color:var(--kh-text-muted)">|</span> <span>${match[3]}z</span>`;
            hudEl.style.display = 'flex';
        } else if (hudEl) { hudEl.style.display = 'none'; }
    }

    function findActivePlaceName() {
        let el = document.querySelector('h1.DUwDvf') || document.querySelector('h1.fontHeadlineLarge');
        if (el && el.textContent.trim()) return el.textContent.trim();
        const headings = Array.from(document.querySelectorAll('h1'));
        for (const h of headings) {
            const val = h.textContent.trim();
            if (val && h.offsetWidth > 0 && h.offsetHeight > 0) return val;
        }
        return "";
    }

    function findActivePlaceAddress() {
        let el = document.querySelector('button[data-item-id="address"]') || document.querySelector('[data-item-id^="address"]');
        if (el && el.textContent.trim()) return el.textContent.trim();
        const buttons = Array.from(document.querySelectorAll('button[aria-label]'));
        for (const b of buttons) {
            const label = b.getAttribute('aria-label');
            if (label && (label.includes('Address:') || label.includes('អាសយដ្ឋាន:') || label.includes('Adresse :'))) {
                return label.replace(/Address:\s*/i, '').replace(/អាសយដ្ឋាន:\s*/i, '').replace(/Adresse\s*:\s*/i, '').trim();
            }
        }
        return document.querySelector('.CsEnBe')?.textContent.trim() || "";
    }

    // Checking UI localization parameter logic
    function getGoogleMapsUiLang() {
        try {
            const urlParams = new URLSearchParams(window.location.search);
            const hl = urlParams.get('hl'); if (hl) return hl.toLowerCase().substring(0, 2);
            const docLang = document.documentElement.lang; if (docLang) return docLang.toLowerCase().substring(0, 2);
        } catch (e) { console.error("Could not trace ui parameters: ", e); }
        return 'en';
    }

    function scrapeActivePlaceDetails() {
        try {
            const name = findActivePlaceName();
            const address = findActivePlaceAddress();

            if (name) {
                activePlaceData.name = name; activePlaceData.fullAddress = address || "No address found";
                valScrapedName.textContent = name;
                scrapedPlaceDetails.style.display = 'block'; btnCopyAll.style.display = 'block'; btnCopyForum.style.display = 'block';

                validateCambodiaAddress(activePlaceData.fullAddress);
                performLocalGuideAudit(); performGuidelinesSpamAudit(name); performBilingualAudit(name); performDigitalPresenceAudit();
                suggestProvinceZipCode(activePlaceData.fullAddress);
            } else {
                validationPanel.innerHTML = `<p style="font-size: 11px; color:var(--kh-text-muted);">${i18n[currentLang].noPlaceSelected}</p>`;
                scrapedPlaceDetails.style.display = 'none'; btnCopyAll.style.display = 'none'; btnCopyForum.style.display = 'none'; cardSuggestedZip.style.display = 'none';
                auditResultsPanel.innerHTML = `<p style="font-size:11.5px; color:var(--kh-text-muted); margin:0;">${i18n[currentLang].noPlaceSelected}</p>`;
                spamAuditResultsPanel.innerHTML = `<p style="font-size:11.5px; color:var(--kh-text-muted); margin:0;">${i18n[currentLang].noPlaceSelected}</p>`;
                bilingualResultsPanel.innerHTML = `<p style="font-size:11.5px; color:var(--kh-text-muted); margin:0;">${i18n[currentLang].noPlaceSelected}</p>`;
                socialAuditResultsPanel.innerHTML = `<p style="font-size:11.5px; color:var(--kh-text-muted); margin:0;">${i18n[currentLang].noPlaceSelected}</p>`;
            }
        } catch (err) { console.error("Uncaught error inside scrapers: ", err); }
    }

    function performGuidelinesSpamAudit(name) {
        const hasPhoneInName = /(0\d{2}[-\s]?\d{3,4}[-\s]?\d{3,4})|(\+855\d{8,9})/.test(name);
        const hasSpamKeywords = /(លក់|ទិញ|ថោក|free|ធូរថ្លៃ|cheap|best|លេខ១|លេខ1|លឿន|រហ័ស|promotion|បញ្ចុះតម្លៃ|លក់បន្ទាន់|discount|លក់ដី|ផ្ទះជួល)/i.test(name);
        const hasEmojis = /[\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF]/g.test(name);
        let issues = [];

        if (hasPhoneInName) issues.push(`<div class="badge badge-danger">⚠️ ${i18n[currentLang].spamPhoneWarning}</div>`);
        if (hasEmojis) issues.push(`<div class="badge badge-danger">⚠️ ${i18n[currentLang].spamEmojiWarning}</div>`);
        if (hasSpamKeywords) issues.push(`<div class="badge badge-warning">⚠️ ${i18n[currentLang].spamKeywordsWarning}</div>`);

        if (issues.length === 0) spamAuditResultsPanel.innerHTML = `<div class="badge badge-success">✅ ${i18n[currentLang].spamClean}</div>`;
        else spamAuditResultsPanel.innerHTML = `<div style="display:flex; flex-direction:column; gap:6px;">${issues.join('')}</div>`;
    }

    function checkContributionsPageStatus() {
        const href = window.location.href;
        const isContribPage = href.includes('/contrib/') && !href.includes('/photos/') && !href.includes('/answers/') && !href.includes('/reviews/') && !href.includes('/contribute/');
        if (isContribPage) {
            trackerPageWarning.style.display = "none"; btnTrackerScroll.style.pointerEvents = "auto"; btnTrackerScroll.style.opacity = "1";
            scanAndAuditUserEdits();
        } else {
            trackerPageWarning.style.display = "block"; btnTrackerScroll.style.pointerEvents = "none"; btnTrackerScroll.style.opacity = "0.5";
        }
    }

    function performBilingualAudit(name) {
        const hasKhmer = /[\u1780-\u17FF]/.test(name);
        const hasLatin = /[a-zA-Z]/.test(name);
        const uiLang = getGoogleMapsUiLang();

        if (hasKhmer && hasLatin) {
            bilingualResultsPanel.innerHTML = `<div class="badge badge-success">✅ ${i18n[currentLang].bilingualOk}</div>`;
        } else {
            if (uiLang === 'km' || uiLang === 'kh') {
                bilingualResultsPanel.innerHTML = `<div class="badge badge-warning" style="margin-bottom:6px;">⚠️ Maps UI Language: Khmer</div><p style="font-size:11px; color:var(--kh-text-muted); margin:0; line-height:1.4;">Google Maps is displaying the Khmer localized name. <strong>GLG Tip:</strong> Switch parameter to English to cross check, formatting recommendation: <code style="color:var(--kh-gold);">ឈ្មោះខ្មែរ (English Name)</code>.</p>`;
            } else {
                bilingualResultsPanel.innerHTML = `<div class="badge badge-warning" style="margin-bottom:6px;">⚠️ Maps UI Language: English</div><p style="font-size:11px; color:var(--kh-text-muted); margin:0; line-height:1.4;">Google Maps is displaying only English/Latin name. <strong>GLG Tip:</strong> Switch setting to Khmer (hl=km) to verify if Khmer script variant is registered.</p>`;
            }
        }
    }

    function performLocalGuideAudit() {
        const hasHours = !!document.querySelector('[data-item-id="oh"], [class*="clock"], [aria-label*="Hours"]');
        const hasPhone = !!document.querySelector('[data-item-id^="phone:tel:"], [aria-label*="Phone"]');
        const hasWeb = !!document.querySelector('[data-item-id="authority"], [aria-label*="Website"], [aria-label*="website"]');
        let auditHtml = '<ul style="margin: 4px 0; padding-left: 18px; font-size: 11.5px; line-height: 1.6;">';
        let itemsCount = 0;

        if (!hasHours) { auditHtml += `<li style="color:var(--kh-badge-warning-text);">⚠️ ${i18n[currentLang].auditMissingHours}</li>`; itemsCount++; }
        if (!hasPhone) { auditHtml += `<li style="color:var(--kh-badge-warning-text);">⚠️ ${i18n[currentLang].auditMissingPhone}</li>`; itemsCount++; }
        if (!hasWeb) { auditHtml += `<li style="color:var(--kh-badge-warning-text);">⚠️ ${i18n[currentLang].auditMissingWeb}</li>`; itemsCount++; }
        auditHtml += '</ul>';

        if (itemsCount === 0) auditResultsPanel.innerHTML = `<div class="badge badge-success">✅ ${i18n[currentLang].auditComplete}</div>`;
        else auditResultsPanel.innerHTML = `<div style="font-size:11px; font-weight:bold; margin-bottom:4px; color:var(--kh-gold);">${i18n[currentLang].auditTitle}</div>${auditHtml}`;
    }

    function performDigitalPresenceAudit() {
        const webButton = document.querySelector('[data-item-id="authority"]');
        let webUrl = webButton ? webButton.getAttribute('href') || "" : "";
        if (webUrl) {
            if (/facebook\.com|t\.me|instagram\.com|youtube\.com/i.test(webUrl)) socialAuditResultsPanel.innerHTML = `<div class="badge badge-success">✅ ${i18n[currentLang].socialSmeLink}</div>`;
            else socialAuditResultsPanel.innerHTML = `<div class="badge badge-success">✅ ${i18n[currentLang].socialWebOk}</div>`;
        } else { socialAuditResultsPanel.innerHTML = `<div class="badge badge-warning">⚠️ ${i18n[currentLang].socialNoPresence}</div>`; }
    }

    function suggestProvinceZipCode(address) {
        if (!address) return;
        let detectedProvince = null; const normalizedAddress = address.toLowerCase();
        for (const [keyword, mappedKey] of Object.entries(provinceKeywords)) {
            if (normalizedAddress.includes(keyword)) { detectedProvince = mappedKey; break; }
        }
        if (detectedProvince && postalCodes[detectedProvince]) {
            const codesObj = postalCodes[detectedProvince];
            valSuggestedProvinceName.textContent = detectedProvince; valSuggestedZip6.textContent = codesObj.code6; valSuggestedZip8.textContent = codesObj.code8;
            cardSuggestedZip.style.display = "block";
            valSuggestedZip6.onclick = (e) => { copyTextToClipboard(codesObj.code6, e.target); };
            valSuggestedZip8.onclick = (e) => { copyTextToClipboard(codesObj.code8, e.target); };
        } else { cardSuggestedZip.style.display = "none"; }
    }

    function validateCambodiaAddress(address) {
        if (!address) return;
        const hasKhmerScript = /[\u1780-\u17FF]/.test(address);
        const hasProvinceOrCapital = /(ខេត្ត|រាជធានី|Province|Capital|Phnom Penh)/i.test(address);
        const hasDistrictOrKhan = /(ស្រុក|ខណ្ឌ|District|Khan|Srok)/i.test(address);
        const hasCommuneOrSangkat = /(ឃុំ|សង្កាត់|Commune|Sangkat|Khum)/i.test(address);
        const hasPhumOrVillage = /(ភូមិ|Village|Phum)/i.test(address);
        let htmlReport = '';

        if (!hasKhmerScript) htmlReport += `<div class="badge badge-danger">${i18n[currentLang].lblNoKhmer}</div><br/>`;
        let missingLevels = [];
        if (!hasProvinceOrCapital) missingLevels.push(currentLang === 'kh' ? 'ខេត្ត/រាជធានី' : 'Province/Capital');
        if (!hasDistrictOrKhan) missingLevels.push(currentLang === 'kh' ? 'ស្រុក/ខណ្ឌ' : 'District/Khan');
        if (!hasCommuneOrSangkat) missingLevels.push(currentLang === 'kh' ? 'ឃុំ/សង្កាត់' : 'Commune/Sangkat');
        if (!hasPhumOrVillage) missingLevels.push(currentLang === 'kh' ? 'ភូមិ' : 'Village/Phum');

        if (missingLevels.length > 0) {
            htmlReport += `<div style="margin-top:6px;"><span class="badge badge-warning">${i18n[currentLang].lblMissing}</span><ul style="margin:4px 0; padding-left:18px; font-size:11px; color:var(--kh-badge-warning-text);">${missingLevels.map(lvl => `<li>${lvl}</li>`).join('')}</ul></div>`;
        } else { htmlReport += `<div class="badge badge-success">✅ ${i18n[currentLang].lblValid}</div>`; }
        validationPanel.innerHTML = htmlReport;
    }

    // Relative and Absolute Date Parsing Block
    function parseContributionDate(dateText) {
        if (!dateText) return null;
        const now = new Date();
        const cleaned = dateText.replace(/Submitted\s+/i, '').trim();

        if (/(today|ថ្ងៃនេះ)/i.test(cleaned)) return new Date(now.getFullYear(), now.getMonth(), now.getDate());
        if (/(yesterday|ម្សិលមិញ)/i.test(cleaned)) { let d = new Date(); d.setDate(d.getDate() - 1); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }

        let agoMatch = cleaned.match(/(\d+)\s*(day|week|month|year|ថ្ងៃ|សប្តាហ៍|ខែ|ឆ្នាំ)s?\s*(ago|មុន)/i);
        if (agoMatch) {
            let amt = parseInt(agoMatch[1]); let unit = agoMatch[2].toLowerCase();
            let d = new Date();
            if (unit.includes('day') || unit.includes('ថ្ងៃ')) d.setDate(d.getDate() - amt);
            else if (unit.includes('week') || unit.includes('សប្តាហ៍')) d.setDate(d.getDate() - (amt * 7));
            else if (unit.includes('month') || unit.includes('ខែ')) d.setMonth(d.getMonth() - amt);
            else if (unit.includes('year') || unit.includes('ឆ្នាំ')) d.setFullYear(d.getFullYear() - amt);
            return new Date(d.getFullYear(), d.getMonth(), d.getDate());
        }

        const monthsMap = { jan:0, feb:1, mar:2, apr:3, may:4, jun:5, jul:6, aug:7, sep:8, oct:9, nov:10, dec:11 };
        let words = cleaned.toLowerCase().replace(/,/g, '').split(/\s+/);
        if (words.length >= 2) {
            let mStr = words[0].substring(0,3);
            let dayNum = parseInt(words[1]);
            let yearNum = words[2] ? parseInt(words[2]) : now.getFullYear();
            if (monthsMap[mStr] !== undefined && !isNaN(dayNum)) {
                return new Date(yearNum, monthsMap[mStr], dayNum);
            }
        }
        let parsedAbsolute = new Date(cleaned);
        return !isNaN(parsedAbsolute.getTime()) ? parsedAbsolute : null;
    }

    function scanAndAuditUserEdits() {
        let editElements = Array.from(document.querySelectorAll('.EhpEb, .Jo6p1e'));

        if (editElements.length === 0) {
            const containerEl = findScrollableEditsContainer();
            const searchArea = (containerEl && containerEl !== window) ? containerEl : document;
            const statusRegex = /(Approved|Applied|បានអនុម័ត|បានបញ្ចូល|បានយល់ព្រម|Pending|In review|កំពុងត្រួតពិនិត្យ|កំពុងពិនិត្យឡើងវិញ|Not applied|Rejected|មិនបានអនុវត្ត|មិនបានយល់ព្រម)/i;
            const statusRegexGlobal = new RegExp(statusRegex.source, 'gi');
            const candidateLeaves = [];
            searchArea.querySelectorAll('span, div, p, b, strong, label').forEach(el => {
                const txt = el.textContent ? el.textContent.trim() : "";
                if (txt && txt.length < 50 && statusRegex.test(txt)) {
                    let childMatches = false;
                    for (let i = 0; i < el.children.length; i++) {
                        if (statusRegex.test(el.children[i].textContent)) { childMatches = true; break; }
                    }
                    if (!childMatches) candidateLeaves.push(el);
                }
            });
            const cardsSet = new Set();
            candidateLeaves.forEach(leaf => {
                let current = leaf;
                while (current && current !== document.body && current !== searchArea && current.parentElement) {
                    const parent = current.parentElement; if (parent === containerEl || parent === searchArea) break;
                    if ((parent.textContent.match(statusRegexGlobal) || []).length > 1) break;
                    current = parent;
                }
                if (current) cardsSet.add(current);
            });
            editElements = Array.from(cardsSet);
        }

        let approved = 0, pending = 0, rejected = 0;
        let list = [];
        let discoveredTypes = new Set();

        editElements.forEach((el, index) => {
            const text = el.textContent || "";
            let status = "unknown";

            if (el.querySelector('.cLk0Bb') || /(Approved|Applied|បានអនុម័ត|បានបញ្ចូល|បានយល់ព្រម)/i.test(text)) {
                status = "approved"; approved++;
                el.style.borderLeft = "6px solid #10B981"; el.style.paddingLeft = "8px";
            } else if (el.querySelector('.UgJ9Rc') || /(Pending|In review|កំពុងត្រួតពិនិត្យ|កំពុងពិនិត្យឡើងវិញ)/i.test(text)) {
                status = "pending"; pending++;
                el.style.borderLeft = "6px solid #F59E0B"; el.style.paddingLeft = "8px";
            } else if (el.querySelector('.ehaAif') || el.querySelector('.gZbGnf') || /(Not applied|Rejected|មិនបានអនុវត្ត|មិនបានយល់ព្រម)/i.test(text)) {
                status = "rejected"; rejected++;
                el.style.borderLeft = "6px solid #EF4444"; el.style.paddingLeft = "8px";
            }

            let typeStr = "Edit";
            const typeLabelEl = el.querySelectorAll('.BjkJBb')[0]?.children[1] || el.querySelector('.fontBodyMedium.JjQyvd.TqOXoe');
            if (typeLabelEl && typeLabelEl.textContent.trim()) {
                typeStr = typeLabelEl.textContent.split(',')[0].trim();
            } else {
                let lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
                if (lines.length > 2) typeStr = lines[1];
            }
            if (typeStr.length > 30 || /ago|មុន|Applied|Approved/i.test(typeStr)) typeStr = "Edit";
            discoveredTypes.add(typeStr);

            let dateObj = null;
            const dateEl = el.querySelector('.fontBodySmall.eYfez');
            if (dateEl && dateEl.textContent.trim()) {
                dateObj = parseContributionDate(dateEl.textContent);
            }

            const placeTitleEl = el.querySelector('.fontTitleLarge.HYVdIf, h1, h2, h3, .bold, .title');
            let placeName = "Unknown Place";
            if (placeTitleEl) placeName = placeTitleEl.textContent.trim();
            else {
                let lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
                if (lines.length > 0) placeName = lines[0];
            }

            list.push({
                element: el, name: placeName, status: status, type: typeStr, date: dateObj, fullText: text.toLowerCase()
            });
        });

        editCardsList = list;

        const currentSelectedType = selectTrackerType.value;
        selectTrackerType.innerHTML = `<option value="all">${currentLang === 'kh' ? 'គ្រប់ប្រភេទទាំងអស់' : 'All Types'}</option>`;
        discoveredTypes.forEach(t => {
            let opt = document.createElement('option'); opt.value = t; opt.textContent = t;
            if (t === currentSelectedType) opt.selected = true;
            selectTrackerType.appendChild(opt);
        });

        list.forEach(item => {
            const fingerprintKey = item.name + "_" + item.status + "_" + item.type + "_" + (item.date ? item.date.getTime() : "nodate");
            if (!accumulatedEdits.has(fingerprintKey)) {
                accumulatedEdits.set(fingerprintKey, { name: item.name, status: item.status, type: item.type, date: item.date, fullText: item.fullText });
            }
        });

        let totalApproved = 0, totalPending = 0, totalRejected = 0;
        accumulatedEdits.forEach(entry => {
            if (entry.status === "approved") totalApproved++;
            else if (entry.status === "pending") totalPending++;
            else if (entry.status === "rejected") totalRejected++;
        });

        valStatTotal.textContent = accumulatedEdits.size;
        valStatApproved.textContent = totalApproved;
        valStatPending.textContent = totalPending;
        valStatRejected.textContent = totalRejected;

        applyContributionsFilters();
    }

    function applyContributionsFilters() {
        const searchQuery = inputTrackerSearch.value.toLowerCase().trim();
        let visibleCount = 0;

        editCardsList.forEach(item => {
            let matchesStatus = (activeTrackerFilter === "all" || item.status === activeTrackerFilter);
            let matchesSearch = (!searchQuery || item.name.toLowerCase().includes(searchQuery) || item.fullText.includes(searchQuery));
            let matchesType = (activeTypeFilter === "all" || item.type === activeTypeFilter);
            
            let matchesDate = true;
            if (item.date && currentDateFilterStart) {
                let checkTime = item.date.getTime();
                if (checkTime < currentDateFilterStart.getTime()) matchesDate = false;
            }
            if (item.date && currentDateFilterEnd) {
                let checkTime = item.date.getTime();
                if (checkTime > currentDateFilterEnd.getTime()) matchesDate = false;
            }

            if (matchesStatus && matchesSearch && matchesType && matchesDate) {
                item.element.style.display = "block";
                visibleCount++;

                let numBadge = item.element.querySelector('.clg-card-number');
                if (numberingEnabled) {
                    if (!numBadge) {
                        numBadge = document.createElement('div'); numBadge.className = 'clg-card-number';
                        numBadge.style.cssText = "display:inline-block; background:var(--kh-gold); color:#111; font-weight:bold; font-size:11px; padding:2px 6px; border-radius:4px; margin-right:6px;";
                        const insertTarget = item.element.querySelector('.qjoALb') || item.element;
                        insertTarget.insertBefore(numBadge, insertTarget.firstChild);
                    }
                    numBadge.textContent = `#${visibleCount}`;
                    numBadge.style.display = "inline-block";
                } else if (numBadge) {
                    numBadge.style.display = "none";
                }
            } else {
                item.element.style.display = "none";
            }
        });
    }

    selectTrackerType.addEventListener('change', (e) => { activeTypeFilter = e.target.value; applyContributionsFilters(); });
    
    const parseInputDate = (str) => str ? new Date(str + 'T00:00:00') : null;
    inputDateStart.addEventListener('change', () => { currentDateFilterStart = parseInputDate(inputDateStart.value); applyContributionsFilters(); });
    inputDateEnd.addEventListener('change', () => { currentDateFilterEnd = parseInputDate(inputDateEnd.value); if(currentDateFilterEnd) currentDateFilterEnd.setHours(23,59,59); applyContributionsFilters(); });

    btnDateToday.addEventListener('click', () => {
        let today = new Date(); today.setHours(0,0,0,0); currentDateFilterStart = today; currentDateFilterEnd = new Date();
        inputDateStart.value = today.toISOString().split('T')[0]; inputDateEnd.value = new Date().toISOString().split('T')[0];
        applyContributionsFilters();
    });

    btnDateYesterday.addEventListener('click', () => {
        let yest = new Date(); yest.setDate(yest.getDate() - 1); yest.setHours(0,0,0,0);
        let yestEnd = new Date(); yestEnd.setDate(yestEnd.getDate() - 1); yestEnd.setHours(23,59,59);
        currentDateFilterStart = yest; currentDateFilterEnd = yestEnd;
        inputDateStart.value = yest.toISOString().split('T')[0]; inputDateEnd.value = yest.toISOString().split('T')[0];
        applyContributionsFilters();
    });

    btnDate7d.addEventListener('click', () => {
        let s = new Date(); s.setDate(s.getDate() - 7); s.setHours(0,0,0,0); currentDateFilterStart = s; currentDateFilterEnd = new Date();
        inputDateStart.value = s.toISOString().split('T')[0]; inputDateEnd.value = new Date().toISOString().split('T')[0];
        applyContributionsFilters();
    });

    btnDate30d.addEventListener('click', () => {
        let s = new Date(); s.setDate(s.getDate() - 30); s.setHours(0,0,0,0); currentDateFilterStart = s; currentDateFilterEnd = new Date();
        inputDateStart.value = s.toISOString().split('T')[0]; inputDateEnd.value = new Date().toISOString().split('T')[0];
        applyContributionsFilters();
    });

    btnDateClear.addEventListener('click', () => {
        currentDateFilterStart = null; currentDateFilterEnd = null; inputDateStart.value = ""; inputDateEnd.value = ""; applyContributionsFilters();
    });

    btnGotoRun.addEventListener('click', () => {
        const targetIdx = parseInt(inputGotoIndex.value);
        if (isNaN(targetIdx) || targetIdx < 1) return;
        
        let visibleItems = editCardsList.filter(item => item.element.style.display !== "none");
        if (targetIdx > visibleItems.length) {
            showNotification(currentLang === 'kh' ? "រកមិនឃើញលេខលំដាប់នេះទេ!" : "Index out of visible range!"); return;
        }
        const targetItem = visibleItems[targetIdx - 1];
        if (targetItem) {
            targetItem.element.scrollIntoView({ behavior: "smooth", block: "center" });
            targetItem.element.style.backgroundColor = "rgba(212,175,55,0.15)";
            setTimeout(() => { targetItem.element.style.backgroundColor = ""; }, 2500);
        }
    });

    btnToggleNumbering.addEventListener('click', () => {
        numberingEnabled = !numberingEnabled; GM_setValue("gmaps_kh_numbering", numberingEnabled);
        btnToggleNumbering.textContent = numberingEnabled ? i18n[currentLang].btnHideNumbers : i18n[currentLang].btnShowNumbers;
        applyContributionsFilters();
    });

    function findScrollableEditsContainer() {
        try {
            const knownSelectors = [
                '.m6QErb.DxyBCb.kA9KIf.dS8AEf.XiKgde', 'div[role="main"] div.m6QErb.DxyBCb.kA9KIf.dS8AEf', '.CsJaGe', '.siAUzd.Vetdqc', 'div[role="main"]'
            ];
            for (const sel of knownSelectors) {
                const el = document.querySelector(sel); if (el && el.scrollHeight > el.clientHeight + 10) return el;
            }
            return window;
        } catch (e) { return window; }
    }

    function attachEditsObserver(node) {
        if (editsMutationObserver) editsMutationObserver.disconnect();
        if (!node || node === window) node = document.body;
        let debounceTimer = null;
        editsMutationObserver = new MutationObserver(() => {
            clearTimeout(debounceTimer); debounceTimer = setTimeout(scanAndAuditUserEdits, 250);
        });
        editsMutationObserver.observe(node, { childList: true, subtree: true });
        editsMutationObserver._observedNode = node;
    }

    function detachEditsObserver() { if (editsMutationObserver) { editsMutationObserver.disconnect(); editsMutationObserver = null; } }

    function stopAutoScroll(message) {
        if (autoScrollInterval) { clearInterval(autoScrollInterval); autoScrollInterval = null; }
        detachEditsObserver();
        btnTrackerScroll.textContent = i18n[currentLang].btnAutoScrollOn;
        btnTrackerScroll.classList.remove('btn-secondary'); btnTrackerScroll.classList.add('btn-primary');
        if (message) showNotification(message);
    }

    function startAutoScroll() {
        const initialContainer = findScrollableEditsContainer();
        if (!initialContainer) return;

        btnTrackerScroll.textContent = i18n[currentLang].btnAutoScrollOff;
        btnTrackerScroll.classList.remove('btn-primary'); btnTrackerScroll.classList.add('btn-secondary');
        showNotification(currentLang === 'kh' ? "កំពុងទាញយកទិន្នន័យស្វ័យប្រវត្ត..." : "Auto scroll started...");

        scanAndAuditUserEdits();
        attachEditsObserver(initialContainer);

        let stallTicks = 0, lastSize = accumulatedEdits.size;
        let lastScrollHeight = initialContainer === window ? document.body.scrollHeight : initialContainer.scrollHeight;

        autoScrollInterval = setInterval(() => {
            const liveContainer = findScrollableEditsContainer();
            const liveNode = liveContainer === window ? document.body : liveContainer;

            if (!editsMutationObserver || editsMutationObserver._observedNode !== liveNode) attachEditsObserver(liveContainer);

            if (liveContainer === window) { window.scrollTo(0, document.body.scrollHeight); dispatchSyntheticScroll(window); }
            else if (liveContainer) { liveContainer.scrollTop = liveContainer.scrollHeight; dispatchSyntheticScroll(liveContainer); }

            setTimeout(scanAndAuditUserEdits, 300); setTimeout(scanAndAuditUserEdits, 900);

            setTimeout(() => {
                const currentScrollHeight = liveContainer === window ? document.body.scrollHeight : (liveContainer ? liveContainer.scrollHeight : 0);
                if (accumulatedEdits.size === lastSize && currentScrollHeight === lastScrollHeight) stallTicks++;
                else stallTicks = 0;
                lastSize = accumulatedEdits.size; lastScrollHeight = currentScrollHeight;

                if (stallTicks >= 4) {
                    stopAutoScroll(currentLang === 'kh' ? `បានទាញយកគ្រប់ការកែសម្រួលរួចហើយ! សរុប ${accumulatedEdits.size}` : `Reached the end of the list - ${accumulatedEdits.size} total edits found!`);
                }
            }, 1000);
        }, 1200);
    }

    btnTrackerScroll.addEventListener('click', () => {
        if (autoScrollInterval) stopAutoScroll(currentLang === 'kh' ? "បានបញ្ឈប់ទាញយក!" : "Auto scroll stopped!");
        else startAutoScroll();
    });

    // Excel-Safe BOM UTF-8 Export Processor Block
    btnTrackerExport.addEventListener('click', () => {
        if (accumulatedEdits.size === 0) {
            showNotification(currentLang === 'kh' ? "គ្មានទិន្នន័យសម្រាប់ទាញចេញឡើយ!" : "No edits parsed to export!"); return;
        }

        let csvContent = "Index,Place Name,Status,Edit Type,Edit Details\n";
        let index = 0;
        accumulatedEdits.forEach((item) => {
            index++;
            const cleanName = item.name.replace(/"/g, '""');
            const cleanType = item.type.replace(/"/g, '""');
            const cleanText = item.fullText.replace(/"/g, '""').replace(/\r?\n|\r/g, " ");
            csvContent += `${index},"${cleanName}","${item.status}","${cleanType}","${cleanText}"\n`;
        });

        const blob = new Blob([new Uint8Array([0xEF, 0xBB, 0xBF]), csvContent], { type: "text/csv;charset=utf-8;" });
        const encodedUri = URL.createObjectURL(blob);
        
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `google_local_guides_khmer_edits_${new Date().toISOString().slice(0, 10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(encodedUri);
        showNotification(currentLang === 'kh' ? "ទាញចេញជា CSV ជោគជ័យ!" : "CSV exported successfully!");
    });

    inputTrackerSearch.addEventListener('input', applyContributionsFilters);

    filterBadges.forEach(badge => {
        badge.addEventListener('click', () => {
            filterBadges.forEach(b => b.classList.remove('active')); badge.classList.add('active');
            activeTrackerFilter = badge.getAttribute('data-filter'); applyContributionsFilters();
        });
    });

    function updateExternalMapLinks() {
        if (activePlaceData.lat && activePlaceData.lng) {
            const lat = activePlaceData.lat, lng = activePlaceData.lng;
            linkOsm.href = `https://www.openstreetmap.org/#map=18/${lat}/${lng}`;
            linkGearth.href = `https://earth.google.com/web/@${lat},${lng},30a,830d,35y,0h,0t,0r`;
            linkGmapsClean.href = `https://www.google.com.kh/maps?q=${lat},${lng}`;
            [linkOsm, linkGearth, linkGmapsClean].forEach(link => { link.style.pointerEvents = "auto"; link.style.opacity = "1"; });
        } else {
            [linkOsm, linkGearth, linkGmapsClean].forEach(link => { link.href = "#"; link.style.pointerEvents = "none"; link.style.opacity = "0.5"; });
        }
    }

    btnManualScrape.addEventListener('click', () => {
        scrapeMapCoordinates(); scrapeActivePlaceDetails();
        showNotification(currentLang === 'kh' ? "បានធ្វើបច្ចុប្បន្នភាពទិន្នន័យ!" : "Place details refreshed!");
    });

    btnCopyAll.addEventListener('click', () => {
        const detailsString = `Place Name: ${activePlaceData.name}\nAddress: ${activePlaceData.fullAddress}\nCoordinates: ${activePlaceData.lat}, ${activePlaceData.lng}\nMaps Link: https://www.google.com.kh/maps?q=${activePlaceData.lat},${activePlaceData.lng}`;
        copyTextToClipboard(detailsString, btnCopyAll);
    });

    btnCopyForum.addEventListener('click', () => {
        const markdownString = `### [${activePlaceData.name}](https://www.google.com.kh/maps?q=${activePlaceData.lat},${activePlaceData.lng})\n* **Address:** ${activePlaceData.fullAddress}\n* **Coordinates:** \`${activePlaceData.lat}, ${activePlaceData.lng}\`\n* Shared via *[Google Local Guides ខ្មែរ]*`;
        copyTextToClipboard(markdownString, btnCopyForum);
    });

    function copyTextToClipboard(text, actionButton) {
        if (!text) return;
        const tempTextArea = document.createElement("textarea"); tempTextArea.value = text; tempTextArea.style.position = "fixed";
        shadow.appendChild(tempTextArea); tempTextArea.focus(); tempTextArea.select();
        try {
            if (document.execCommand('copy')) {
                const origText = actionButton.textContent; actionButton.textContent = i18n[currentLang].btnCopied;
                showNotification(currentLang === 'kh' ? "ចម្លងបានជោគជ័យ!" : "Copied to clipboard!");
                setTimeout(() => { actionButton.textContent = origText; }, 1500);
            }
        } catch (err) { console.error("Copy operation failed: ", err); }
        shadow.removeChild(tempTextArea);
    }

    function updateLanguageUI() {
        const lang = currentLang;

        shadow.getElementById('txt-header-title').textContent = i18n[lang].title;
        shadow.getElementById('txt-header-subtitle').textContent = i18n[lang].subtitle;

        shadow.getElementById('tab-btn-map').textContent = i18n[lang].tabMap;
        shadow.getElementById('tab-btn-lg').textContent = i18n[lang].tabAudit;
        shadow.getElementById('tab-btn-zip').textContent = i18n[lang].tabZip;
        shadow.getElementById('tab-btn-tracker').textContent = i18n[lang].tabTracker;
        shadow.getElementById('tab-btn-links').textContent = i18n[lang].tabLinks;
        shadow.getElementById('tab-btn-settings').textContent = i18n[lang].tabSettings;

        btnManualScrape.textContent = i18n[lang].btnScrape;
        shadow.getElementById('txt-lbl-coords').textContent = i18n[lang].lblCoords;
        shadow.getElementById('txt-lbl-address').textContent = i18n[lang].lblAddress;
        btnCopyAll.textContent = i18n[lang].btnCopy; btnCopyForum.textContent = i18n[lang].btnCopyForum;

        shadow.getElementById('txt-zip-title').textContent = i18n[lang].zipTitle;
        shadow.getElementById('txt-zip-desc').textContent = i18n[lang].zipDesc;
        inputZipSearch.placeholder = i18n[lang].zipSearchPlaceholder;

        shadow.getElementById('txt-audit-title').textContent = i18n[lang].auditTitle;
        shadow.getElementById('txt-spam-title').textContent = i18n[lang].spamDetectorTitle;
        shadow.getElementById('txt-bilingual-title').textContent = i18n[lang].bilingualTitle;
        shadow.getElementById('txt-social-title').textContent = i18n[lang].socialAuditTitle;
        shadow.getElementById('txt-review-title').textContent = i18n[lang].reviewDrafterTitle;
        shadow.getElementById('txt-char-count').textContent = i18n[lang].reviewCharCount;
        reviewDraftArea.placeholder = i18n[lang].reviewPlaceholder;
        shadow.getElementById('txt-suggested-zip-label').textContent = i18n[lang].suggestedZipLabel;

        shadow.getElementById('txt-tracker-title').textContent = i18n[lang].trackerTitle;
        shadow.getElementById('txt-tracker-desc').textContent = i18n[lang].trackerDesc;
        shadow.getElementById('txt-tracker-no-page').textContent = i18n[lang].trackerNoPage;
        shadow.getElementById('lbl-stat-total').textContent = i18n[lang].trackerTotal;
        shadow.getElementById('lbl-stat-approved').textContent = i18n[lang].trackerApproved;
        shadow.getElementById('lbl-stat-pending').textContent = i18n[lang].trackerPending;
        shadow.getElementById('lbl-stat-rejected').textContent = i18n[lang].trackerRejected;
        shadow.getElementById('lbl-search-edits').textContent = i18n[lang].lblSearchEdits;
        inputTrackerSearch.placeholder = lang === 'kh' ? "វាយឈ្មោះដើម្បីស្វែងរក..." : "Type place name to filter...";

        shadow.getElementById('lbl-tracker-filter-type').textContent = i18n[lang].lblFilterType;
        shadow.getElementById('lbl-tracker-filter-date').textContent = i18n[lang].lblFilterDate;
        shadow.getElementById('lbl-tracker-start-date').textContent = i18n[lang].lblStartDate;
        shadow.getElementById('lbl-tracker-end-date').textContent = i18n[lang].lblEndDate;
        btnDateToday.textContent = i18n[lang].btnToday;
        btnDateYesterday.textContent = i18n[lang].btnYesterday;
        btnDate7d.textContent = i18n[lang].btnLast7;
        btnDate30d.textContent = i18n[lang].btnLast30;
        btnDateClear.textContent = i18n[lang].btnClearDate;
        shadow.getElementById('lbl-tracker-goto').textContent = i18n[lang].lblGoToEdit;
        btnGotoRun.textContent = i18n[lang].btnGo;
        btnToggleNumbering.textContent = numberingEnabled ? i18n[lang].btnHideNumbers : i18n[lang].btnShowNumbers;

        btnTrackerScroll.textContent = autoScrollInterval ? i18n[lang].btnAutoScrollOff : i18n[lang].btnAutoScrollOn;
        if (!activePlaceData.fullAddress) shadow.getElementById('txt-validation-run').textContent = i18n[lang].validationRun;

        shadow.getElementById('txt-map-links').textContent = i18n[lang].mapLinks;
        shadow.getElementById('lbl-link-clg').textContent = i18n[lang].clgPortal;
        shadow.getElementById('lbl-link-osm').textContent = i18n[lang].osm;
        shadow.getElementById('lbl-link-gearth').textContent = i18n[lang].gearth;
        shadow.getElementById('lbl-link-gmaps').textContent = i18n[lang].gmaps;

        valPrefLang.textContent = lang === "kh" ? "ភាសាខ្មែរ" : "English";
        btnToggleLang.textContent = lang === "kh" ? "🌐 English" : "🌐 ភាសាខ្មែរ";
        triggerReviewAnalysis();
    }

    let lastUrl = window.location.href;
    let lastPathname = window.location.pathname;
    setInterval(() => {
        const currentHref = window.location.href;
        if (currentHref !== lastUrl) {
            lastUrl = currentHref;
            scrapeMapCoordinates();

            const currentPathname = window.location.pathname;
            const stripCoords = (p) => p.replace(/@[-0-9.,]+z?/gi, '').replace(/\/+/g, '/');
            
            const wasEditsModule = lastUrl.includes('/contrib/') && !lastUrl.includes('/photos/') && !lastUrl.includes('/reviews/');
            const isEditsModule = currentHref.includes('/contrib/') && !currentHref.includes('/photos/') && !currentHref.includes('/reviews/');
            const navigatedAway = (stripCoords(currentPathname) !== stripCoords(lastPathname)) && !(wasEditsModule && isEditsModule);
            
            lastPathname = currentPathname;

            if (navigatedAway) {
                accumulatedEdits.clear(); editCardsList = [];
            }

            if (sidebar.classList.contains('open')) {
                setTimeout(() => { scrapeActivePlaceDetails(); checkContributionsPageStatus(); }, 1000);
            }
        }
    }, 1500);

})();