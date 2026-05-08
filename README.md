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

The "Get a Quote" form is currently configured to send emails to `devchat0003@gmail.com`. To change this to your own email address, you need to update it in **two files**:

1. **`quote.js`** (Line ~104)
   Change the fetch URL in the AJAX request:
   ```javascript
   const response = await fetch('https://formsubmit.co/ajax/YOUR_EMAIL@example.com', {
     // ...
   });
   ```

2. **`quote.html`** (Line ~43)
   Change the `action` attribute in the HTML form:
   ```html
   <form action="https://formsubmit.co/YOUR_EMAIL@example.com" method="POST" ...>
   ```

**Important Activation Step:** 
The very first time you submit the form with a new email address, FormSubmit will hold the message and send an **Activation Email** to that inbox. You **must click the activation link** in that email before subsequent submissions will be delivered!

## 📄 License

This project is proprietary and confidential. All rights reserved.
