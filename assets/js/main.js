// Modern JavaScript for BP Koirala Memorial Cancer Hospital Website

(function() {
    'use strict';

    // Initialize everything when DOM is loaded
    document.addEventListener('DOMContentLoaded', function() {
        initializeNavigation();
        initializeScrollAnimations();
        initializeCounters();
        initializeBackToTop();
        initializeCarousel();
        initializeForms();
        initializeQRScanner();
        initializeMobileOptimizations();
    });

    // Navigation functionality
    function initializeNavigation() {
        const navbar = document.getElementById('mainNav');
        const navbarToggler = document.querySelector('.navbar-toggler');
        const navbarCollapse = document.querySelector('.navbar-collapse');
        
        // Navbar scroll effect
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.backdropFilter = 'blur(15px)';
            } else {
                navbar.classList.remove('scrolled');
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.backdropFilter = 'blur(10px)';
            }
        });

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                
                if (target) {
                    const navbarHeight = navbar.offsetHeight;
                    const targetPosition = target.offsetTop - navbarHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Close mobile menu if open
                    if (navbarCollapse.classList.contains('show')) {
                        navbarToggler.click();
                    }
                }
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navbar.contains(e.target) && navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        });
    }

    // Scroll animations with AOS
    function initializeScrollAnimations() {
        // Initialize AOS (Animate On Scroll)
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 800,
                easing: 'ease-in-out',
                once: true,
                offset: 50,
                delay: 100
            });
        }

        // Custom scroll animations for performance-critical elements
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        document.querySelectorAll('.service-card, .doctor-card, .news-card, .feature-item').forEach(el => {
            observer.observe(el);
        });
    }

    // Animated counters
    function initializeCounters() {
        const counters = document.querySelectorAll('.counter');
        const counterObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                    animateCounter(entry.target);
                    entry.target.classList.add('animated');
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });

        function animateCounter(element) {
            const target = parseInt(element.getAttribute('data-count'));
            const increment = target / 50;
            let current = 0;

            const timer = setInterval(function() {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                
                if (target >= 1000) {
                    element.textContent = (Math.floor(current / 100) / 10).toFixed(1) + 'K';
                } else {
                    element.textContent = Math.floor(current);
                }
            }, 30);
        }
    }

    // Back to top button
    function initializeBackToTop() {
        const backToTopButton = document.getElementById('backToTop');
        
        if (backToTopButton) {
            window.addEventListener('scroll', function() {
                if (window.scrollY > 500) {
                    backToTopButton.classList.add('show');
                } else {
                    backToTopButton.classList.remove('show');
                }
            });

            backToTopButton.addEventListener('click', function() {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    }

    // Carousel enhancements
    function initializeCarousel() {
        const carousel = document.querySelector('#heroCarousel');
        if (carousel) {
            // Auto-play carousel
            const carouselInstance = new bootstrap.Carousel(carousel, {
                interval: 5000,
                ride: 'carousel',
                pause: 'hover'
            });

            // Pause on focus for accessibility
            carousel.addEventListener('focusin', () => carouselInstance.pause());
            carousel.addEventListener('focusout', () => carouselInstance.cycle());

            // Touch/swipe support for mobile
            let startX = 0;
            let endX = 0;

            carousel.addEventListener('touchstart', function(e) {
                startX = e.changedTouches[0].screenX;
            });

            carousel.addEventListener('touchend', function(e) {
                endX = e.changedTouches[0].screenX;
                handleSwipe();
            });

            function handleSwipe() {
                const swipeThreshold = 50;
                const diff = startX - endX;

                if (Math.abs(diff) > swipeThreshold) {
                    if (diff > 0) {
                        carouselInstance.next();
                    } else {
                        carouselInstance.prev();
                    }
                }
            }
        }
    }

    // Form enhancements
    function initializeForms() {
        // Contact form
        const contactForm = document.querySelector('.contact-form form');
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Show loading state
                const submitButton = this.querySelector('button[type="submit"]');
                const originalText = submitButton.textContent;
                submitButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
                submitButton.disabled = true;

                // Simulate form submission (replace with actual form handling)
                setTimeout(() => {
                    showNotification('Thank you! Your message has been sent successfully.', 'success');
                    contactForm.reset();
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                }, 2000);
            });
        }

        // Appointment modal form
        const appointmentForm = document.querySelector('#appointmentModal form');
        if (appointmentForm) {
            appointmentForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const submitButton = this.querySelector('.modal-footer .btn-primary');
                const originalText = submitButton.textContent;
                submitButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Booking...';
                submitButton.disabled = true;

                // Simulate appointment booking
                setTimeout(() => {
                    showNotification('Appointment booked successfully! We will contact you soon.', 'success');
                    bootstrap.Modal.getInstance(document.getElementById('appointmentModal')).hide();
                    appointmentForm.reset();
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                }, 2000);
            });
        }

        // Form validation enhancements
        document.querySelectorAll('input, select, textarea').forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });

            input.addEventListener('input', function() {
                if (this.classList.contains('is-invalid')) {
                    validateField(this);
                }
            });
        });

        function validateField(field) {
            const value = field.value.trim();
            let isValid = true;
            let errorMessage = '';

            // Required field validation
            if (field.hasAttribute('required') && !value) {
                isValid = false;
                errorMessage = 'This field is required.';
            }
            // Email validation
            else if (field.type === 'email' && value && !isValidEmail(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address.';
            }
            // Phone validation
            else if (field.type === 'tel' && value && !isValidPhone(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number.';
            }

            // Update field appearance
            if (isValid) {
                field.classList.remove('is-invalid');
                field.classList.add('is-valid');
            } else {
                field.classList.remove('is-valid');
                field.classList.add('is-invalid');
            }

            // Show/hide error message
            let errorDiv = field.parentNode.querySelector('.invalid-feedback');
            if (!errorDiv && !isValid) {
                errorDiv = document.createElement('div');
                errorDiv.className = 'invalid-feedback';
                field.parentNode.appendChild(errorDiv);
            }
            
            if (errorDiv) {
                errorDiv.textContent = errorMessage;
                errorDiv.style.display = isValid ? 'none' : 'block';
            }
        }

        function isValidEmail(email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        }

        function isValidPhone(phone) {
            return /^[\d\s\-\+\(\)]+$/.test(phone) && phone.replace(/\D/g, '').length >= 7;
        }
    }

    // Mobile optimizations
    function initializeMobileOptimizations() {
        // Optimize touch interactions
        document.querySelectorAll('.btn, .card, .nav-link').forEach(element => {
            element.addEventListener('touchstart', function() {
                this.classList.add('touch-active');
            });

            element.addEventListener('touchend', function() {
                setTimeout(() => {
                    this.classList.remove('touch-active');
                }, 150);
            });
        });

        // Optimize images for mobile
        if (window.innerWidth < 768) {
            document.querySelectorAll('img[data-mobile-src]').forEach(img => {
                img.src = img.getAttribute('data-mobile-src');
            });
        }

        // Handle orientation change
        window.addEventListener('orientationchange', function() {
            setTimeout(() => {
                if (typeof AOS !== 'undefined') {
                    AOS.refresh();
                }
            }, 300);
        });
    }

    // Notification system
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        document.querySelectorAll('.notification-toast').forEach(toast => {
            toast.remove();
        });

        // Create notification
        const notification = document.createElement('div');
        notification.className = `notification-toast alert alert-${type === 'success' ? 'success' : 'info'} alert-dismissible fade show`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
            min-width: 300px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.15);
            border: none;
            border-radius: 12px;
        `;

        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'} me-2"></i>
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;

        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.classList.remove('show');
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.remove();
                    }
                }, 150);
            }
        }, 5000);
    }

    // Performance optimizations
    function optimizePerformance() {
        // Lazy load images
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.classList.remove('lazy');
                            observer.unobserve(img);
                        }
                    }
                });
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }

        // Preload critical resources
        const criticalResources = [
            'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap'
        ];

        criticalResources.forEach(resource => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.href = resource;
            link.as = 'style';
            document.head.appendChild(link);
        });
    }

    // Initialize performance optimizations
    optimizePerformance();

    // Service Worker for offline functionality (if supported)
    if ('serviceWorker' in navigator && 'online' in navigator) {
        window.addEventListener('load', () => {
            // Register service worker for caching (implementation would go here)
            console.log('Service Worker support detected');
        });

        // Handle online/offline status
        window.addEventListener('online', () => {
            showNotification('Connection restored', 'success');
        });

        window.addEventListener('offline', () => {
            showNotification('You are currently offline', 'warning');
        });
    }

    // Error handling
    window.addEventListener('error', function(e) {
        console.error('Global error:', e.error);
        // Could send error reports to monitoring service
    });

    // Accessibility enhancements
    function enhanceAccessibility() {
        // Skip to main content link
        const skipLink = document.createElement('a');
        skipLink.href = '#main';
        skipLink.textContent = 'Skip to main content';
        skipLink.className = 'sr-only sr-only-focusable btn btn-primary';
        skipLink.style.cssText = `
            position: absolute;
            top: 10px;
            left: 10px;
            z-index: 9999;
            padding: 8px 16px;
            border-radius: 4px;
        `;
        document.body.insertBefore(skipLink, document.body.firstChild);

        // Enhanced focus management
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-navigation');
            }
        });

        document.addEventListener('mousedown', function() {
            document.body.classList.remove('keyboard-navigation');
        });

        // ARIA live regions for dynamic content
        const liveRegion = document.createElement('div');
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.setAttribute('aria-atomic', 'true');
        liveRegion.className = 'sr-only';
        liveRegion.id = 'live-region';
        document.body.appendChild(liveRegion);
    }

    // Initialize accessibility enhancements
    enhanceAccessibility();

    // Analytics and tracking (placeholder for Google Analytics or similar)
    function initializeAnalytics() {
        // Track page views, clicks, form submissions, etc.
        document.addEventListener('click', function(e) {
            const element = e.target.closest('a, button');
            if (element) {
                // Analytics tracking code would go here
                console.log('Tracked interaction:', element.textContent || element.getAttribute('aria-label'));
            }
        });
    }

    // Initialize analytics
    initializeAnalytics();

    // QR Code Scanner functionality
    function initializeQRScanner() {
        const startScanBtn = document.getElementById('start-scan');
        const stopScanBtn = document.getElementById('stop-scan');
        const qrReader = document.getElementById('qr-reader');
        const qrResults = document.getElementById('qr-reader-results');
        const fileInput = document.getElementById('qr-input-file');
        const patientLoginForm = document.querySelector('.patient-login-form');
        
        let html5QrCode = null;
        let isScanning = false;
        
        // Initialize QR scanner placeholder
        if (qrReader && !qrReader.querySelector('.camera-permission')) {
            qrReader.innerHTML = `
                <div class="camera-permission">
                    <i class="fas fa-camera"></i>
                    <p>Click "Start Camera Scan" to begin scanning QR codes</p>
                    <small class="text-muted">Camera access will be requested</small>
                </div>
            `;
        }
        
        // Start camera scan
        if (startScanBtn) {
            startScanBtn.addEventListener('click', function() {
                startQRScanning();
            });
        }
        
        // Stop camera scan
        if (stopScanBtn) {
            stopScanBtn.addEventListener('click', function() {
                stopQRScanning();
            });
        }
        
        // File upload scan
        if (fileInput) {
            fileInput.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (file) {
                    scanQRFromFile(file);
                }
            });
        }
        
        // Patient login form
        if (patientLoginForm) {
            patientLoginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                handlePatientLogin(this);
            });
        }
        
        function startQRScanning() {
            if (typeof Html5Qrcode === 'undefined') {
                showScannerStatus('QR Scanner library not loaded. Please refresh the page.', 'error');
                return;
            }
            
            if (isScanning) {
                showScannerStatus('Scanner is already running', 'info');
                return;
            }
            
            // Show loading
            qrReader.innerHTML = `
                <div class="camera-permission">
                    <div class="loading-spinner"></div>
                    <p class="mt-3">Starting camera...</p>
                    <small class="text-muted">Please allow camera access</small>
                </div>
            `;
            
            html5QrCode = new Html5Qrcode("qr-reader");
            
            const config = {
                fps: 10,
                qrbox: { width: 250, height: 250 },
                aspectRatio: 1.0
            };
            
            html5QrCode.start(
                { facingMode: "environment" }, // Use back camera
                config,
                onScanSuccess,
                onScanFailure
            ).then(() => {
                isScanning = true;
                qrReader.classList.add('scanning');
                startScanBtn.style.display = 'none';
                stopScanBtn.style.display = 'inline-block';
                showScannerStatus('Camera started. Point your camera at a QR code.', 'info');
            }).catch(err => {
                console.error('QR Scanner start error:', err);
                showScannerStatus('Failed to start camera. Please check permissions.', 'error');
                qrReader.innerHTML = `
                    <div class="camera-permission">
                        <i class="fas fa-exclamation-triangle text-danger"></i>
                        <p class="text-danger mt-2">Camera access denied or not available</p>
                        <small class="text-muted">Please enable camera permissions or try uploading an image</small>
                    </div>
                `;
            });
        }
        
        function stopQRScanning() {
            if (html5QrCode && isScanning) {
                html5QrCode.stop().then(() => {
                    html5QrCode.clear();
                    isScanning = false;
                    qrReader.classList.remove('scanning');
                    startScanBtn.style.display = 'inline-block';
                    stopScanBtn.style.display = 'none';
                    
                    qrReader.innerHTML = `
                        <div class="camera-permission">
                            <i class="fas fa-camera"></i>
                            <p>Camera stopped. Click "Start Camera Scan" to scan again.</p>
                        </div>
                    `;
                    
                    clearScannerStatus();
                }).catch(err => {
                    console.error('Error stopping scanner:', err);
                });
            }
        }
        
        function onScanSuccess(decodedText, decodedResult) {
            console.log('QR Code scanned:', decodedText);
            
            // Stop scanning after successful scan
            stopQRScanning();
            
            // Process the scanned QR code
            processQRCode(decodedText);
        }
        
        function onScanFailure(error) {
            // Silent fail - this happens frequently during scanning
        }
        
        function scanQRFromFile(file) {
            if (typeof Html5Qrcode === 'undefined') {
                showScannerStatus('QR Scanner library not loaded. Please refresh the page.', 'error');
                return;
            }
            
            showScannerStatus('Processing image...', 'info');
            
            Html5Qrcode.scanFile(file, true)
                .then(decodedText => {
                    console.log('QR Code from file:', decodedText);
                    processQRCode(decodedText);
                })
                .catch(err => {
                    console.error('File scan error:', err);
                    showScannerStatus('No QR code found in the uploaded image.', 'error');
                });
        }
        
        function processQRCode(qrData) {
            try {
                // Try to parse as JSON first
                let reportData;
                try {
                    reportData = JSON.parse(qrData);
                } catch {
                    // If not JSON, treat as simple patient ID or URL
                    reportData = { id: qrData, type: 'simple' };
                }
                
                showScannerStatus('QR Code scanned successfully!', 'success');
                
                // Simulate report access
                setTimeout(() => {
                    showReportAccessModal(reportData);
                }, 1000);
                
            } catch (error) {
                console.error('Error processing QR code:', error);
                showScannerStatus('Error processing QR code data.', 'error');
            }
        }
        
        function handlePatientLogin(form) {
            const formData = new FormData(form);
            const patientId = form.querySelector('input[type="text"]').value;
            const dob = form.querySelector('input[type="date"]').value;
            const phone = form.querySelector('input[type="tel"]').value;
            
            // Show loading
            const submitButton = form.querySelector('button[type="submit"]');
            const originalText = submitButton.innerHTML;
            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Authenticating...';
            submitButton.disabled = true;
            
            // Simulate authentication
            setTimeout(() => {
                const reportData = {
                    patientId: patientId,
                    patientName: 'Demo Patient',
                    dob: dob,
                    phone: phone,
                    type: 'login'
                };
                
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
                
                showReportAccessModal(reportData);
                form.reset();
            }, 2000);
        }
        
        function showScannerStatus(message, type) {
            let statusDiv = document.querySelector('.scanner-status');
            
            if (!statusDiv) {
                statusDiv = document.createElement('div');
                statusDiv.className = 'scanner-status';
                qrResults.appendChild(statusDiv);
            }
            
            statusDiv.className = `scanner-status ${type}`;
            statusDiv.innerHTML = `<i class="fas fa-${getStatusIcon(type)} me-2"></i>${message}`;
            statusDiv.style.display = 'block';
        }
        
        function clearScannerStatus() {
            const statusDiv = document.querySelector('.scanner-status');
            if (statusDiv) {
                statusDiv.style.display = 'none';
            }
        }
        
        function getStatusIcon(type) {
            switch(type) {
                case 'success': return 'check-circle';
                case 'error': return 'exclamation-circle';
                case 'info': return 'info-circle';
                default: return 'info-circle';
            }
        }
        
        function showReportAccessModal(reportData) {
            // Create modal if it doesn't exist
            let modal = document.getElementById('reportAccessModal');
            if (!modal) {
                modal = createReportModal();
                document.body.appendChild(modal);
            }
            
            // Populate modal with report data
            populateReportModal(modal, reportData);
            
            // Show modal
            const bsModal = new bootstrap.Modal(modal);
            bsModal.show();
        }
        
        function createReportModal() {
            const modal = document.createElement('div');
            modal.className = 'modal fade report-modal';
            modal.id = 'reportAccessModal';
            modal.tabIndex = -1;
            
            modal.innerHTML = `
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title"><i class="fas fa-file-medical me-2"></i>Medical Reports</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <div id="report-content">
                                <!-- Report content will be populated here -->
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" class="btn btn-primary" id="download-report">
                                <i class="fas fa-download me-2"></i>Download Report
                            </button>
                        </div>
                    </div>
                </div>
            `;
            
            return modal;
        }
        
        function populateReportModal(modal, reportData) {
            const reportContent = modal.querySelector('#report-content');
            
            if (reportData.type === 'login') {
                // Show patient dashboard
                reportContent.innerHTML = `
                    <div class="patient-dashboard">
                        <div class="patient-header mb-4">
                            <h4>Welcome, ${reportData.patientName}</h4>
                            <p class="text-muted">Patient ID: ${reportData.patientId}</p>
                        </div>
                        
                        <div class="row g-3">
                            <div class="col-md-6">
                                <div class="report-preview">
                                    <h6><i class="fas fa-vial me-2"></i>Latest Lab Results</h6>
                                    <p class="text-muted mb-2">Blood Test - Complete Blood Count</p>
                                    <span class="badge bg-success">Normal</span>
                                    <small class="d-block mt-2 text-muted">Date: ${new Date().toLocaleDateString()}</small>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="report-preview">
                                    <h6><i class="fas fa-x-ray me-2"></i>Imaging Results</h6>
                                    <p class="text-muted mb-2">Chest X-Ray</p>
                                    <span class="badge bg-info">Reviewed</span>
                                    <small class="d-block mt-2 text-muted">Date: ${new Date(Date.now() - 86400000).toLocaleDateString()}</small>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="report-preview">
                                    <h6><i class="fas fa-calendar-check me-2"></i>Next Appointment</h6>
                                    <p class="text-muted mb-2">Dr. Bijay Raj Neupane</p>
                                    <span class="badge bg-warning">Scheduled</span>
                                    <small class="d-block mt-2 text-muted">Date: ${new Date(Date.now() + 7 * 86400000).toLocaleDateString()}</small>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="report-preview">
                                    <h6><i class="fas fa-pills me-2"></i>Current Medications</h6>
                                    <p class="text-muted mb-2">3 active prescriptions</p>
                                    <span class="badge bg-primary">Active</span>
                                    <small class="d-block mt-2 text-muted">Last updated: ${new Date().toLocaleDateString()}</small>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            } else {
                // Show specific report from QR code
                reportContent.innerHTML = `
                    <div class="report-details">
                        <div class="alert alert-success">
                            <i class="fas fa-check-circle me-2"></i>
                            Report accessed successfully via QR code
                        </div>
                        
                        <div class="report-preview">
                            <h6><i class="fas fa-file-medical me-2"></i>Medical Report</h6>
                            <p class="text-muted mb-2">Report ID: ${reportData.id || 'DEMO001'}</p>
                            <p class="text-muted mb-2">Type: Pathology Report</p>
                            <span class="badge bg-success">Complete</span>
                            <hr>
                            <p><strong>Patient:</strong> Demo Patient</p>
                            <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
                            <p><strong>Doctor:</strong> Dr. Bijay Raj Neupane</p>
                            <p><strong>Status:</strong> Report Ready</p>
                            
                            <div class="mt-3">
                                <small class="text-muted">
                                    This is a demo report. In a real system, this would show actual medical data.
                                </small>
                            </div>
                        </div>
                    </div>
                `;
            }
            
            // Add download functionality
            const downloadBtn = modal.querySelector('#download-report');
            if (downloadBtn) {
                downloadBtn.addEventListener('click', function() {
                    showNotification('Report download started. (Demo mode)', 'success');
                });
            }
        }
        
        // Cleanup on page unload
        window.addEventListener('beforeunload', function() {
            if (html5QrCode && isScanning) {
                html5QrCode.stop();
            }
        });
    }

})();
