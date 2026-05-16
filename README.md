# 🎓 ERP Dashboard Extractor

A lightweight Chrome/Firefox browser extension that extracts and downloads raw text data from student ERP portals with a single click.

---

## ✨ Features

- **One-click extraction** — instantly grabs all visible text from the active ERP tab
- **Auto-download** — saves data as a formatted `.txt` file to your downloads folder
- **No login required** — works on any already-open ERP page
- **Cross-browser** — compatible with both Chrome and Firefox
- **Lightweight** — no external dependencies, no data sent to any server

---

## 📁 Project Structure

```
erp-extractor/
├── manifest.json   # Extension config & permissions
├── popup.html      # Extension popup UI
└── popup.js        # Extraction & download logic
```

---

## 🚀 Installation

### Chrome / Edge (Load Unpacked)

1. Download or clone this repository to your computer
2. Open Chrome and go to `chrome://extensions/`
3. Enable **Developer Mode** (toggle in the top-right corner)
4. Click **Load unpacked**
5. Select the folder containing the extension files
6. The **ERP Tool** icon will appear in your browser toolbar

### Firefox (Temporary Install)

1. Open Firefox and go to `about:debugging#/runtime/this-firefox`
2. Click **Load Temporary Add-on**
3. Select the `manifest.json` file from the extension folder
4. The extension will be active until Firefox is restarted

---

## 📖 How to Use

1. **Open your student ERP portal** in any tab and navigate to the page you want to extract (attendance, marks, timetable, etc.)
2. **Click the ERP Tool icon** in your browser toolbar to open the popup
3. **Click "Extract & Download Data"**
4. A file named `ERP_Student_Data.txt` will be automatically saved to your **Downloads** folder

---

## 📄 Output Format

The downloaded file looks like this:

```
=====================================
  ERP DATA EXTRACTION REPORT
=====================================

[All visible text content from the ERP page...]
```

---

## 🔒 Permissions Explained

| Permission | Why It's Needed |
|---|---|
| `activeTab` | To access the currently open ERP tab |
| `scripting` | To run the text extraction on the page |
| `downloads` | To trigger the file download |

> **Privacy:** This extension runs entirely in your browser. No data is collected, stored remotely, or sent anywhere.

---

## ⚠️ Notes

- The extension extracts **visible text only** (`innerText`) — it does not capture hidden elements, images, or PDFs embedded in the page
- If the ERP page requires you to be logged in, make sure you are logged in before extracting
- Some ERP portals load data dynamically — wait for the page to fully load before clicking Extract

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Extension API | Chrome Manifest V3 / WebExtensions API |
| UI | HTML, CSS |
| Logic | Vanilla JavaScript |
| Compatibility | Chrome, Edge, Firefox |

---

## 📄 License

MIT License — free to use and modify for personal or academic use.
