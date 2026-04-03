<?php
if (isset($_POST['submit'])) {
    // 1. Collect form data
    $name = htmlspecialchars($_POST['user_name']);
    $email = htmlspecialchars($_POST['user_email']);
    $message = htmlspecialchars($_POST['user_message']);

    // 2. Set the recipient email (Your email)
    $to = "your-email@example.com"; 
    $subject = "New Message from Safi Laundry Contact Form";

    // 3. Prepare the email body
    $body = "Name: $name\n";
    $body .= "Email: $email\n\n";
    $body .= "Message:\n$message";

    // 4. Set headers
    $headers = "From: $email";

    // 5. Send the email
    if (mail($to, $subject, $body, $headers)) {
        echo "Message sent successfully! We will get back to you soon.";
    } else {
        echo "Error: Message could not be sent.";
    }
} else {
    // If someone tries to access this file directly, redirect them back
    header("Location: index.html");
}
?>