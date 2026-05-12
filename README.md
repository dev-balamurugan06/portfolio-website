# Modern Futuristic Portfolio Website

A stunning, production-ready personal portfolio website built with cutting-edge web technologies. This cyberpunk-inspired portfolio features advanced animations, glassmorphism effects, interactive 3D elements, and a sleek dark theme designed to impress recruiters and showcase your professional expertise.

## 🚀 Features

### Core Sections
- **Hero Section** - Animated intro with typing effect, rotating roles, and floating code block
- **About Section** - Professional background with profile image, stats, and experience timeline
- **Skills Section** - Interactive skill cards with progress bars, categorized by expertise level
- **Projects Section** - Filterable project showcase with live demos and GitHub links
- **Blog Section** - Featured articles with reading time and category tags
- **Experience Section** - Animated timeline with achievements and certifications
- **Contact Section** - Fully functional contact form with social media integration

### Advanced Features
- **Particle Background** - Interactive animated particles with connecting lines
- **Scanline Effects** - Cyberpunk-style scanline overlay for authentic retro-futuristic feel
- **Custom Cursor** - Glowing cursor with trail effects on hover
- **Loading Screen** - Animated loader with rotating rings and pulsing center dot
- **3D Objects** - Three.js powered rotating torus and floating sphere
- **AI Chatbot** - Floating assistant button with interactive chat modal
- **Smooth Animations** - Framer Motion animations throughout with scroll reveal effects
- **Responsive Design** - Fully optimized for mobile, tablet, and desktop screens
- **Dark Mode** - Professional dark theme with neon cyan and magenta accents

### Design System
- **Cyberpunk Aesthetic** - Neon colors (#00d9ff cyan, #ff006e magenta) with glowing effects
- **Glassmorphism UI** - Frosted glass effect with backdrop blur on all cards
- **Typography** - Space Mono for headings (technical feel), Inter for body text
- **Color Palette** - Deep navy backgrounds (#0a0e27) with high-contrast neon accents
- **Micro-interactions** - Hover effects, glitch animations, and smooth transitions

## 🛠️ Tech Stack

| Category | Technologies |
|----------|---------------|
| **Frontend Framework** | React 19 + Vite |
| **Styling** | Tailwind CSS 4 + Custom CSS |
| **Animations** | Framer Motion |
| **3D Graphics** | Three.js + React Three Fiber + React Three Drei |
| **Icons** | React Icons |
| **Particles** | React TSParticles |
| **Notifications** | React Hot Toast |
| **Routing** | Wouter |
| **Email** | EmailJS |
| **Type Safety** | TypeScript |

## 📋 Prerequisites

- Node.js 18+ 
- pnpm 10.4.1+
- Modern web browser with ES6+ support

## 🚀 Getting Started

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio-website
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start development server**
   ```bash
   pnpm run dev
   ```

   The website will be available at `http://localhost:3000`

### Environment Variables

Create a `.env.local` file in the project root:

```env
VITE_APP_TITLE=Your Portfolio
VITE_APP_LOGO=https://your-logo-url.png
```

## 📁 Project Structure

```
portfolio-website/
├── client/
│   ├── public/
│   │   ├── favicon.ico
│   │   └── robots.txt
│   ├── src/
│   │   ├── animations/
│   │   │   └── variants.ts          # Framer Motion animation presets
│   │   ├── components/
│   │   │   ├── Navbar.tsx           # Navigation bar
│   │   │   ├── Footer.tsx           # Footer section
│   │   │   ├── LoadingScreen.tsx    # Animated loader
│   │   │   ├── CustomCursor.tsx     # Glowing cursor effect
│   │   │   ├── ParticleBackground.tsx # Particle system
│   │   │   ├── Scanlines.tsx        # Cyberpunk scanlines
│   │   │   ├── ThreeDObject.tsx     # 3D animated object
│   │   │   ├── AIChatbot.tsx        # AI assistant chatbot
│   │   │   └── ScrollToTop.tsx      # Back to top button
│   │   ├── sections/
│   │   │   ├── Hero.tsx             # Hero section
│   │   │   ├── About.tsx            # About section
│   │   │   ├── Skills.tsx           # Skills section
│   │   │   ├── Projects.tsx         # Projects showcase
│   │   │   ├── Blog.tsx             # Blog section
│   │   │   ├── Experience.tsx       # Experience timeline
│   │   │   └── Contact.tsx          # Contact form
│   │   ├── data/
│   │   │   └── portfolio.ts         # Portfolio content data
│   │   ├── hooks/
│   │   │   └── useScrollAnimation.ts # Scroll animation hook
│   │   ├── pages/
│   │   │   ├── Home.tsx             # Home page
│   │   │   └── NotFound.tsx         # 404 page
│   │   ├── App.tsx                  # Main app component
│   │   ├── main.tsx                 # React entry point
│   │   └── index.css                # Global styles
│   └── index.html                   # HTML template
├── server/
│   └── index.ts                     # Express server (placeholder)
├── package.json
├── tailwind.config.ts
├── vite.config.ts
└── tsconfig.json
```

## 🎨 Customization

### Update Portfolio Data

Edit `client/src/data/portfolio.ts` to customize:
- Personal information (name, title, bio)
- Skills and proficiency levels
- Projects and case studies
- Blog posts
- Experience and certifications
- Social media links

### Customize Colors

Modify the color variables in `client/src/index.css`:

```css
:root {
  --primary: #00d9ff;           /* Neon cyan */
  --secondary: #ff006e;         /* Neon magenta */
  --background: #0a0e27;        /* Deep navy */
  --card: #1a1f3a;              /* Card background */
}
```

### Modify Animations

Edit animation variants in `client/src/animations/variants.ts` to adjust:
- Animation duration and easing
- Stagger timing for sequential animations
- Transform values for entrance effects

## 🚀 Deployment

### Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure build settings (Vite will be auto-detected)
   - Click "Deploy"

### Deploy to Netlify

1. **Build the project**
   ```bash
   pnpm run build
   ```

2. **Deploy to Netlify**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=dist
   ```

### Deploy to GitHub Pages

1. **Update vite.config.ts**
   ```typescript
   export default defineConfig({
     base: '/portfolio-website/',
   })
   ```

2. **Build and deploy**
   ```bash
   pnpm run build
   git add dist/
   git commit -m "Deploy to GitHub Pages"
   git push origin main
   ```

## 📊 Performance Optimization

- **Code Splitting** - Automatic with Vite
- **Image Optimization** - Use external CDN links for images
- **Lazy Loading** - Scroll-based component loading with intersection observer
- **Animation Performance** - GPU-accelerated transforms with Framer Motion
- **Bundle Size** - Optimized with tree-shaking and minification

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm run dev` | Start development server |
| `pnpm run build` | Build for production |
| `pnpm run preview` | Preview production build locally |
| `pnpm run check` | Run TypeScript type checking |
| `pnpm run format` | Format code with Prettier |

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Mobile 90+)

## 🎯 Best Practices

### Adding New Sections

1. Create component in `client/src/sections/`
2. Use animation variants from `animations/variants.ts`
3. Implement `useScrollAnimation` hook for scroll effects
4. Add section ID matching navigation item
5. Import and add to `pages/Home.tsx`

### Component Guidelines

- Use Framer Motion for all animations
- Implement responsive design with Tailwind breakpoints
- Follow the glassmorphism and neon design system
- Add proper TypeScript types
- Use semantic HTML elements

## 🐛 Troubleshooting

### Build Errors

**Issue:** "Cannot find module" errors
- **Solution:** Run `pnpm install` to ensure all dependencies are installed

**Issue:** TypeScript errors
- **Solution:** Run `pnpm run check` to identify type issues

### Performance Issues

**Issue:** Animations are laggy
- **Solution:** Reduce particle count in `ParticleBackground.tsx` or disable scanlines

**Issue:** 3D objects not rendering
- **Solution:** Ensure WebGL is enabled in browser and check browser console for errors

## 📚 Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [Three.js](https://threejs.org)
- [Vite Documentation](https://vitejs.dev)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For questions or issues, please open an issue on GitHub or contact the developer.

---

**Built with ❤️ using React, Vite, and Tailwind CSS**

*Last Updated: May 2026*
