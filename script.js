// SELECT ELEMENTS

const billingToggle = document.getElementById("billingToggle");

const pricingCards = document.querySelectorAll(".pricing-card");

const billingLabels = document.querySelectorAll(".billing-label");


// BILLING TOGGLE

billingToggle.addEventListener("click", function () {

    // Check current billing mode

    const isYearly = billingToggle.getAttribute("aria-pressed") === "true";

    // Switch billing mode

    const newYearly = !isYearly;

    billingToggle.setAttribute("aria-pressed", newYearly);


    // Update active labels

    billingLabels[0].classList.toggle("active", !newYearly);

    billingLabels[1].classList.toggle("active", newYearly);


    // Update pricing cards

    pricingCards.forEach(function (card) {

        const monthlyPrice = card.dataset.monthly;

        const yearlyPrice = card.dataset.yearly;

        const amount = card.querySelector(".amount");

        const period = card.querySelector(".period");

        const billingInfo = card.querySelector(".billing-info");


        // Change price

        if (newYearly) {

            amount.textContent = yearlyPrice;

            period.textContent = "/ month";

            billingInfo.textContent = "Billed annually";

        } else {

            amount.textContent = monthlyPrice;

            period.textContent = "/ month";

            billingInfo.textContent = "Billed monthly";

        }

    });

});
