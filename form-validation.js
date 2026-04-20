document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Reset previous errors
            clearErrors();
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value.trim();
            
            // Validation flags
            let isValid = true;
            
            // Validate name
            if (name.length < 2) {
                showError('nameError', 'Please enter your full name (at least 2 characters)');
                isValid = false;
            }
            
            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showError('emailError', 'Please enter a valid email address');
                isValid = false;
            }
            
            // Validate subject
            if (!subject) {
                showError('subjectError', 'Please select a subject');
                isValid = false;
            }
            
            // Validate message
            if (message.length < 10) {
                showError('messageError', 'Please enter a message (at least 10 characters)');
                isValid = false;
            }
            
            // If form is valid, submit
            if (isValid) {
                // Show loading state
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                // Simulate form submission (replace with actual API call)
                await new Promise(resolve => setTimeout(resolve, 1500));
                
                // Show success message
                contactForm.style.display = 'none';
                const successDiv = document.getElementById('formSuccess');
                if (successDiv) {
                    successDiv.style.display = 'block';
                }
                
                // Reset form
                contactForm.reset();
                
                // Log form data (for demonstration)
                console.log('Form submitted:', { name, email, subject, message });
            }
        });
    }
    
    // Real-time validation
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    if (nameInput) {
        nameInput.addEventListener('input', () => {
            if (nameInput.value.trim().length >= 2) {
                clearError('nameError');
                nameInput.classList.remove('error');
            }
        });
    }
    
    if (emailInput) {
        emailInput.addEventListener('input', () => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailRegex.test(emailInput.value)) {
                clearError('emailError');
                emailInput.classList.remove('error');
            }
        });
    }
    
    if (messageInput) {
        messageInput.addEventListener('input', () => {
            if (messageInput.value.trim().length >= 10) {
                clearError('messageError');
                messageInput.classList.remove('error');
            }
        });
    }
    
    // Pledge functionality
    const pledgeBtn = document.querySelector('.pledge-btn');
    if (pledgeBtn) {
        // Load saved pledge count
        let pledgeCount = localStorage.getItem('pledgeCount') || 1247;
        const pledgeCounter = document.getElementById('pledgeCount');
        if (pledgeCounter) {
            pledgeCounter.textContent = parseInt(pledgeCount).toLocaleString();
        }
        
        pledgeBtn.addEventListener('click', () => {
            const checkboxes = document.querySelectorAll('.pledge-checkbox');
            const checkedBoxes = Array.from(checkboxes).filter(cb => cb.checked);
            
            if (checkedBoxes.length === 0) {
                showNotification('Please select at least one pledge option', 'warning');
                return;
            }
            
            // Increment pledge count
            pledgeCount++;
            localStorage.setItem('pledgeCount', pledgeCount);
            if (pledgeCounter) {
                pledgeCounter.textContent = parseInt(pledgeCount).toLocaleString();
            }
            
            // Uncheck all checkboxes
            checkboxes.forEach(cb => cb.checked = false);
            
            // Show success message
            showNotification('Thank you for taking the pledge! Together we can make a difference.', 'success');
        });
    }
    
    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            item.classList.toggle('active');
        });
    });
    
    // Helper functions
    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = message;
            const inputField = document.getElementById(elementId.replace('Error', ''));
            if (inputField) {
                inputField.classList.add('error');
            }
        }
    }
    
    function clearError(elementId) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = '';
        }
    }
    
    function clearErrors() {
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(error => error.textContent = '');
        
        const inputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');
        inputs.forEach(input => input.classList.remove('error'));
    }
    
    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            padding: 1rem 2rem;
            background: ${type === 'success' ? '#28a745' : type === 'warning' ? '#ffc107' : '#dc3545'};
            color: ${type === 'warning' ? '#1a2a3a' : 'white'};
            border-radius: 8px;
            z-index: 2000;
            animation: slideIn 0.3s ease;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    }
    
    // Add slideOut animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});