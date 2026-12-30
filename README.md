<img width="1581" height="758" alt="image" src="https://github.com/user-attachments/assets/42431c11-5a7d-42b0-be10-6560fcb39b01" />
<div align="center">

# SAM EPSON — Technical Hub & Direct Printer Parts

**Engineered to Endure**

A cross-platform storefront and component directory for genuine **Epson**, **Brother**, and **HP** printer spare parts, printheads, logic boards, sensors, and maintenance kits — based in **Kigali, Rwanda**.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Firestore_%26_Auth-FFCA28?logo=firebase&logoColor=black)
![PWA](https://img.shields.io/badge/PWA-Installable-5A0FC8?logo=pwa&logoColor=white)
![Capacitor](https://img.shields.io/badge/Capacitor-8-119EFF?logo=capacitor&logoColor=white)

</div>

---

## Table of Contents

- [About the Project](#about-the-project)
- [Key Features](#key-features)
- [Supported Brands & Component Categories](#supported-brands--component-categories)
- [Multi-Platform Support](#multi-platform-support)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)
- [Contact & Location](#contact--location)

---

## About the Project

**SAM EPSON** is a technical hub and direct replacement-parts catalog designed for printer technicians, repair workshops, businesses, and everyday customers in Rwanda.

Visitors can browse bench-tested printer components without creating an account, filter by brand, category, condition, price, and availability, save favorite parts locally, and submit direct quote or purchase inquiries — while administrators manage inventory, product images, contact details, and customer requests in real time through the built-in admin portal.

---

## Key Features

### Customer Experience
- **Live Component Catalog** — Real-time product listings powered by Firebase Firestore with instant local caching for fast reloads on slow connections.
- **Dynamic Category Previews** — Each component category displays live sample images pulled directly from its attached products.
- **Advanced Search & Filtering** — Filter by category, subcategory, brand (`Epson`, `Brother`, `HP`), availability status, and maximum price (RWF), with sorting by featured, newest, popularity, or price.
- **Detailed Product Views** — Multi-image galleries, compatibility lists, conditions (`New`, `Used`, `Refurbished`, `Original`, `Compatible / Aftermarket`), technical specifications, and quick share links.
- **Direct Quote Requests** — Built-in inquiry modal for customers to request parts with quantity, compatible printer model, and contact details.
- **Favorites & Recently Viewed** — Save parts to a local workbench list without requiring customer login.
- **Multi-Language Support** — Switch seamlessly between **English**, **French**, and **Kinyarwanda**.
- **Light & Dark Themes** — Adaptive theme toggle with persistent user preference.

### Admin Dashboard
- **Inventory Management** — Add, edit, and delete products with exact pricing in **Rwandan Francs (RWF)**, minimum order quantities, compatibility details, and stock status.
- **Direct Image Uploads** — Upload and automatically optimize/compress photos directly from a computer or phone gallery, drag-and-drop files, or paste direct image URLs.
- **Quote Request Tracking** — View incoming customer inquiries in real time and update their status.
- **Contact & Store Settings** — Update phone, WhatsApp, email, business hours, location, and payment instructions live.
- **CSV Export** — Export the product catalog directly from the dashboard.

---

## Supported Brands & Component Categories

**Brands:** Epson · Brother · HP

| Category | Subcategories |
| :--- | :--- |
| **Printheads** | Epson, Brother, and HP Printheads |
| **Mainboards / Motherboards** | Formatter Boards, Logic Boards |
| **Sensors** | Paper Feed Sensors, Encoder Sensors |
| **Power Supply Boards** | AC Power Boards, Power Adapters |
| **Control Boards** | Control Panel PCB, Carriage PCA |
| **Motors** | Carriage CR Motors, Paper PF Motors |
| **Rollers** | Paper Pickup Rollers, Feed & Separation Rollers |
| **Cables** | Printhead Flat Flexible Cables (FFC), Sensor & Data Cables |
| **Display Panels** | LCD Touch Screens, Keypad Assemblies |
| **Ink Systems** | Capping Stations & Pump Units, Ink Dampers & Tubes, Maintenance Box & Waste Ink Tanks |
| **Maintenance Kits** | Head Cleaning & Repair Kits, Transmission Gear Assembly Kits |
| **Other Printer Parts** | Springs & Mount Brackets, Covers & Housing Shells |

---

## Multi-Platform Support

Built from a single React + Vite + TypeScript codebase:

- **Web Application** — Responsive desktop and mobile site deployed on **Vercel**.
- **Progressive Web App (PWA)** — Installable on desktop and mobile browsers with web app manifest, standalone display mode, maskable icons, desktop/mobile install screenshots, and Workbox service worker updates.
- **Android (Capacitor)** — Configured Android project (`com.samepson.app`) with permissions and GitHub Actions workflow (`.github/workflows/android-build.yml`) for building debug APKs and release AAB bundles for Google Play.
- **iOS (Capacitor)** — Prepared Xcode project with camera, photo library, and location permission descriptions. *(Building/signing for the App Store requires macOS, Xcode, and an Apple Developer account.)*

> **Note:** Native Capacitor APIs (camera, geolocation, filesystem, push notifications) include capability detection so the web and PWA versions continue running normally when native plugins are unavailable.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS 4, Lucide Icons, Motion
- **Backend & Data:** Firebase Firestore (real-time catalog, requests, settings) & Firebase Authentication (admin access)
- **PWA:** `vite-plugin-pwa`, Workbox, `sharp` (automated PNG icon & screenshot generation)
- **Mobile Packaging:** Capacitor 8 (`@capacitor/core`, `@capacitor/android`, `@capacitor/ios`, camera, geolocation, filesystem, push notifications)
- **Deployment & CI:** Vercel, GitHub Actions

---

## Project Structure

```text
Sam-Epson-shop/
├── .github/workflows/
│   ├── deploy.yml              # Web deployment workflow
│   └── android-build.yml       # Android APK & AAB build workflow
├── android/                    # Capacitor Android project
├── ios/                        # Capacitor iOS project
├── public/                     # Static icons, favicon, and PWA screenshots
├── scripts/
│   └── generate-icons.js       # Generates PWA icons & screenshots during prebuild
├── src/
│   ├── components/
│   │   ├── admin/              # Admin dashboard, login & product editor modals
│   │   ├── common/             # Header, footer, logo, notice banner
│   │   ├── home/               # Hero banner, category grid, featured showcase, testimonials, contact
│   │   └── product/            # Product grid, cards, detail, quote & favorites modals
│   ├── contexts/               # Language context (EN / FR / RW)
│   ├── data/                   # Categories, brands & default contact metadata
│   ├── hooks/                  # Favorites & recently viewed hooks
│   ├── lib/                    # Firebase initialization & Firestore helpers
│   ├── translations/           # Multi-language UI copy
│   ├── types/                  # Shared TypeScript interfaces
│   ├── utils/                  # Currency formatting, local cache, image sanitization & native wrappers
│   ├── App.tsx                 # Main application shell & routing
│   └── main.tsx                # Entry point & PWA service worker registration
├── capacitor.config.ts         # Capacitor configuration
├── firebase-applet-config.json # Client Firebase configuration
├── firestore.rules             # Firestore security rules
├── vercel.json                 # Vercel headers & SPA rewrite rules
└── vite.config.ts              # Vite + Tailwind + VitePWA configuration
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (Node 20 recommended)
- **npm**

### Local Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/Sam-Epson-shop.git
cd Sam-Epson-shop

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

The app will run at `http://localhost:3000`.

### Installing as a PWA

1. Open the deployed site in a supported browser (Chrome, Edge, Safari).
2. On desktop, click the **Install** icon in the address bar.
3. On mobile, tap **Add to Home Screen** / **Install App** from the browser menu.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite dev server on port `3000` |
| `npm run build` | Generates PWA icons (`prebuild`) and builds the production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs TypeScript type checking (`tsc --noEmit`) |
| `npm run cap:sync` | Builds web assets and syncs them to native Android/iOS projects |
| `npm run cap:open:android` | Opens the Android project in Android Studio |
| `npm run cap:open:ios` | Opens the iOS project in Xcode *(macOS required)* |

---

## Deployment

### Web & PWA (Vercel)

1. Push your code to the `main` branch on GitHub.
2. Import the repository into [Vercel](https://vercel.com) with the **Vite** preset (`npm run build` → `dist`).
3. `vercel.json` is pre-configured to serve PWA icons, manifest, and service worker files directly with proper headers and revalidates `index.html` on every deploy.

### Android (APK & Google Play AAB)

Pushing to `main` (or triggering manually from the **Actions** tab) runs `.github/workflows/android-build.yml`, which generates and uploads:
- `sam-epson-debug-apk` (`app-debug.apk`) for direct device testing
- `sam-epson-release-aab` (`app-release.aab`) for Google Play submission

---

## Contact & Location

- **Business:** SAM EPSON Technical Service Hub
- **Location:** Kigali, Rwanda
- **Phone / WhatsApp:** +250 788 123 456
- **Email:** mugishapacific779@gmail.com
- **Business Hours:** Mon – Sat: 8:00 AM – 6:00 PM (CAT)
- **Payment Options:** MoMo Pay, Bank Transfer (BK / I&M Bank), or Cash on Pickup/Delivery

*(Seller contact details and payment instructions can be updated anytime from the Admin Dashboard.)*

---

<div align="center">

**SAM EPSON** — *Engineered to endure*

</div>
