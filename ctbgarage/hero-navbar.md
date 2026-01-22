# CTB Garage Navbar & Hero

Copy/paste the sections below into any project to recreate the current navigation/header experience and hero section.

## Navbar (Info Bar + Header)

```html
<!-- Mobile Menu Overlay -->
<div class="mobile-menu-overlay"></div>

<!-- Header Wrapper (Sticky Container) -->
<div class="header-wrapper">
    <!-- Info Bar -->
    <div class="info-bar">
        <div class="container">
            <div class="info-bar-splide splide" aria-label="Contact Information">
                <div class="splide__track">
                    <ul class="splide__list">
                        <li class="splide__slide">
                            <div class="info-item">
                                <i class="fas fa-map-marker-alt"></i>
                                <a href="https://maps.google.com/?q=4201+W+Kinzie+Street,+Chicago,+IL"
                                    target="_blank">4201 W Kinzie Street, Chicago, IL</a>
                            </div>
                        </li>
                        <li class="splide__slide">
                            <div class="info-item">
                                <i class="fas fa-car"></i>
                                <span>Professional Auto Body Repair</span>
                            </div>
                        </li>
                        <li class="splide__slide">
                            <div class="info-item">
                                <i class="fab fa-instagram"></i>
                                <a href="https://www.instagram.com/ctbgarage/" target="_blank">@ctbgarage</a>
                            </div>
                        </li>
                        <li class="splide__slide">
                            <div class="info-item">
                                <i class="fas fa-tag"></i>
                                <span>Shop Our Automotive Apparel &amp; Car Event Tickets</span>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>

    <!-- Header -->
    <header class="main-header">
        <div class="container">
            <div class="logo">
                <img src="assets/icons/logo.png" alt="CTB Garage" class="logo-img">
            </div>
            <nav class="main-nav">
                <ul>
                    <li><a href="#home">Home</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#gallery">Gallery</a></li>
                    <li><a href="#apparel">Event Tickets</a></li>
                    <li><a href="#testimonials">Testimonials</a></li>
                    <li><a href="#contact" class="btn-nav">Contact</a></li>
                </ul>
            </nav>
            <div class="mobile-menu-toggle">
                <i class="fas fa-bars"></i>
            </div>
        </div>
    </header>
</div>
```

## Hero Section

```html
<!-- Hero Section -->
<section id="home" class="hero">
    <!-- Video Background Slider -->
    <div class="hero-video-slider splide" aria-label="Hero Video Slider">
        <div class="splide__track">
            <ul class="splide__list">
                <li class="splide__slide">
                    <div class="video-wrapper">
                        <img src="assets/images/video_placeholders/hero_3_poster.jpg" alt="Hero video placeholder"
                            class="video-poster" data-video="3">
                        <video muted loop playsinline preload="auto"
                            poster="assets/images/video_placeholders/hero_3_poster.jpg">
                            <source src="assets/videos/optimized/hero_3.mp4" type="video/mp4">
                        </video>
                    </div>
                </li>
                <li class="splide__slide">
                    <div class="video-wrapper">
                        <img src="assets/images/video_placeholders/hero_2_poster.jpg" alt="Hero video placeholder"
                            class="video-poster" data-video="2">
                        <video muted loop playsinline preload="auto"
                            poster="assets/images/video_placeholders/hero_2_poster.jpg">
                            <source src="assets/videos/optimized/hero_2.mp4" type="video/mp4">
                        </video>
                    </div>
                </li>
                <li class="splide__slide">
                    <div class="video-wrapper">
                        <img src="assets/images/video_placeholders/hero_1_poster.jpg" alt="Hero video placeholder"
                            class="video-poster" data-video="1">
                        <video muted loop playsinline preload="auto"
                            poster="assets/images/video_placeholders/hero_1_poster.jpg">
                            <source src="assets/videos/optimized/hero_1.mp4" type="video/mp4">
                        </video>
                    </div>
                </li>
            </ul>
        </div>
    </div>
    <div class="hero-overlay"></div>
    <div class="hero-content container">
        <h1 class="hero-main-title tricks">CTB GARAGE</h1>
        <p class="hero-tagline animdiv">Precision. Protection. Perfection—Your Ride, Our Pride.</p>
        <div class="hero-btns">
            <a href="#about" class="btn btn-outline-white hero-button"><i class="fas fa-plus"></i> About Us</a>
            <a href="#contact" class="btn btn-primary hero-button"><i class="fas fa-calendar-check"></i> Book Now</a>
        </div>
    </div>
</section>
```

## CSS (drop into `style.css`)

```css
:root {
    --primary-color: #ffffff;
    --accent-shadow: 0 4px 20px rgba(255, 255, 255, 0.3);
    --dark-bg: #000000;
    --card-bg: #0a0a0a;
    --text-light: #E0E0E0;
    --text-muted: #B0B0B0;
    --font-heading: 'Oswald', sans-serif;
    --font-body: 'Roboto', sans-serif;
    --transition: all 0.3s ease;
}

body {
    font-family: var(--font-body);
    background-color: #000000;
    color: var(--text-light);
    line-height: 1.6;
    overflow-x: hidden;
    width: 100%;
    max-width: 100vw;
    padding-top: 100px;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    width: 100%;
}

.btn {
    display: inline-block;
    padding: 14px 35px;
    background-color: var(--primary-color);
    color: #000;
    font-weight: bold;
    text-transform: uppercase;
    border-radius: 4px;
    border: 2px solid var(--primary-color);
    cursor: pointer;
    transition: var(--transition);
    font-size: .8rem;
    min-width: 180px;
    text-align: center;
    box-shadow: var(--accent-shadow);
}

.btn:hover {
    background-color: transparent;
    color: var(--primary-color);
    box-shadow: 0 6px 25px rgba(255, 255, 255, 0.5);
}

.btn-outline-white {
    background-color: transparent;
    border: 2px solid white;
    color: white;
    box-shadow: none;
}

.btn-outline-white:hover {
    background-color: white;
    color: #000;
    box-shadow: 0 6px 25px rgba(255, 255, 255, 0.4);
}

.btn-primary {
    background-color: rgba(255, 255, 255, 0.1);
    border: 2px solid rgba(255, 255, 255, 0.4);
    color: white;
    box-shadow: none;
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
}

.btn-primary:hover {
    background-color: rgba(255, 255, 255, 0.2);
    border-color: rgba(255, 255, 255, 0.6);
    box-shadow: 0 6px 25px rgba(255, 255, 255, 0.2);
    color: white;
}

/* Header Wrapper + Info Bar */
.header-wrapper {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    width: 100%;
    z-index: 10000;
    transition: transform 0.4s ease;
}

.header-wrapper.scrolled {
    transform: translateY(-4px);
}

.header-wrapper .info-bar {
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    max-height: 60px;
    overflow: hidden;
}

.header-wrapper.scrolled .info-bar {
    max-height: 0;
    padding: 0;
    opacity: 0;
    pointer-events: none;
}

.info-bar {
    background: linear-gradient(135deg, #000000 0%, #1a1a1a 100%);
    padding: 15px 0;
    border-bottom: 2px solid var(--primary-color);
    position: relative;
    z-index: 999;
    box-shadow: 0 2px 10px rgba(255, 255, 255, 0.1);
}

.info-item {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.9rem;
    color: var(--text-light);
    gap: 8px;
}

.info-item i {
    color: var(--primary-color);
    font-size: 1rem;
    flex-shrink: 0;
    filter: drop-shadow(0 2px 4px rgba(255, 255, 255, 0.3));
}

.info-item a:hover {
    color: var(--primary-color);
}

/* Header + Nav */
.main-header {
    background-color: rgba(0, 0, 0, 0.95);
    padding: 15px 0;
    position: relative;
    z-index: 1000;
    border-bottom: 2px solid transparent;
    backdrop-filter: blur(10px);
    transition: all 0.4s ease;
}

.header-wrapper.scrolled .main-header {
    background-color: rgba(0, 0, 0, 0.98);
    border-bottom: 2px solid var(--primary-color);
    backdrop-filter: blur(15px);
    box-shadow: 0 4px 20px rgba(255, 255, 255, 0.2);
}

.main-header .container {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.logo-img {
    height: 80px;
    width: auto;
    display: block;
    transition: var(--transition);
    filter: drop-shadow(0 2px 8px rgba(255, 255, 255, 0.3));
    scale: 2.1;
    padding-left: 10px;
}

.main-nav ul {
    display: flex;
    align-items: center;
}

.main-nav li {
    margin-left: 30px;
}

.main-nav a {
    font-weight: 500;
    text-transform: uppercase;
    font-size: 0.9rem;
    letter-spacing: 1px;
    position: relative;
    padding-bottom: 5px;
}

.main-nav a:not(.btn-nav)::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background-color: var(--primary-color);
    transition: width 0.3s ease;
}

.main-nav a:not(.btn-nav):hover::after {
    width: 100%;
}

.btn-nav {
    padding: 12px 28px;
    background-color: var(--primary-color);
    color: #000 !important;
    border-radius: 4px;
    box-shadow: var(--accent-shadow);
    font-size: 0.95rem;
}

.mobile-menu-toggle {
    display: none;
    font-size: 1.8rem;
    cursor: pointer;
    color: var(--text-light);
    transition: var(--transition);
    z-index: 10000;
    position: relative;
}

/* Mobile overlay */
.mobile-menu-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;
    background: rgba(0, 0, 0, 0.95);
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1), visibility 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    z-index: 9997;
    backdrop-filter: blur(10px);
    pointer-events: none;
}

.mobile-menu-overlay.active {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    z-index: 12;
}

/* Hero */
.hero {
    position: relative;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    padding-top: 0;
}

.hero-video-slider,
.hero-video-slider .splide__slide,
.hero-video-slider .video-wrapper {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
}

.hero-video-slider .video-poster {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
    background-color: #000;
    z-index: 2;
    transition: opacity 0.5s ease;
    pointer-events: none;
}

.hero-video-slider .video-poster.hidden {
    opacity: 0;
    visibility: hidden;
}

.hero-video-slider video {
    width: 100%;
    height: 100%;
    object-fit: contain;
    background-color: #000;
    position: relative;
    z-index: 1;
}

.hero-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(to bottom, rgb(0 0 0) 0%, rgba(0, 0, 0, 0.65) 50%, rgb(0 0 0) 100%);
    z-index: 2;
}

.hero-content {
    position: relative;
    z-index: 3;
    text-align: left;
    color: white;
    max-width: 1100px;
}

.hero-main-title {
    font-family: 'Road Rage', var(--font-heading) !important;
    font-size: clamp(4rem, 12vw, 10rem);
    margin-bottom: 30px;
    text-transform: uppercase;
    letter-spacing: 4px;
    font-weight: 400;
    color: #ffffff;
    text-shadow: 2px 2px 10px rgba(0, 0, 0, 0.9), 4px 4px 20px rgba(0, 0, 0, 0.8);
    line-height: 1;
    max-width: 900px;
}

.hero-tagline {
    font-size: clamp(1rem, 2.5vw, 1.3rem);
    margin-bottom: 40px;
    color: #ffffff;
    font-weight: 400;
    text-shadow: 1px 1px 8px rgba(0, 0, 0, 0.9);
    line-height: 1.6;
    max-width: 600px;
}

.hero-btns {
    display: flex;
    justify-content: flex-start;
    align-items: flex-start;
    gap: 20px;
}

.hero-btns .btn i {
    margin-right: 8px;
}
```

## JS (drop into `script.js`)

> Requires GSAP, ScrollTrigger, Splide (core + auto-scroll extension if you want other sections), and Anime.js for the letter animation already in `index.html`.

```javascript
document.addEventListener('DOMContentLoaded', function () {
    gsap.registerPlugin(ScrollTrigger);

    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    const body = document.body;

    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', function () {
            const isActive = mainNav.classList.contains('active');

            if (!isActive) {
                mainNav.classList.add('active');
                mobileMenuOverlay.classList.add('active');
                body.style.overflow = 'hidden';

                const menuItems = mainNav.querySelectorAll('ul li');
                gsap.fromTo(menuItems,
                    { opacity: 0, x: -50, rotateY: -30 },
                    { opacity: 1, x: 0, rotateY: 0, duration: 0.6, stagger: 0.1, ease: 'back.out(1.7)' }
                );
            } else {
                const menuItems = mainNav.querySelectorAll('ul li');
                gsap.to(menuItems, {
                    opacity: 0,
                    x: 50,
                    duration: 0.3,
                    stagger: 0.05,
                    ease: 'power2.in',
                    onComplete: () => {
                        mainNav.classList.remove('active');
                        mobileMenuOverlay.classList.remove('active');
                        body.style.overflow = '';
                    }
                });
            }

            const icon = mobileMenuToggle.querySelector('i');
            if (icon) {
                if (!isActive) {
                    icon.classList.replace('fa-bars', 'fa-times');
                } else {
                    icon.classList.replace('fa-times', 'fa-bars');
                }
            }
        });

        if (mobileMenuOverlay) {
            mobileMenuOverlay.addEventListener('click', () => {
                const menuItems = mainNav.querySelectorAll('ul li');
                gsap.to(menuItems, {
                    opacity: 0,
                    x: 50,
                    duration: 0.3,
                    stagger: 0.05,
                    ease: 'power2.in',
                    onComplete: () => {
                        mainNav.classList.remove('active');
                        mobileMenuOverlay.classList.remove('active');
                        body.style.overflow = '';
                    }
                });
                const icon = mobileMenuToggle.querySelector('i');
                if (icon) {
                    icon.classList.replace('fa-times', 'fa-bars');
                }
            });
        }
    }

    document.querySelectorAll('.main-nav ul li a').forEach(link => {
        link.addEventListener('click', () => {
            if (mainNav && mainNav.classList.contains('active')) {
                const menuItems = mainNav.querySelectorAll('ul li');
                gsap.to(menuItems, {
                    opacity: 0,
                    x: 50,
                    duration: 0.3,
                    stagger: 0.05,
                    ease: 'power2.in',
                    onComplete: () => {
                        mainNav.classList.remove('active');
                        mobileMenuOverlay.classList.remove('active');
                        body.style.overflow = '';
                    }
                });
                const icon = mobileMenuToggle.querySelector('i');
                if (icon) {
                    icon.classList.replace('fa-times', 'fa-bars');
                }
            }
        });
    });

    const infoBarSplide = document.querySelector('.info-bar-splide');
    if (infoBarSplide) {
        new Splide('.info-bar-splide', {
            type: 'loop',
            perPage: 1,
            autoplay: true,
            interval: 2000,
            arrows: false,
            pagination: true,
            pauseOnHover: true,
            pauseOnFocus: true,
            speed: 600,
            easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
            updateOnMove: true,
        }).mount();
    }

    const heroVideoSliderElement = document.querySelector('.hero-video-slider');
    if (heroVideoSliderElement) {
        const heroVideoSlider = new Splide('.hero-video-slider', {
            type: 'fade',
            rewind: true,
            autoplay: true,
            interval: 6000,
            speed: 1500,
            arrows: false,
            pagination: true,
            pauseOnHover: false,
            pauseOnFocus: false,
            drag: false,
        });

        heroVideoSlider.mount();

        const playActiveVideo = (slideElement) => {
            document.querySelectorAll('.hero-video-slider video').forEach(v => {
                v.pause();
                v.currentTime = 0;
            });

            document.querySelectorAll('.hero-video-slider .video-poster').forEach(p => {
                p.classList.add('hidden');
            });

            const video = slideElement.querySelector('video');
            const placeholder = slideElement.querySelector('.video-poster');

            if (video) {
                if (video.readyState < 3 && placeholder) {
                    placeholder.classList.remove('hidden');
                }

                const playPromise = video.play();
                if (playPromise !== undefined) {
                    playPromise.catch(error => {
                        console.log('Video play failed:', error);
                    });
                }
            }
        };

        const handleVideoReady = (video, placeholder) => {
            const hidePlaceholder = () => {
                if (placeholder) {
                    placeholder.classList.add('hidden');
                }
            };

            video.addEventListener('canplay', hidePlaceholder, { once: true });
            video.addEventListener('loadeddata', hidePlaceholder, { once: true });

            if (video.readyState >= 3) {
                hidePlaceholder();
            }
        };

        document.querySelectorAll('.hero-video-slider .video-wrapper').forEach(wrapper => {
            const video = wrapper.querySelector('video');
            const placeholder = wrapper.querySelector('.video-poster');
            if (video && placeholder) {
                handleVideoReady(video, placeholder);
            }
        });

        heroVideoSlider.on('mounted', function () {
            const currentSlide = heroVideoSlider.Components.Slides.getAt(heroVideoSlider.index);
            if (currentSlide) {
                playActiveVideo(currentSlide.slide);
            }
        });

        heroVideoSlider.on('active', function (slide) {
            playActiveVideo(slide.slide);
        });
    }

    const headerWrapper = document.querySelector('.header-wrapper');
    if (headerWrapper) {
        const updateHeader = () => {
            const scrollThreshold = 30;
            if (window.scrollY > scrollThreshold) {
                headerWrapper.classList.add('scrolled');
            } else {
                headerWrapper.classList.remove('scrolled');
            }
        };

        window.addEventListener('scroll', () => {
            requestAnimationFrame(updateHeader);
        });
    }
});
```

