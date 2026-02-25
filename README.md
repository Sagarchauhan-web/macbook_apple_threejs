# 🍎 MacBook Pro — Apple-Inspired 3D Product Page

A stunning, Apple-inspired MacBook Pro product showcase built with **React**, **Three.js**, and **GSAP**. This project recreates the premium look and feel of Apple's product pages with interactive 3D models, smooth scroll-driven animations, and a sleek dark UI.

## ✨ Features

- 🖥️ **Interactive 3D MacBook Model** — Powered by React Three Fiber & Drei
- 🎬 **Scroll-Driven Animations** — Smooth GSAP + ScrollTrigger transitions
- 🌈 **Hero Section** — Eye-catching gradient text with "Built for Apple Intelligence" tagline
- 🔍 **Product Viewer** — "Take a closer look" with a detailed 3D MacBook
- 🚀 **Performance Section** — M4 chip showcase with benchmark stats
- 🎮 **Graphics Showcase** — "Next-level graphics performance. Game on."
- 🤖 **AI Features** — Email AI, Image AI highlights with animated MacBook
- 📊 **Highlights Grid** — Battery life, display, and Apple Intelligence cards
- 📱 **Fully Responsive** — Adapts across desktop, tablet, and mobile

## 📸 Screenshots

### Hero Section

![Hero Section — MacBook Pro with gradient text and Apple Intelligence tagline](showcase/Screenshot%202026-02-25%20135200.png)

### Product Viewer

![Product Viewer — Interactive 3D MacBook with "Take a closer look" heading](showcase/Screenshot%202026-02-25%20135215.png)

### M4 Chip Performance

![Performance Section — M4 Rocket Chip with speed benchmarks](showcase/Screenshot%202026-02-25%20135227.png)

### Graphics Showcase

![Graphics Showcase — Next-level performance with app screenshots](showcase/Screenshot%202026-02-25%20135236.png)

### AI Features

![AI Features — Email AI and Image AI with MacBook demo](showcase/Screenshot%202026-02-25%20135247.png)

### Highlights

![Highlights — Upgrade section with Apple Intelligence, battery, and display cards](showcase/Screenshot%202026-02-25%20135256.png)

## 🛠️ Tech Stack

| Technology                                                  | Purpose                        |
| ----------------------------------------------------------- | ------------------------------ |
| [React 19](https://react.dev)                               | UI Framework                   |
| [Three.js](https://threejs.org)                             | 3D Rendering Engine            |
| [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) | React renderer for Three.js    |
| [React Three Drei](https://github.com/pmndrs/drei)          | Helpers & abstractions for R3F |
| [GSAP](https://gsap.com)                                    | Scroll-driven animations       |
| [Tailwind CSS 4](https://tailwindcss.com)                   | Utility-first styling          |
| [Zustand](https://zustand.docs.pmnd.rs)                     | Lightweight state management   |
| [Vite](https://vite.dev)                                    | Build tool & dev server        |

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) (v20+)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/macbook_apple_threejs.git
cd macbook_apple_threejs

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
macbook_apple_threejs/
├── public/              # Static assets & 3D models
├── showcase/            # Project screenshots
├── src/
│   ├── components/      # React components
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProductViewer.jsx
│   │   ├── Showcase.jsx
│   │   ├── Performace.jsx
│   │   ├── Features.jsx
│   │   ├── Highlights.jsx
│   │   └── Footer.jsx
│   ├── constants/       # App constants & data
│   ├── store/           # Zustand state management
│   ├── App.jsx          # Root component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## 📄 License

This project is for educational and portfolio purposes only. Apple, MacBook Pro, and related trademarks are property of Apple Inc.
