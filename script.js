// Smooth scroll to section
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Contact form handler
function sendMessage(event) {
  event.preventDefault();
  document.getElementById("status").innerText =
    "Thank you! Your message has been sent.";
}