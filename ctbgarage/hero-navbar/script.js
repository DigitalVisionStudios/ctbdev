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
});

// Hero Text Animation (Anime.js)
document.addEventListener('DOMContentLoaded', function () {
    // Letter Animation Copyright Start
    var tricksWord = document.getElementsByClassName("tricks");
    for (var i = 0; i < tricksWord.length; i++) {
        var wordWrap = tricksWord.item(i);
        wordWrap.innerHTML = wordWrap.innerHTML.replace(/(^|<\/?[^>]+>|\s+)([^\s<]+)/g, '$1<span class="tricksword">$2</span>');
    }
    var tricksLetter = document.getElementsByClassName("tricksword");
    for (var i = 0; i < tricksLetter.length; i++) {
        var letterWrap = tricksLetter.item(i);
        letterWrap.innerHTML = letterWrap.textContent.replace(/\S/g, "<span class='letter'>$&</span>");
    }
    // Copyright end

    // Hero Text Animation
    var heroText = anime.timeline({
        loop: false,
        autoplay: true,
    });

    heroText
        .add({
            targets: 'h1 .letter',
            translateX: [50, 0],
            translateZ: 0,
            opacity: [0, 1],
            easing: "easeOutExpo",
            duration: 800,
            delay: (el, i) => 100 + 25 * i
        });

    // Nav Links Animation
    var navLinks = anime.timeline({
        loop: false,
        autoplay: true,
    });

    navLinks
        .add({
            targets: '.menu_link',
            translateX: [100, 0],
            translateZ: 0,
            opacity: [0, 1],
            easing: "easeOutExpo",
            duration: 1400,
            delay: (el, i) => 500 + 50 * i
        });

    // Animdiv Animation - stagger from right like letters
    var animdiv = anime.timeline({
        loop: false,
        autoplay: true,
    });
    animdiv
        .add({
            targets: '.animdiv',
            translateX: [50, 0],
            translateZ: 0,
            opacity: [0, 1],
            easing: "easeOutExpo",
            duration: 800,
            delay: (el, i) => 600 + 100 * i
        });

    // Tricks Animation - just set visible, letters handle their own animation
    anime.set('.tricks', {
        opacity: 1
    });

    // Hero Button Animation - stagger from right like letters
    anime({
        targets: '.hero-button',
        translateX: [50, 0],
        translateZ: 0,
        opacity: [0, 1],
        easing: "easeOutExpo",
        duration: 800,
        delay: anime.stagger(150, { start: 800 })
    });

    // Hero videos - log when each video is ready and when the first is playable
    try {
        var heroVideos = document.querySelectorAll('.hero-video-slider video');
        heroVideos.forEach(function (v, i) {
            v.addEventListener('loadeddata', function () {
                console.log('hero video ' + (i + 1) + ' loadeddata');
            });
            v.addEventListener('canplay', function () {
                console.log('hero video ' + (i + 1) + ' canplay');
                if (i === 0) {
                    console.log('FIRST HERO VIDEO READY');
                }
            });
        });
    } catch (e) {
        console.error('Error attaching hero video listeners', e);
    }
});
