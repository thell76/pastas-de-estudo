// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile Menu Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navList = document.getElementById('nav-list');
    const navLinks = document.querySelectorAll('.nav-link');
    
    mobileMenu.addEventListener('click', function() {
        this.classList.toggle('active');
        navList.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            navList.classList.remove('active');
        });
    });
    
    // Smooth Scrolling for Navigation Links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Header Scroll Effect
    const header = document.getElementById('header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // Scroll Animation for Sections
    const sections = document.querySelectorAll('.section');
    
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const sectionObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
    
    // Skills Progress Bar Animation
    const skillsSection = document.getElementById('habilidades');
    let skillsAnimated = false;
    
    const skillsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !skillsAnimated) {
                animateSkills();
                skillsAnimated = true;
            }
        });
    }, { threshold: 0.3 });
    
    skillsObserver.observe(skillsSection);
    
    function animateSkills() {
        const skillBars = document.querySelectorAll('.skill-progress');
        
        skillBars.forEach(bar => {
            const progress = bar.getAttribute('data-progress');
            // Small delay to ensure transition works
            setTimeout(() => {
                bar.style.width = progress + '%';
            }, 100);
        });
    }
    
    // Form Validation and Submission
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const formSuccess = document.getElementById('form-success');
    
    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Real-time validation
    nameInput.addEventListener('blur', function() {
        validateName();
    });
    
    emailInput.addEventListener('blur', function() {
        validateEmail();
    });
    
    messageInput.addEventListener('blur', function() {
        validateMessage();
    });
    
    // Clear error on input
    nameInput.addEventListener('input', function() {
        if (this.value.trim() !== '') {
            clearError('name');
        }
    });
    
    emailInput.addEventListener('input', function() {
        if (this.value.trim() !== '') {
            clearError('email');
        }
    });
    
    messageInput.addEventListener('input', function() {
        if (this.value.trim() !== '') {
            clearError('message');
        }
    });
    
    function validateName() {
        const value = nameInput.value.trim();
        if (value === '') {
            showError('name', 'Por favor, insira seu nome');
            return false;
        } else if (value.length < 3) {
            showError('name', 'O nome deve ter pelo menos 3 caracteres');
            return false;
        } else {
            clearError('name');
            return true;
        }
    }
    
    function validateEmail() {
        const value = emailInput.value.trim();
        if (value === '') {
            showError('email', 'Por favor, insira seu email');
            return false;
        } else if (!emailRegex.test(value)) {
            showError('email', 'Por favor, insira um email válido');
            return false;
        } else {
            clearError('email');
            return true;
        }
    }
    
    function validateMessage() {
        const value = messageInput.value.trim();
        if (value === '') {
            showError('message', 'Por favor, insira sua mensagem');
            return false;
        } else if (value.length < 10) {
            showError('message', 'A mensagem deve ter pelo menos 10 caracteres');
            return false;
        } else {
            clearError('message');
            return true;
        }
    }
    
    function showError(fieldName, message) {
        const errorElement = document.getElementById(fieldName + '-error');
        errorElement.textContent = message;
        errorElement.style.color = '#FF6B6B';
    }
    
    function clearError(fieldName) {
        const errorElement = document.getElementById(fieldName + '-error');
        errorElement.textContent = '';
    }
    
    // Form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate all fields
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();
        
        if (isNameValid && isEmailValid && isMessageValid) {
            // Show success message
            formSuccess.textContent = 'Mensagem enviada com sucesso! Entrarei em contato em breve.';
            formSuccess.classList.add('show');
            
            // Reset form
            contactForm.reset();
            
            // Hide success message after 5 seconds
            setTimeout(function() {
                formSuccess.classList.remove('show');
            }, 5000);
        }
    });
    
    // Download CV Button
    const downloadBtn = document.getElementById('download-cv');
    downloadBtn.addEventListener('click', function(e) {
        e.preventDefault();
        alert('Esta é uma demonstração. Em um site real, o download do currículo seria iniciado aqui.');
    });
    
    // Current Year in Footer
    const currentYearElement = document.getElementById('current-year');
    const currentYear = new Date().getFullYear();
    currentYearElement.textContent = currentYear;
    
    // Project Card Click
    const projectButtons = document.querySelectorAll('.btn-project');
    projectButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Esta é uma demonstração. Em um site real, você seria direcionado para a página do projeto.');
        });
    });
    
    // Add hover effect for project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Parallax effect on scroll
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroImage = document.querySelector('.hero-image');
        
        if (heroImage && scrolled <= window.innerHeight) {
            heroImage.style.transform = 'translateY(' + (scrolled * 0.3) + 'px)';
        }
    });
    
    console.log('Portfolio website loaded successfully!');
});