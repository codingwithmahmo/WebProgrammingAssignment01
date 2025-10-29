const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');

// Toggle mobile nav overlay and animate icon
menuIcon.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // toggle visual open class for small animation
    menuIcon.classList.toggle('open');
    // swap FontAwesome icon classes if available
    if (menuIcon.classList.contains('fa-bars')) {
        menuIcon.classList.remove('fa-bars');
        menuIcon.classList.add('fa-xmark');
    } else if (menuIcon.classList.contains('fa-xmark')) {
        menuIcon.classList.remove('fa-xmark');
        menuIcon.classList.add('fa-bars');
    }
});

// Close mobile nav when clicking a nav link (improves UX)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            menuIcon.classList.remove('open');
            // ensure icon returns to bars
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
        }
    });
});

// Project Carousel Functionality
document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const nextButton = document.querySelector('.next-btn');
    const prevButton = document.querySelector('.prev-btn');
    const dotsNav = document.querySelector('.carousel-dots');
    const dots = Array.from(dotsNav.children);

    let currentIndex = 0;

    const moveToSlide = (targetIndex) => {
        // Handle circular navigation
        let normalizedIndex = targetIndex;
        if (targetIndex >= slides.length) {
            normalizedIndex = 0;
        } else if (targetIndex < 0) {
            normalizedIndex = slides.length - 1;
        }

        // Remove current-slide class from all slides
        slides.forEach(slide => {
            slide.classList.remove('current-slide');
            slide.style.transform = targetIndex > currentIndex ? 'translateX(100%)' : 'translateX(-100%)';
            slide.style.opacity = '0';
        });

        // Add current-slide class to target slide
        slides[normalizedIndex].classList.add('current-slide');
        slides[normalizedIndex].style.transform = 'translateX(0)';
        slides[normalizedIndex].style.opacity = '1';

        // Update dots
        dots.forEach(dot => dot.classList.remove('active'));
        dots[normalizedIndex].classList.add('active');

        // Update current index
        currentIndex = normalizedIndex;
    };

    // Next button click - now with infinite loop
    nextButton.addEventListener('click', () => {
        moveToSlide(currentIndex + 1);
    });

    // Previous button click - now with infinite loop
    prevButton.addEventListener('click', () => {
        moveToSlide(currentIndex - 1);
    });

    // Dots click
    dotsNav.addEventListener('click', e => {
        const targetDot = e.target.closest('span');
        if (!targetDot) return;

        const targetIndex = dots.findIndex(dot => dot === targetDot);
        moveToSlide(targetIndex);
    });

    // Initialize first slide
    moveToSlide(0);

    // Optional: Auto-play functionality
    const autoPlayInterval = 5000; // Change slide every 5 seconds
    let autoPlayTimer = setInterval(() => {
        moveToSlide(currentIndex + 1);
    }, autoPlayInterval);

    // Pause auto-play on hover
    track.addEventListener('mouseenter', () => {
        clearInterval(autoPlayTimer);
    });

    // Resume auto-play when mouse leaves
    track.addEventListener('mouseleave', () => {
        autoPlayTimer = setInterval(() => {
            moveToSlide(currentIndex + 1);
        }, autoPlayInterval);
    });
});