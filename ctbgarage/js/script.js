document.addEventListener('DOMContentLoaded', function () {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Mobile Menu Toggle with GSAP animation
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    const body = document.body;

    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', function () {
            const isActive = mainNav.classList.contains('active');
            
            if (!isActive) {
                // Opening animation
                mainNav.classList.add('active');
                mobileMenuOverlay.classList.add('active');
                body.style.overflow = 'hidden';
                
                // Animate menu items with stagger
                const menuItems = mainNav.querySelectorAll('ul li');
                gsap.fromTo(menuItems, 
                    {
                        opacity: 0,
                        x: -50,
                        rotateY: -30
                    },
                    {
                        opacity: 1,
                        x: 0,
                        rotateY: 0,
                        duration: 0.6,
                        stagger: 0.1,
                        ease: 'back.out(1.7)'
                    }
                );
            } else {
                // Closing animation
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
            
            // Toggle icon between bars and times
            const icon = mobileMenuToggle.querySelector('i');
            if (icon) {
                if (!isActive) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });

        // Close menu when clicking overlay
        if (mobileMenuOverlay) {
            mobileMenuOverlay.addEventListener('click', function () {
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
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        }
    }

    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.main-nav ul li a');
    navLinks.forEach(link => {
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
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    });

    // GSAP Animations

    // Fade Up Elements
    gsap.utils.toArray('.gsap-fade-up').forEach(element => {
        gsap.fromTo(element,
            {
                opacity: 0,
                y: 50
            },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: element,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });

    // Fade Right Elements
    gsap.utils.toArray('.gsap-fade-right').forEach(element => {
        gsap.fromTo(element,
            {
                opacity: 0,
                x: -50
            },
            {
                opacity: 1,
                x: 0,
                duration: 1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: element,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });

    // Fade Left Elements
    gsap.utils.toArray('.gsap-fade-left').forEach(element => {
        gsap.fromTo(element,
            {
                opacity: 0,
                x: 50
            },
            {
                opacity: 1,
                x: 0,
                duration: 1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: element,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });

    // Staggered Service Cards (for How It Works section)
    const stepsGrid = document.querySelector('.steps-grid');
    if (stepsGrid) {
        gsap.fromTo('.gsap-stagger-card',
            {
                opacity: 0,
                y: 50
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: stepsGrid,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    }

    // Initialize Splide for Info Bar (All Breakpoints)
    const infoBarSplide = document.querySelector('.info-bar-splide');
    if (infoBarSplide) {
        const infoSlider = new Splide('.info-bar-splide', {
            type: 'loop',
            perPage: 1,
            perMove: 1,
            autoplay: true,
            interval: 2000,
            arrows: false,
            pagination: true,
            pauseOnHover: true,
            pauseOnFocus: true,
            speed: 600,
            easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
            updateOnMove: true,
        });

        infoSlider.mount();
    }

    // Initialize Splide for Hero Video Slider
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

        // Function to handle video playback
        const playActiveVideo = (slideElement) => {
            // Pause all videos first
            document.querySelectorAll('.hero-video-slider video').forEach(v => {
                v.pause();
                v.currentTime = 0;
            });

            // Hide all placeholders
            document.querySelectorAll('.hero-video-slider .video-poster').forEach(p => {
                p.classList.add('hidden');
            });

            // Play the video in the active slide
            const video = slideElement.querySelector('video');
            const placeholder = slideElement.querySelector('.video-poster');
            
            if (video) {
                // Show placeholder if video isn't ready yet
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

        // Handle placeholder hiding when videos are ready
        const handleVideoReady = (video, placeholder) => {
            // Hide placeholder when video can play
            const hidePlaceholder = () => {
                if (placeholder) {
                    placeholder.classList.add('hidden');
                }
            };

            // Hide on canplay event (video is ready to play)
            video.addEventListener('canplay', hidePlaceholder, { once: true });
            
            // Also hide on loadeddata as a fallback
            video.addEventListener('loadeddata', hidePlaceholder, { once: true });
            
            // If video is already loaded, hide immediately
            if (video.readyState >= 3) { // HAVE_FUTURE_DATA or HAVE_ENOUGH_DATA
                hidePlaceholder();
            }
        };

        // Setup video placeholders for all videos
        document.querySelectorAll('.hero-video-slider .video-wrapper').forEach(wrapper => {
            const video = wrapper.querySelector('video');
            const placeholder = wrapper.querySelector('.video-poster');
            if (video && placeholder) {
                handleVideoReady(video, placeholder);
            }
        });

        // Handle video playback on mount
        heroVideoSlider.on('mounted', function () {
            const currentSlide = heroVideoSlider.Components.Slides.getAt(heroVideoSlider.index);
            if (currentSlide) {
                playActiveVideo(currentSlide.slide);
            }
        });

        // Handle video playback on move
        heroVideoSlider.on('active', function (slide) {
            playActiveVideo(slide.slide);
        });
    }

    // Initialize Splide for Testimonials
    if (document.querySelector('.testimonials-section .splide')) {
        new Splide('.testimonials-section .splide', {
            type: 'loop',
            perPage: 3,
            perMove: 1,
            gap: '2rem',
            autoplay: true,
            interval: 3000,
            speed: 800,
            breakpoints: {
                992: {
                    perPage: 2,
                },
                768: {
                    perPage: 1,
                }
            }
        }).mount();
    }

    // Initialize Splide for Merchandise Carousel with AutoScroll
    if (document.querySelector('.merch-carousel')) {
        new Splide('.merch-carousel', {
            type: 'loop',
            autoWidth: true,
            height: 'auto',
            drag: 'free',
            arrows: false,
            pagination: false,
            focus: 'center',
            gap: '2rem',
            autoScroll: {
                speed: 0.8,
                pauseOnHover: true,
                pauseOnFocus: true
            },
            breakpoints: {
                991: {
                    autoScroll: {
                        speed: 0.8
                    }
                },
                767: {
                    autoScroll: {
                        speed: 0.6
                    }
                }
            }
        }).mount(window.splide.Extensions);
    }

    // Initialize Splide for Gallery Carousel
    if (document.querySelector('.gallery-carousel')) {
        new Splide('.gallery-carousel', {
            type: 'loop',
            perPage: 3,
            gap: '3rem',
            autoplay: true,
            interval: 3000,
            pauseOnHover: true,
            pauseOnFocus: true,
            arrows: true,
            pagination: true,
            breakpoints: {
                1024: {
                    perPage: 2,
                    gap: '2rem'
                },
                768: {
                    perPage: 1,
                    gap: 0,
                    padding: 0
                }
            }
        }).mount();
    }

    // Initialize Splide for About Image Slider
    if (document.querySelector('.about-image-slider')) {
        new Splide('.about-image-slider', {
            type: 'fade',
            rewind: true,
            autoplay: true,
            interval: 4000,
            speed: 1000,
            arrows: false,
            pagination: true,
            pauseOnHover: true,
            pauseOnFocus: true
        }).mount();
    }

    // Floating Call Button visibility after hero scroll
    const floatingCallBtn = document.querySelector('.floating-call-btn');
    const heroSection = document.querySelector('.hero');
    if (floatingCallBtn && heroSection) {
        // Use IntersectionObserver to toggle button when hero leaves viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    floatingCallBtn.classList.remove('show');
                } else {
                    floatingCallBtn.classList.add('show');
                }
            });
        }, { threshold: 0 });
        observer.observe(heroSection);
    }

    // FAQ Accordion functionality
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            const answer = this.nextElementSibling;
            
            // Close all other FAQ items
            faqQuestions.forEach(otherQuestion => {
                if (otherQuestion !== this) {
                    otherQuestion.setAttribute('aria-expanded', 'false');
                    otherQuestion.nextElementSibling.classList.remove('active');
                }
            });
            
            // Toggle current FAQ item
            if (isExpanded) {
                this.setAttribute('aria-expanded', 'false');
                answer.classList.remove('active');
            } else {
                this.setAttribute('aria-expanded', 'true');
                answer.classList.add('active');
            }
        });
    });

    // Navbar scroll effect - slide announcement bar up when scrolled
    const headerWrapper = document.querySelector('.header-wrapper');
    const infoBar = document.querySelector('.info-bar');
    
    if (headerWrapper) {
        let lastScrollY = 0;
        let ticking = false;

        const updateHeader = () => {
            const scrollThreshold = 30;
            
            if (window.scrollY > scrollThreshold) {
                headerWrapper.classList.add('scrolled');
            } else {
                headerWrapper.classList.remove('scrolled');
            }
            
            lastScrollY = window.scrollY;
            ticking = false;
        };

        window.addEventListener('scroll', function() {
            if (!ticking) {
                requestAnimationFrame(updateHeader);
                ticking = true;
            }
        });
    }

    // Tickets Modal functionality
    const ticketsBtn = document.getElementById('ticketsBtn');
    const ticketsModal = document.getElementById('ticketsModal');
    const closeModal = document.getElementById('closeModal');
    const modalOverlay = document.querySelector('.modal-overlay');

    if (ticketsBtn && ticketsModal) {
        // Open modal
        ticketsBtn.addEventListener('click', function() {
            ticketsModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        // Close modal - close button
        if (closeModal) {
            closeModal.addEventListener('click', function() {
                ticketsModal.classList.remove('active');
                document.body.style.overflow = '';
            });
        }

        // Close modal - overlay click
        if (modalOverlay) {
            modalOverlay.addEventListener('click', function() {
                ticketsModal.classList.remove('active');
                document.body.style.overflow = '';
            });
        }

        // Close modal - escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && ticketsModal.classList.contains('active')) {
                ticketsModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
});
