// ============================================
// FOOD CAROUSEL FUNCTIONALITY
// ============================================

const foodSlides = document.querySelectorAll('.food-slide');
const foodDots = document.querySelectorAll('.food-dot');
let currentSlide = 0;
let carouselInterval;
const carouselSpeed = 4000; // 4 seconds

function showSlide(index) {
    // Remove active class from all slides and dots
    foodSlides.forEach(slide => slide.classList.remove('active'));
    foodDots.forEach(dot => dot.classList.remove('active'));
    
    // Add active class to current slide and dot
    foodSlides[index].classList.add('active');
    foodDots[index].classList.add('active');
    currentSlide = index;
}

function nextSlide() {
    const next = (currentSlide + 1) % foodSlides.length;
    showSlide(next);
}

function startCarousel() {
    carouselInterval = setInterval(nextSlide, carouselSpeed);
}

function stopCarousel() {
    clearInterval(carouselInterval);
}

// Initialize carousel
if (foodSlides.length > 0) {
    showSlide(0);
    startCarousel();
    
    // Add click event to food dots
    foodDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopCarousel();
            showSlide(index);
            startCarousel();
        });
        
        dot.addEventListener('mouseenter', () => {
            stopCarousel();
            showSlide(index);
        });
        
        dot.addEventListener('mouseleave', () => {
            startCarousel();
        });
    });
    
    // Pause carousel on hero hover
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.addEventListener('mouseenter', stopCarousel);
        hero.addEventListener('mouseleave', startCarousel);
    }
    
    // Add hover effect to food slides
    foodSlides.forEach((slide, index) => {
        slide.addEventListener('mouseenter', () => {
            stopCarousel();
            showSlide(index);
        });
        
        slide.addEventListener('mouseleave', () => {
            startCarousel();
        });
    });
}

// ============================================
// NAVIGATION FUNCTIONALITY
// ============================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navbar = document.querySelector('.navbar');

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ============================================
// SMOOTH SCROLLING
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// MENU NAVIGATION
// ============================================

const categoryNavLinks = document.querySelectorAll('.category-nav-link');
const menuSections = document.querySelectorAll('.menu-category-section');

// Smooth scroll to category sections
categoryNavLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            // Remove active class from all links
            categoryNavLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            link.classList.add('active');
            
            // Smooth scroll to section
            const offsetTop = targetSection.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Update active nav link on scroll
let scrollTimeout;
window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        const scrollPosition = window.scrollY + 150;
        
        menuSections.forEach((section, index) => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                categoryNavLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, 10);
});

// ============================================
// SCROLL ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections and menu items
document.querySelectorAll('section, .menu-item, .testimonial-card, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// ============================================
// FORM HANDLING
// ============================================

const reservationForm = document.getElementById('reservationForm');

if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(reservationForm);
    const data = Object.fromEntries(formData);
    
    // Show success message
    const successMessage = document.createElement('div');
    successMessage.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 30px 40px;
        border-radius: 15px;
        box-shadow: 0 8px 30px rgba(0,0,0,0.2);
        z-index: 10000;
        text-align: center;
        animation: fadeInUp 0.3s ease-out;
    `;
    successMessage.innerHTML = `
        <h3 style="color: #6366F1; margin-bottom: 10px;">Reservation Received!</h3>
        <p style="color: #7f8c8d;">We'll contact you shortly to confirm your reservation.</p>
        <button onclick="this.parentElement.remove()" style="margin-top: 20px; padding: 10px 20px; background: #6366F1; color: white; border: none; border-radius: 5px; cursor: pointer;">Close</button>
    `;
    document.body.appendChild(successMessage);
    
    // Reset form
    reservationForm.reset();
    
    // Remove success message after 5 seconds
    setTimeout(() => {
        if (successMessage.parentElement) {
            successMessage.remove();
        }
    }, 5000);
    });
}

// ============================================
// ACTIVE NAVIGATION HIGHLIGHTING
// ============================================

const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// ============================================
// GALLERY LIGHTBOX (Optional Enhancement)
// ============================================

document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        // You can add a lightbox functionality here
        item.style.transform = 'scale(0.95)';
        setTimeout(() => {
            item.style.transform = 'scale(1.05)';
        }, 150);
    });
});

// ============================================
// LOADING ANIMATION
// ============================================

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});


