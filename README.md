# SATX Academy — Official Website

A modern, responsive educational web application for **SATX Academy** (*Practical IT Training for Career Development* — **Learn. Build. Grow.**), styled around the official **SATX Navy, Royal Blue, and Cyan** brand palette.

## Tech Stack

- **Frontend:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4
- **Routing:** React Router DOM
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React

## Prerequisites

- **Node.js** v18+ (tested with Node.js v22)
- **npm** v9+

## Included Brand & Course Assets (`public/images/`)

```text
public/images/
├── satx-logo.png         # Transparent dark-mode SATX Academy logo
├── satx-banner.jpg       # Official SATX Academy promotional banner
├── AWS_post1.jpg         # Cloud Computing with AWS
├── Core_Java1.jpg        # Core Java Programming
├── Core_python1.jpg      # Core Python Programming
├── Data_Science1.jpg     # Data Science & Artificial Intelligence
├── JFS1.jpg              # Java Full Stack Development
├── Networking1.jpg       # Networking & Infrastructure
├── PFS_post1.jpg         # Python Full Stack Development with AI
├── React1.jpg            # React JS Development
└── Web_development1.jpg  # Web Development
```

## How to Run Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL shown in your terminal (typically `http://localhost:5173`).

3. **Build for production:**
   ```bash
   npm run build
   ```
   This runs TypeScript type-checking (`tsc`) and outputs the optimized production bundle to `dist/`.

4. **Preview the production build locally:**
   ```bash
   npm run preview
   ```

## Pages & Features

- **Home (`/`)**: Hero section, Technologies Marquee, *Why Choose SATX Academy?* feature cards, Popular Courses grid, Interactive Career Tracks Explorer, Learning Experience roadmap, FAQ Accordion, and Career CTA.
- **Courses (`/courses`)**: Complete 9-course catalog with 16:9 poster cards, category filter tabs (`All`, `Programming`, `Full Stack Development`, `Cloud & DevOps`, `Data Science & AI`, `Networking`), live search, `View Details` curriculum modal, and `Enquire Now` WhatsApp redirect.
- **About Us (`/about`)**: Official SATX banner showcase, *Who We Are*, *Our Mission*, *Our Vision*, *Our Training Approach*, and *Why Learn With Us?*.
- **Contact Us (`/contact`)**: Direct email (`mailto:`), phone dialer (`tel:`), WhatsApp (`https://wa.me/919043502053`), Instagram (`@satx_academy_`), FAQ section, and an interactive enquiry form that opens WhatsApp with a prefilled message.
- **Global Navigation & Floating WhatsApp**: Responsive sticky navbar, mobile drawer, 4-column footer with *Back to Top* button, and floating bottom-right WhatsApp button on every page.
