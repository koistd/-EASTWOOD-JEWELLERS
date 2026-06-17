// JavaScript file for Eastwood Jewellers website
// Handles all interactive functionality

// Wait for the DOM to fully load before running any scripts
document.addEventListener('DOMContentLoaded', function () {

    // -----------------------------------------------
    // MOBILE NAVIGATION TOGGLE
    // Toggles the mobile menu open/closed when hamburger icon is clicked
    // -----------------------------------------------
    const hamburger = document.querySelector('.hamburger'); // Select the hamburger button
    const navMenu = document.querySelector('.nav-menu');    // Select the navigation menu

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');  // Toggle active class on hamburger
            navMenu.classList.toggle('open');      // Toggle open class on nav menu
        });
    }

    // Close the mobile menu when any nav link is clicked
    const navLinks = document.querySelectorAll('.nav-menu a'); // Select all nav links
    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active'); // Remove active from hamburger
            navMenu.classList.remove('open');     // Close the nav menu
        });
    });

    // -----------------------------------------------
    // STICKY HEADER
    // Adds a 'scrolled' class to header when user scrolls down
    // -----------------------------------------------
    const header = document.querySelector('.site-header'); // Select the site header
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');    // Add scrolled style after 50px scroll
        } else {
            header.classList.remove('scrolled'); // Remove scrolled style at top
        }
    });

    // -----------------------------------------------
    // CONTACT FORM VALIDATION
    // Validates the contact form fields before submission
    // -----------------------------------------------
    const contactForm = document.querySelector('#contact-form'); // Select the contact form
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault(); // Prevent default form submission

            const name = document.querySelector('#name').value.trim();    // Get name field value
            const email = document.querySelector('#email').value.trim();  // Get email field value
            const message = document.querySelector('#message').value.trim(); // Get message value

            // Check if all fields are filled
            if (!name || !email || !message) {
                showFormMessage('Please fill in all required fields.', 'error'); // Show error
                return;
            }

            // Basic email format validation using regex
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showFormMessage('Please enter a valid email address.', 'error'); // Show email error
                return;
            }

            // If all validations pass, show success message
            showFormMessage('Thank you! Your message has been sent. We will be in touch shortly.', 'success');
            contactForm.reset(); // Reset the form fields after successful submission
        });
    }

    // -----------------------------------------------
    // NEWSLETTER FORM VALIDATION
    // Validates the newsletter subscription form
    // -----------------------------------------------
    const newsletterForm = document.querySelector('#newsletter-form'); // Select newsletter form
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function (e) {
            e.preventDefault(); // Prevent default form submission

            const emailInput = document.querySelector('#newsletter-email').value.trim(); // Get email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Email regex pattern

            if (!emailInput || !emailRegex.test(emailInput)) {
                showNewsletterMessage('Please enter a valid email address.', 'error'); // Show error
                return;
            }

            showNewsletterMessage('Thank you for subscribing!', 'success'); // Show success
            newsletterForm.reset(); // Clear the form
        });
    }

    // -----------------------------------------------
    // HELPER: showFormMessage
    // Displays a styled message below the contact form
    // -----------------------------------------------
    function showFormMessage(msg, type) {
        let existing = document.querySelector('.form-message'); // Check if message already exists
        if (existing) existing.remove(); // Remove previous message if present

        const div = document.createElement('div');   // Create a new div element
        div.className = 'form-message ' + type;      // Add class based on type (success/error)
        div.textContent = msg;                        // Set the message text
        contactForm.appendChild(div);                 // Append message below the form

        // Auto-remove the message after 5 seconds
        setTimeout(function () { div.remove(); }, 5000);
    }

    // -----------------------------------------------
    // HELPER: showNewsletterMessage
    // Displays a styled message below the newsletter form
    // -----------------------------------------------
    function showNewsletterMessage(msg, type) {
        let existing = document.querySelector('.newsletter-message'); // Check if message exists
        if (existing) existing.remove(); // Remove previous message

        const div = document.createElement('div');       // Create a new div element
        div.className = 'newsletter-message ' + type;   // Add class based on type
        div.textContent = msg;                           // Set the message text
        newsletterForm.appendChild(div);                 // Append message below the form

        setTimeout(function () { div.remove(); }, 5000); // Auto-remove after 5 seconds
    }

    // -----------------------------------------------
    // HERO SLIDESHOW
    // Automatically cycles through hero background images
    // -----------------------------------------------
    const slides = document.querySelectorAll('.hero-slide'); // Select all hero slides
    let currentSlide = 0; // Track current slide index

    if (slides.length > 0) {
        slides[0].classList.add('active'); // Show first slide on load

        setInterval(function () {
            slides[currentSlide].classList.remove('active');       // Hide current slide
            currentSlide = (currentSlide + 1) % slides.length;    // Move to next slide
            slides[currentSlide].classList.add('active');          // Show next slide
        }, 4000); // Change slide every 4 seconds
    }

    // -----------------------------------------------
    // SCROLL REVEAL ANIMATION
    // Adds 'visible' class to elements when they scroll into view
    // -----------------------------------------------
    const revealElements = document.querySelectorAll('.reveal'); // Select all reveal elements

    function checkReveal() {
        revealElements.forEach(function (el) {
            const rect = el.getBoundingClientRect(); // Get element position relative to viewport
            if (rect.top < window.innerHeight - 80) {
                el.classList.add('visible'); // Add visible class when element is in view
            }
        });
    }

    window.addEventListener('scroll', checkReveal); // Run on scroll
    checkReveal(); // Run once on page load for elements already in view

});
