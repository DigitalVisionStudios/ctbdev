# CTB Garage Shopify Sections Conversion - Complete

## Overview
All sections from the CTB Garage website have been successfully converted into fully customizable Shopify sections. Each section includes embedded CSS and JavaScript for styling and interactivity.

## Created Sections

### 1. **ctb-hero.liquid**
The main hero section with video slider background.

**Features:**
- Video slider with Splide carousel (fade transition)
- Hero heading and tagline with animations
- Two customizable CTA buttons with icons
- Fallback static image option
- Fully responsive design
- Auto-playing video support

**Customizable via Theme Editor:**
- Heading text and tagline
- Video slider toggle
- Button text, links, and Font Awesome icons
- Custom video/poster image for each slide

---

### 2. **ctb-hero-features.liquid**
Feature list section displayed below the hero.

**Features:**
- Grid layout with auto-responsive columns
- Customizable features with icons and text
- Optional links on feature text
- Color customization for background, text, and icons
- Smooth fade-in animations

**Customizable via Theme Editor:**
- Individual features (add/remove/reorder)
- Feature icon (Font Awesome class)
- Feature text and optional link
- Colors: background, text, icons, links
- Padding top and bottom

---

### 3. **ctb-about.liquid**
About section with image slider.

**Features:**
- Two-column layout (desktop) / single column (mobile)
- Image slider with Splide carousel
- Feature list with icons and descriptions
- Social media integration
- CTA button support
- Responsive grid layout

**Customizable via Theme Editor:**
- Heading and description text
- Instagram handle integration
- Feature list (add/remove/reorder)
  - Icon, title, and description per feature
- Slider images (add multiple images)
- Single image option (overrides slider)
- Colors: headings, text, icons, buttons, backgrounds
- Padding top and bottom

---

### 4. **ctb-testimonials.liquid**
Customer testimonials carousel section.

**Features:**
- Splide carousel with customizable columns per page
- Star rating display (0-5 stars)
- Testimonial cards with hover effects
- Responsive breakpoints (1, 2, 3 items per page)
- Auto-rotating carousel with pause on hover
- Pagination and navigation arrows

**Customizable via Theme Editor:**
- Section heading
- Items per page (1-4)
- Autoplay speed in milliseconds
- Individual testimonials (add/remove/reorder)
  - Star rating
  - Title/headline
  - Full testimonial text
  - Customer name and location
- Colors: background, text, cards, stars, accents
- Padding top and bottom

---

### 5. **ctb-gallery.liquid**
Image gallery carousel section.

**Features:**
- Splide carousel gallery
- Responsive image display with lazy loading
- Customizable items per page
- Optional autoplay functionality
- Hover zoom effect on images
- Pagination and navigation arrows

**Customizable via Theme Editor:**
- Section heading and description
- Items per page (1-5)
- Autoplay toggle and speed
- Gallery images (add unlimited images)
- Colors: background, headings, text, accents
- Padding top and bottom

---

### 6. **ctb-faq.liquid**
Accordion-style FAQ section.

**Features:**
- Expandable/collapsible accordion items
- Smooth animations for open/close
- Optional single-open mode (only one item open at a time)
- Keyboard accessible (aria-expanded support)
- Hover effects on question buttons
- Animated chevron icon rotation

**Customizable via Theme Editor:**
- Section heading
- Single open mode toggle
- FAQ items (add unlimited)
  - Question and answer text
  - Links supported in answers
- Colors: background, text, cards, icons, borders, accents
- Border style customization
- Padding top and bottom

---

### 7. **ctb-contact.liquid**
Contact information and form section.

**Features:**
- Two-column layout: info on left, form on right
- Shopify native contact form integration
- Contact info items with icons
- Customizable buttons with links
- Responsive form inputs with validation
- Icon-based contact method display

**Customizable via Theme Editor:**
- Section heading and intro text
- Contact form toggle (enable/disable)
- Button 1 & 2: text, link, Font Awesome icon
- Contact info blocks (add/remove/reorder)
  - Icon, title, content
  - Toggle for clickable links
  - Link URL and new tab option
- Colors: background, text, buttons, icons, form elements
- Form styling: background color and border style
- Padding top and bottom

**Form Includes:**
- Name field (required)
- Email field (required)
- Phone field (optional)
- Message field (required)
- Submit button with styling

---

## Implementation Details

### CSS Structure
Each section includes:
- Responsive design with mobile breakpoints (768px)
- Color customization through Liquid variables
- Smooth animations and transitions
- Hover effects for interactive elements
- Accessible focus states on form inputs
- Proper spacing and typography hierarchy

### JavaScript Structure
Each section includes:
- Splide carousel initialization (where applicable)
- Event listeners for interactive elements (accordions, forms)
- Responsive breakpoints for carousel items
- Aria attributes for accessibility
- Graceful degradation if Splide library isn't loaded

### Shopify Integration
All sections follow Shopify best practices:
- `{% schema %}` blocks for theme editor configuration
- Preset configurations with sample data
- Color, text, and image pickers
- Range sliders for numeric values
- Checkbox toggles for boolean options
- Block system for repeatable items

---

## How to Use These Sections

1. **Add sections to your home page template:**
   - Go to Shopify Admin > Online Store > Pages
   - Edit your home page (index.json)
   - Add each section by selecting from the "Add section" menu

2. **Customize via Theme Editor:**
   - Use Shopify's theme editor to adjust colors, text, and settings
   - Add/remove/reorder blocks (features, testimonials, gallery images, etc.)
   - Preview changes in real-time

3. **Featured Collections/Products (Optional):**
   - Modify sections to include product recommendations
   - Add shopping cart integration for merchandise

---

## Required Assets

Make sure your theme includes:
- **Splide** (Carousel library) - for carousels
- **Font Awesome** (Icons library) - for all icons
- Custom CSS (provided in each section)

Add these to your theme's `layout/theme.liquid`:

```liquid
<!-- Splide CSS -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@splidejs/splide@4.1.4/dist/css/splide.min.css">

<!-- Splide JS -->
<script src="https://cdn.jsdelivr.net/npm/@splidejs/splide@4.1.4/dist/js/splide.min.js"></script>

<!-- Font Awesome -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
```

---

## Notes

- All sections are fully responsive and mobile-optimized
- Each section can be disabled/hidden from the theme editor
- Sections can be duplicated and customized independently
- All Liquid variables are properly escaped for security
- Images support Shopify's image optimization
- Form submission goes to Shopify's native contact form handler

---

## Next Steps

1. Test all sections on your Shopify store
2. Add the required libraries (Splide, Font Awesome) to your theme layout
3. Customize colors and branding in the theme editor
4. Upload your CTB Garage images and videos
5. Populate content (testimonials, FAQs, gallery images)
6. Set up contact form handling in Shopify
