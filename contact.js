const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const firstName = document.getElementById("firstName").value.trim();
        const lastName = document.getElementById("lastName").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value.trim();
        const consent = document.getElementById("consent");

        if (!firstName || !lastName || !email || !subject || !message) {
            showMessage("Please fill in all required fields.", "error");
            return;
        }

        if (!consent.checked) {
            showMessage("Please accept the consent checkbox.", "error");
            return;
        }

        if (!isValidEmail(email)) {
            showMessage("Please enter a valid email address.", "error");
            return;
        }

        showMessage(
            "Thank you, " + firstName + "! Your demo message has been submitted. No message was sent to a real support team.",
            "success"
        );

        contactForm.reset();
    });
}

function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

function showMessage(message, type) {
    formStatus.textContent = message;

    if (type === "success") {
        formStatus.style.color = "#16834A";
        formStatus.style.background = "#E9F8EF";
    } else {
        formStatus.style.color = "#D93636";
        formStatus.style.background = "#FFF0F0";
    }

    formStatus.style.padding = "12px";
    formStatus.style.borderRadius = "8px";
}
