/* ================================================
   ANANT RAJ AASHRAY II - COMPLETE WEBSITE SCRIPTS
   ================================================ */

document.addEventListener('DOMContentLoaded', function() {
    
    // ================================================
    // PRELOADER
    // ================================================
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        window.addEventListener('load', function() {
            setTimeout(function() {
                preloader.classList.add('loaded');
            }, 500);
        });
    }
    
    // ================================================
    // NAVBAR SCROLL EFFECT
    // ================================================
    const navbar = document.querySelector('.navbar');
    
    function handleNavbarScroll() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll(); // Run on page load
    
    // ================================================
    // MOBILE MENU TOGGLE
    // ================================================
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
        
        // Close menu when clicking on a link
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
    
    // ================================================
    // BACK TO TOP BUTTON
    // ================================================
    const btnTop = document.querySelector('.btn-top');
    
    if (btnTop) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 500) {
                btnTop.classList.add('visible');
            } else {
                btnTop.classList.remove('visible');
            }
        });
        
        btnTop.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ================================================
    // GALLERY LIGHTBOX
    // ================================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    
    if (galleryItems.length && lightbox) {
        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                const img = this.querySelector('img');
                lightboxImg.src = this.getAttribute('data-src') || img.src;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });
        
        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
        
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeLightbox();
            }
        });
    }
    
    // ================================================
    // EMI CALCULATOR
    // ================================================
    const loanAmountSlider = document.getElementById('loanAmount');
    const interestRateSlider = document.getElementById('interestRate');
    const loanTenureSlider = document.getElementById('loanTenure');
    
    if (loanAmountSlider && interestRateSlider && loanTenureSlider) {
        
        function formatIndianCurrency(num) {
            return new Intl.NumberFormat('en-IN').format(Math.round(num));
        }
        
        function updateSliderBackground(slider) {
            const min = parseFloat(slider.min);
            const max = parseFloat(slider.max);
            const val = parseFloat(slider.value);
            const percentage = ((val - min) / (max - min)) * 100;
            slider.style.background = `linear-gradient(to right, #d4a853 ${percentage}%, #f0ebe3 ${percentage}%)`;
        }
        
        function calculateEMI() {
            const P = parseFloat(loanAmountSlider.value);
            const annualRate = parseFloat(interestRateSlider.value);
            const years = parseFloat(loanTenureSlider.value);
            
            const r = annualRate / 12 / 100;
            const n = years * 12;
            
            // Update displays
            document.getElementById('loanDisplay').textContent = '₹' + formatIndianCurrency(P);
            document.getElementById('interestDisplay').textContent = annualRate.toFixed(1) + '%';
            document.getElementById('tenureDisplay').textContent = years + ' Years';
            
            // Calculate EMI
            const emi = P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
            const totalPayment = emi * n;
            const totalInterest = totalPayment - P;
            
            // Update results
            document.getElementById('emiValue').textContent = formatIndianCurrency(emi);
            document.getElementById('principalAmount').textContent = '₹' + formatIndianCurrency(P);
            document.getElementById('totalInterest').textContent = '₹' + formatIndianCurrency(totalInterest);
            document.getElementById('totalPayment').textContent = '₹' + formatIndianCurrency(totalPayment);
            document.getElementById('tenureMonths').textContent = n + ' Months';
            
            // Update slider backgrounds
            updateSliderBackground(loanAmountSlider);
            updateSliderBackground(interestRateSlider);
            updateSliderBackground(loanTenureSlider);
        }
        
        loanAmountSlider.addEventListener('input', calculateEMI);
        interestRateSlider.addEventListener('input', calculateEMI);
        loanTenureSlider.addEventListener('input', calculateEMI);
        
        // Initial calculation
        calculateEMI();
    }
    
    // ================================================
    // FLOOR PLAN TABS
    // ================================================
    const floorTabs = document.querySelectorAll('.floor-tab');
    const floorViews = document.querySelectorAll('.floor-view');
    
    if (floorTabs.length && floorViews.length) {
        floorTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const target = this.getAttribute('data-tab');
                
                // Remove active class from all tabs
                floorTabs.forEach(t => t.classList.remove('active'));
                // Add active class to clicked tab
                this.classList.add('active');
                
                // Hide all views
                floorViews.forEach(view => view.classList.remove('active'));
                // Show target view
                document.getElementById(target).classList.add('active');
            });
        });
    }
    
    // ================================================
    // CONTACT FORM SUBMISSION
    // ================================================
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const email = document.getElementById('email').value.trim();
            const interest = document.getElementById('interest').value;
            const message = document.getElementById('message').value.trim();
            
            // Validation
            if (!name) {
                alert('Please enter your name.');
                return;
            }
            
            if (!phone || !/^[0-9]{10}$/.test(phone.replace(/\D/g, ''))) {
                alert('Please enter a valid 10-digit phone number.');
                return;
            }
            
            // Build WhatsApp message
            let whatsappMsg = `Hi, I'm *${name}* and I'm interested in *Anant Raj Aashray II*.\n\n`;
            whatsappMsg += `📞 *Phone:* ${phone}\n`;
            if (email) whatsappMsg += `📧 *Email:* ${email}\n`;
            if (interest) whatsappMsg += `🏠 *Interest:* ${interest}\n`;
            if (message) whatsappMsg += `💬 *Message:* ${message}`;

            // Open WhatsApp (with popup-blocker fallback), then reset the form
            openWhatsApp(`https://wa.me/917997509777?text=${encodeURIComponent(whatsappMsg)}`);
            contactForm.reset();
        });
    }
    
    // ================================================
    // SCROLL ANIMATIONS
    // ================================================
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    
    if (animateElements.length) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        animateElements.forEach(el => observer.observe(el));
    }
    
    // ================================================
    // COUNTER ANIMATION
    // ================================================
    const counters = document.querySelectorAll('.counter');
    
    if (counters.length) {
        const counterObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-target'));
                    const duration = 2000;
                    const step = target / (duration / 16);
                    let current = 0;
                    
                    const updateCounter = () => {
                        current += step;
                        if (current < target) {
                            counter.textContent = Math.floor(current).toLocaleString('en-IN');
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target.toLocaleString('en-IN');
                        }
                    };
                    
                    updateCounter();
                    counterObserver.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });
        
        counters.forEach(counter => counterObserver.observe(counter));
    }
    
    // ================================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // ================================================
    // ACTIVE NAV LINK HIGHLIGHTING
    // ================================================
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
    
});

// ================================================
// HELPER FUNCTIONS (Global)
// ================================================

// Open a WhatsApp deep link. If a popup blocker prevents the new tab,
// fall back to navigating the current tab so the enquiry is never lost.
function openWhatsApp(url) {
    const win = window.open(url, '_blank');
    if (!win || win.closed || typeof win.closed === 'undefined') {
        window.location.href = url;
    }
}

// Open lightbox from inline onclick
function openLightbox(element) {
    const img = element.querySelector('img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');

    if (lightbox && lightboxImg) {
        lightboxImg.src = element.getAttribute('data-src') || img.src;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Close lightbox
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Show floor plan
function showFloorPlan(type) {
    const tabs = document.querySelectorAll('.floor-tab');
    const views = document.querySelectorAll('.floor-view');
    
    tabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.getAttribute('data-tab') === 'floor-' + type) {
            tab.classList.add('active');
        }
    });
    
    views.forEach(view => {
        view.classList.remove('active');
        if (view.id === 'floor-' + type) {
            view.classList.add('active');
        }
    });
}

// ================================================
// FOOTER ENQUIRY FORM - WHATSAPP
// ================================================
(function() {
    const footerForm = document.getElementById('footerEnquiryForm');
    if (footerForm) {
        footerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('footerName').value.trim();
            const phone = document.getElementById('footerPhone').value.trim();

            if (name && phone) {
                const message = `Hi, I'm interested in Anant Raj Aashray II, Tirupati.\n\nName: ${name}\nPhone: ${phone}\n\nPlease share more details.`;
                const whatsappURL = `https://wa.me/917997509777?text=${encodeURIComponent(message)}`;
                openWhatsApp(whatsappURL);

                // Clear form
                document.getElementById('footerName').value = '';
                document.getElementById('footerPhone').value = '';
            }
        });
    }
})();

// YouTube Click-to-Play
document.querySelectorAll('.yt-player').forEach(function(player) {
    player.addEventListener('click', function() {
        var wrapper = this;
        // Try iframe embed first (works on hosted sites)
        if (window.location.protocol !== 'file:') {
            wrapper.innerHTML = '<iframe src="https://www.youtube.com/embed/8844uN2ECBI?autoplay=1&rel=0" title="Anant Raj Aashray II - Project Video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%;border-radius:20px;"></iframe>';
            wrapper.style.cursor = 'default';
        } else {
            // Fallback for local file:// - open YouTube directly
            window.open('https://www.youtube.com/watch?v=8844uN2ECBI', '_blank');
        }
    });

    // Hover effect for play button
    player.addEventListener('mouseenter', function() {
        var btn = this.querySelector('div[style*="background:rgba"]');
        if (btn) btn.style.transform = 'translate(-50%, -50%) scale(1.1)';
    });
    player.addEventListener('mouseleave', function() {
        var btn = this.querySelector('div[style*="background:rgba"]');
        if (btn) btn.style.transform = 'translate(-50%, -50%) scale(1)';
    });
});
