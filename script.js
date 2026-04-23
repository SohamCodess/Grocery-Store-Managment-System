document.getElementById('login-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevents the form from submitting and reloading the page

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    console.log('Username:', username);
    console.log('Password:', password);

    alert('Login form submitted! Check the console for values.');

    // Here you would typically send this data to a server for verification
    // using fetch() or an AJAX request.
});