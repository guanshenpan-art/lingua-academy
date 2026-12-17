LINGUA ULTIMATE 1.0 — COMPLETE LEARNING STUDIO
================================================

WHAT IS INCLUDED
- English, Japanese and Korean academy course maps and local lesson content
- English vocabulary bank (50 seeded core / academic / business words), custom vocabulary, search, mastery tracking and flashcards
- Grammar Lab with 10 advanced English grammar topics and examples
- GSAT-style English practice quiz with explanations and local attempt history
- Writing Studio for dual-picture comparison, opinion integration, narrative, argument and business summaries; local draft storage
- Business English modules: international marketing, management, finance, trade, negotiation, entertainment business
- LINGUA Magazine: four learning articles about localization, Asian entertainment exports, fan economy and international media careers
- AI Tutor local lookup / study prompts (not a connected generative AI service)
- My Desk notes, JSON export and merge import
- PWA manifest and service worker for app-shell offline access

DATA SAFETY
- Keeps the localStorage key `lingua_allinone_v2` to preserve compatible Phase 1 records where possible.
- The app does not clear existing localStorage on update.
- Before replacing the live website, export a fresh JSON backup from the current website.
- Browser data is local to the device/browser profile. It does not automatically sync between devices.

DEPLOYMENT (GitHub Pages)
1. Download and extract this ZIP.
2. In your existing GitHub repository, upload/replace the files in the repository root.
3. Keep the repository name and Pages URL unchanged.
4. Wait for the Pages deployment to finish, then open the site and refresh.
5. If the old app shell remains, close the tab/app and reopen; the service worker updates its own LINGUA cache.

LIMITATIONS — HONEST STATUS
- AI Tutor is local lookup and guided prompts only. Real OpenAI/ChatGPT responses require a secure backend and API configuration. Never put an API secret in public frontend code.
- Text-to-speech / pronunciation scoring is not implemented in this release.
- PDF/DOCX automatic parsing is not implemented. JSON backup import is supported; plain text and other materials can be manually added as notes or vocabulary.
- Offline access works after the website has been loaded online once and the browser has cached the app files. Some browsers may limit service-worker/PWA features.
- Google Fonts is an optional visual enhancement; offline mode falls back to system fonts.

CONTENT NOTE
This is a substantial functional foundation with a curated starter database, not a claim that every JLPT N1, TOPIK II, or GSAT syllabus item is already exhaustively covered. Expand course data over time and verify exam-specific content against official sources.
