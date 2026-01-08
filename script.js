/**
 * Grand Slam School of Excellence - JavaScript
 * Premium Landing Page Interactions
 */

document.addEventListener('DOMContentLoaded', function () {
    // Initialize all components
    initSmoothScroll();
    initScrollAnimations();
    initVideoPlayer();
    initMobileCta();
    initVideoReels();
});

/**
 * Smooth Scroll for Anchor Links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Scroll Animations - Reveal on Scroll
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements
    const animatedElements = document.querySelectorAll(
        '.section-header, .program-card, .testimonial-card, .admission-wrapper, .cta-card, .video-wrapper'
    );

    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });

    // Add CSS class for animation
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

/**
 * Video Player - Main VSL Video
 */
function initVideoPlayer() {
    const mainVideo = document.getElementById('mainVideo');

    if (mainVideo) {
        // Attempt to play video (will be muted due to browser autoplay policies)
        mainVideo.play().catch(function (error) {
            console.log('Autoplay was prevented:', error);
        });
    }
}

/**
 * Mobile CTA - Show/Hide on Scroll
 */
function initMobileCta() {
    const mobileCta = document.getElementById('mobileCta');
    const videoSection = document.getElementById('video');

    if (!mobileCta) return;

    const triggerHeight = videoSection ? videoSection.offsetHeight * 0.5 : 300;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > triggerHeight) {
            mobileCta.style.transform = 'translateY(0)';
        } else {
            mobileCta.style.transform = 'translateY(100%)';
        }
    });

    // Initial state
    mobileCta.style.transform = 'translateY(100%)';
    mobileCta.style.transition = 'transform 0.3s ease';
}

/**
 * Video Testimonial Reels
 */
function initVideoReels() {
    const reelsTrack = document.getElementById('videoReelsTrack');
    if (!reelsTrack) return;

    // Clone reels for infinite scroll effect
    const reels = reelsTrack.querySelectorAll('.video-reel');
    reels.forEach(reel => {
        const clone = reel.cloneNode(true);
        reelsTrack.appendChild(clone);
    });

    // Handle click to play/pause videos
    document.querySelectorAll('.video-reel').forEach(reel => {
        const video = reel.querySelector('video');
        const overlay = reel.querySelector('.reel-overlay');

        if (video) {
            reel.addEventListener('click', () => {
                if (video.paused) {
                    // Pause all other videos first
                    document.querySelectorAll('.video-reel video').forEach(v => {
                        v.pause();
                        v.closest('.video-reel').classList.remove('playing');
                    });

                    video.play();
                    video.muted = false;
                    reel.classList.add('playing');
                } else {
                    video.pause();
                    reel.classList.remove('playing');
                }
            });

            // Auto-play on hover (muted)
            reel.addEventListener('mouseenter', () => {
                if (!reel.classList.contains('playing')) {
                    video.muted = true;
                    video.play();
                }
            });

            reel.addEventListener('mouseleave', () => {
                if (!reel.classList.contains('playing')) {
                    video.pause();
                    video.currentTime = 0;
                }
            });
        }
    });
}

/**
 * Add hover effects to program cards
 */
document.querySelectorAll('.program-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.querySelector('.program-icon')?.style.setProperty('transform', 'scale(1.1) rotate(5deg)');
    });

    card.addEventListener('mouseleave', function () {
        this.querySelector('.program-icon')?.style.setProperty('transform', 'scale(1) rotate(0deg)');
    });
});

console.log('🎓 Grand Slam School of Excellence Landing Page Loaded Successfully!');

