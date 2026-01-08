// Initialize Scroll Animations
document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        duration: 1000,
        once: true,
        mirror: false
    });

    // Mobile Hamburger Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Smooth Scroll for Nav Links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Testimonial Carousel Logic
    let slideIndex = 0;
    const slides = document.querySelector('.testimonial-track');
    const dots = document.querySelectorAll('.dot');

    window.currentSlide = (n) => {
        slideIndex = n;
        updateSlider();
    };

    function updateSlider() {
        slides.style.transform = `translateX(-${slideIndex * 100}%)`;
        dots.forEach(dot => dot.classList.remove('active'));
        dots[slideIndex].classList.add('active');
    }

    // Auto Slide every 5 seconds
    setInterval(() => {
        slideIndex = (slideIndex + 1) % 3;
        updateSlider();
    }, 5000);
});

// Dynamic Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 10px 30px rgba(2, 12, 27, 0.7)';
        header.style.padding = '5px 0';
    } else {
        header.style.boxShadow = 'none';
        header.style.padding = '0';
    }
});