// This file contains the JavaScript code for the login page. 

document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const errorMessage = document.getElementById('errorMessage');

    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        if (username === '' || password === '') {
            errorMessage.textContent = 'Please fill in both fields.';
            return;
        }

        // Simulate a login process
        if (username === 'user' && password === 'pass') {
            alert('Login successful!');
            // Redirect or perform further actions here
        } else {
            errorMessage.textContent = 'Invalid username or password.';
        }
    });
});