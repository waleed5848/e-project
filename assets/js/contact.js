document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.contact_us_6 .form-box');
    const inputs = form.querySelectorAll('.input');
    const textarea = form.querySelector('.textinput');
    const submitBtn = form.querySelector('.submit-btn');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?[\d\s-]{10,}$/;

    function showError(input, message) {
        const inputTitle = input.previousElementSibling;
        input.style.borderColor = '#ff0000';
        if (inputTitle && inputTitle.classList.contains('input-title')) {
            inputTitle.style.color = '#ff0000';
            inputTitle.textContent = message;
        }
    }

    function clearError(input) {
        const inputTitle = input.previousElementSibling;
        input.style.borderColor = '#eeeeee';
        if (inputTitle && inputTitle.classList.contains('input-title')) {
            inputTitle.style.color = '#9c9c9c';
            inputTitle.textContent = inputTitle.dataset.originalText || inputTitle.textContent;
        }
    }

    function validateField(input) {
        const value = input.value.trim();
        const name = input.getAttribute('name') || 'Query';

        if (!value) {
            showError(input, `${name} is required`);
            return false;
        }

        if (name === 'Email' && !emailRegex.test(value)) {
            showError(input, 'Please enter a valid email address');
            return false;
        }

        if (name === 'FirstName' && value.length < 2) {
            showError(input, 'First name must be at least 2 characters long');
            return false;
        }

        if (name === 'PhoneNumber' && !phoneRegex.test(value)) {
            showError(input, 'Please enter a valid phone number (minimum 10 digits)');
            return false;
        }

        if (name === 'Query' && value.length < 10) {
            showError(input, 'Query must be at least 10 characters long');
            return false;
        }

        clearError(input);
        return true;
    }

    // Store original input titles
    inputs.forEach(input => {
        const inputTitle = input.previousElementSibling;
        if (inputTitle && inputTitle.classList.contains('input-title')) {
            inputTitle.dataset.originalText = inputTitle.textContent;
        }
    });
    if (textarea.previousElementSibling.classList.contains('input-title')) {
        textarea.previousElementSibling.dataset.originalText = textarea.previousElementSibling.textContent;
    }

    // Real-time validation
    inputs.forEach(input => {
        input.addEventListener('input', () => validateField(input));
    });
    textarea.addEventListener('input', () => validateField(textarea));

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        let isValid = true;

        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });

        if (!validateField(textarea)) {
            isValid = false;
        }

         if (isValid) {
            console.log('Form is valid, ready to submit');
            // Show the thank you modal
            const thankYouModal = new bootstrap.Modal(document.getElementById('thankYouModal'));
            thankYouModal.show();
            form.reset(); // Reset the form fields
            inputs.forEach(input => clearError(input)); // Clear any error styles
            clearError(textarea);
        }
    });
});