// Attach a click handler to elements with the `btn` class to navigate to services
document.addEventListener('click', function (e) {
  if (e.target && e.target.classList && e.target.classList.contains('btn')) {
    window.location.href = 'services.html';
  }
});
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Stops the page from refreshing

    const submitBtn = document.getElementById('submitBtn');
    const responseMsg = document.getElementById('responseMessage');
    
    // Change button text to show it's working
    submitBtn.innerText = "Sending...";
    submitBtn.disabled = true;

    // Collect the form data
    const formData = new FormData(this);

    // Send the data to your PHP file
    fetch('contact.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.text())
    .then(data => {
        responseMsg.innerHTML = "Message Sent Successfully!";
        responseMsg.style.color = "green";
        this.reset(); // Clears the form fields
    })
    .catch(error => {
        responseMsg.innerHTML = "Something went wrong. Try again.";
        responseMsg.style.color = "red";
    })
    .finally(() => {
        submitBtn.innerText = "Send Message";
        submitBtn.disabled = false;
    });
});

// Helpful debug log to confirm the script loaded
console.log('script.js loaded');