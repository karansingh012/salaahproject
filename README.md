<<<<<<< HEAD
# Salaah Landing Page

A modern, professional ReactJS landing page for Salaah community built with Vite and Tailwind CSS.

## Features

- ⚡ **Fast Development** - Built with Vite for lightning-fast HMR
- 🎨 **Modern Design** - Clean, minimal, and professional UI with Tailwind CSS
- 📱 **Fully Responsive** - Works perfectly on all devices
- ✨ **Interactive Elements** - Smooth animations and hover effects
- 🎯 **Section Navigation** - Smooth scrolling between sections
- 📝 **Contact Form** - Simple form for user engagement

## Sections

1. **Header** - Fixed navigation with logo, menu items, and CTA button
2. **Hero** - Eye-catching hero section with headline and CTAs
3. **About** - Description with image and community statistics
4. **Features** - 4 feature cards with icons and hover effects
5. **Community** - Visual gallery showcasing the community
6. **Contact** - Contact form and information
7. **Footer** - Links and social media icons

## Tech Stack

- **React 18** - JavaScript library for building user interfaces
- **Vite** - Next generation frontend tooling
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful & consistent icon library

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

### Build for Production

Create an optimized production build:
```bash
npm run build
```

Preview the production build locally:
```bash
npm run preview
```

## Deployment

### Deploy to Vercel

1. **Install Vercel CLI** (optional):
```bash
npm install -g vercel
```

2. **Deploy using Vercel CLI**:
```bash
vercel
```

3. **Or deploy via Vercel Dashboard**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite and configure settings
   - Click "Deploy"

**Vercel Configuration** (vercel.json - optional):
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

### Deploy to Netlify

1. **Install Netlify CLI** (optional):
```bash
npm install -g netlify-cli
```

2. **Deploy using Netlify CLI**:
```bash
netlify deploy --prod
```

3. **Or deploy via Netlify Dashboard**:
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect to your Git repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

**Netlify Configuration** (netlify.toml - optional):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to package.json:
```json
{
  "homepage": "https://yourusername.github.io/salaah",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. Update vite.config.js:
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/salaah/'
})
```

4. Deploy:
```bash
npm run deploy
```

## Customization

### Update Content

- **Logo & Branding**: Edit `src/components/Header.jsx`
- **Hero Text**: Modify `src/components/Hero.jsx`
- **About Section**: Update `src/components/About.jsx`
- **Features**: Edit the features array in `src/components/Features.jsx`
- **Contact Info**: Change details in `src/components/Contact.jsx`
- **Social Links**: Update URLs in `src/components/Footer.jsx`

### Change Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  primary: {
    50: '#f0f9ff',
    // ... customize colors
    900: '#0c4a6e',
  },
}
```

### Add Custom Fonts

Add font imports to `src/index.css` or `index.html`.

## Project Structure

```
salaah/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Features.jsx
│   │   ├── Community.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html          # HTML template
├── package.json        # Dependencies
├── vite.config.js      # Vite configuration
├── tailwind.config.js  # Tailwind configuration
└── README.md          # This file
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For questions or issues, please contact: contact@salaah.org

---

Made with ❤️ for the Salaah Community
=======
# salaahproject
A modern, responsive, and professional landing page for Salaah built with ReactJS, featuring contemporary design and clean UI.
>>>>>>> 69c3bf9f583e304662949fe23385e769908a8a91
