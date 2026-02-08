/*
  EcoXplore Adventures - Main JavaScript
  Activity P5: Interactive Elements
  Modular and reusable code
*/

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    console.log('EcoXplore Adventures - Website loaded');
    
    // ===== MOBILE MENU TOGGLE =====
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('main-Nav');
    
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!menuToggle.contains(event.target) && !mainNav.contains(event.target)) {
                mainNav.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
    
    // ===== COPY PHONE NUMBER FUNCTIONALITY =====
    const copyPhoneBtn = document.getElementById('copyPhoneBtn');
    const phoneNumber = document.getElementById('phoneNumber');
    
    if (copyPhoneBtn && phoneNumber) {
        copyPhoneBtn.addEventListener('click', function() {
            const textToCopy = phoneNumber.textContent;
            
            // Use Clipboard API if available
            if (navigator.clipboard) {
                navigator.clipboard.writeText(textToCopy)
                    .then(() => {
                        showCopyFeedback('Phone number copied!');
                    })
                    .catch(err => {
                        console.error('Failed to copy: ', err);
                        fallbackCopy(textToCopy);
                    });
            } else {
                fallbackCopy(textToCopy);
            }
        });
    }
    
    // Fallback for older browsers
    function fallbackCopy(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            showCopyFeedback('Phone number copied!');
        } catch (err) {
            console.error('Fallback copy failed: ', err);
            showCopyFeedback('Failed to copy', true);
        }
        document.body.removeChild(textArea);
    }
    
    // Show feedback message
    function showCopyFeedback(message, isError = false) {
        // Remove existing feedback if any
        const existingFeedback = document.querySelector('.copy-feedback');
        if (existingFeedback) existingFeedback.remove();
        
        // Create feedback element
        const feedback = document.createElement('div');
        feedback.className = `copy-feedback ${isError ? 'error' : 'success'}`;
        feedback.textContent = message;
        feedback.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            background: ${isError ? '#e74c3c' : '#2ecc71'};
            color: white;
            border-radius: 5px;
            z-index: 9999;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            animation: fadeInOut 3s ease;
        `;
        
        // Add CSS for animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeInOut {
                0% { opacity: 0; transform: translateY(-10px); }
                10% { opacity: 1; transform: translateY(0); }
                90% { opacity: 1; transform: translateY(0); }
                100% { opacity: 0; transform: translateY(-10px); }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(feedback);
        
        // Remove after animation
        setTimeout(() => {
            if (feedback.parentNode) {
                feedback.remove();
            }
            if (style.parentNode) {
                style.remove();
            }
        }, 3000);
    }
    
    // ===== TOUR CARDS HOVER EFFECT ENHANCEMENT =====
    const tourCards = document.querySelectorAll('.tour-card');
    
    tourCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Add subtle scale effect
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // ===== IMAGE LAZY LOADING FOR HIGHLIGHTS GALLERY =====
    const highlightImages = document.querySelectorAll('.highlight-item img');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px'
        });
        
        highlightImages.forEach(img => imageObserver.observe(img));
    }
    
    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only process internal page anchors
            if (href.startsWith('#') && href.length > 1) {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // ===== FORM VALIDATION EXAMPLE (For Booking Page) =====
    // This is a reusable function for form validation
    function initFormValidation(formSelector) {
        const form = document.querySelector(formSelector);
        
        if (form) {
            form.addEventListener('submit', function(e) {
                let isValid = true;
                const requiredFields = this.querySelectorAll('[required]');
                
                requiredFields.forEach(field => {
                    if (!field.value.trim()) {
                        isValid = false;
                        field.style.borderColor = '#e74c3c';
                        
                        // Create error message if not exists
                        if (!field.nextElementSibling || !field.nextElementSibling.classList.contains('error-message')) {
                            const errorMsg = document.createElement('span');
                            errorMsg.className = 'error-message';
                            errorMsg.textContent = 'This field is required';
                            errorMsg.style.cssText = 'color: #e74c3c; font-size: 0.9rem; display: block; margin-top: 5px;';
                            field.parentNode.appendChild(errorMsg);
                        }
                    } else {
                        field.style.borderColor = '#2ecc71';
                        const errorMsg = field.parentNode.querySelector('.error-message');
                        if (errorMsg) errorMsg.remove();
                    }
                });
                
                if (!isValid) {
                    e.preventDefault();
                    alert('Please fill in all required fields correctly.');
                }
            });
        }
    }
    
    // Initialize form validation if booking form exists
    initFormValidation('form');
    
    // ===== CURRENT YEAR IN FOOTER =====
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
    
    // ===== ACCESSIBILITY ENHANCEMENTS =====
    // Add keyboard navigation for tour cards
    tourCards.forEach(card => {
        card.setAttribute('tabindex', '0');
        
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const link = this.querySelector('a');
                if (link) link.click();
            }
        });
    });
    
    console.log('All JavaScript features initialized successfully');
});
// ===== ABOUT PAGE SPECIFIC JAVASCRIPT =====
function initAboutPageFeatures() {
    console.log('Initializing About page features...');
    
    // ===== TEAM MEMBER HOVER EFFECTS =====
    const teamMembers = document.querySelectorAll('.team-member');
    
    teamMembers.forEach(member => {
        member.addEventListener('mouseenter', function() {
            const photo = this.querySelector('.member-photo img');
            if (photo) {
                photo.style.transform = 'scale(1.1)';
            }
        });
        
        member.addEventListener('mouseleave', function() {
            const photo = this.querySelector('.member-photo img');
            if (photo) {
                photo.style.transform = 'scale(1)';
            }
        });
    });
    
    // ===== ANIMATE METRICS COUNTER =====
    const metricValues = document.querySelectorAll('.metric-value');
    
    function animateCounter(element, targetValue) {
        const duration = 2000; // 2 seconds
        const steps = 60;
        const increment = targetValue / steps;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= targetValue) {
                element.textContent = targetValue + (element.textContent.includes('+') ? '+' : '');
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + (element.textContent.includes('+') ? '+' : '');
            }
        }, duration / steps);
    }
    
    // Check if metrics are in viewport
    function checkMetricsVisibility() {
        const metricsDisplay = document.querySelector('.metrics-display');
        if (!metricsDisplay) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    metricValues.forEach(metric => {
                        const text = metric.textContent;
                        const numericValue = parseInt(text.replace('+', ''));
                        if (!isNaN(numericValue)) {
                            metric.textContent = '0' + (text.includes('+') ? '+' : '');
                            setTimeout(() => {
                                animateCounter(metric, numericValue);
                            }, 300);
                        }
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(metricsDisplay);
    }
    
    // Initialize metrics animation
    checkMetricsVisibility();
    
    // ===== SUSTAINABILITY PRACTICES ACCORDION (FOR MOBILE) =====
    const practiceTitles = document.querySelectorAll('.practice-title');
    
    if (window.innerWidth <= 768) {
        practiceTitles.forEach(title => {
            const list = title.nextElementSibling;
            if (list && list.classList.contains('practice-list')) {
                // Initially hide on mobile
                list.style.display = 'none';
                
                // Add click handler
                title.style.cursor = 'pointer';
                title.addEventListener('click', function() {
                    if (list.style.display === 'none') {
                        list.style.display = 'block';
                        this.querySelector('i').style.transform = 'rotate(180deg)';
                    } else {
                        list.style.display = 'none';
                        this.querySelector('i').style.transform = 'rotate(0deg)';
                    }
                });
                
                // Add transition for icon
                const icon = title.querySelector('i');
                if (icon) {
                    icon.style.transition = 'transform 0.3s ease';
                }
            }
        });
    }
}

// Check if we're on the about page and initialize features
if (window.location.pathname.includes('about.html') || 
    document.querySelector('.about-hero-text')) {
    document.addEventListener('DOMContentLoaded', initAboutPageFeatures);
}
// ===== TOURS PAGE SPECIFIC JAVASCRIPT =====
function initToursPageFeatures() {
    console.log('Initializing Tours page features...');
    
    // ===== TOUR CARD HOVER EFFECTS =====
    const themeCards = document.querySelectorAll('.theme-card');
    
    themeCards.forEach(card => {
        // Add keyboard navigation
        card.setAttribute('tabindex', '0');
        
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px)';
            const overlay = this.querySelector('.card-overlay');
            if (overlay) {
                overlay.style.transform = 'translateY(0)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            const overlay = this.querySelector('.card-overlay');
            if (overlay) {
                overlay.style.transform = 'translateY(100px)';
            }
        });
        
        // Keyboard support
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const link = this.querySelector('a');
                if (link) link.click();
            }
        });
    });
    
    // ===== TOUR FILTER FUNCTIONALITY (For future enhancement) =====
    const filterButtons = document.querySelectorAll('.filter-btn');
    const tourCards = document.querySelectorAll('.theme-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filter = this.dataset.filter || 'all';
            
            // Show/hide cards based on filter
            tourCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // ===== TOUR SEARCH FUNCTIONALITY =====
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search tours by keyword...';
    searchInput.className = 'tour-search';
    searchInput.style.cssText = `
        display: block;
        width: 90%;
        max-width: 500px;
        margin: 30px auto;
        padding: 15px 20px;
        border: 2px solid var(--primary-green);
        border-radius: 30px;
        font-size: 1rem;
        outline: none;
        transition: all 0.3s;
    `;
    
    // Add search input after the hero section
    const heroSection = document.querySelector('.tours-hero');
    if (heroSection) {
        heroSection.parentNode.insertBefore(searchInput, heroSection.nextElementSibling);
        
        // Search functionality
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            
            tourCards.forEach(card => {
                const cardText = card.textContent.toLowerCase();
                const cardTitle = card.querySelector('h3')?.textContent.toLowerCase() || '';
                
                if (searchTerm === '' || cardText.includes(searchTerm) || cardTitle.includes(searchTerm)) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
        
        // Add focus styles
        searchInput.addEventListener('focus', function() {
            this.style.boxShadow = '0 0 0 3px rgba(46, 204, 113, 0.3)';
        });
        
        searchInput.addEventListener('blur', function() {
            this.style.boxShadow = 'none';
        });
    }
    
    // ===== TOUR PRICE CALCULATOR (Demo feature) =====
    function createPriceCalculator() {
        const calculatorHTML = `
            <div class="price-calculator" style="
                background: white;
                padding: 30px;
                border-radius: 15px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.1);
                max-width: 500px;
                margin: 40px auto;
                text-align: center;
            ">
                <h3 style="color: var(--dark-green); margin-bottom: 20px;">Tour Price Estimator</h3>
                <div style="margin-bottom: 20px;">
                    <label style="display: block; margin-bottom: 10px; font-weight: 600;">Number of Travelers:</label>
                    <input type="range" id="travelerCount" min="1" max="10" value="2" style="width: 100%;">
                    <div style="display: flex; justify-content: space-between; margin-top: 5px;">
                        <span>1</span>
                        <span id="countDisplay">2</span>
                        <span>10</span>
                    </div>
                </div>
                <div style="margin-bottom: 20px;">
                    <label style="display: block; margin-bottom: 10px; font-weight: 600;">Tour Duration (days):</label>
                    <select id="tourDuration" style="width: 100%; padding: 10px; border: 2px solid var(--primary-green); border-radius: 5px;">
                        <option value="7">7 days ($950)</option>
                        <option value="14">14 days ($1,900)</option>
                        <option value="21">21 days ($3,100)</option>
                    </select>
                </div>
                <div style="background: var(--light-green); padding: 20px; border-radius: 10px; margin-top: 20px;">
                    <h4 style="margin-bottom: 10px;">Estimated Price</h4>
                    <div id="estimatedPrice" style="font-size: 2rem; font-weight: 700; color: var(--primary-green);">$1,900</div>
                    <div style="font-size: 0.9rem; color: var(--medium-gray); margin-top: 10px;">Per person, excluding flights</div>
                </div>
                <button id="calculateBtn" style="
                    background: var(--primary-green);
                    color: white;
                    border: none;
                    padding: 15px 30px;
                    border-radius: 30px;
                    font-weight: 600;
                    margin-top: 20px;
                    cursor: pointer;
                    width: 100%;
                    transition: background 0.3s;
                ">Get Detailed Quote</button>
            </div>
        `;
        
        const ctaSection = document.querySelector('.tour-cta');
        if (ctaSection) {
            ctaSection.insertAdjacentHTML('beforebegin', calculatorHTML);
            
            // Calculator functionality
            const travelerCount = document.getElementById('travelerCount');
            const countDisplay = document.getElementById('countDisplay');
            const tourDuration = document.getElementById('tourDuration');
            const estimatedPrice = document.getElementById('estimatedPrice');
            const calculateBtn = document.getElementById('calculateBtn');
            
            const prices = {
                '7': 950,
                '14': 1900,
                '21': 3100
            };
            
            function updatePrice() {
                const duration = tourDuration.value;
                const travelers = parseInt(travelerCount.value);
                const basePrice = prices[duration];
                let totalPrice = basePrice * travelers;
                
                // Discount for groups
                if (travelers >= 4) {
                    totalPrice *= 0.9; // 10% discount
                }
                
                estimatedPrice.textContent = `$${totalPrice.toLocaleString()}`;
                countDisplay.textContent = travelers;
            }
            
            travelerCount.addEventListener('input', updatePrice);
            tourDuration.addEventListener('change', updatePrice);
            
            calculateBtn.addEventListener('click', function() {
                alert('Thank you! Our local experts will contact you with a detailed custom quote within 24 hours.');
            });
            
            // Initial calculation
            updatePrice();
        }
    }
    
    // Initialize price calculator
    createPriceCalculator();
    
    // ===== TOUR COMPARISON FEATURE =====
    const compareButtons = document.querySelectorAll('.compare-btn');
    let comparedTours = [];
    
    compareButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tourId = this.dataset.tourId;
            const tourTitle = this.dataset.tourTitle;
            
            if (!comparedTours.includes(tourId)) {
                comparedTours.push({id: tourId, title: tourTitle});
                this.textContent = 'Added to Compare ✓';
                this.style.backgroundColor = '#27ae60';
                
                if (comparedTours.length >= 2) {
                    showComparisonModal();
                }
            } else {
                comparedTours = comparedTours.filter(t => t.id !== tourId);
                this.textContent = 'Compare Tour';
                this.style.backgroundColor = '';
            }
        });
    });
    
    function showComparisonModal() {
        console.log('Show comparison modal with tours:', comparedTours);
        // Implementation for modal would go here
    }
    
    console.log('Tours page features initialized');
}

// Check if we're on the tours page and initialize features
if (window.location.pathname.includes('tours.html') || 
    document.querySelector('.tours-hero')) {
    document.addEventListener('DOMContentLoaded', initToursPageFeatures);
}
// ===== GALLERY PAGE SPECIFIC JAVASCRIPT =====
function initGalleryPageFeatures() {
    console.log('Initializing Gallery page features...');
    
    // ===== IMAGE FILTERING FUNCTIONALITY =====
    const tabButtons = document.querySelectorAll('.tab-btn');
    const galleryGroups = document.querySelectorAll('.gallery-group');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const category = this.dataset.category;
            
            // Filter gallery groups
            galleryGroups.forEach(group => {
                if (category === 'all' || group.dataset.category === category) {
                    group.classList.remove('hidden');
                    group.style.animation = 'fadeInUp 0.5s ease forwards';
                } else {
                    group.classList.add('hidden');
                }
            });
            
            // Scroll to gallery section
            document.querySelector('#large-cards-section').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });
    
    // ===== LIGHTBOX FUNCTIONALITY =====
    const allGalleryImages = document.querySelectorAll('.gallery-row img');
    let currentImageIndex = 0;
    let allImagesArray = [];
    
    // Create lightbox modal
    const lightboxModal = document.createElement('div');
    lightboxModal.className = 'lightbox-modal';
    lightboxModal.innerHTML = `
        <button class="lightbox-close" aria-label="Close lightbox">×</button>
        <div class="lightbox-nav">
            <button class="lightbox-prev" aria-label="Previous image">❮</button>
            <button class="lightbox-next" aria-label="Next image">❯</button>
        </div>
        <div class="lightbox-content">
            <img class="lightbox-img" src="" alt="">
            <div class="lightbox-caption"></div>
            <div class="image-counter"></div>
            <button class="download-btn">Download <i class="fas fa-download"></i></button>
        </div>
    `;
    
    document.body.appendChild(lightboxModal);
    
    const lightboxImg = lightboxModal.querySelector('.lightbox-img');
    const lightboxCaption = lightboxModal.querySelector('.lightbox-caption');
    const lightboxClose = lightboxModal.querySelector('.lightbox-close');
    const lightboxPrev = lightboxModal.querySelector('.lightbox-prev');
    const lightboxNext = lightboxModal.querySelector('.lightbox-next');
    const imageCounter = lightboxModal.querySelector('.image-counter');
    const downloadBtn = lightboxModal.querySelector('.download-btn');
    
    // Populate all images array
    allGalleryImages.forEach((img, index) => {
        allImagesArray.push({
            src: img.src,
            alt: img.alt || 'EcoXplore Adventures image',
            category: img.closest('.gallery-group').dataset.category
        });
        
        // Add click event to each image
        img.addEventListener('click', function() {
            currentImageIndex = index;
            openLightbox();
        });
    });
    
    function openLightbox() {
        const currentImage = allImagesArray[currentImageIndex];
        lightboxImg.src = currentImage.src;
        lightboxImg.alt = currentImage.alt;
        lightboxCaption.textContent = currentImage.alt;
        imageCounter.textContent = `${currentImageIndex + 1} / ${allImagesArray.length}`;
        lightboxModal.style.display = 'flex';
        
        // Disable scrolling on body
        document.body.style.overflow = 'hidden';
        
        // Update download button
        downloadBtn.onclick = function() {
            const link = document.createElement('a');
            link.href = currentImage.src;
            link.download = `ecoxplore-${currentImage.category}-${currentImageIndex + 1}.jpg`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        };
    }
    
    function closeLightbox() {
        lightboxModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % allImagesArray.length;
        openLightbox();
    }
    
    function showPrevImage() {
        currentImageIndex = (currentImageIndex - 1 + allImagesArray.length) % allImagesArray.length;
        openLightbox();
    }
    
    // Event listeners for lightbox controls
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', showPrevImage);
    lightboxNext.addEventListener('click', showNextImage);
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (lightboxModal.style.display === 'flex') {
            switch(e.key) {
                case 'Escape':
                    closeLightbox();
                    break;
                case 'ArrowRight':
                    showNextImage();
                    break;
                case 'ArrowLeft':
                    showPrevImage();
                    break;
            }
        }
    });
    
    // Close lightbox when clicking outside image
    lightboxModal.addEventListener('click', function(e) {
        if (e.target === lightboxModal) {
            closeLightbox();
        }
    });
    
    // ===== LAZY LOADING IMAGES =====
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                }
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '100px 0px',
        threshold: 0.1
    });
    
    allGalleryImages.forEach(img => {
        // Store original src in data-src
        img.dataset.src = img.src;
        // Set a placeholder or low-quality src initially
        img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB2aWV3Qm94PSIwIDAgMTAwIDEwMCIgZmlsbD0iI2YwZjBmMCI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIvPjwvc3ZnPg==';
        imageObserver.observe(img);
    });
    
    // ===== SEARCH FUNCTIONALITY =====
    const searchHTML = `
        <div class="gallery-search-container">
            <i class="fas fa-search gallery-search-icon"></i>
            <input type="text" class="gallery-search" placeholder="Search images by keyword...">
        </div>
    `;
    
    const galleryTabsSection = document.querySelector('.gallery-tabs-section');
    if (galleryTabsSection) {
        galleryTabsSection.insertAdjacentHTML('afterend', searchHTML);
        
        const searchInput = document.querySelector('.gallery-search');
        
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            
            galleryGroups.forEach(group => {
                const groupTitle = group.querySelector('h3').textContent.toLowerCase();
                const images = group.querySelectorAll('img');
                let hasMatch = false;
                
                images.forEach(img => {
                    const altText = img.alt.toLowerCase();
                    if (altText.includes(searchTerm) || groupTitle.includes(searchTerm)) {
                        img.style.display = 'block';
                        hasMatch = true;
                    } else {
                        img.style.display = 'none';
                    }
                });
                
                // Show/hide group based on matches
                if (hasMatch || searchTerm === '') {
                    group.classList.remove('hidden');
                } else {
                    group.classList.add('hidden');
                }
            });
        });
    }
    
    // ===== LOAD MORE FUNCTIONALITY (Simulated) =====
    const loadMoreHTML = `
        <div class="load-more-container">
            <button class="load-more-btn">
                <i class="fas fa-spinner fa-spin" style="display:none;"></i>
                Load More Images
            </button>
        </div>
    `;
    
    const gallerySection = document.querySelector('.gallery-large-cards');
    if (gallerySection) {
        gallerySection.insertAdjacentHTML('afterend', loadMoreHTML);
        
        const loadMoreBtn = document.querySelector('.load-more-btn');
        const spinner = loadMoreBtn.querySelector('.fa-spinner');
        
        loadMoreBtn.addEventListener('click', function() {
            // Disable button and show spinner
            this.disabled = true;
            spinner.style.display = 'inline-block';
            this.innerHTML = 'Loading...';
            
            // Simulate API call
            setTimeout(() => {
                // In a real app, this would fetch more images from a server
                const newImagesHTML = `
                    <div class="gallery-group" data-category="more">
                        <h3>More Adventures</h3>
                        <div class="gallery-row">
                            <img src="img/extra-1.jpg" alt="Extra adventure image 1">
                            <img src="img/extra-2.jpg" alt="Extra adventure image 2">
                            <img src="img/extra-3.jpg" alt="Extra adventure image 3">
                            <img src="img/extra-4.jpg" alt="Extra adventure image 4">
                        </div>
                    </div>
                `;
                
                gallerySection.insertAdjacentHTML('beforeend', newImagesHTML);
                
                // Reinitialize event listeners for new images
                const newImages = gallerySection.querySelectorAll('.gallery-group[data-category="more"] img');
                newImages.forEach((img, index) => {
                    allImagesArray.push({
                        src: img.src,
                        alt: img.alt,
                        category: 'more'
                    });
                    
                    img.addEventListener('click', function() {
                        currentImageIndex = allImagesArray.length - newImages.length + index;
                        openLightbox();
                    });
                });
                
                // Reset button
                this.disabled = false;
                spinner.style.display = 'none';
                this.innerHTML = '<i class="fas fa-spinner fa-spin" style="display:none;"></i> Load More Images';
                
                // Hide button after certain number of clicks (demo)
                const clickCount = parseInt(this.dataset.clicks || '0') + 1;
                this.dataset.clicks = clickCount;
                
                if (clickCount >= 2) {
                    this.style.display = 'none';
                }
            }, 1500);
        });
    }
    
    // ===== IMAGE ZOOM ON HOVER =====
    allGalleryImages.forEach(img => {
        img.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) rotate(1deg)';
            this.style.zIndex = '10';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0)';
            this.style.zIndex = '1';
        });
    });
    
    // ===== ACCESSIBILITY FEATURES =====
    allGalleryImages.forEach(img => {
        if (!img.alt) {
            img.alt = 'EcoXplore Adventures travel image';
        }
        
        img.setAttribute('tabindex', '0');
        img.setAttribute('role', 'button');
        
        img.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
    
    console.log('Gallery page features initialized');
}

// Check if we're on the gallery page and initialize features
if (window.location.pathname.includes('gallery.html') || 
    document.querySelector('#gallery-hero')) {
    document.addEventListener('DOMContentLoaded', initGalleryPageFeatures);
}
// ===== BOOKING PAGE SPECIFIC JAVASCRIPT =====
function initBookingPageFeatures() {
    console.log('Initializing Booking page features...');
    
    // ===== FORM STEP NAVIGATION =====
    const steps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-step');
    let currentStep = 0;
    
    function showStep(stepIndex) {
        // Hide all steps
        steps.forEach(step => {
            step.classList.remove('active');
        });
        
        // Show current step
        steps[stepIndex].classList.add('active');
        
        // Update progress steps
        progressSteps.forEach((step, index) => {
            if (index <= stepIndex) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });
        
        currentStep = stepIndex;
        
        // Scroll to top of form
        document.querySelector('.form-container').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
    
    // ===== FORM VALIDATION FUNCTIONS =====
    function validateStep1() {
        let isValid = true;
        
        // Clear previous errors
        clearErrors();
        
        // Validate tour type
        const tourType = document.getElementById('tourType');
        if (!tourType.value) {
            showError('tourTypeError', 'Please select a tour type');
            tourType.classList.add('error');
            isValid = false;
        }
        
        // Validate specific tour
        const specificTour = document.getElementById('specificTour');
        if (!specificTour.value) {
            showError('specificTourError', 'Please select a specific tour');
            specificTour.classList.add('error');
            isValid = false;
        }
        
        // Validate start date
        const startDate = document.getElementById('startDate');
        if (!startDate.value) {
            showError('startDateError', 'Please select a start date');
            startDate.classList.add('error');
            isValid = false;
        }
        
        // Validate end date
        const endDate = document.getElementById('endDate');
        if (!endDate.value) {
            showError('endDateError', 'Please select an end date');
            endDate.classList.add('error');
            isValid = false;
        }
        
        // Validate accommodation
        const accommodation = document.getElementById('accommodation');
        if (!accommodation.value) {
            showError('accommodationError', 'Please select accommodation type');
            accommodation.classList.add('error');
            isValid = false;
        }
        
        return isValid;
    }
    
    function validateStep2() {
        let isValid = true;
        clearErrors();
        
        // Validate full name
        const fullName = document.getElementById('fullName');
        if (!fullName.value.trim()) {
            showError('fullNameError', 'Please enter your full name');
            fullName.classList.add('error');
            isValid = false;
        }
        
        // Validate email
        const email = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value) {
            showError('emailError', 'Please enter your email address');
            email.classList.add('error');
            isValid = false;
        } else if (!emailRegex.test(email.value)) {
            showError('emailError', 'Please enter a valid email address');
            email.classList.add('error');
            isValid = false;
        }
        
        // Validate phone
        const phone = document.getElementById('phone');
        const phoneRegex = /^[\+]?[1-9][\d\s\-\(\)\.]{8,}$/;
        if (!phone.value) {
            showError('phoneError', 'Please enter your phone number');
            phone.classList.add('error');
            isValid = false;
        } else if (!phoneRegex.test(phone.value.replace(/\s/g, ''))) {
            showError('phoneError', 'Please enter a valid phone number');
            phone.classList.add('error');
            isValid = false;
        }
        
        // Validate country
        const country = document.getElementById('country');
        if (!country.value) {
            showError('countryError', 'Please select your country');
            country.classList.add('error');
            isValid = false;
        }
        
        // Validate emergency contact
        const emergencyName = document.getElementById('emergencyName');
        const emergencyPhone = document.getElementById('emergencyPhone');
        if (!emergencyName.value.trim() || !emergencyPhone.value.trim()) {
            showError('emergencyError', 'Please provide emergency contact details');
            isValid = false;
        }
        
        return isValid;
    }
    
    function validateStep3() {
        let isValid = true;
        clearErrors();
        
        // Validate terms and conditions
        const terms = document.getElementById('terms');
        if (!terms.checked) {
            showError('termsError', 'You must agree to the terms and conditions');
            isValid = false;
        }
        
        // Validate payment method details if credit card is selected
        const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked');
        if (paymentMethod && paymentMethod.value === 'credit-card') {
            const cardNumber = document.getElementById('cardNumber');
            const cardName = document.getElementById('cardName');
            const cardExpiry = document.getElementById('cardExpiry');
            const cardCVC = document.getElementById('cardCVC');
            
            // Validate card number (simplified Luhn check)
            if (!cardNumber.value.trim()) {
                showError('cardNumberError', 'Please enter card number');
                cardNumber.classList.add('error');
                isValid = false;
            } else if (!/^\d{16}$/.test(cardNumber.value.replace(/\s/g, ''))) {
                showError('cardNumberError', 'Please enter a valid 16-digit card number');
                cardNumber.classList.add('error');
                isValid = false;
            }
            
            // Validate card name
            if (!cardName.value.trim()) {
                showError('cardNameError', 'Please enter name on card');
                cardName.classList.add('error');
                isValid = false;
            }
            
            // Validate expiry date
            if (!cardExpiry.value.trim()) {
                showError('cardExpiryError', 'Please enter expiry date');
                cardExpiry.classList.add('error');
                isValid = false;
            } else if (!/^\d{2}\/\d{2}$/.test(cardExpiry.value)) {
                showError('cardExpiryError', 'Please enter valid expiry date (MM/YY)');
                cardExpiry.classList.add('error');
                isValid = false;
            }
            
            // Validate CVC
            if (!cardCVC.value.trim()) {
                showError('cardCVCError', 'Please enter CVC');
                cardCVC.classList.add('error');
                isValid = false;
            } else if (!/^\d{3,4}$/.test(cardCVC.value)) {
                showError('cardCVCError', 'Please enter valid CVC (3 or 4 digits)');
                cardCVC.classList.add('error');
                isValid = false;
            }
        }
        
        return isValid;
    }
    
    function clearErrors() {
        // Clear all error messages
        document.querySelectorAll('.form-error').forEach(error => {
            error.textContent = '';
        });
        
        // Remove error classes from inputs
        document.querySelectorAll('.form-input.error, .form-select.error').forEach(input => {
            input.classList.remove('error');
        });
    }
    
    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = message;
        }
    }
    
    // ===== DATE PICKER INITIALIZATION =====
    if (typeof flatpickr !== 'undefined') {
        const today = new Date();
        const nextYear = new Date();
        nextYear.setFullYear(today.getFullYear() + 1);
        
        flatpickr('.datepicker', {
            minDate: 'today',
            maxDate: nextYear,
            dateFormat: 'Y-m-d',
            disableMobile: true,
            onChange: function(selectedDates, dateStr, instance) {
                // Clear error when date is selected
                instance.element.classList.remove('error');
                const errorId = instance.element.id + 'Error';
                showError(errorId, '');
                
                // If this is start date, update end date min date
                if (instance.element.id === 'startDate') {
                    const endDatePicker = document.getElementById('endDate')._flatpickr;
                    if (endDatePicker) {
                        endDatePicker.set('minDate', dateStr);
                    }
                }
            }
        });
    }
    
    // ===== TOUR TYPE DEPENDENT DROPDOWN =====
    const tourTypeSelect = document.getElementById('tourType');
    const specificTourSelect = document.getElementById('specificTour');
    
    const tourOptions = {
        trekking: [
            { value: 'knuckles-trek', label: 'Knuckles Mountain Range Trek (3 days)', price: 450 },
            { value: 'horton-plains', label: 'Horton Plains & World\'s End Hike (2 days)', price: 350 },
            { value: 'ella-rock', label: 'Ella Rock & Little Adam\'s Peak (1 day)', price: 150 },
            { value: 'sinharaja', label: 'Sinharaja Rainforest Trek (2 days)', price: 300 }
        ],
        wildlife: [
            { value: 'yala-safari', label: 'Yala National Park Safari (2 days)', price: 400 },
            { value: 'wilpattu', label: 'Wilpattu Leopard Safari (2 days)', price: 420 },
            { value: 'minneriya', label: 'Minneriya Elephant Gathering (1 day)', price: 180 },
            { value: 'kumana', label: 'Kumana Bird Sanctuary (2 days)', price: 380 }
        ],
        cycling: [
            { value: 'tea-country', label: 'Tea Country Cycling Tour (3 days)', price: 500 },
            { value: 'coastal-ride', label: 'Coastal Cycling Adventure (2 days)', price: 350 },
            { value: 'cultural-ride', label: 'Cultural Village Cycling (1 day)', price: 120 }
        ],
        birdwatching: [
            { value: 'bundala', label: 'Bundala National Park Birding (2 days)', price: 320 },
            { value: 'kithulgala', label: 'Kithulgala Forest Bird Watching (1 day)', price: 140 }
        ],
        rafting: [
            { value: 'kelani-river', label: 'Kelani River White Water Rafting (1 day)', price: 100 },
            { value: 'kitulgala', label: 'Kitulgala Adventure Package (2 days)', price: 280 }
        ],
        cultural: [
            { value: 'cultural-triangle', label: 'Cultural Triangle Tour (4 days)', price: 600 },
            { value: 'ancient-cities', label: 'Ancient Cities Exploration (3 days)', price: 480 }
        ],
        beach: [
            { value: 'mirissa-beach', label: 'Mirissa Beach Getaway (3 days)', price: 550 },
            { value: 'arugam-bay', label: 'Arugam Bay Surf & Relax (4 days)', price: 650 }
        ],
        custom: [
            { value: 'custom-package', label: 'Custom Tailored Tour (Price on request)', price: 0 }
        ]
    };
    
    tourTypeSelect.addEventListener('change', function() {
        const selectedType = this.value;
        specificTourSelect.innerHTML = '<option value="">Select a specific tour</option>';
        
        if (selectedType && tourOptions[selectedType]) {
            tourOptions[selectedType].forEach(tour => {
                const option = document.createElement('option');
                option.value = tour.value;
                option.textContent = tour.label;
                option.dataset.price = tour.price;
                specificTourSelect.appendChild(option);
            });
        }
        
        // Clear error
        specificTourSelect.classList.remove('error');
        showError('specificTourError', '');
    });
    
    // ===== CALCULATE TOTAL PRICE =====
    function calculateTotal() {
        const adults = parseInt(document.getElementById('adults').value) || 0;
        const children = parseInt(document.getElementById('children').value) || 0;
        const specificTour = document.getElementById('specificTour');
        const selectedOption = specificTour.options[specificTour.selectedIndex];
        const basePrice = parseFloat(selectedOption?.dataset.price) || 0;
        
        let total = 0;
        
        if (basePrice > 0) {
            // Adults pay full price
            total += adults * basePrice;
            // Children pay 60% of adult price
            total += children * (basePrice * 0.6);
        }
        
        // Update summary
        updateBookingSummary(total, adults, children, selectedOption);
        
        return total;
    }
    
    function updateBookingSummary(total, adults, children, tourOption) {
        const summaryElement = document.getElementById('bookingSummary');
        const totalElement = document.getElementById('totalAmount');
        
        if (!summaryElement || !totalElement) return;
        
        const tourName = tourOption?.textContent || 'Not selected';
        const basePrice = parseFloat(tourOption?.dataset.price) || 0;
        
        let summaryHTML = `
            <div class="summary-item">
                <span class="summary-label">Tour:</span>
                <span class="summary-value">${tourName}</span>
            </div>
            <div class="summary-item">
                <span class="summary-label">Adults (x${adults}):</span>
                <span class="summary-value">$${(adults * basePrice).toFixed(2)}</span>
            </div>
        `;
        
        if (children > 0) {
            summaryHTML += `
                <div class="summary-item">
                    <span class="summary-label">Children (x${children}):</span>
                    <span class="summary-value">$${(children * basePrice * 0.6).toFixed(2)}</span>
                </div>
            `;
        }
        
        // Add accommodation
        const accommodation = document.getElementById('accommodation').value;
        if (accommodation) {
            const accommodationNames = {
                'eco-lodge': 'Eco Lodge',
                'homestay': 'Local Homestay',
                'boutique': 'Boutique Hotel',
                'camping': 'Eco Camping',
                'luxury': 'Luxury Eco Resort'
            };
            summaryHTML += `
                <div class="summary-item">
                    <span class="summary-label">Accommodation:</span>
                    <span class="summary-value">${accommodationNames[accommodation] || accommodation}</span>
                </div>
            `;
        }
        
        summaryElement.innerHTML = summaryHTML;
        totalElement.textContent = `$${total.toFixed(2)}`;
    }
    
    // ===== PAYMENT METHOD TOGGLE =====
    const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
    const creditCardDetails = document.getElementById('creditCardDetails');
    
    function togglePaymentDetails() {
        const selectedMethod = document.querySelector('input[name="paymentMethod"]:checked');
        if (selectedMethod && selectedMethod.value === 'credit-card') {
            creditCardDetails.style.display = 'block';
        } else {
            creditCardDetails.style.display = 'none';
        }
    }
    
    paymentMethods.forEach(method => {
        method.addEventListener('change', togglePaymentDetails);
    });
    
    // ===== FORM SUBMISSION =====
    const bookingForm = document.getElementById('bookingForm');
    
    bookingForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        if (!validateStep3()) {
            return;
        }
        
        // Show loading state
        const submitBtn = document.getElementById('submitBooking');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="spinner"></span> Processing...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(async () => {
            // Collect form data
            const formData = {
                tourType: document.getElementById('tourType').value,
                specificTour: document.getElementById('specificTour').value,
                startDate: document.getElementById('startDate').value,
                endDate: document.getElementById('endDate').value,
                adults: document.getElementById('adults').value,
                children: document.getElementById('children').value,
                accommodation: document.getElementById('accommodation').value,
                fullName: document.getElementById('fullName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                country: document.getElementById('country').value,
                paymentMethod: document.querySelector('input[name="paymentMethod"]:checked').value,
                totalAmount: calculateTotal()
            };
            
            // Show success message
            try {
                await Swal.fire({
                    title: 'Booking Successful!',
                    html: `
                        <div style="text-align: left;">
                            <p><strong>Booking Reference:</strong> ECOX-${Date.now().toString().slice(-6)}</p>
                            <p><strong>Tour:</strong> ${formData.specificTour}</p>
                            <p><strong>Dates:</strong> ${formData.startDate} to ${formData.endDate}</p>
                            <p><strong>Total Amount:</strong> $${formData.totalAmount.toFixed(2)}</p>
                        </div>
                        <p style="margin-top: 20px;">A confirmation email has been sent to ${formData.email}</p>
                    `,
                    icon: 'success',
                    confirmButtonText: 'View Booking Details',
                    confirmButtonColor: '#2ecc71',
                    showCancelButton: true,
                    cancelButtonText: 'Close'
                }).then((result) => {
                    if (result.isConfirmed) {
                        // In a real app, redirect to booking details page
                        console.log('Booking data:', formData);
                        // Reset form
                        bookingForm.reset();
                        showStep(0);
                    }
                });
            } catch (error) {
                // Fallback if SweetAlert2 is not available
                alert(`Booking Successful!\n\nReference: ECOX-${Date.now().toString().slice(-6)}\nCheck your email for confirmation.`);
                bookingForm.reset();
                showStep(0);
            }
            
            // Restore button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
    
    // ===== STEP NAVIGATION EVENT LISTENERS =====
    document.getElementById('nextToStep2').addEventListener('click', function() {
        if (validateStep1()) {
            calculateTotal(); // Update summary
            showStep(1);
        }
    });
    
    document.getElementById('nextToStep3').addEventListener('click', function() {
        if (validateStep2()) {
            showStep(2);
        }
    });
    
    document.getElementById('backToStep1').addEventListener('click', function() {
        showStep(0);
    });
    
    document.getElementById('backToStep2').addEventListener('click', function() {
        showStep(1);
    });
    
    // ===== REAL-TIME VALIDATION =====
    const realTimeValidationFields = [
        'fullName', 'email', 'phone', 'cardNumber', 'cardName', 'cardExpiry', 'cardCVC'
    ];
    
    realTimeValidationFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            field.addEventListener('input', function() {
                this.classList.remove('error');
                const errorId = this.id + 'Error';
                showError(errorId, '');
            });
        }
    });
    
    // ===== CARD NUMBER FORMATTING =====
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
            let formatted = '';
            
            for (let i = 0; i < value.length; i++) {
                if (i > 0 && i % 4 === 0) {
                    formatted += ' ';
                }
                formatted += value[i];
            }
            
            e.target.value = formatted.substring(0, 19); // Limit to 16 digits + 3 spaces
        });
    }
    
    // ===== CARD EXPIRY FORMATTING =====
    const cardExpiryInput = document.getElementById('cardExpiry');
    if (cardExpiryInput) {
        cardExpiryInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            
            e.target.value = value.substring(0, 5); // Limit to MM/YY
        });
    }
    
    // ===== INITIALIZE =====
    function initializeBookingPage() {
        // Show first step
        showStep(0);
        
        // Initialize payment method display
        togglePaymentDetails();
        
        // Set up price calculation triggers
        const priceTriggers = ['adults', 'children', 'specificTour', 'accommodation'];
        priceTriggers.forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.addEventListener('change', calculateTotal);
            }
        });
        
        // Calculate initial total
        setTimeout(calculateTotal, 500);
        
        console.log('Booking page initialized successfully');
    }
    
    // Start initialization
    initializeBookingPage();
}

// Check if we're on the booking page and initialize features
if (window.location.pathname.includes('booking.html') || 
    document.querySelector('.booking-hero')) {
    document.addEventListener('DOMContentLoaded', initBookingPageFeatures);
}
// ===== HIGHLIGHTS PAGE SPECIFIC JAVASCRIPT =====
function initHighlightsPageFeatures() {
    console.log('Initializing Highlights page features...');
    
    // ===== QUICK NAVIGATION =====
    const places = document.querySelectorAll('.place');
    const quickNavHTML = `
        <div class="quick-nav" id="quickNav">
            <div class="quick-nav-title">Jump to Place</div>
            <ul class="quick-nav-list" id="quickNavList">
                <!-- Dynamic content will be added here -->
            </ul>
        </div>
    `;
    
    // Add quick navigation to page
    document.body.insertAdjacentHTML('beforeend', quickNavHTML);
    const quickNav = document.getElementById('quickNav');
    const quickNavList = document.getElementById('quickNavList');
    
    // Populate quick navigation
    places.forEach(place => {
        const placeId = place.id;
        const placeName = place.querySelector('h2').textContent;
        
        const listItem = document.createElement('li');
        listItem.innerHTML = `<a href="#${placeId}" data-place="${placeId}">${placeName}</a>`;
        quickNavList.appendChild(listItem);
    });
    
    // Show/hide quick navigation based on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            quickNav.style.display = 'block';
        } else {
            quickNav.style.display = 'none';
        }
        
        // Update active link in quick nav
        updateActiveQuickNavLink();
    });
    
    function updateActiveQuickNavLink() {
        const scrollPosition = window.scrollY + 100;
        
        places.forEach(place => {
            const placeTop = place.offsetTop;
            const placeBottom = placeTop + place.offsetHeight;
            const placeId = place.id;
            const navLink = quickNav.querySelector(`a[href="#${placeId}"]`);
            
            if (navLink) {
                if (scrollPosition >= placeTop && scrollPosition < placeBottom) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    }
    
    // ===== SEARCH FUNCTIONALITY =====
    const searchHTML = `
        <div class="highlights-search-container">
            <i class="fas fa-search highlights-search-icon"></i>
            <input type="text" class="highlights-search" placeholder="Search highlights by name or description...">
        </div>
    `;
    
    const highlightsList = document.querySelector('.highlights-list');
    if (highlightsList) {
        highlightsList.insertAdjacentHTML('afterbegin', searchHTML);
        
        const searchInput = document.querySelector('.highlights-search');
        
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            
            places.forEach(place => {
                const placeName = place.querySelector('h2').textContent.toLowerCase();
                const placeDescription = place.querySelector('p').textContent.toLowerCase();
                
                if (placeName.includes(searchTerm) || placeDescription.includes(searchTerm) || searchTerm === '') {
                    place.classList.remove('hidden');
                    place.style.animation = 'fadeInUp 0.6s ease forwards';
                } else {
                    place.classList.add('hidden');
                }
            });
            
            // Update quick nav visibility
            updateQuickNavVisibility();
        });
    }
    
    // ===== FILTER TABS =====
    const placeCategories = {
        'sigiriya': 'Cultural',
        'dambulla': 'Cultural',
        'minneriya': 'Wildlife',
        'trincomalee': 'Beach',
        'wilpattu': 'Wildlife',
        'nuwara-eliya': 'Hill Country',
        'yala': 'Wildlife',
        'ella': 'Hill Country',
        'sinharaja': 'Nature',
        'mirissa': 'Beach',
        'jaffna': 'Cultural',
        'anuradhapura': 'Cultural'
    };
    
    // Create tabs based on unique categories
    const uniqueCategories = [...new Set(Object.values(placeCategories))];
    const tabsHTML = `
        <div class="highlights-tabs">
            <button class="highlight-tab active" data-category="all">All Places</button>
            ${uniqueCategories.map(category => `
                <button class="highlight-tab" data-category="${category.toLowerCase().replace(' ', '-')}">${category}</button>
            `).join('')}
        </div>
    `;
    
    if (highlightsList) {
        highlightsList.insertAdjacentHTML('afterbegin', tabsHTML);
        
        const tabButtons = document.querySelectorAll('.highlight-tab');
        
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                tabButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                const category = this.dataset.category;
                
                // Filter places
                places.forEach(place => {
                    const placeId = place.id;
                    const placeCategory = placeCategories[placeId];
                    const categorySlug = placeCategory ? placeCategory.toLowerCase().replace(' ', '-') : '';
                    
                    if (category === 'all' || category === categorySlug) {
                        place.classList.remove('hidden');
                        place.style.animation = 'fadeInUp 0.6s ease forwards';
                    } else {
                        place.classList.add('hidden');
                    }
                });
                
                // Update quick nav visibility
                updateQuickNavVisibility();
            });
        });
    }
    
    function updateQuickNavVisibility() {
        // Hide quick nav links for hidden places
        const navLinks = quickNav.querySelectorAll('a');
        navLinks.forEach(link => {
            const placeId = link.getAttribute('href').substring(1);
            const placeElement = document.getElementById(placeId);
            
            if (placeElement && placeElement.classList.contains('hidden')) {
                link.style.display = 'none';
            } else {
                link.style.display = 'block';
            }
        });
    }
    
    // ===== BACK TO TOP BUTTON =====
    const backToTopHTML = `<div class="back-to-top" id="backToTop"><i class="fas fa-chevron-up"></i></div>`;
    document.body.insertAdjacentHTML('beforeend', backToTopHTML);
    
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ===== SRI LANKA MAP =====
    const mapHTML = `
        <div class="map-toggle-container">
            <button class="map-toggle-btn" id="mapToggle">
                <i class="fas fa-map-marked-alt"></i>
                View on Sri Lanka Map
            </button>
        </div>
        <div class="sri-lanka-map" id="sriLankaMap">
            <div class="map-container">
                <img src="img/sri-lanka-map.png" alt="Sri Lanka Map" class="map-image">
                <!-- Map markers will be added dynamically -->
            </div>
        </div>
    `;
    
    if (highlightsList) {
        highlightsList.insertAdjacentHTML('afterbegin', mapHTML);
        
        const mapToggleBtn = document.getElementById('mapToggle');
        const sriLankaMap = document.getElementById('sriLankaMap');
        
        // Coordinates for each place on the map (approximate percentages)
        const mapCoordinates = {
            'sigiriya': { top: '40%', left: '50%' },
            'dambulla': { top: '42%', left: '48%' },
            'minneriya': { top: '38%', left: '52%' },
            'trincomalee': { top: '25%', left: '65%' },
            'wilpattu': { top: '30%', left: '40%' },
            'nuwara-eliya': { top: '55%', left: '48%' },
            'yala': { top: '70%', left: '58%' },
            'ella': { top: '58%', left: '50%' },
            'sinharaja': { top: '72%', left: '50%' },
            'mirissa': { top: '80%', left: '48%' },
            'jaffna': { top: '10%', left: '45%' },
            'anuradhapura': { top: '35%', left: '45%' }
        };
        
        mapToggleBtn.addEventListener('click', function() {
            sriLankaMap.classList.toggle('active');
            
            if (sriLankaMap.classList.contains('active')) {
                this.innerHTML = '<i class="fas fa-times"></i> Close Map';
                
                // Add markers to map
                const mapContainer = sriLankaMap.querySelector('.map-container');
                
                places.forEach(place => {
                    const placeId = place.id;
                    const placeName = place.querySelector('h2').textContent;
                    const coords = mapCoordinates[placeId];
                    
                    if (coords) {
                        const marker = document.createElement('div');
                        marker.className = 'map-marker';
                        marker.style.top = coords.top;
                        marker.style.left = coords.left;
                        marker.dataset.place = placeId;
                        
                        const tooltip = document.createElement('div');
                        tooltip.className = 'map-tooltip';
                        tooltip.textContent = placeName;
                        
                        marker.appendChild(tooltip);
                        mapContainer.appendChild(marker);
                        
                        // Add click event to marker
                        marker.addEventListener('click', function() {
                            document.getElementById(placeId).scrollIntoView({
                                behavior: 'smooth',
                                block: 'start'
                            });
                        });
                    }
                });
            } else {
                this.innerHTML = '<i class="fas fa-map-marked-alt"></i> View on Sri Lanka Map';
                
                // Remove markers
                const markers = sriLankaMap.querySelectorAll('.map-marker');
                markers.forEach(marker => marker.remove());
            }
        });
    }
    
    // ===== PLACE DETAILS EXPANSION =====
    places.forEach(place => {
        // Add details button
        const detailsBtn = document.createElement('button');
        detailsBtn.className = 'details-toggle-btn';
        detailsBtn.innerHTML = '<i class="fas fa-info-circle"></i> More Details';
        detailsBtn.style.cssText = `
            display: block;
            margin: 20px auto 0;
            padding: 10px 20px;
            background-color: var(--light-green);
            color: var(--dark-green);
            border: 2px solid var(--primary-green);
            border-radius: 20px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s;
        `;
        
        const mediaDiv = place.querySelector('.media');
        if (mediaDiv) {
            mediaDiv.insertAdjacentElement('afterend', detailsBtn);
            
            // Create details container
            const detailsContainer = document.createElement('div');
            detailsContainer.className = 'place-details';
            detailsContainer.style.display = 'none';
            
            // Add sample details (in a real app, these would come from a database)
            const placeId = place.id;
            const details = getPlaceDetails(placeId);
            
            if (details) {
                details.forEach(detail => {
                    const detailItem = document.createElement('div');
                    detailItem.className = 'detail-item';
                    detailItem.innerHTML = `
                        <div class="detail-icon">
                            <i class="${detail.icon}"></i>
                        </div>
                        <div class="detail-content">
                            <h4>${detail.title}</h4>
                            <p>${detail.value}</p>
                        </div>
                    `;
                    detailsContainer.appendChild(detailItem);
                });
                
                place.appendChild(detailsContainer);
                
                // Toggle details
                detailsBtn.addEventListener('click', function() {
                    if (detailsContainer.style.display === 'none') {
                        detailsContainer.style.display = 'grid';
                        this.innerHTML = '<i class="fas fa-times"></i> Fewer Details';
                        this.style.backgroundColor = nav('--primary-green');
                        this.style.color = 'white';
                    } else {
                        detailsContainer.style.display = 'none';
                        this.innerHTML = '<i class="fas fa-info-circle"></i> More Details';
                        this.style.backgroundColor = nav('--light-green');
                        this.style.color = nav('--dark-green');
                    }
                });
            }
        }
    });
    
    function getPlaceDetails(placeId) {
        const detailsDatabase = {
            'sigiriya': [
                { icon: 'fas fa-clock', title: 'Best Time to Visit', value: 'December to April' },
                { icon: 'fas fa-hiking', title: 'Activity Level', value: 'Moderate to Difficult' },
                { icon: 'fas fa-hourglass-half', title: 'Visit Duration', value: '3-4 hours' },
                { icon: 'fas fa-ticket-alt', title: 'Entrance Fee', value: 'USD 30' }
            ],
            'yala': [
                { icon: 'fas fa-clock', title: 'Best Time to Visit', value: 'February to July' },
                { icon: 'fas fa-binoculars', title: 'Wildlife Highlights', value: 'Leopards, Elephants, Birds' },
                { icon: 'fas fa-car', title: 'Safari Type', value: 'Jeep Safari (Half/Full day)' },
                { icon: 'fas fa-tree', title: 'Park Area', value: '979 sq km' }
            ],
            'ella': [
                { icon: 'fas fa-clock', title: 'Best Time to Visit', value: 'Year-round' },
                { icon: 'fas fa-temperature-low', title: 'Climate', value: 'Cool & Misty (15-25°C)' },
                { icon: 'fas fa-hiking', title: 'Popular Hikes', value: 'Ella Rock, Little Adam\'s Peak' },
                { icon: 'fas fa-train', title: 'Famous Train', value: 'Kandy to Ella Scenic Railway' }
            ]
            // Add details for other places...
        };
        
        return detailsDatabase[placeId] || [
            { icon: 'fas fa-clock', title: 'Best Time to Visit', value: 'December to April' },
            { icon: 'fas fa-map-marker-alt', title: 'Region', value: 'Various regions of Sri Lanka' },
            { icon: 'fas fa-star', title: 'Experience', value: 'Unique Sri Lankan destination' }
        ];
    }
    
    // ===== PRINT FUNCTIONALITY =====
    const printBtn = document.createElement('button');
    printBtn.innerHTML = '<i class="fas fa-print"></i> Print Highlights';
    printBtn.style.cssText = `
        display: block;
        margin: 40px auto;
        padding: 12px 30px;
        background-color: var(--earth-brown);
        color: white;
        border: none;
        border-radius: 30px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s;
    `;
    
    if (highlightsList) {
        highlightsList.insertAdjacentElement('beforeend', printBtn);
        
        printBtn.addEventListener('click', function() {
            window.print();
        });
        
        printBtn.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#6b3710';
            this.style.transform = 'translateY(-2px)';
        });
        
        printBtn.addEventListener('mouseleave', function() {
            this.style.backgroundColor = 'var(--earth-brown)';
            this.style.transform = 'translateY(0)';
        });
    }
    
    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href.startsWith('#') && href.length > 1) {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 100,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // ===== LAZY LOAD IMAGES =====
    const placeImages = document.querySelectorAll('.media img');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '100px 0px',
            threshold: 0.1
        });
        
        placeImages.forEach(img => {
            // Store original src in data-src
            img.dataset.src = img.src;
            // Set placeholder initially
            img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB2aWV3Qm94PSIwIDAgMTAwIDEwMCIgZmlsbD0iI2YwZjBmMCI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIvPjwvc3ZnPg==';
            imageObserver.observe(img);
        });
    }
    
    console.log('Highlights page features initialized');
}

// Check if we're on the highlights page and initialize features
if (window.location.pathname.includes('highlights.html') || 
    document.querySelector('#highlights-hero')) {
    document.addEventListener('DOMContentLoaded', initHighlightsPageFeatures);
}
// EcoXplore Adventures - Main JavaScript
document.addEventListener('DOMContentLoaded', function() {
    console.log('EcoXplore Adventures loaded successfully');

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            mainNav.classList.toggle('active');
            this.setAttribute('aria-expanded', !isExpanded);
            
            // Update menu icon
            const menuIcon = this.querySelector('.menu-icon');
            if (menuIcon) {
                menuIcon.textContent = isExpanded ? '☰' : '✕';
            }
        });

        // Close menu when clicking outside or on a link
        document.addEventListener('click', function(event) {
            if (!menuToggle.contains(event.target) && !mainNav.contains(event.target)) {
                mainNav.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                const menuIcon = menuToggle.querySelector('.menu-icon');
                if (menuIcon) menuIcon.textContent = '☰';
            }
        });

        // Close menu when clicking on a nav link
        const navLinks = mainNav.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                const menuIcon = menuToggle.querySelector('.menu-icon');
                if (menuIcon) menuIcon.textContent = '☰';
            });
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#' || href === '#!') return;

            // Check if it's an internal anchor link
            if (href.startsWith('#') && document.querySelector(href)) {
                e.preventDefault();
                const target = document.querySelector(href);
                const headerHeight = document.querySelector('.site-header').offsetHeight;
                
                window.scrollTo({
                    top: target.offsetTop - headerHeight - 20,
                    behavior: 'smooth'
                });

                // Update URL hash without scrolling
                history.pushState(null, null, href);
            }
        });
    });

    // Details Toggle Functionality
    const detailsBtns = document.querySelectorAll('.details-btn');
    
    detailsBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target') || this.getAttribute('aria-controls');
            const detailsContainer = document.getElementById(targetId);
            
            if (detailsContainer) {
                const isHidden = detailsContainer.style.display === 'none' || 
                                detailsContainer.classList.contains('hidden');
                
                if (isHidden) {
                    // Show details
                    detailsContainer.style.display = 'grid';
                    detailsContainer.classList.remove('hidden');
                    detailsContainer.classList.add('visible');
                    this.innerHTML = '<i class="fas fa-times"></i> Fewer Details';
                    this.classList.add('active');
                    this.setAttribute('aria-expanded', 'true');
                } else {
                    // Hide details
                    detailsContainer.style.display = 'none';
                    detailsContainer.classList.add('hidden');
                    detailsContainer.classList.remove('visible');
                    this.innerHTML = '<i class="fas fa-info-circle"></i> More Details';
                    this.classList.remove('active');
                    this.setAttribute('aria-expanded', 'false');
                }
            }
        });
    });

    // Image lazy loading with Intersection Observer
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    
                    // Load image from data-src if available
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                    }
                    
                    // Load srcset if available
                    if (img.dataset.srcset) {
                        img.srcset = img.dataset.srcset;
                    }
                    
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px',
            threshold: 0.1
        });

        // Observe all images
        document.querySelectorAll('img[data-src], img[data-srcset]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Back to Top Button
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '↑';
    backToTop.className = 'back-to-top';
    backToTop.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(backToTop);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.style.display = 'block';
        } else {
            backToTop.style.display = 'none';
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Highlight current page in navigation
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const linkHref = link.getAttribute('href');
        
        // Remove .html extension for comparison
        const cleanLinkHref = linkHref.replace('.html', '');
        const cleanCurrentPage = currentPage.replace('.html', '');
        
        if (linkHref === currentPage || 
            (currentPage === '' && linkHref === 'index.html') ||
            cleanLinkHref === cleanCurrentPage) {
            link.classList.add('active');
        }
    });

    // Add current year to footer if element exists
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Form validation (if forms exist on page)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#e74c3c';
                    
                    // Add error message if not exists
                    if (!field.nextElementSibling || !field.nextElementSibling.classList.contains('error-message')) {
                        const errorMsg = document.createElement('span');
                        errorMsg.className = 'error-message';
                        errorMsg.textContent = 'This field is required';
                        errorMsg.style.color = '#e74c3c';
                        errorMsg.style.fontSize = '0.9rem';
                        errorMsg.style.marginTop = '5px';
                        errorMsg.style.display = 'block';
                        field.parentNode.insertBefore(errorMsg, field.nextSibling);
                    }
                } else {
                    field.style.borderColor = '';
                    
                    // Remove error message if exists
                    const errorMsg = field.nextElementSibling;
                    if (errorMsg && errorMsg.classList.contains('error-message')) {
                        errorMsg.remove();
                    }
                }
            });
            
            if (!isValid) {
                e.preventDefault();
                // Focus on first invalid field
                const firstInvalid = form.querySelector('[required]:invalid');
                if (firstInvalid) firstInvalid.focus();
            }
        });
    });

    // Add loading state to buttons with loading class
    document.querySelectorAll('.btn-loading').forEach(button => {
        button.addEventListener('click', function() {
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
            this.disabled = true;
            
            // Restore after 3 seconds (for demo)
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
            }, 3000);
        });
    });

    // Initialize tooltips if any
    const tooltips = document.querySelectorAll('[title]');
    tooltips.forEach(element => {
        element.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.title;
            tooltip.style.position = 'absolute';
            tooltip.style.background = 'rgba(0,0,0,0.8)';
            tooltip.style.color = 'white';
            tooltip.style.padding = '5px 10px';
            tooltip.style.borderRadius = '4px';
            tooltip.style.fontSize = '0.9rem';
            tooltip.style.zIndex = '1000';
            
            const rect = this.getBoundingClientRect();
            tooltip.style.top = (rect.top - 35) + 'px';
            tooltip.style.left = (rect.left + rect.width/2) + 'px';
            tooltip.style.transform = 'translateX(-50%)';
            
            document.body.appendChild(tooltip);
            
            this._tooltip = tooltip;
        });
        
        element.addEventListener('mouseleave', function() {
            if (this._tooltip) {
                this._tooltip.remove();
                this._tooltip = null;
            }
        });
    });
});

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Close menu on Escape key
    if (e.key === 'Escape') {
        const menuToggle = document.getElementById('menuToggle');
        const mainNav = document.getElementById('main-nav');
        
        if (mainNav && mainNav.classList.contains('active')) {
            mainNav.classList.remove('active');
            if (menuToggle) {
                menuToggle.setAttribute('aria-expanded', 'false');
                const menuIcon = menuToggle.querySelector('.menu-icon');
                if (menuIcon) menuIcon.textContent = '☰';
            }
        }
    }
    
    // Navigate through details buttons with Tab
    if (e.key === 'Enter' || e.key === ' ') {
        const activeElement = document.activeElement;
        if (activeElement.classList.contains('details-btn')) {
            e.preventDefault();
            activeElement.click();
        }
    }
});
// Cycling Page Specific JavaScript
function initCyclingPage() {
    console.log('Cycling page initialized');
    
    // Add difficulty levels to tour packages
    addDifficultyLevels();
    
    // Initialize tour package interactions
    initTourPackageInteractions();
    
    // Add scroll animations for tour packages
    addScrollAnimations();
    
    // Initialize booking modal if exists
    initBookingModal();
    
    // Add cycling route visualization
    initRouteVisualization();
}

function addDifficultyLevels() {
    const tourPackages = document.querySelectorAll('.tour-package');
    
    // Difficulty mapping based on tour duration
    const difficultyMap = {
        '2-Day': 'Easy',
        '3-Day': 'Moderate',
        '4-Day': 'Moderate',
        '5-Day': 'Challenging',
        '6-Day': 'Challenging',
        '7-Day': 'Challenging'
    };
    
    tourPackages.forEach(package => {
        const title = package.querySelector('p:first-of-type');
        if (title) {
            const text = title.textContent;
            
            // Extract duration from title
            for (const [duration, level] of Object.entries(difficultyMap)) {
                if (text.includes(duration)) {
                    const difficultyDiv = document.createElement('div');
                    difficultyDiv.className = `difficulty-level difficulty-${level.toLowerCase()}`;
                    difficultyDiv.innerHTML = `
                        <i class="fas fa-${level === 'Easy' ? 'leaf' : level === 'Moderate' ? 'mountain' : 'fire'}"></i>
                        ${level} Difficulty
                    `;
                    
                    // Insert after the title
                    title.insertAdjacentElement('afterend', difficultyDiv);
                    break;
                }
            }
        }
    });
}

function initTourPackageInteractions() {
    const tourPackages = document.querySelectorAll('.tour-package');
    
    tourPackages.forEach(pkg => {
        // Add click to expand functionality
        pkg.addEventListener('click', function(e) {
            if (!e.target.closest('.details-btn') && !e.target.closest('a')) {
                this.classList.toggle('expanded');
                
                if (this.classList.contains('expanded')) {
                    this.style.maxHeight = 'none';
                    this.querySelector('.expand-icon').innerHTML = '<i class="fas fa-chevron-up"></i>';
                } else {
                    this.style.maxHeight = '300px';
                    this.querySelector('.expand-icon').innerHTML = '<i class="fas fa-chevron-down"></i>';
                }
            }
        });
        
        // Add keyboard support
        pkg.setAttribute('tabindex', '0');
        pkg.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
    
    // Add expand icons to tour packages
    tourPackages.forEach(pkg => {
        const expandIcon = document.createElement('div');
        expandIcon.className = 'expand-icon';
        expandIcon.innerHTML = '<i class="fas fa-chevron-down"></i>';
        expandIcon.style.cssText = `
            position: absolute;
            bottom: 10px;
            right: 20px;
            color: var(--primary-green);
            font-size: 1.2rem;
            cursor: pointer;
            transition: transform 0.3s;
        `;
        pkg.style.position = 'relative';
        pkg.style.maxHeight = '300px';
        pkg.style.overflow = 'hidden';
        pkg.appendChild(expandIcon);
    });
}

function addScrollAnimations() {
    // Check if Intersection Observer is supported
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '50px'
        });
        
        // Observe tour packages
        document.querySelectorAll('.tour-package').forEach(pkg => {
            observer.observe(pkg);
        });
        
        // Observe hero section
        const hero = document.querySelector('.cycling-hero');
        if (hero) observer.observe(hero);
    }
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        .tour-package {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .tour-package.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .cycling-hero {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.8s ease, transform 0.8s ease;
        }
        
        .cycling-hero.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
}

function initBookingModal() {
    // Check if booking modal exists on this page
    const bookingModal = document.getElementById('booking-modal');
    if (!bookingModal) return;
    
    const modalTriggers = document.querySelectorAll('[data-modal="booking"]');
    const closeModal = bookingModal.querySelector('.modal-close');
    
    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', function(e) {
            e.preventDefault();
            bookingModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    });
    
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            bookingModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            bookingModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

function initRouteVisualization() {
    // Add simple route visualization
    const routeMaps = document.querySelectorAll('.route-map');
    
    routeMaps.forEach((map, index) => {
        // Add route name based on index
        const routes = [
            'Sigiriya Heritage Route',
            'Knuckles Mountain Trail',
            'Southern Coastal Path',
            'Cultural Triangle Circuit',
            'Highland Tea Route',
            'Northern Heritage Trail'
        ];
        
        if (routes[index]) {
            const routeName = document.createElement('div');
            routeName.textContent = routes[index];
            routeName.style.cssText = `
                position: relative;
                z-index: 2;
                background: rgba(0,0,0,0.6);
                padding: 10px 20px;
                border-radius: 5px;
                backdrop-filter: blur(5px);
            `;
            map.appendChild(routeName);
        }
        
        // Add click to view details
        map.addEventListener('click', function() {
            alert(`Viewing details for ${routes[index] || 'this cycling route'}. In a real implementation, this would open an interactive map.`);
        });
        
        // Keyboard support
        map.setAttribute('tabindex', '0');
        map.setAttribute('role', 'button');
        map.setAttribute('aria-label', `View ${routes[index] || 'cycling route'} details`);
        map.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
}

// Add cycling-specific event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the cycling page
    if (document.querySelector('.cycling-hero')) {
        initCyclingPage();
    }
    
    // Add distance calculator for cycling tours
    const distanceCalculator = document.createElement('div');
    distanceCalculator.className = 'distance-calculator';
    distanceCalculator.innerHTML = `
        <div class="calculator-container">
            <h4><i class="fas fa-calculator"></i> Distance Calculator</h4>
            <p>Estimate your cycling distance:</p>
            <select id="tour-select">
                <option value="">Select a Tour</option>
                <option value="40">2-Day Sigiriya (40km)</option>
                <option value="75">3-Day Kandy to Knuckles (75km)</option>
                <option value="120">4-Day Galle to Tangalle (120km)</option>
                <option value="150">5-Day Cultural Triangle (150km)</option>
                <option value="200">6-Day Kandy to Ella (200km)</option>
                <option value="250">7-Day Northern Heritage (250km)</option>
            </select>
            <div class="result" id="distance-result"></div>
        </div>
    `;
    
    // Add styles for calculator
    const calculatorStyle = document.createElement('style');
    calculatorStyle.textContent = `
        .distance-calculator {
            background: var(--light-green);
            padding: 20px;
            border-radius: 10px;
            margin: 30px auto;
            max-width: 400px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.05);
        }
        
        .calculator-container h4 {
            color: var(--dark-green);
            margin-bottom: 15px;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        #tour-select {
            width: 100%;
            padding: 10px;
            border: 2px solid var(--primary-green);
            border-radius: 5px;
            font-size: 1rem;
            margin: 10px 0;
            background: white;
        }
        
        #distance-result {
            margin-top: 15px;
            padding: 10px;
            background: var(--white);
            border-radius: 5px;
            font-weight: 600;
            color: var(--primary-green);
            text-align: center;
        }
    `;
    
    // Insert calculator after the tours section if it exists
    const toursSection = document.getElementById('cycling-tours');
    if (toursSection) {
        toursSection.insertAdjacentElement('afterend', distanceCalculator);
        document.head.appendChild(calculatorStyle);
        
        // Add calculator functionality
        const tourSelect = document.getElementById('tour-select');
        const distanceResult = document.getElementById('distance-result');
        
        if (tourSelect && distanceResult) {
            tourSelect.addEventListener('change', function() {
                const distance = parseInt(this.value);
                if (distance) {
                    const days = Math.ceil(distance / 40); // Average 40km per day
                    distanceResult.innerHTML = `
                        <p>Total Distance: <strong>${distance}km</strong></p>
                        <p>Estimated Days: <strong>${days} days</strong></p>
                        <p>Daily Average: <strong>${Math.round(distance/days)}km/day</strong></p>
                    `;
                } else {
                    distanceResult.innerHTML = 'Please select a tour';
                }
            });
        }
    }
});

// Add cycling-specific keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Only on cycling page
    if (!document.querySelector('.cycling-hero')) return;
    
    // 'C' key to scroll to calculator
    if (e.key === 'c' && !e.ctrlKey && !e.altKey) {
        const calculator = document.querySelector('.distance-calculator');
        if (calculator) {
            e.preventDefault();
            calculator.scrollIntoView({ behavior: 'smooth' });
            calculator.style.animation = 'highlight 2s';
            
            // Add highlight animation
            const highlightStyle = document.createElement('style');
            highlightStyle.textContent = `
                @keyframes highlight {
                    0% { box-shadow: 0 0 0 0 rgba(46, 139, 87, 0.7); }
                    70% { box-shadow: 0 0 0 20px rgba(46, 139, 87, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(46, 139, 87, 0); }
                }
            `;
            document.head.appendChild(highlightStyle);
            
            setTimeout(() => {
                calculator.style.animation = '';
                highlightStyle.remove();
            }, 2000);
        }
    }
    
    // 'T' key to toggle all tour packages
    if (e.key === 't' && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        const tourPackages = document.querySelectorAll('.tour-package');
        const allExpanded = Array.from(tourPackages).every(pkg => pkg.classList.contains('expanded'));
        
        tourPackages.forEach(pkg => {
            if (allExpanded) {
                pkg.classList.remove('expanded');
                pkg.style.maxHeight = '300px';
                pkg.querySelector('.expand-icon').innerHTML = '<i class="fas fa-chevron-down"></i>';
            } else {
                pkg.classList.add('expanded');
                pkg.style.maxHeight = 'none';
                pkg.querySelector('.expand-icon').innerHTML = '<i class="fas fa-chevron-up"></i>';
            }
        });
    }
});
// Popular Tours Pages Specific JavaScript
function initPopularTours() {
    console.log('Popular tours page initialized');
    
    // Check which tour page we're on
    const isTour1 = document.querySelector('.popular-tours1-hero');
    const isTour2 = document.querySelector('.popular-tours2-hero');
    const isTour3 = document.querySelector('.popular-tours3-hero');
    
    // Initialize page-specific features
    initImageModal();
    initDayNavigation();
    initReadingProgress();
    initTourHighlights();
    initPriceCalculator();
    initBookingEnhancements();
    
    // Add tour-specific content
    if (isTour1) initTour1Features();
    if (isTour2) initTour2Features();
    if (isTour3) initTour3Features();
}

function initImageModal() {
    // Create modal element
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <span class="modal-close">&times;</span>
        <img src="" alt="Enlarged view">
    `;
    document.body.appendChild(modal);
    
    const modalImg = modal.querySelector('img');
    const closeBtn = modal.querySelector('.modal-close');
    
    // Add click event to all tour images
    document.querySelectorAll('#itineraries img').forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', function() {
            modal.style.display = 'flex';
            modalImg.src = this.src;
            modalImg.alt = this.alt;
            document.body.style.overflow = 'hidden';
        });
        
        // Add keyboard support
        img.setAttribute('tabindex', '0');
        img.setAttribute('role', 'button');
        img.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
    
    // Close modal events
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Close with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

function initDayNavigation() {
    const article = document.querySelector('#itineraries-1-week, #itineraries-2-week, #itineraries-3-week');
    if (!article) return;
    
    const dayHeadings = article.querySelectorAll('h3');
    if (dayHeadings.length === 0) return;
    
    // Create navigation
    const nav = document.createElement('div');
    nav.className = 'day-navigation';
    nav.innerHTML = `
        <h4 style="margin-bottom: 10px; color: var(--dark-green); text-align: center;">
            <i class="fas fa-calendar-alt"></i> Jump to Day
        </h4>
        <ul class="day-nav-list"></ul>
    `;
    
    const navList = nav.querySelector('.day-nav-list');
    
    dayHeadings.forEach((heading, index) => {
        const dayText = heading.textContent.replace('DAY ', '').split(' - ')[0];
        const listItem = document.createElement('li');
        listItem.className = 'day-nav-item';
        
        const link = document.createElement('a');
        link.href = `#${heading.id || `day-${index + 1}`}`;
        link.textContent = dayText;
        link.setAttribute('data-day', index + 1);
        
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const target = document.getElementById(targetId) || heading;
            
            window.scrollTo({
                top: target.offsetTop - 100,
                behavior: 'smooth'
            });
            
            // Update active state
            navList.querySelectorAll('a').forEach(a => a.classList.remove('active'));
            this.classList.add('active');
        });
        
        listItem.appendChild(link);
        navList.appendChild(listItem);
    });
    
    // Insert navigation after the itinerary section
    const itinerariesSection = document.getElementById('itineraries');
    if (itinerariesSection) {
        const firstArticle = itinerariesSection.querySelector('article');
        if (firstArticle) {
            firstArticle.insertBefore(nav, firstArticle.firstChild);
        }
    }
    
    // Update active link on scroll
    window.addEventListener('scroll', updateActiveDay);
}

function updateActiveDay() {
    const article = document.querySelector('#itineraries-1-week, #itineraries-2-week, #itineraries-3-week');
    if (!article) return;
    
    const dayHeadings = article.querySelectorAll('h3');
    const navLinks = document.querySelectorAll('.day-nav-item a');
    
    let currentDay = 1;
    
    dayHeadings.forEach((heading, index) => {
        const rect = heading.getBoundingClientRect();
        if (rect.top <= 150) {
            currentDay = index + 1;
        }
    });
    
    navLinks.forEach(link => {
        const day = parseInt(link.getAttribute('data-day'));
        link.classList.toggle('active', day === currentDay);
    });
}

function initReadingProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress';
    progressBar.innerHTML = '<div class="reading-progress-bar"></div>';
    document.body.appendChild(progressBar);
    
    const bar = progressBar.querySelector('.reading-progress-bar');
    
    window.addEventListener('scroll', () => {
        const article = document.querySelector('#itineraries-1-week, #itineraries-2-week, #itineraries-3-week');
        if (!article) return;
        
        const articleTop = article.offsetTop;
        const articleHeight = article.offsetHeight;
        const windowHeight = window.innerHeight;
        const scrollTop = window.scrollY;
        
        if (scrollTop < articleTop) {
            bar.style.width = '0%';
        } else if (scrollTop > articleTop + articleHeight - windowHeight) {
            bar.style.width = '100%';
        } else {
            const progress = ((scrollTop - articleTop) / (articleHeight - windowHeight)) * 100;
            bar.style.width = `${progress}%`;
        }
    });
}

function initTourHighlights() {
    const article = document.querySelector('#itineraries-1-week, #itineraries-2-week, #itineraries-3-week');
    if (!article) return;
    
    // Add duration badge
    const duration = article.id.includes('1-week') ? '7 Days' : 
                    article.id.includes('2-week') ? '14 Days' : '21 Days';
    
    const durationBadge = document.createElement('div');
    durationBadge.className = 'duration-badge';
    durationBadge.innerHTML = `<i class="fas fa-clock"></i> ${duration} Tour`;
    article.insertBefore(durationBadge, article.firstChild);
    
    // Add highlight boxes for key points
    const paragraphs = article.querySelectorAll('p');
    const highlights = [
        'UNESCO World Heritage Site',
        'Wildlife Safari Included',
        'Local Guide Experience',
        'Cultural Immersion',
        'Scenic Train Ride',
        'Beach Relaxation'
    ];
    
    if (highlights.length > 0) {
        const highlightBox = document.createElement('div');
        highlightBox.className = 'highlight-box';
        
        const highlightHTML = `
            <h4><i class="fas fa-star"></i> Tour Highlights</h4>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; margin-top: 15px;">
                ${highlights.map(hl => `
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <i class="fas fa-check" style="color: var(--primary-green);"></i>
                        <span>${hl}</span>
                    </div>
                `).join('')}
            </div>
        `;
        
        highlightBox.innerHTML = highlightHTML;
        article.insertBefore(highlightBox, paragraphs[0] || durationBadge.nextSibling);
    }
}

function initPriceCalculator() {
    const priceElement = document.querySelector('#itineraries p:nth-of-type(3)');
    if (!priceElement) return;
    
    const priceText = priceElement.textContent;
    const priceMatch = priceText.match(/USD (\d+(?:,\d+)?)/);
    if (!priceMatch) return;
    
    const basePrice = parseFloat(priceMatch[1].replace(',', ''));
    
    // Create price breakdown
    const priceBreakdown = document.createElement('div');
    priceBreakdown.className = 'price-breakdown';
    
    priceBreakdown.innerHTML = `
        <h4><i class="fas fa-calculator"></i> Price Breakdown</h4>
        <div class="price-item">
            <span>Base Price per Person</span>
            <span>USD ${basePrice.toLocaleString()}</span>
        </div>
        <div class="price-item">
            <span>Single Supplement</span>
            <span>USD ${(basePrice * 0.3).toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
        </div>
        <div class="price-item">
            <span>Group Discount (4+ people)</span>
            <span>-15%</span>
        </div>
        <div class="price-item">
            <span>Estimated Total (2 people)</span>
            <span>USD ${(basePrice * 2).toLocaleString()}</span>
        </div>
    `;
    
    priceElement.insertAdjacentElement('afterend', priceBreakdown);
    
    // Add calculator
    const calculator = document.createElement('div');
    calculator.className = 'price-calculator';
    calculator.innerHTML = `
        <div style="background: var(--light-green); padding: 20px; border-radius: 10px; margin-top: 20px;">
            <h5 style="color: var(--dark-green); margin-bottom: 15px;">
                <i class="fas fa-users"></i> Calculate Your Price
            </h5>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 15px;">
                <div>
                    <label style="display: block; margin-bottom: 5px; color: var(--text-light);">Number of People</label>
                    <input type="range" id="people-count" min="1" max="10" value="2" style="width: 100%;">
                    <div id="people-display" style="text-align: center; font-weight: bold; color: var(--primary-green); margin-top: 5px;">2 people</div>
                </div>
                <div>
                    <label style="display: block; margin-bottom: 5px; color: var(--text-light);">Room Type</label>
                    <select id="room-type" style="width: 100%; padding: 8px; border: 2px solid var(--primary-green); border-radius: 5px;">
                        <option value="shared">Shared Twin Room</option>
                        <option value="single">Single Room</option>
                    </select>
                </div>
            </div>
            <div id="calculated-price" style="background: white; padding: 15px; border-radius: 8px; font-size: 1.3rem; font-weight: bold; text-align: center; color: var(--primary-green);">
                Total: USD ${(basePrice * 2).toLocaleString()}
            </div>
        </div>
    `;
    
    priceBreakdown.insertAdjacentElement('afterend', calculator);
    
    // Calculator functionality
    const peopleSlider = document.getElementById('people-count');
    const peopleDisplay = document.getElementById('people-display');
    const roomType = document.getElementById('room-type');
    const calculatedPrice = document.getElementById('calculated-price');
    
    function updatePrice() {
        const people = parseInt(peopleSlider.value);
        const isSingle = roomType.value === 'single';
        let total = basePrice * people;
        
        if (isSingle) {
            total += basePrice * 0.3 * people;
        }
        
        if (people >= 4) {
            total *= 0.85; // 15% discount
        }
        
        peopleDisplay.textContent = `${people} ${people === 1 ? 'person' : 'people'}`;
        calculatedPrice.innerHTML = `Total: USD <strong>${total.toLocaleString(undefined, {maximumFractionDigits: 0})}</strong>`;
        
        if (people >= 4) {
            calculatedPrice.innerHTML += '<br><small style="color: #27ae60; font-size: 0.9rem;">(15% group discount applied)</small>';
        }
    }
    
    peopleSlider.addEventListener('input', updatePrice);
    roomType.addEventListener('change', updatePrice);
}

function initBookingEnhancements() {
    const bookingButton = document.querySelector('.button[href="booking.html"]');
    if (!bookingButton) return;
    
    // Enhance booking button
    bookingButton.classList.add('enhanced-booking');
    bookingButton.style.cssText = `
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 15px 35px;
        font-size: 1.2rem;
        background: linear-gradient(135deg, var(--primary-green), #27ae60);
        border: none;
        border-radius: 30px;
        color: white;
        font-weight: 700;
        text-decoration: none;
        box-shadow: 0 6px 20px rgba(46, 139, 87, 0.4);
        transition: all 0.3s;
        position: relative;
        overflow: hidden;
    `;
    
    // Add hover effect
    bookingButton.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
        this.style.boxShadow = '0 10px 25px rgba(46, 139, 87, 0.6)';
    });
    
    bookingButton.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 6px 20px rgba(46, 139, 87, 0.4)';
    });
    
    // Add booking modal trigger
    bookingButton.addEventListener('click', function(e) {
        // In a real implementation, this would open a booking form
        // For now, just enhance the experience
        e.preventDefault();
        
        const tourTitle = document.querySelector('.popular-tours1-hero h1, .popular-tours2-hero h1, .popular-tours3-hero h1').textContent;
        const priceElement = document.querySelector('#itineraries p:nth-of-type(3)');
        const price = priceElement ? priceElement.textContent : '';
        
        alert(`Booking inquiry for:\n\n${tourTitle}\n${price}\n\nYou will be redirected to the booking form.`);
        
        // Simulate redirect after alert
        setTimeout(() => {
            window.location.href = 'booking.html';
        }, 100);
    });
}

function initTour1Features() {
    // 1-week tour specific features
    const article = document.getElementById('itineraries-1-week');
    if (!article) return;
    
    addIncludedFeatures(article, [
        'Accommodation (6 nights)',
        'All Transportation',
        'English-speaking Guide',
        'Yala National Park Safari',
        'Train Ticket (Kandy to Nuwara Eliya)',
        'All Entrance Fees',
        'Daily Breakfast',
        '24/7 Support'
    ]);
}

function initTour2Features() {
    // 2-week tour specific features
    const article = document.getElementById('itineraries-2-week');
    if (!article) return;
    
    addIncludedFeatures(article, [
        'Accommodation (13 nights)',
        'Private Transportation',
        'Expert Local Guide',
        'All National Park Safaris',
        'Scenic Train Rides',
        'All Cultural Site Entrances',
        'Daily Breakfast & 5 Dinners',
        'Special Cultural Experiences',
        'Beach Activities',
        '24/7 Support'
    ]);
}

function initTour3Features() {
    // 3-week tour specific features
    const article = document.getElementById('itineraries-3-week');
    if (!article) return;
    
    addIncludedFeatures(article, [
        'Accommodation (20 nights)',
        'Luxury Private Transportation',
        'Dedicated Tour Guide & Driver',
        'All Safari Experiences',
        'All Train & Boat Transfers',
        'Comprehensive Cultural Tour',
        'Daily Breakfast & Selected Meals',
        'Unique Local Experiences',
        'Beach & Water Activities',
        '24/7 Premium Support',
        'Travel Insurance',
        'Airport Transfers'
    ]);
}

function addIncludedFeatures(article, features) {
    const featuresDiv = document.createElement('div');
    featuresDiv.className = 'included-features';
    
    const featureIcons = {
        'Accommodation': 'fas fa-bed',
        'Transportation': 'fas fa-bus',
        'Guide': 'fas fa-user-tie',
        'Safari': 'fas fa-binoculars',
        'Train': 'fas fa-train',
        'Entrance': 'fas fa-ticket-alt',
        'Breakfast': 'fas fa-utensils',
        'Support': 'fas fa-headset',
        'Dinner': 'fas fa-dinner',
        'Cultural': 'fas fa-landmark',
        'Beach': 'fas fa-umbrella-beach',
        'Water': 'fas fa-swimmer',
        'Premium': 'fas fa-crown',
        'Insurance': 'fas fa-shield-alt',
        'Airport': 'fas fa-plane'
    };
    
    featuresDiv.innerHTML = `
        <h4 style="grid-column: 1/-1; color: var(--dark-green); text-align: center; margin-bottom: 20px;">
            <i class="fas fa-check-circle"></i> What's Included
        </h4>
        ${features.map(feature => {
            const icon = Object.entries(featureIcons).find(([key]) => 
                feature.toLowerCase().includes(key.toLowerCase())
            )?.[1] || 'fas fa-check';
            
            return `
                <div class="feature-card">
                    <i class="${icon}"></i>
                    <h4>${feature}</h4>
                </div>
            `;
        }).join('')}
    `;
    
    // Insert after the first paragraph or duration badge
    const firstElement = article.querySelector('.duration-badge') || article.firstChild;
    if (firstElement) {
        firstElement.insertAdjacentElement('afterend', featuresDiv);
    }
}

// Initialize popular tours when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.popular-tours1-hero, .popular-tours2-hero, .popular-tours3-hero')) {
        initPopularTours();
    }
});

// Add keyboard shortcuts for tour pages
document.addEventListener('keydown', function(e) {
    if (!document.querySelector('.popular-tours1-hero, .popular-tours2-hero, .popular-tours3-hero')) return;
    
    // 'B' to scroll to booking button
    if (e.key === 'b' && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        const bookingButton = document.querySelector('.button[href="booking.html"]');
        if (bookingButton) {
            bookingButton.scrollIntoView({ behavior: 'smooth' });
            bookingButton.style.animation = 'pulse 1s';
            setTimeout(() => {
                bookingButton.style.animation = '';
            }, 1000);
        }
    }
    
    // 'P' to open price calculator
    if (e.key === 'p' && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        const calculator = document.querySelector('.price-calculator');
        if (calculator) {
            calculator.scrollIntoView({ behavior: 'smooth' });
        }
    }
    
    // 'I' to view included features
    if (e.key === 'i' && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        const features = document.querySelector('.included-features');
        if (features) {
            features.scrollIntoView({ behavior: 'smooth' });
        }
    }
});
/* ===== TOUR PAGES FUNCTIONALITY ===== */

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all tour page features
    initTourPages();
});

// Initialize Tour Pages Features
function initTourPages() {
    // River Rafting Page Features
    if (document.querySelector('#river-rafting-tours')) {
        initRiverRaftingPage();
    }
    
    // Trekking Page Features
    if (document.querySelector('#trekking-tours')) {
        initTrekkingPage();
    }
    
    // Wildlife Safari Page Features
    if (document.querySelector('#wildlife-tours')) {
        initWildlifePage();
    }
    
    // Add smooth scrolling for all anchor links
    initSmoothScrolling();
    
    // Add back to top button
    initBackToTop();
}

// River Rafting Page Initialization
function initRiverRaftingPage() {
    console.log('Initializing River Rafting Page...');
    
    // Add rafting difficulty indicators
    const raftingTours = document.querySelectorAll('#river-rafting-tours p:nth-of-type(odd)');
    raftingTours.forEach((tour, index) => {
        // Add difficulty level based on tour index
        const difficultyLevels = ['Beginner', 'Intermediate', 'Advanced', 'Beginner-Intermediate'];
        const levelClass = ['level-beginner', 'level-intermediate', 'level-advanced', 'level-beginner'];
        
        if (index < difficultyLevels.length) {
            const levelSpan = document.createElement('span');
            levelSpan.className = `rafting-level ${levelClass[index]}`;
            levelSpan.innerHTML = `<i class="fas fa-water"></i> ${difficultyLevels[index]} Level`;
            tour.appendChild(levelSpan);
        }
        
        // Add booking button to each tour
        const bookBtn = document.createElement('button');
        bookBtn.className = 'btn-book-rafting';
        bookBtn.innerHTML = '<i class="fas fa-calendar-plus"></i> Book This Tour';
        bookBtn.addEventListener('click', function() {
            const tourName = tour.textContent.split('–')[0].trim();
            window.location.href = `booking.html?tour=${encodeURIComponent(tourName)}`;
        });
        
        // Insert button after tour description
        const nextPara = tour.nextElementSibling;
        if (nextPara && nextPara.tagName === 'P') {
            nextPara.insertAdjacentElement('afterend', bookBtn);
        }
    });
    
    // Add rafting safety tips
    addRaftingSafetyTips();
}

// Add Rafting Safety Tips
function addRaftingSafetyTips() {
    const safetySection = document.createElement('div');
    safetySection.className = 'rafting-safety';
    safetySection.innerHTML = `
        <h3><i class="fas fa-shield-alt"></i> Rafting Safety Guidelines</h3>
        <div class="safety-tips">
            <div class="tip"><i class="fas fa-life-ring"></i> Always wear provided safety gear</div>
            <div class="tip"><i class="fas fa-swimming-pool"></i> Basic swimming skills recommended</div>
            <div class="tip"><i class="fas fa-umbrella-beach"></i> Follow guide instructions at all times</div>
            <div class="tip"><i class="fas fa-sun"></i> Apply waterproof sunscreen</div>
            <div class="tip"><i class="fas fa-user-md"></i> Inform guides of medical conditions</div>
        </div>
    `;
    
    const toursSection = document.querySelector('#river-rafting-tours');
    if (toursSection) {
        toursSection.appendChild(safetySection);
    }
}

// Trekking Page Initialization
function initTrekkingPage() {
    console.log('Initializing Trekking Page...');
    
    // Wrap each trekking tour in a container
    const trekkingTours = document.querySelectorAll('#trekking-tours p:nth-of-type(odd)');
    trekkingTours.forEach((tour, index) => {
        // Create tour package container
        const packageContainer = document.createElement('div');
        packageContainer.className = 'trekking-package';
        
        // Get the description paragraph (next sibling)
        const description = tour.nextElementSibling;
        
        // Assemble package content
        packageContainer.innerHTML = `
            <p>${tour.innerHTML}</p>
            ${description ? `<p>${description.innerHTML}</p>` : ''}
            <div class="trekking-details">
                <span class="trekking-difficulty"><i class="fas fa-mountain"></i> Moderate Difficulty</span>
                <span class="trekking-duration"><i class="far fa-clock"></i> ${index + 2} Days</span>
            </div>
            <button class="btn-trekking-details"><i class="fas fa-info-circle"></i> View Full Details</button>
        `;
        
        // Replace original elements with container
        tour.parentNode.insertBefore(packageContainer, tour);
        tour.remove();
        if (description) description.remove();
        
        // Add click event to details button
        const detailsBtn = packageContainer.querySelector('.btn-trekking-details');
        if (detailsBtn) {
            detailsBtn.addEventListener('click', function() {
                const tourName = packageContainer.querySelector('p:first-child').textContent;
                alert(`Full details for: ${tourName}\n\nThis includes:\n• Detailed daily itinerary\n• Accommodation details\n• What's included\n• Packing list\n• Price breakdown\n\nPlease contact us for complete information.`);
            });
        }
    });
    
    // Add trekking statistics
    addTrekkingStatistics();
}

// Add Trekking Statistics
function addTrekkingStatistics() {
    const statsSection = document.createElement('div');
    statsSection.className = 'trekking-stats';
    statsSection.innerHTML = `
        <div class="stat-item">
            <div class="stat-value">300+</div>
            <div class="stat-label">Kilometers Trails</div>
        </div>
        <div class="stat-item">
            <div class="stat-value">50+</div>
            <div class="stat-label">Expert Guides</div>
        </div>
        <div class="stat-item">
            <div class="stat-value">15+</div>
            <div class="stat-label">Years Experience</div>
        </div>
        <div class="stat-item">
            <div class="stat-value">98%</div>
            <div class="stat-label">Client Satisfaction</div>
        </div>
    `;
    
    const toursSection = document.querySelector('#trekking-tours');
    if (toursSection) {
        toursSection.insertAdjacentElement('afterbegin', statsSection);
    }
}

// Wildlife Safari Page Initialization
function initWildlifePage() {
    console.log('Initializing Wildlife Safari Page...');
    
    // Add animal icons to tour packages
    const animalMap = {
        'leopard': '🦁',
        'elephant': '🐘',
        'bird': '🦜',
        'whale': '🐋',
        'bear': '🐻'
    };
    
    const wildlifeTours = document.querySelectorAll('#wildlife-tours p:nth-of-type(odd)');
    wildlifeTours.forEach((tour, index) => {
        // Create wildlife package container
        const packageContainer = document.createElement('div');
        packageContainer.className = 'wildlife-package';
        
        // Get the description paragraph
        const description = tour.nextElementSibling;
        
        // Extract animals from tour text
        const tourText = tour.textContent.toLowerCase();
        const animals = [];
        
        Object.keys(animalMap).forEach(animal => {
            if (tourText.includes(animal)) {
                animals.push(animal);
            }
        });
        
        // Add default animals if none found
        if (animals.length === 0) {
            animals.push('elephant', 'bird', 'leopard');
        }
        
        // Create animal tags
        const animalTags = animals.map(animal => `
            <span class="animal-tag">
                ${animalMap[animal] || '🐾'} ${animal.charAt(0).toUpperCase() + animal.slice(1)}
            </span>
        `).join('');
        
        // Assemble package content
        packageContainer.innerHTML = `
            <p>${tour.innerHTML}</p>
            ${description ? `<p>${description.innerHTML}</p>` : ''}
            <div class="wildlife-animals">${animalTags}</div>
            <span class="safari-type"><i class="fas fa-binoculars"></i> Guided Safari Tour</span>
            <button class="btn-wildlife-inquiry"><i class="fas fa-question-circle"></i> Inquire About This Tour</button>
        `;
        
        // Replace original elements with container
        tour.parentNode.insertBefore(packageContainer, tour);
        tour.remove();
        if (description) description.remove();
        
        // Add click event to inquiry button
        const inquiryBtn = packageContainer.querySelector('.btn-wildlife-inquiry');
        if (inquiryBtn) {
            inquiryBtn.addEventListener('click', function() {
                const tourName = packageContainer.querySelector('p:first-child').textContent;
                const subject = encodeURIComponent(`Inquiry: ${tourName}`);
                window.location.href = `contact.html?subject=${subject}`;
            });
        }
    });
    
    // Add wildlife season info
    addWildlifeSeasonInfo();
}

// Add Wildlife Season Information
function addWildlifeSeasonInfo() {
    const seasonInfo = document.createElement('div');
    seasonInfo.className = 'wildlife-season';
    seasonInfo.innerHTML = `
        <h3><i class="fas fa-calendar-alt"></i> Best Wildlife Viewing Seasons</h3>
        <div class="season-grid">
            <div class="season-item">
                <h4><i class="fas fa-sun"></i> Dry Season (Jan-Apr)</h4>
                <p>Best for elephant sightings at waterholes</p>
            </div>
            <div class="season-item">
                <h4><i class="fas fa-cloud-sun"></i> Inter-monsoon (May-Sep)</h4>
                <p>Excellent for bird watching and leopard spotting</p>
            </div>
            <div class="season-item">
                <h4><i class="fas fa-umbrella"></i> Wet Season (Oct-Dec)</h4>
                <p>Lush greenery and fewer crowds</p>
            </div>
        </div>
    `;
    
    const toursSection = document.querySelector('#wildlife-tours');
    if (toursSection) {
        toursSection.appendChild(seasonInfo);
    }
}

// Initialize Smooth Scrolling
function initSmoothScrolling() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Initialize Back to Top Button
function initBackToTop() {
    // Create back to top button
    const backToTopBtn = document.createElement('button');
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(backToTopBtn);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    // Scroll to top when clicked
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Add CSS for dynamic elements
function addDynamicStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .rafting-safety {
            background: linear-gradient(135deg, #e1f5fe, #b3e5fc);
            padding: 25px;
            border-radius: 15px;
            margin: 40px 0;
            border: 2px solid #4fc3f7;
        }
        
        .rafting-safety h3 {
            color: #006064;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .safety-tips {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
        }
        
        .safety-tips .tip {
            background: white;
            padding: 15px;
            border-radius: 8px;
            display: flex;
            align-items: center;
            gap: 10px;
            font-weight: 600;
            color: #37474f;
        }
        
        .btn-book-rafting, .btn-trekking-details, .btn-wildlife-inquiry {
            background: var(--primary-green);
            color: white;
            border: none;
            padding: 12px 25px;
            border-radius: 25px;
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 10px;
            margin: 20px auto;
            transition: all 0.3s;
        }
        
        .btn-book-rafting:hover, .btn-trekking-details:hover, .btn-wildlife-inquiry:hover {
            background: var(--dark-green);
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(46, 204, 113, 0.3);
        }
        
        .trekking-details {
            display: flex;
            gap: 15px;
            margin: 20px 0;
            flex-wrap: wrap;
        }
        
        .trekking-duration {
            background: #e3f2fd;
            color: #1565c0;
            padding: 8px 15px;
            border-radius: 20px;
            font-size: 0.9rem;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 5px;
        }
        
        .wildlife-season {
            background: #fffde7;
            padding: 30px;
            border-radius: 15px;
            margin: 40px 0;
            border: 2px solid #ffecb3;
        }
        
        .wildlife-season h3 {
            color: #5d4037;
            margin-bottom: 25px;
        }
        
        .season-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
        }
        
        .season-item {
            background: white;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
        }
        
        .season-item h4 {
            color: #388e3c;
            margin-bottom: 10px;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .season-item p {
            color: #6d4c41;
            margin: 0;
            font-size: 0.9rem;
        }
        
        .back-to-top {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: var(--primary-green);
            color: white;
            border: none;
            border-radius: 50%;
            font-size: 1.5rem;
            cursor: pointer;
            z-index: 1000;
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.3s;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }
        
        .back-to-top.visible {
            opacity: 1;
            transform: translateY(0);
        }
        
        .back-to-top:hover {
            background: var(--dark-green);
            transform: translateY(-5px);
        }
    `;
    document.head.appendChild(style);
}

// Call dynamic styles function
addDynamicStyles();
