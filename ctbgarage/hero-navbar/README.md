# Hero & Navbar Component

Standalone hero section with navbar, info bar, and mobile menu for CTB Garage.

## Files Included

- **index.html** - Standalone HTML template with hero section and navbar
- **styles.css** - All CSS for hero, navbar, info bar, and mobile menu
- **script.js** - JavaScript for animations, mobile menu toggle, and video slider

## Features

### Navbar/Header
- Sticky header with smooth scroll transitions
- Info bar that slides up on scroll
- Responsive mobile menu with GSAP animations
- Mobile menu overlay with smooth backdrop blur
- Navigation links with hover effects

### Mobile Menu
- Animated hamburger icon toggle
- Full-screen menu with smooth slide-in animation
- Menu items stagger animation
- Closes when clicking overlay or nav links
- Backdrop blur effect

### Hero Section
- Full-screen video background with auto-rotation
- Video slider using Splide carousel
- Animated hero text using Anime.js
- Staggered button animations
- Gradient overlay

### Info Bar
- Rotating contact information carousel
- Auto-plays with hover pause
- Responsive on all devices
- Hides on scroll (tablet and up)

## Usage

### Import to Another Project

Copy the folder to your project and link the files:

```html
<!-- In your head -->
<link rel="stylesheet" href="path/to/hero-navbar/styles.css">

<!-- In your body -->
<link rel="stylesheet" href="path/to/hero-navbar/index.html">

<!-- At end of body -->
<script src="path/to/hero-navbar/script.js"></script>
```

### Customize

**Update relative paths** for:
- Logo image: `<img src="../assets/icons/logo.png">`
- Video placeholders: `../assets/images/video_placeholders/`
- Videos: `../assets/videos/optimized/`

**Customize colors** in `styles.css`:
```css
:root {
    --primary-color: #ffffff;
    --dark-bg: #000000;
    --text-light: #E0E0E0;
    /* ... */
}
```

**Update content** in `index.html`:
- Logo alt text
- Navigation links
- Hero title and tagline
- Button text and links
- Info bar items

## Dependencies

### External Libraries
- **GSAP** - Animations and scroll effects
- **Splide** - Carousel slider
- **Anime.js** - Hero text animations
- **Font Awesome** - Icons
- **Google Fonts** - Oswald & Roboto fonts

### Internal Assets Required
- Logo image: `assets/icons/logo.png`
- Hero video placeholders: `assets/images/video_placeholders/`
- Hero videos: `assets/videos/optimized/`

## Responsive Breakpoints

- **Mobile** (< 768px)
  - Full-screen mobile menu
  - Hamburger toggle
  - Single column layout
  
- **Tablet** (768px - 1024px)
  - Side-sliding menu
  - Adjusted spacing
  
- **Desktop** (> 1024px)
  - Full horizontal navbar
  - Multi-column layouts

## JavaScript Functions

### Mobile Menu Control
```javascript
// Toggle menu
mobileMenuToggle.addEventListener('click', function() { ... })

// Close on overlay click
mobileMenuOverlay.addEventListener('click', function() { ... })

// Close on nav link click
navLinks.forEach(link => { ... })
```

### Video Management
```javascript
// Auto-play active video
playActiveVideo(slideElement)

// Handle placeholder visibility
handleVideoReady(video, placeholder)
```

### Header Scroll Effect
```javascript
// Slide info bar up on scroll
updateHeader() // Detects scroll position
```

### Splide Carousels
```javascript
// Info bar slider
new Splide('.info-bar-splide', { ... })

// Hero video slider
new Splide('.hero-video-slider', { ... })
```

## Animation Details

### Hero Text (Anime.js)
- Title letters animate from right with stagger
- Tagline fades in
- Buttons slide in with stagger

### Mobile Menu (GSAP)
- Menu items rotate in 3D with stagger
- Items bounce with back.out easing
- Smooth close animation
- Icon rotates 90 degrees

### Scroll Animations
- Header slides down on scroll
- Info bar compresses and fades
- Smooth easing with requestAnimationFrame

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Notes

- Videos use `muted` attribute for autoplay
- Backdrop filter supported on modern browsers
- CSS Grid and Flexbox for layouts
- Touch-friendly mobile menu
- Accessibility features included (aria labels, semantic HTML)

## Customization Tips

1. **Change Video Interval**: In `script.js`, find `interval: 6000` in hero slider config
2. **Adjust Menu Speed**: In `styles.css`, update `transition` timing values
3. **Modify Colors**: Update CSS variables in `:root`
4. **Update Fonts**: Change font imports in `styles.css`
5. **Logo Size**: Adjust `.logo-img` height and scale

## Performance Optimization

- Videos use placeholders for faster initial load
- CSS transforms for smooth animations
- RequestAnimationFrame for scroll performance
- Splide configured for smooth transitions
- Assets use relative paths for flexibility
