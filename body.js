// front.js - Valentine's Day Website Animations
// ============= MAIN ANIMATIONS =============
console.log('💝 Valentine Animations Loading...');

// Wait for page to load
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ DOM Ready! Initializing animations...');
    
    // ========== 1. FIX NAVIGATION FIRST ==========
    fixNavigation();
    
    // ========== 2. ENHANCE PHOTO CONTAINER ==========
    enhancePhotoContainer();
    
    // ========== 3. ENHANCE GALLERY PHOTOS ==========
    enhanceGallery();
    
    // ========== 4. ADD TEXT ANIMATIONS ==========
    addTextAnimations();
    
    // ========== 5. ADD INTERACTIVE EFFECTS ==========
    addInteractiveEffects();
    
    // ========== 6. ADD BACKGROUND EFFECTS ==========
    enhanceBackground();
    
    console.log('🎉 All animations loaded successfully!');
});

// ========== FUNCTIONS ==========

function fixNavigation() {
    console.log('Setting up navigation...');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    if (navLinks.length === 0) {
        console.warn('⚠️ No navigation links found!');
        return;
    }
    
    console.log('Found ' + navLinks.length + ' navigation links');
    
    // Add click events
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            console.log('Clicked: ' + this.textContent + ' -> ' + targetId);
            
            if (targetId && targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    // Remove active class from all
                    navLinks.forEach(l => {
                        l.classList.remove('active');
                        l.style.backgroundColor = '';
                    });
                    
                    // Add active to clicked
                    this.classList.add('active');
                    this.style.backgroundColor = '#ff4d94';
                    
                    // Smooth scroll
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Click animation
                    this.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 200);
                    
                    // Create heart effect
                    createHeartEffect(this);
                }
            }
        });
        
        // Hover effects
        link.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateY(-3px)';
                this.style.backgroundColor = 'rgba(255, 77, 148, 0.2)';
            }
        });
        
        link.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = '';
                this.style.backgroundColor = '';
            }
        });
    });
    
    // Update active nav on scroll
    window.addEventListener('scroll', updateActiveNav);
}

function updateActiveNav() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    const scrollPosition = window.scrollY + 100;
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            navLinks.forEach(link => {
                const href = link.getAttribute('href').substring(1);
                if (href === sectionId) {
                    link.classList.add('active');
                    link.style.backgroundColor = '#ff4d94';
                } else {
                    link.classList.remove('active');
                    if (!link.matches(':hover')) {
                        link.style.backgroundColor = '';
                    }
                }
            });
        }
    });
}

function enhancePhotoContainer() {
    const photoContainer = document.querySelector('.photo-container');
    if (!photoContainer) return;
    
    console.log('Enhancing photo container...');
    
    // Click effect
    photoContainer.addEventListener('click', function() {
        console.log('📸 Photo clicked!');
        
        // Scale animation
        this.style.transform = 'scale(0.95)';
        this.style.boxShadow = '0 0 40px rgba(255, 77, 148, 0.8)';
        
        setTimeout(() => {
            this.style.transform = '';
            this.style.boxShadow = '';
        }, 300);
        
        // Create heart burst
        createHeartBurst(this, 8);
    });
    
    // Hover effect
    photoContainer.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });
    
    photoContainer.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
}

function enhanceGallery() {
    const galleryItems = document.querySelectorAll('.photo-item');
    if (galleryItems.length === 0) return;
    
    console.log('Enhancing ' + galleryItems.length + ' gallery items...');
    
    galleryItems.forEach((item, index) => {
        // Add fade-in animation
        setTimeout(() => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px) scale(0.9)';
            item.style.transition = 'all 0.6s ease';
            
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0) scale(1)';
            }, 100);
        }, index * 200);
        
        // Hover effect
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) translateY(-5px)';
            this.style.boxShadow = '0 15px 30px rgba(255, 77, 148, 0.3)';
            
            // Show caption
            const caption = this.querySelector('.photo-caption');
            if (caption) {
                caption.style.opacity = '1';
                caption.style.transform = 'translateY(0)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
            
            // Hide caption
            const caption = this.querySelector('.photo-caption');
            if (caption) {
                caption.style.opacity = '0';
                caption.style.transform = 'translateY(10px)';
            }
        });
        
        // Click effect
        item.addEventListener('click', function(e) {
            e.stopPropagation();
            
            // Pulse animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            
            // Create hearts
            createHeartBurst(this, 4);
        });
        
        // Initialize caption styles
        const caption = item.querySelector('.photo-caption');
        if (caption) {
            caption.style.opacity = '0';
            caption.style.transform = 'translateY(10px)';
            caption.style.transition = 'all 0.3s ease';
        }
    });
}

function addTextAnimations() {
    // Make greeting interactive
    const greeting = document.querySelector('.greeting');
    if (greeting) {
        greeting.style.cursor = 'pointer';
        greeting.addEventListener('click', function() {
            this.style.animation = 'botngig 0.5s ease';
            setTimeout(() => {
                this.style.animation = 'botngig 2s infinite alternate ease-in-out';
            }, 500);
            createHeartBurst(this, 6);
        });
    }
    
    // Make names interactive
    const names = document.querySelectorAll('.name');
    names.forEach(name => {
        name.style.cursor = 'pointer';
        name.addEventListener('click', function() {
            this.style.animation = 'nameGlow 0.5s ease';
            setTimeout(() => {
                this.style.animation = 'nameGlow 2s infinite alternate';
            }, 500);
            createHeartBurst(this, 4);
        });
    });
    
    // Animate message paragraphs
    const paragraphs = document.querySelectorAll('.message p');
    paragraphs.forEach((p, index) => {
        setTimeout(() => {
            p.style.opacity = '0';
            p.style.transform = 'translateY(20px)';
            p.style.transition = 'all 0.8s ease';
            
            setTimeout(() => {
                p.style.opacity = '1';
                p.style.transform = 'translateY(0)';
            }, 100);
        }, index * 300);
    });
}

function addInteractiveEffects() {
    // Message box click effect
    const messageBox = document.querySelector('.message');
    if (messageBox) {
        messageBox.style.cursor = 'pointer';
        messageBox.addEventListener('click', function() {
            // Pulse effect
            this.style.transform = 'scale(0.98)';
            this.style.boxShadow = '0 0 40px rgba(255, 77, 148, 0.5)';
            
            setTimeout(() => {
                this.style.transform = '';
                this.style.boxShadow = '';
            }, 300);
            
            // Create sparkles
            createSparkleEffect(this);
        });
    }
    
    // Signature click effect
    const signature = document.querySelector('.signature');
    if (signature) {
        signature.style.cursor = 'pointer';
        signature.addEventListener('click', function() {
            this.style.color = '#ff0066';
            setTimeout(() => {
                this.style.color = '';
            }, 1000);
            createHeartBurst(this, 3);
        });
    }
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Spacebar = hearts
        if (e.code === 'Space' && !e.target.matches('input, textarea')) {
            e.preventDefault();
            createHeartBurst({
                getBoundingClientRect: () => ({
                    left: Math.random() * window.innerWidth,
                    top: Math.random() * window.innerHeight,
                    width: 0, 
                    height: 0
                })
            }, 5);
        }
    });
}

function enhanceBackground() {
    // Optimize existing stars
    const starsContainer = document.getElementById('stars');
    if (starsContainer) {
        const stars = starsContainer.querySelectorAll('.star');
        if (stars.length > 100) {
            for (let i = 100; i < stars.length; i++) {
                if (stars[i].parentNode) {
                    stars[i].parentNode.removeChild(stars[i]);
                }
            }
        }
    }
    
    // Add more floating hearts occasionally
    setInterval(() => {
        if (Math.random() > 0.7) { // 30% chance
            createHeartBurst({
                getBoundingClientRect: () => ({
                    left: Math.random() * window.innerWidth,
                    top: Math.random() * window.innerHeight,
                    width: 0, 
                    height: 0
                })
            }, 2);
        }
    }, 10000);
}

// ========== EFFECT FUNCTIONS ==========

function createHeartBurst(element, count = 6) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const hearts = ['❤️', '💖', '💕', '💗', '💓'];
    
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.cssText = `
                position: fixed;
                font-size: 24px;
                pointer-events: none;
                z-index: 1000;
                left: ${centerX}px;
                top: ${centerY}px;
                transform: translate(-50%, -50%);
                animation: heartBurst 1.2s ease-out forwards;
            `;
            
            document.body.appendChild(heart);
            
            // Random movement
            const angle = Math.random() * Math.PI * 2;
            const distance = 80 + Math.random() * 70;
            const rotate = Math.random() * 360;
            
            setTimeout(() => {
                heart.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) rotate(${rotate}deg)`;
                heart.style.opacity = '0';
            }, 10);
            
            // Clean up
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 1200);
            
        }, i * 80);
    }
}

function createHeartEffect(element) {
    createHeartBurst(element, 3);
}

function createSparkleEffect(element) {
    const sparkles = ['✨', '🌟', '⭐'];
    
    for (let i = 0; i < 6; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('span');
            sparkle.innerHTML = sparkles[Math.floor(Math.random() * sparkles.length)];
            sparkle.style.cssText = `
                position: absolute;
                font-size: 18px;
                animation: sparkleTwinkle 0.8s ease-out forwards;
                pointer-events: none;
                z-index: 1;
            `;
            
            const rect = element.getBoundingClientRect();
            sparkle.style.left = Math.random() * rect.width + 'px';
            sparkle.style.top = Math.random() * rect.height + 'px';
            
            element.style.position = 'relative';
            element.appendChild(sparkle);
            
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 800);
            
        }, i * 120);
    }
}

// ========== ADD CSS ANIMATIONS ==========
function addAnimationStyles() {
    if (!document.getElementById('valentine-anim-styles')) {
        const style = document.createElement('style');
        style.id = 'valentine-anim-styles';
        style.textContent = `
            /* Heart burst animation */
            @keyframes heartBurst {
                0% { transform: translate(-50%, -50%) scale(0) rotate(0deg); opacity: 1; }
                50% { transform: translate(-50%, -50%) scale(1.2) rotate(180deg); opacity: 1; }
                100% { transform: translate(var(--tx, 0), var(--ty, 0)) rotate(var(--rot, 360deg)); opacity: 0; }
            }
            
            /* Sparkle animation */
            @keyframes sparkleTwinkle {
                0% { transform: scale(0) rotate(0deg); opacity: 1; }
                100% { transform: scale(1) rotate(180deg); opacity: 0; }
            }
            
            /* Active navigation */
            .nav-menu a.active {
                background: linear-gradient(135deg, #ff4d94, #ff0066) !important;
                transform: translateY(-2px) !important;
                box-shadow: 0 5px 15px rgba(255, 77, 148, 0.4) !important;
            }
            
            /* Smooth scrolling */
            html {
                scroll-behavior: smooth;
            }
            
            /* Fade in animation */
            .fade-in {
                opacity: 0;
                animation: fadeInAnimation 0.8s ease forwards;
            }
            
            @keyframes fadeInAnimation {
                to { opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
}

// ========== INITIALIZE STYLES ==========
addAnimationStyles();

// ========== PAGE LOAD EFFECT ==========
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

console.log('💌 Valentine animations script loaded!');