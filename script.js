// PRICING TOGGLE — for the future Pricing page
const billingToggle = document.getElementById("billingToggle");

if (billingToggle) {
    billingToggle.addEventListener("change", () => {
        const isYearly = billingToggle.checked;

        document.querySelectorAll(".price").forEach((price) => {
            price.textContent = isYearly
                ? price.dataset.yearly
                : price.dataset.monthly;
        });

        document.querySelectorAll(".billing-label").forEach((label) => {
            label.textContent = isYearly ? "/ year" : "/ month";
        });
    });
}

// SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(
    ".feature-card, .step-card, .stat-card, .section-heading, .cta-section"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
});