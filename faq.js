// FAQ ACCORDION

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    question.addEventListener("click", () => {

        const isOpen = item.classList.contains("open");

        faqItems.forEach(faq => {
            faq.classList.remove("open");
            faq.querySelector(".faq-answer").style.maxHeight = null;
        });

        if (!isOpen) {
            item.classList.add("open");
            answer.style.maxHeight = answer.scrollHeight + "px";
        }

    });

});


// FAQ SEARCH

const searchInput = document.getElementById("faqSearch");
const noResults = document.getElementById("noResults");
const faqCategories = document.querySelectorAll(".faq-category");

searchInput.addEventListener("input", function () {

    const searchText = this.value.toLowerCase().trim();

    let totalVisible = 0;

    faqCategories.forEach(category => {

        const items = category.querySelectorAll(".faq-item");
        let categoryVisible = 0;

        items.forEach(item => {

            const question = item.querySelector(".faq-question").textContent.toLowerCase();
            const answer = item.querySelector(".faq-answer").textContent.toLowerCase();

            const matches = question.includes(searchText) || answer.includes(searchText);

            item.style.display = matches ? "block" : "none";

            if (matches) {
                categoryVisible++;
                totalVisible++;
            }

            item.classList.remove("open");
            item.querySelector(".faq-answer").style.maxHeight = null;

        });

        category.style.display = categoryVisible > 0 ? "block" : "none";

    });

    noResults.style.display = totalVisible === 0 ? "block" : "none";

});


// SIDEBAR ACTIVE LINK

const categoryLinks = document.querySelectorAll(".category-link");

categoryLinks.forEach(link => {

    link.addEventListener("click", function () {

        categoryLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});
