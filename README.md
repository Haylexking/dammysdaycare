# Dammy's Daycare 🍼 ✨

A modern, responsive, and beautifully animated web application built for a premier childcare center. This project serves as a comprehensive frontend portfolio piece, showcasing a robust architecture using **Next.js (App Router)**, **React**, and **Tailwind CSS**. It emphasizes performance, accessibility, and a highly engaging user experience.

![Dammy's Daycare Preview](https://via.placeholder.com/1200x600/5ABFF2/FFFFFF?text=Dammy%27s+Daycare+-+A+Modern+Next.js+Web+Application)

## 📖 Project Overview

**Dammy's Daycare** is a conceptual multi-page website designed for a modern childcare facility. The primary objective of this project was to build a production-ready marketing website from scratch that not only looks playful, welcoming, and vibrant but also adheres to the highest standards of modern web development.

The interface is built to instill trust and provide clear information to prospective parents, offering everything from program details and daily schedules to a seamless "Book a Tour" digital experience.

## 🚀 Key Features

### 🎨 Premium UI/UX Design
- **Vibrant Therapeutics**: Uses a curated, harmonious color palette (Sky Blues, Sunshine Yellows, and soft pastels) to evoke a safe, playful, and premium daycare environment.
- **Glassmorphism & Depth**: Implements modern design trends including backdrop blurs (glassmorphism), soft drop shadows, and overlapping gradient meshes.
- **Engaging Micro-interactions**: Features custom CSS intersection observer animations (`animate-on-scroll`) that gracefully reveal content as the user scrolls down the page.

### 🧩 Custom Component Architecture
Every part of the UI is modularized into reusable React components:
- **`ResourcesAccordion`**: A fully accessible, state-driven FAQ accordion used across multiple pages.
- **`ScheduleTabs`**: An interactive tab system allowing users to easily switch between daily schedules for different age groups (Infants, Toddlers, Preschool).
- **`TestimonialSlider`**: A smoothly auto-advancing carousel component built with React `useEffect` hooks and Tailwind transitions.
- **Dynamic Navigation**: A responsive Header component with a mobile-friendly hamburger menu that locks body scroll when open.

### 📄 Comprehensive Page Structure
The application features a complete routing architecture using Next.js App Router:
- **Home (`/`)**: High-converting landing page with hero banners, program highlights, and dynamic testimonials.
- **About Us (`/about-us`)**: Details the center's philosophy, core values, and team.
- **Programs (`/programs`)**: Deep dive into educational curriculums categorized by age groups.
- **Parent Resources (`/parent-resources`)**: Essential information including daily schedules, health & safety policies, and downloadable PDF forms.
- **Admissions (`/admissions`)**: Step-by-step guide to the enrollment process and tuition overview.
- **Gallery (`/gallery`)**: A visual showcase featuring photo grid layouts, video moment placeholders, and an interactive "Day in the Life" timeline.
- **Book a Tour (`/book-a-tour`)**: A complex, multi-step booking form interface with tour availability schedules.
- **Contact (`/contact`)**: Location maps, business hours, and a comprehensive communication form.

## 🛠️ Technical Implementation

- **Framework:** [Next.js 15+](https://nextjs.org/) (App Router paradigm for optimal routing).
- **Library:** [React](https://reactjs.org/) (Strictly separated Client and Server Components for hydration efficiency).
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (Using a CSS-first configuration and custom `@utility` animations).
- **Language:** [TypeScript](https://www.typescriptlang.org/) (Strict typing for props, component state, and icon definitions to catch errors at compile-time).
- **Icons:** [Lucide React](https://lucide.dev/) (Lightweight, customizable SVG icons).
- **Performance:** 100% Statically Generated Pages (SSG) for lightning-fast TTFB (Time to First Byte) and excellent SEO.

## 📂 Folder Structure

```text
dammysdaycare/
├── public/                 # Static assets (images, scalable SVGs)
├── src/
│   ├── app/                # Next.js App Router Semantic Routes
│   │   ├── about-us/
│   │   ├── admissions/
│   │   ├── book-a-tour/
│   │   ├── contact/
│   │   ├── gallery/
│   │   ├── parent-resources/
│   │   ├── programs/
│   │   ├── globals.css     # Global styles & Tailwind utilities
│   │   ├── layout.tsx      # Root layout injecting Header/Footer
│   │   └── page.tsx        # Homepage
│   └── components/         # Reusable React UI Components
│       ├── Footer.tsx
│       ├── Header.tsx
│       ├── ProgramTabs.tsx
│       ├── ResourcesAccordion.tsx
│       ├── ScheduleTabs.tsx
│       └── TestimonialSlider.tsx
├── tailwind.config.ts      # Legacy configuration (transitioned to v4)
└── tsconfig.json           # TypeScript compilation settings
```

## 💻 Getting Started

To run this project locally, follow these steps:

### Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/your-username/dammysdaycare.git
```

2. **Navigate into the project directory:**
```bash
cd dammysdaycare
```

3. **Install dependencies:**
```bash
npm install
```

4. **Start the development server:**
```bash
npm run dev
```

5. **View the application:**
Open [http://localhost:3000](http://localhost:3000) with your device.

## 🌐 Deploying to Vercel

This application is ready to be deployed instantly on the [Vercel Platform](https://vercel.com/new).

1. Push your code to a GitHub repository.
2. Log in to Vercel and select **Add New** > **Project**.
3. Import your GitHub repository.
4. Leave the default build settings as they are (Framework Preset: Next.js) and click **Deploy**.

---

Built with ❤️ to demonstrate modern frontend web development best practices.
