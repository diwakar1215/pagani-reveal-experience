# 🏎️ Pagani Huayra BC — Cinematic Reveal Experience

<div align="center">

[![Vite](https://img.shields.io/badge/Vite-6.0+-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-19.0+-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4+-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

**An ultra-smooth, 120 FPS GPU-accelerated cinematic product reveal homepage engineered for the Pagani Huayra BC.**

### 🌐 [Live Experience Demo](https://pagani-reveal-experience.vercel.app/)

[Live Demo](https://pagani-reveal-experience.vercel.app/) • [Key Features](#-key-features) • [Performance Architecture](#-performance-architecture) • [Getting Started](#-getting-started)

</div>

---

## 📖 Overview

The **Pagani Cinematic Reveal Experience** is a bespoke, product-focused automotive campaign website centered around a high-fidelity hypercar dismantling video asset. 

Instead of a generic dealership template, the website delivers a tactile, scroll-linked storytelling experience where **every millimeter of user scroll articulates the car's bodywork**, exposing the exposed twin-turbo V12 engine core, gullwing kinematics, and carbo-triax monocoque.

---

## ✨ Key Features

- **🎬 120 FPS GPU-Decoded Canvas Engine**: Uses native `createImageBitmap` off-thread decoding with zero main-thread CPU overhead for ultra-smooth scrolling.
- **🌀 Interactive 4-Phase Storytelling HUD**:
  - **Phase 01: Baseline Aerodynamics** — Fully assembled carbon monocoque in track posture.
  - **Phase 02: Kinematic Actuation** — Vertical gullwing door elevation revealing cockpit switchgear.
  - **Phase 03: Powertrain Core** — Articulated rear clamshell exposing the mid-mounted engine bay & pushrod suspension.
  - **Phase 04: Complete Reveal** — Full structural dismantle with quad-exhaust plumbing exposed.
- **⚡ Snappy LERP Inertial Damping**: Smooth interpolation loop synchronized with `requestAnimationFrame` ensuring buttery response across high-refresh displays.
- **🧭 Editorial Phase Jump Links**: Direct navigation anchors in the luxury header to jump between reveal stages smoothly.
- **📱 Responsive & Accessible Design**: Engineered cleanly for **390px (Mobile)**, **768px (Tablet)**, **1024px (Laptop)**, and **1440px+ (Desktop)** with zero horizontal scroll and `prefers-reduced-motion` compliance.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) |
| **Build Tool** | [Vite 6](https://vitejs.dev/) |
| **Deployment** | [Vercel](https://pagani-reveal-experience.vercel.app/) |
| **Styling** | [Tailwind CSS 3.4](https://tailwindcss.com/) + Custom Glassmorphism & Studio Shaders |
| **Rendering** | HTML5 Canvas 2D Direct Blitting (`desynchronized: true`, GPU Bitmaps) |
| **Icons** | [Lucide React](https://lucide.dev/) |

---

## 🚀 Performance Architecture

```text
User Scroll Event ──► Passive RAF Listener ──► LERP Damping Calculation (0.12 factor)
                                                        │
                                                        ▼
GPU Direct Blit ◄── Pre-Decoded ImageBitmap Cache ◄── Target Frame Index (1-240)
(0.2ms Draw Time)
```

1. **Pre-Decoded GPU Textures**: All 240 HD frames are converted to `ImageBitmap` during preloading, preventing runtime jank during high-speed scrolling.
2. **Capped Retina Scaling**: Intelligently handles Device Pixel Ratio (DPR) up to 2x to prevent unnecessary GPU fill-rate bottlenecks.
3. **Optimized Frame Caching**: Redundant frame draws are skipped when scroll position is static.

---

## 💻 Getting Started

### Prerequisites
- Node.js (v18.0 or later recommended)
- npm or yarn or pnpm

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/diwakar1215/pagani-reveal-experience.git
   cd pagani-reveal-experience
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview production bundle:**
   ```bash
   npm run preview
   ```

---

## 📂 Project Structure

```text
pagani-reveal-experience/
├── public/
│   └── assets/
│       ├── car.mp4              # Source high-definition reveal video
│       └── frames/              # 240 pre-rendered GPU frames (0001 - 0240)
├── src/
│   ├── App.tsx                  # Master Canvas Scroll Experience Engine & HUD
│   ├── index.css                # Luxury automotive styling & utility classes
│   └── main.tsx                 # Application root entry point
├── index.html                   # HTML5 Entry with custom metadata & typography
├── tailwind.config.js           # Custom automotive design tokens & color system
├── package.json                 # Project dependencies & scripts
└── tsconfig.json                # TypeScript configuration
```

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">
  Crafted with precision &bull; <strong>Pagani Atelier Experience</strong>
</div>
