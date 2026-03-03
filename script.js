function scrollToContact() {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let formMessage = document.getElementById("formMessage");
    formMessage.style.color = "#ffd369";
    formMessage.textContent = "Message sent successfully! 🚀";
});