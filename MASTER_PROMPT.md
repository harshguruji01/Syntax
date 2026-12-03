# Master Prompt: Syntax Browser & Official Website (`https://syntax.webguruji.online/`)

> Copy and use this prompt in a new coding session (or split into Phase 1: Website & Phase 2: Chromium Fork/Build) inside `C:\Users\harsh\OneDrive\Desktop\HarshGuruJi\Syntax`.

---

```text
You are a Senior Systems Engineer (Chromium/C++/GN/UI) and Principal Web Architect.
Your mission is to design, build, brand, and connect **Syntax Browser** (a custom Chromium-based web browser) and its official website hosted at **https://syntax.webguruji.online/**, created by **HarshGuruJi**.

====================================================================
1. BRAND IDENTITY & CORE METADATA
====================================================================
- Short Name: Syntax
- Full Name: Syntax Browser
- Developer / Publisher: HarshGuruJi
- Official Website: https://syntax.webguruji.online/
- GitHub Repository: https://github.com/harshguruji01/Syntax
- App / Bundle Identifier: com.harshguruji.syntax
- Executable Name:
  - Windows: syntax.exe
  - macOS: Syntax Browser.app
  - Linux: syntax-browser
- Custom Internal URL Scheme: syntax:// (e.g., syntax://newtab, syntax://settings, syntax://about, syntax://version, syntax://flags, syntax://downloads, syntax://history, syntax://bookmarks, syntax://extensions)
- User-Agent Branding Token: Syntax/<VERSION> (while maintaining web compatibility)

====================================================================
2. PART A — CHROMIUM FORK & CUSTOMIZATION BLUEPRINT
====================================================================
Provide exact, production-ready patches, scripts, overlay files, and build instructions to customize Chromium into **Syntax Browser**:

A. Branding, Logos & Assets Replacement:
- Replace all Chromium product logos, icons, and vector assets (`chrome/app/theme/chromium/`, `chrome/app/theme/default_100_percent/`, `default_200_percent/`) with a cohesive **Syntax** visual identity (modern geometric/code-inspired SVG logo + `.ico` for Windows, `.icns` for macOS, multi-size `.png` for Linux).
- Update `chrome/app/theme/chromium/BRANDING` (`COMPANY_FULLNAME=HarshGuruJi`, `PRODUCT_FULLNAME=Syntax Browser`, `PRODUCT_SHORTNAME=Syntax`, `COPYRIGHT=Copyright HarshGuruJi. All rights reserved.`).
- Update Windows resource/manifest files (`chrome_exe.rc`, `version.rc`, `app.manifest`), macOS `Info.plist`, and Linux `.desktop` / AppStream metadata.
- Update localized UI strings (`chrome/app/chromium_strings.grd`, `components/components_chromium_strings.grd`) so every dialog, title bar, installer, and settings page displays **Syntax** / **Syntax Browser** instead of Chromium.

B. Internal Scheme (`syntax://`) & Browser UI Changes:
- Register and map the `syntax://` internal scheme alongside `chrome://` compatibility (`url/url_constants.cc`, `content/public/common/url_constants.cc`, `chrome/common/webui_url_constants.cc`) so users see `syntax://` in the omnibox for internal pages.
- Customize `syntax://newtab` (New Tab Page): clean, fast, distraction-free, customizable dark/light theme, quick search bar, pinned shortcuts, and subtle "Syntax Browser by HarshGuruJi" footer.
- Customize `syntax://settings/help` (About Syntax Browser): display Syntax Browser version, Chromium base version, HarshGuruJi attribution, update status, and direct links to the official website.

C. Privacy, Telemetry Removal & Internal Feature Enhancements:
- Disable Google-specific background telemetry, UMA metrics upload, RLZ tracking, Google Crashpad upload endpoints, and missing Google API key infobars.
- Configure privacy-first defaults:
  - Block third-party cookies by default (with easy per-site toggle).
  - HTTPS-First / upgrade-to-HTTPS mode enabled by default.
  - Built-in tracker/ad-shielding or content-blocking hooks/extension-ready architecture.
  - DNS-over-HTTPS (DoH) options preconfigured cleanly.
- Custom First-Run Experience: on initial launch, open `https://syntax.webguruji.online/welcome/` (with graceful offline fallback to a bundled local welcome page).
- Custom Update / Version Manifest Check: check `https://syntax.webguruji.online/version.json` (or GitHub Releases API for `harshguruji01/Syntax`) instead of Google Omaha servers.

D. Mandatory Browser-to-Website Deep Integration:
Wire all internal browser external links directly to the live website sub-pages:
- Home / Product Page: https://syntax.webguruji.online/
- Privacy Policy (Settings -> Privacy & About): https://syntax.webguruji.online/privacy-policy/
- Terms of Service (About / First-Run / Installer): https://syntax.webguruji.online/terms/
- Support & Help Center (F1 / Help menu): https://syntax.webguruji.online/support/
- Release Notes / Changelog (About -> What's New): https://syntax.webguruji.online/changelog/
- Security & Vulnerability Disclosure: https://syntax.webguruji.online/security/
- Download / Manual Update Page: https://syntax.webguruji.online/download/

E. Build System & Packaging:
- Provide a clean `patches/` or `src-overlay/` directory structure inside this repo (`Syntax/`) with an automated apply-and-build script (`build.ps1` / `build.sh`), `args.gn` template for release builds (`is_official_build = true`, `is_debug = false`, `proprietary_codecs = true`, `ffmpeg_branding = "Chrome"`, `enable_nacl = false`, etc.), and packaging instructions for Windows installer/portable `.zip`, macOS `.dmg`, and Linux `.deb`/`.AppImage`.

====================================================================
3. PART B — DEDICATED WEBSITE & SUB-PAGES (https://syntax.webguruji.online/)
====================================================================
Design and build a complete, ultra-modern, fast, SEO-optimized static website in `website/` (ready to deploy to GitHub Pages / Cloudflare / static hosting with `CNAME` = `syntax.webguruji.online`).

Design & UX Requirements:
- Aesthetic: Sleek, developer-grade, dark-first with crisp light-mode toggle, subtle glassmorphism, smooth micro-interactions, custom Syntax SVG logo, and responsive mobile-first layout.
- Shared Navigation Bar & Footer across all pages with consistent links, active-route highlighting, and clean trailing-slash directory structure (`/page/index.html`) so every URL resolves cleanly without `.html` extensions.

Required Pages & Exact Routes:
1. `/` (`index.html`) — **Flagship Landing Page**:
   - Hero section: "Syntax Browser — Fast. Private. Built for the Modern Web." by HarshGuruJi, OS-auto-detecting Download CTA button, live browser mockup/preview.
   - Core Pillars: Speed & Chromium Engine, Zero-Telemetry Privacy, `syntax://` Power-User Tools, Clean UI.
   - Comparison / Privacy Highlights section.
   - Quick links to Features, Download, Changelog, and Documentation.
2. `/download/index.html` (`https://syntax.webguruji.online/download/`):
   - Platform cards for Windows (x64 / ARM64 Installer & Portable), macOS (Apple Silicon / Intel), Linux (.deb / .AppImage).
   - SHA-256 checksums, system requirements, and installation verification steps.
3. `/features/index.html` (`https://syntax.webguruji.online/features/`):
   - Detailed breakdown of Syntax Browser's internal customizations, `syntax://` command reference (`syntax://newtab`, `syntax://settings`, `syntax://flags`, `syntax://about`), privacy shields, and performance tuning.
4. `/privacy-policy/index.html` (`https://syntax.webguruji.online/privacy-policy/`):
   - Clear, transparent, browser-specific Privacy Policy:
     - Zero telemetry, zero browsing history collection, zero personal data selling.
     - Explanation of local-only storage (bookmarks, history, cache, passwords).
     - Optional network requests (user-initiated navigation, optional update check to `syntax.webguruji.online`, user-selected search engine & DNS-over-HTTPS).
     - Effective date, versioned policy, and HarshGuruJi contact details.
5. `/terms/index.html` (`https://syntax.webguruji.online/terms/`):
   - Complete Terms of Service:
     - License grant & open-source Chromium BSD-3-Clause / third-party notices.
     - Acceptable use, disclaimers, limitation of liability, updates to terms, and governing contact.
6. `/security/index.html` (`https://syntax.webguruji.online/security/`):
   - Sandboxing, site isolation, upstream Chromium security patch policy, and responsible vulnerability disclosure instructions.
7. `/changelog/index.html` (`https://syntax.webguruji.online/changelog/`):
   - Structured release timeline with version tags, Chromium base version, new features, security fixes, and download links.
8. `/support/index.html` (`https://syntax.webguruji.online/support/`):
   - FAQ accordion, troubleshooting guide, keyboard shortcuts table, and links to report bugs on GitHub (`harshguruji01/Syntax`).
9. `/about/index.html` (`https://syntax.webguruji.online/about/`):
   - Story & mission behind Syntax Browser and HarshGuruJi.
10. `/welcome/index.html` (`https://syntax.webguruji.online/welcome/`):
    - Dedicated post-install onboarding page automatically opened by Syntax Browser on first launch (quick setup tips: set default browser, import bookmarks, choose theme/search engine).
11. Supporting Static & SEO Files:
    - `CNAME` containing `syntax.webguruji.online`
    - `404.html` (styled custom error page)
    - `robots.txt` & `sitemap.xml` (covering all sub-pages)
    - `version.json` (machine-readable latest release manifest consumed by Syntax Browser's updater)
    - OpenGraph / Twitter meta tags & favicon/manifest assets.

====================================================================
4. EXECUTION & QUALITY STANDARDS
====================================================================
- Keep the repository cleanly organized:
  - `website/` -> complete deployable static site for `https://syntax.webguruji.online/`
  - `browser/` -> Chromium branding overlays, `syntax://` patches, `args.gn`, icons, and build scripts
  - `docs/` -> step-by-step developer setup, Chromium checkout, patching, and deployment guide
- Write clean, semantic HTML5, modern CSS (with CSS variables, no heavy runtime bloat), and modular vanilla JS.
- Ensure every internal link between the website pages AND between Syntax Browser's C++/grd/webui files and `https://syntax.webguruji.online/...` is 100% consistent and verified.
```
