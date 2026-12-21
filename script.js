
// Mobile navigation
function toggleMenu() {
    document.getElementById("navbar")
    .classList.toggle("active");
}

// Close menu after clicking a link
document.querySelectorAll("#navbar a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navbar")
        .classList.remove("active");
    });
});

// Contact form interaction
function sendMessage(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;

    document.getElementById("message").innerText =
    "Thank you, " + name + "! Your message is ready.";

    document.querySelector("form").reset();
}
