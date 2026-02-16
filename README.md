# Buildova - Premium Architectural Engineering Website

A premium React + Vite website for Buildova Architectural Engineering Consultancy featuring Art Deco design, smooth animations, and modern UI/UX.

## Features

- ⚡ **React 18 + Vite** - Lightning-fast development and build
- 🎨 **Framer Motion** - Smooth, professional animations
- 🎭 **Art Deco Design** - Luxurious gold and dark theme matching the brand
- 📱 **Fully Responsive** - Perfect on all devices
- 🚀 **React Router** - Smooth page transitions
- ✨ **Premium UI/UX** - High-end design with attention to detail

## Pages

1. **Home** - Hero section, introduction, services preview, CTA
2. **About** - Company story, core values
3. **Services** - 4 detailed service offerings
4. **Projects** - Portfolio with filtering by category
5. **Contact** - Contact form and information

## Installation

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Setup

1. Extract the zip file
2. Navigate to the project directory:
   ```bash
   cd buildova-react
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and visit `http://localhost:5173`

## Build for Production

To create a production build:

```bash
npm run build
```

The optimized files will be in the `dist` folder, ready to deploy.

## Project Structure

```
buildova-react/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Home.css
│   │   ├── About.jsx
│   │   ├── About.css
│   │   ├── Services.jsx
│   │   ├── Services.css
│   │   ├── Projects.jsx
│   │   ├── Projects.css
│   │   ├── Contact.jsx
│   │   └── Contact.css
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Customization

### Colors

Edit the CSS variables in `src/App.css`:

```css
:root {
  --primary-gold: #d4af7a;
  --secondary-gold: #b8935e;
  --dark-bg: #1a1a1a;
  --darker-bg: #0f0f0f;
  --light-text: #f5f5f5;
  --muted-text: #a8a8a8;
}
```

### Content

- Update text in each page component in `src/pages/`
- Replace placeholder images with real project photos
- Update contact information in `Contact.jsx`

### Logo

Replace the text logo in `Navbar.jsx` with an actual logo image if desired.

## Technologies Used

- React 18
- Vite 5
- React Router DOM 6
- Framer Motion 10
- Google Fonts (Playfair Display, Cormorant Garamond)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2026 Buildova. All rights reserved.

## Support

For questions or support, contact: info@buildova.com
