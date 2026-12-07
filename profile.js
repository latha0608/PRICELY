document.addEventListener("DOMContentLoaded", () => {

    // ==============================
    // ELEMENTS
    // ==============================

    const profileForm = document.getElementById("profileForm");
    const profileStatus = document.getElementById("profileStatus");

    function showMessage(message) {
        profileStatus.textContent = message;
        profileStatus.classList.add("show");

        setTimeout(() => {
            profileStatus.classList.remove("show");
        }, 3000);
    }

    function getProfileData() {
        try {
            return JSON.parse(localStorage.getItem("pricelyProfile")) || null;
        } catch (error) {
            return null;
        }
    }

    function saveProfileData(data) {
        localStorage.setItem("pricelyProfile", JSON.stringify(data));
    }


    // ==============================
    // PROFILE FORM ELEMENTS
    // ==============================

    const firstName = document.getElementById("firstName");
    const lastName = document.getElementById("lastName");
    const profileEmail = document.getElementById("profileEmail");
    const phoneNumber = document.getElementById("phoneNumber");
    const country = document.getElementById("country");
    const bio = document.getElementById("bio");

    const displayName = document.getElementById("displayName");
    const displayEmail = document.getElementById("displayEmail");
    const profileAvatar = document.getElementById("profileAvatar");


    // ==============================
    // LOAD SAVED PROFILE
    // ==============================

    const savedProfile = getProfileData();

    if (savedProfile) {
        firstName.value = savedProfile.firstName || "";
        lastName.value = savedProfile.lastName || "";
        profileEmail.value = savedProfile.email || "";
        phoneNumber.value = savedProfile.phone || "";
        country.value = savedProfile.country || "India";
        bio.value = savedProfile.bio || "";
    }

    function updateProfileDisplay() {

        const fullName = `${firstName.value.trim()} ${lastName.value.trim()}`.trim();

        displayName.textContent = fullName || "Your Name";
        displayEmail.textContent = profileEmail.value.trim() || "your@email.com";

        const initials = fullName
            .split(/\s+/)
            .filter(Boolean)
            .map(word => word.charAt(0))
            .join("")
            .substring(0, 2)
            .toUpperCase();

        profileAvatar.textContent = initials || "U";
    }

    updateProfileDisplay();


    // ==============================
    // SAVE PROFILE
    // ==============================

    profileForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const email = profileEmail.value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            showMessage("Please enter a valid email address.");
            return;
        }

        const profileData = {
            firstName: firstName.value.trim(),
            lastName: lastName.value.trim(),
            email: email,
            phone: phoneNumber.value.trim(),
            country: country.value,
            bio: bio.value.trim()
        };

        saveProfileData(profileData);

        updateProfileDisplay();

        showMessage("Your profile has been saved successfully!");
    });


    // ==============================
    // RESET FORM
    // ==============================

    profileForm.addEventListener("reset", () => {

        setTimeout(() => {

            const latestProfile = getProfileData();

            if (latestProfile) {
                firstName.value = latestProfile.firstName || "";
                lastName.value = latestProfile.lastName || "";
                profileEmail.value = latestProfile.email || "";
                phoneNumber.value = latestProfile.phone || "";
                country.value = latestProfile.country || "India";
                bio.value = latestProfile.bio || "";
            } else {
                firstName.value = "Latha";
                lastName.value = "K.";
                profileEmail.value = "latha@example.com";
                phoneNumber.value = "";
                country.value = "India";
                bio.value = "";
            }

            updateProfileDisplay();

            showMessage("Profile form has been reset.");

        }, 0);

    });


    // ==============================
    // CONTACT PREFERENCES
    // ==============================

    const emailUpdates = document.getElementById("emailUpdates");
    const productNews = document.getElementById("productNews");

    const savedContactPreferences = (() => {
        try {
            return JSON.parse(
                localStorage.getItem("pricelyContactPreferences")
            ) || null;
        } catch (error) {
            return null;
        }
    })();

    if (savedContactPreferences) {
        emailUpdates.checked = savedContactPreferences.emailUpdates ?? true;
        productNews.checked = savedContactPreferences.productNews ?? false;
    }

    const saveContactPreferences = document.getElementById(
        "saveContactPreferences"
    );

    saveContactPreferences.addEventListener("click", () => {

        const preferences = {
            emailUpdates: emailUpdates.checked,
            productNews: productNews.checked
        };

        localStorage.setItem(
            "pricelyContactPreferences",
            JSON.stringify(preferences)
        );

        showMessage("Contact preferences saved successfully!");
    });


    // ==============================
    // MOBILE SIDEBAR
    // ==============================

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");

    if (menuToggle && sidebar) {
        menuToggle.addEventListener("click", () => {
            sidebar.classList.toggle("open");
        });
    }


    // ==============================
    // NOTIFICATION BUTTON
    // ==============================

    const notificationBtn = document.getElementById("notificationBtn");

    if (notificationBtn) {
        notificationBtn.addEventListener("click", () => {
            showMessage("You are all caught up!");
        });
    }

});
