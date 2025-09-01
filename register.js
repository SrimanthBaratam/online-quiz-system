document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');
    console.log('Form found:', registerForm); // Debug log

    if (!registerForm) {
        console.error('Register form not found!');
        return;
    }

    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        console.log('Form submitted'); // Debug log
        
        const username = document.getElementById('username').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        console.log('Form data:', { username, email }); // Debug log

        // Basic validation
        if (!username || !email || !password) {
            alert('Please fill in all fields');
            return;
        }

        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        // Create user object
        const user = {
            username,
            email,
            password: btoa(password) // Basic encoding for password
        };

        try {
            // Get existing users or initialize empty array
            let users = JSON.parse(localStorage.getItem('users') || '[]');

            // Check if username already exists
            if (users.some(u => u.username === username)) {
                alert('Username already exists!');
                return;
            }
            // Add new user
            users.push(user);

            // Save to localStorage
            localStorage.setItem('users', JSON.stringify(users));

            // Show success message and redirect
            alert('Registration successful! Please login.');
            window.location.href = 'index.html';
        } catch (error) {
            console.error('Registration error:', error);
            alert('An error occurred during registration. Please try again.');
        }
    });
});
