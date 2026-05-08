# Finaura AI Studio ✧

![Finaura Cover Image](public/after.png)

Finaura AI Studio is a premium, interactive web experience for a next-generation fashion imagery service. It allows brands to replace expensive traditional photoshoots with editorial-grade AI renders generated entirely from simple flat-lay photos.

## 🚀 Features

- **Modern & Premium Design**: A sleek, dark-themed interface built with the Google Antigravity aesthetic, featuring smooth parallax scrolling and glassmorphism UI elements.
- **Dynamic Particle System**: Custom-built interactive canvas particle animations on the hero section.
- **Scroll Reveals & 3D Tilt**: High-performance intersection observers for scroll-triggered animations and mouse-responsive 3D tilt effects on cards.
- **AJAX Quote Engine**: A robust, validation-enabled "Get a Quote" form that securely sends leads directly to your inbox via the FormSubmit API (`application/json` AJAX implementation).
- **Lightning Fast**: Built with Vite for instant server start and optimized production builds.

## 🛠️ Tech Stack

- **Framework**: Vanilla JS & HTML5
- **Styling**: Pure CSS3 (Custom Properties, Grid, Flexbox, Glassmorphism)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Backend/Forms**: [FormSubmit.co](https://formsubmit.co/) API
- **Typography**: Google Sans Flex & Google Symbols

## 📦 Getting Started

To run this project locally on your machine:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/meowmeownegga/Finaura.git
   cd Finaura
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   *The site will be available at `http://localhost:5173`.*

4. **Build for production:**
   ```bash
   npm run build
   ```
   *This will generate optimized, minified static files in the `dist/` directory, ready to be deployed to any static host (Vercel, Netlify, GitHub Pages, etc).*

## 📧 Email Configuration

The "Get a Quote" form is currently hooked up to `devchat0003@gmail.com`. If you wish to change the receiving email address, simply update the endpoint URL in `quote.js`:

```javascript
// In quote.js
const response = await fetch('https://formsubmit.co/ajax/YOUR_NEW_EMAIL@gmail.com', {
  // ...
});
```
*(Note: FormSubmit requires you to activate a new email address by clicking an activation link sent to the inbox upon the first submission).*

## 📄 License

This project is proprietary and confidential. All rights reserved.
