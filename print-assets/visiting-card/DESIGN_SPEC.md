# Visiting Card Design Specification
**Project:** CloudCoreOps (Offline Client Visit Card)
**Date:** January 16, 2026
**Version:** 1.0

## 1. Overview
This is a design specification for a professional, offline-only visiting card for CloudCoreOps. The design prioritizes trust, clarity, and brand consistency. It intentionally excludes website URLs and social media links to focus on interpersonal client relationships.

## 2. Print Specifications
*   **Standard Size:** 3.5" x 2.0" (88.9mm x 50.8mm)
*   **Bleed:** 0.125" (3mm) on all sides (Total File Size: 3.75" x 2.25")
*   **Safe Area:** Keep critical text 0.125" (3mm) inside the trim line.
*   **Color Mode:** CMYK (for print)
*   **Resolution:** 300 DPI or Vector
*   **Paper Stock Recommendation:** 
    *   Matte finish
    *   High GSM (350-400gsm)
    *   Optional: Spot UV on the Logo

## 3. Brand Identity
*   **Primary Background:** Deep Navy (`#0B1020` / C:88 M:76 Y:48 K:56) or Brand Charcoal (`#0F172A` / C:86 M:70 Y:36 K:38)
*   **Accent Color:** Electric Cyan (`#22D3EE` / C:58 M:0 Y:12 K:0) - Use sparingly for logo and hierarchy.
*   **Typography:**
    *   **Primary Font:** Inter (Bold for Name/Logo)
    *   **Secondary Font:** Inter (Regular/Medium for details)
    *   *Fallback:* Roboto or Helvetica Neue.

## 4. Layout & Content

### Front Side
*   **Background:** Deep Navy (`#0B1020`)
*   **Center:**
    *   **Logo:** `logo-brand.svg` (Cyan/White)
    *   **Company Name:** CloudCoreOps (White Text, "Core" in Cyan)
    *   **Tagline:** "Enterprise AI & Cloud Systems" (Small, Tracking Widest, Grey/Silver)

### Back Side
*   **Background:** Deep Navy (`#0B1020`) or slightly lighter Charcoal.
*   **Top Left:**
    *   **Name:** Yogesh Abnave (White, Bold, 10pt)
    *   **Title:** Founder & Principal Architect (Cyan, Uppercase, 6pt)
*   **Top Right:** Small watermark logo (Opacity 10%)
*   **Bottom Left (Contact Details):**
    *   *Icon + Text Layout (Clean List)*
    *   Phone: +91 73505 20555
    *   Email: contact.ccops@gmail.com
    *   Address: Sai Nagar, Gondhalenagar, Satavwadi, Hadapsar, Pune, MH 411028

## 5. Asset Manifest
The following assets are provided in the `logo/` directory for production:
*   `logo-brand.svg` (Full Color)
*   `logo-black.svg` (Monochrome Black)
*   `logo-white.svg` (Monochrome White)

## 6. Implementation Notes for Printers
*   Ensure the "Electric Cyan" converts well to CMYK; if a Pantone match is possible, choose a neon/bright cyan (e.g., PMS 311 C).
*   Text should be no smaller than 6pt for legibility.
*   Rich Black (C:60 M:40 Y:40 K:100) is recommended for the background if digitally printing to ensure deep coverage.

---
**Design Mockup Reference:** See `mockup.html` for a visual browser-based preview.
