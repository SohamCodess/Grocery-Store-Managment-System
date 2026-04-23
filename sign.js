document.getElementById('signup-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevents form from reloading the page

    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    if (password !== confirmPassword) {
        alert('Passwords do not match. Please try again.');
        return; // Stop the function if passwords don't match
    }

    console.log('Full Name:', fullname);
    console.log('Email:', email);
    console.log('Password:', password);

    alert('Sign up successful! Check the console for your details.');
    
    // In a real-world application, you would send this data to a backend server.
});