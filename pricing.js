const billingToggle = document.getElementById("billingToggle");

const monthlyLabel = document.getElementById("monthlyLabel");
const yearlyLabel = document.getElementById("yearlyLabel");

const prices = document.querySelectorAll(".price");
const periods = document.querySelectorAll(".period");
const billingNotes = document.querySelectorAll(".billing-note");

billingToggle.addEventListener("change", function () {

    const isYearly = billingToggle.checked;

    prices.forEach(price => {

        if (isYearly) {
            price.textContent = price.dataset.yearly;
        } else {
            price.textContent = price.dataset.monthly;
        }

    });

    periods.forEach(period => {
        period.textContent = isYearly ? "/ month" : "/ month";
    });

    billingNotes.forEach(note => {
        note.textContent = isYearly
            ? "Billed annually"
            : "Billed monthly";
    });

    monthlyLabel.classList.toggle("selected", !isYearly);
    yearlyLabel.classList.toggle("selected", isYearly);

});
