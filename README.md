# Google Local Guides Khmer Helper (`gmaphelper`) 🇰🇭

A powerful browser userscript and mapping companion tailored for the Google Local Guides ខ្មែរ community. This extension injects a comprehensive data audit suite, spatial coordinate scraper, and an advanced contribution management dashboard directly into the Google Maps interface.

## 🚀 Key Features

### 1. Advanced Contributions Monitor & Tracker
* **Virtualized List Scraping:** Bypasses Google's DOM card recycling to accurately track long scrolling sessions without freezing.
* **Granular Data Filtering:** Slice your map edits instantly by **Status** (Approved, Pending, Rejected), **Edit Type** (Name, Phone, Category, etc.), or specific **Calendar Date Ranges** (including quick presets like Today, Yesterday, 7 Days, and 30 Days).
* **Index Jumper & Card Numbering:** Toggle sequential numbers on edit cards and jump directly to any item in the live view.

### 2. Excel-Safe UTF-8 CSV Export
* **Preserved Khmer Script:** The built-in exporter writes compiled logs to a binary data Blob prepended with an explicit UTF-8 Byte Order Mark (BOM). This guarantees that Khmer Unicode text opens beautifully in Microsoft Excel without breaking or turning into unreadable characters.

### 3. Spatial Tools & Address Validation
* **Coordinates Engine:** Extract raw Decimal Degrees and copy pre-formatted GeoJSON Point objects with a single click.
* **Prakas 77 Postal Matcher:** Automatic province-level mapping that suggests official 6-digit and 8-digit Cambodian postal codes based on the active location.
* **Administrative Audit:** Validates structural address formatting to ensure crucial missing administrative levels (Province, District, Commune, Phum) are correctly flagged.

### 4. Review Drafter & Spam Detector
* **Guidelines Check:** Flags potential mapping policy violations such as phone numbers, emojis, or commercial sales keywords embedded directly in place titles.
* **Character Matrix Counter:** Real-time character tracker highlighting the 200+ character threshold optimal for earning local guide bonus points, paired with instant structural templates for food or heritage spots.

---

## 🛠️ Installation

1. Install a user script manager extension in your web browser (e.g., [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/)).
2. Create a new script, copy the contents of `gmaphelper.js`, and save it.
3. Open [Google Maps Cambodia](https://www.google.com.kh/maps) to load the helper dashboard.

## ⌨️ Keyboard Shortcuts

* **`` ` `` (Backtick):** Toggle Sidebar display drawer open/close.
* **`S`:** Manually trigger a fresh scrape of the active place data.
* **`C`:** Instantly copy the active location's data formatted in clean Forum Markdown.

---

## 👥 Authors
* **im4tta** & **Gemini**

## 📄 License
This project is open-source and available under the MIT License.