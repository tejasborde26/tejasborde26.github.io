# Tejas Borde - Interactive Portfolio

An award-winning style, interactive portfolio website inspired by [Niccolò Miranda](https://www.niccolomiranda.com/). Built with GSAP animations, custom cursor effects, and smooth interactions.

## 🎨 Design Philosophy

This portfolio follows modern web design principles with:
- **Bold Typography** - Large, impactful text that commands attention
- **Minimalist Aesthetic** - Clean, focused design with purposeful elements
- **Smooth Interactions** - GSAP-powered animations and micro-interactions
- **Horizontal Scrolling** - Innovative project showcase navigation

## ✨ Features

### Interactive Elements
- ✅ **Custom Cursor** with magnetic effect on interactive elements
- ✅ **Magnetic Buttons** that respond to mouse movement
- ✅ **Smooth Scroll Animations** triggered on viewport entry
- ✅ **Horizontal Project Gallery** with drag-to-scroll
- ✅ **Loading Screen** with animated text reveal
- ✅ **Parallax Effects** on section titles
- ✅ **Responsive Design** that works on all devices

### Technical Features
- ✅ GSAP 3.12+ for animations
- ✅ ScrollTrigger for scroll-based animations
- ✅ ScrollToPlugin for smooth navigation
- ✅ Component-based JavaScript architecture
- ✅ React-migration ready structure
- ✅ Performance optimized
- ✅ Mobile-friendly interactions

## 🚀 Quick Start

### Option 1: Direct Open
Simply open `index.html` in a modern browser.

### Option 2: Local Server (Recommended)

**Python:**
```bash
python -m http.server 8000
# Visit http://localhost:8000
```

**Node.js:**
```bash
npx http-server
# Visit http://localhost:8080
```

**PHP:**
```bash
php -S localhost:8000
# Visit http://localhost:8000
```

## 📁 File Structure

```
portfolio/
├── index.html          # Main HTML with GSAP structure
├── styles.css          # Modern CSS with animations
├── script.js           # GSAP animations & interactions
├── data.js             # Portfolio content data
└── README.md           # Documentation
```

## 🎯 Sections

### 01 - About Me
- Education timeline with GPA highlight
- Skills grid with hover animations
- Clean, card-based layout

### 02 - Experience
- Professional timeline with achievements
- Current role highlighted
- Hover effects with translations

### 03 - Featured Projects
- Horizontal scrolling showcase
- Drag-to-navigate interface
- Touch-friendly on mobile
- Tech stack tags

### 04 - Let's Work Together
- Contact information cards
- Interactive hover effects
- Direct links to email, phone, GitHub, LinkedIn

## 🛠️ Technologies

### Core
- HTML5 (Semantic markup)
- CSS3 (Custom properties, Grid, Flexbox)
- JavaScript ES6+ (Modern syntax)

### Libraries
- **GSAP 3.12** - Industry-standard animation library
- **ScrollTrigger** - Scroll-based animations
- **ScrollToPlugin** - Smooth scroll navigation

### Design
- **Poppins Font** - Modern, clean typography
- **Emerald & Gold Palette** - Professional color scheme
- **Dark Theme** - Easy on the eyes

## 🎨 Customization

### Update Content
Edit `data.js`:
```javascript
const portfolioData = {
  personal: {
    name: "Your Name",
    email: "your@email.com",
    // ... more fields
  },
  // ... other sections
};
```

### Change Colors
Edit CSS variables in `styles.css`:
```css
:root {
  --primary-color: #10b981;    /* Emerald */
  --secondary-color: #f59e0b;  /* Gold */
  --accent-color: #6366f1;     /* Indigo */
  --bg-primary: #0a0a0a;       /* Dark background */
}
```

### Adjust Animations
Modify GSAP timelines in `script.js`:
```javascript
gsap.from(element, {
  opacity: 0,
  y: 60,
  duration: 1,
  ease: 'power3.out'
});
```

## 🎭 Key Interactions

### Custom Cursor
- Follows mouse movement smoothly
- Expands on hover over interactive elements
- Disabled on mobile/tablet for performance

### Magnetic Effect
- Elements follow mouse within proximity
- Smooth elastic return animation
- Applied to buttons and navigation links

### Scroll Animations
- Elements fade in and slide up on scroll
- Section titles have parallax effect
- Staggered animations for lists

### Horizontal Scroll
- Drag to navigate through projects
- Touch-friendly on mobile
- Smooth momentum scrolling

## 📱 Responsive Design

### Breakpoints
- **Desktop**: > 1024px (Full experience)
- **Tablet**: 768px - 1024px (Adapted layout)
- **Mobile**: < 768px (Stacked layout, simplified interactions)

### Mobile Optimizations
- Custom cursor disabled
- Magnetic effects disabled
- Simplified animations
- Touch-optimized scrolling
- Hamburger menu navigation

## ⚡ Performance

### Optimizations
- Debounced scroll events
- RequestAnimationFrame for smooth animations
- Lazy-loaded effects
- Efficient GSAP usage
- Minimal DOM queries

### Best Practices
- Semantic HTML
- Accessible navigation
- SEO-friendly structure
- Print-friendly styles

## 🔄 Migration to React

This codebase is structured for easy React migration:

### Current → React
```javascript
// Current: Component functions
Components.renderHero()

// React: Functional components
<Hero data={portfolioData.personal} />
```

```javascript
// Current: GSAP animations in script
gsap.from(element, {...})

// React: useGSAP hook
useGSAP(() => {
  gsap.from(ref.current, {...})
}, [])
```

### Migration Steps
1. Create React app: `npx create-react-app portfolio`
2. Install GSAP: `npm install gsap`
3. Convert components to React components
4. Use `useGSAP` hook for animations
5. Implement React Router for navigation
6. Migrate CSS to styled-components or CSS modules

## 🎓 Learning Resources

- [GSAP Documentation](https://greensock.com/docs/)
- [ScrollTrigger Guide](https://greensock.com/docs/v3/Plugins/ScrollTrigger)
- [Niccolò Miranda Portfolio](https://www.niccolomiranda.com/)

## 🐛 Troubleshooting

### Animations not working
- Check browser console for errors
- Ensure GSAP is loaded before script.js
- Verify internet connection for CDN

### Cursor not visible
- Custom cursor is disabled on screens < 1024px
- Check if mix-blend-mode is supported

### Horizontal scroll issues
- Ensure sufficient projects for scrolling
- Check touch events on mobile
- Verify wrapper has overflow-x: auto

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📊 Performance Metrics

Target metrics:
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Lighthouse Score: 90+
- Smooth 60fps animations

## 🎯 Future Enhancements

Potential improvements:
- [ ] WebGL background effects (Three.js)
- [ ] Page transition animations
- [ ] Project detail modals
- [ ] Blog integration
- [ ] Dark/Light theme toggle
- [ ] Multi-language support
- [ ] PWA capabilities

## 📄 License

This project is open source and available for personal and educational use.

## 👤 Author

**Tejas Borde**
- Software Engineer at Druva Data Solutions
- Email: tejasborde99@gmail.com
- GitHub: [@tejasborde](https://github.com/tejasborde)
- LinkedIn: [linkedin.com/in/tejasborde](https://linkedin.com/in/tejasborde)

## 🙏 Credits

- Design Inspiration: [Niccolò Miranda](https://www.niccolomiranda.com/)
- Animation Library: [GSAP by GreenSock](https://greensock.com/)
- Font: [Poppins by Google Fonts](https://fonts.google.com/specimen/Poppins)

## 💬 Feedback

Found a bug or have a suggestion? Feel free to reach out!

---

**Built with ❤️, GSAP, and lots of ☕**

*"Good design is invisible. Great design is unforgettable."*
