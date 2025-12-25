document.addEventListener('DOMContentLoaded', function() {

    /**
     * --------------------------------
     * 1. Initialize AOS (Animate on Scroll)
     * --------------------------------
     */
    AOS.init({
        duration: 1000,
        once: true,
        offset: 50,
    });

    /**
     * --------------------------------
     * 2. Professional Mobile Menu Toggle
     * --------------------------------
     */
    const hamburger = document.getElementById('hamburger-menu');
    const navLinks = document.getElementById('nav-links');
    const overlay = document.getElementById('overlay');

    if (hamburger && navLinks && overlay) {
        const toggleMenu = () => {
            const isActive = navLinks.classList.toggle('active');
            overlay.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', isActive);
            
            // This part handles the "X" animation for the hamburger
            const icon = hamburger.querySelector('.hamburger-box');
            if (icon) {
                icon.classList.toggle('active');
            }
        };

        hamburger.addEventListener('click', toggleMenu);
        overlay.addEventListener('click', toggleMenu); // Close menu by clicking overlay

        // Close menu on scroll
        window.addEventListener('scroll', () => {
            if (navLinks.classList.contains('active')) {
                toggleMenu();
            }
        });
    }

    /**
     * --------------------------------
     * 3. Hero Section Slideshow
     * --------------------------------
     */
    const slides = document.querySelectorAll('.hero-section .slide');
    if (slides.length > 0) {
        let currentSlide = 0;
        slides[0].classList.add('active'); // Ensure the first slide is visible on load

        const showNextSlide = () => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        };

        setInterval(showNextSlide, 5000); // Change slide every 5 seconds
    }

    /**
     * --------------------------------
     * 4. Scroll to Top Button
     * --------------------------------
     */
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');
    if (scrollToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollToTopBtn.style.display = "block";
            } else {
                scrollToTopBtn.style.display = "none";
            }
        });

        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /**
     * --------------------------------
     * 5. Dynamic Copyright Year
     * --------------------------------
     */
    const yearSpan = document.getElementById('copyright-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    /**
     * --------------------------------
     * 6. Booking Form Handler (mailto)
     * --------------------------------
     */
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(event) {
            event.preventDefault();

            // Create and show a success message
            let successMessage = document.getElementById('success-message');
            if (!successMessage) {
                successMessage = document.createElement('div');
                successMessage.id = 'success-message';
                successMessage.style.textAlign = 'center';
                successMessage.style.color = 'var(--primary-color)';
                successMessage.style.marginTop = '20px';
                bookingForm.insertAdjacentElement('afterend', successMessage);
            }
            successMessage.innerHTML = `<p>Thank you! Your email client will now open to send your request.</p>`;

            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const address = document.getElementById('address').value;
            const serviceType = document.getElementById('service-type').value;
            const startDate = document.getElementById('start-date').value;
            const message = document.getElementById('message').value;

            // Create email body
            const subject = `New Appointment Request from ${name}`;
            const body = `
A new appointment has been requested through the website.

--- Client Details ---
Name: ${name}
Email: ${email}
Phone: ${phone}
Address: ${address}

--- Service Details ---
Service Type: ${serviceType}
Preferred Start Date: ${startDate}

--- Additional Notes ---
${message}
            `;

            // Open email client
            window.location.href = `mailto:info.sycamore@yahoo.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.trim())}`;
        });
    }
});