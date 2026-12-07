document.addEventListener("DOMContentLoaded", () => {

    // ==============================
    // ELEMENTS
    // ==============================

    const settingsStatus = document.getElementById("settingsStatus");

    function showMessage(message) {
        if (!settingsStatus) return;

        settingsStatus.textContent = message;
        settingsStatus.classList.add("show");

        setTimeout(() => {
            settingsStatus.classList.remove("show");
        }, 3000);
    }

    function saveData(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }

    function getData(key, fallback) {
        try {
            const stored = localStorage.getItem(key);
            return stored ? JSON.parse(stored) : fallback;
        } catch (error) {
            return fallback;
        }
    }


    // ==============================
    // GENERAL PREFERENCES
    // ==============================

    const generalFields = {
        languageSelect: "language",
        timezoneSelect: "timezone",
        currencySelect: "currency",
        dateFormatSelect: "dateFormat"
    };

    const generalDefaults = {
        language: "English",
        timezone: "Asia/Kolkata",
        currency: "INR",
        dateFormat: "DD/MM/YYYY"
    };

    const savedGeneral = getData("pricelyGeneralSettings", generalDefaults);

    Object.entries(generalFields).forEach(([id, key]) => {
        const field = document.getElementById(id);

        if (field) {
            field.value = savedGeneral[key] || generalDefaults[key];
        }
    });

    const saveGeneralBtn = document.getElementById("saveGeneralBtn");

    if (saveGeneralBtn) {
        saveGeneralBtn.addEventListener("click", () => {

            const generalSettings = {};

            Object.entries(generalFields).forEach(([id, key]) => {
                const field = document.getElementById(id);

                if (field) {
                    generalSettings[key] = field.value;
                }
            });

            saveData("pricelyGeneralSettings", generalSettings);

            showMessage("General preferences saved successfully!");
        });
    }


    // ==============================
    // NOTIFICATION PREFERENCES
    // ==============================

    const notificationFields = [
        "emailNotifications",
        "paymentReminders",
        "subscriptionUpdates",
        "productAnnouncements"
    ];

    const notificationDefaults = {
        emailNotifications: true,
        paymentReminders: true,
        subscriptionUpdates: true,
        productAnnouncements: false
    };

    const savedNotifications = getData(
        "pricelyNotificationSettings",
        notificationDefaults
    );

    notificationFields.forEach(id => {
        const checkbox = document.getElementById(id);

        if (checkbox) {
            checkbox.checked = savedNotifications[id] ?? notificationDefaults[id];
        }
    });

    const saveNotificationsBtn = document.getElementById("saveNotificationsBtn");

    if (saveNotificationsBtn) {
        saveNotificationsBtn.addEventListener("click", () => {

            const notificationSettings = {};

            notificationFields.forEach(id => {
                const checkbox = document.getElementById(id);

                if (checkbox) {
                    notificationSettings[id] = checkbox.checked;
                }
            });

            saveData("pricelyNotificationSettings", notificationSettings);

            showMessage("Notification preferences saved!");
        });
    }


    // ==============================
    // APPEARANCE / THEME
    // ==============================

    const themeOptions = document.querySelectorAll('input[name="theme"]');

    const savedTheme = localStorage.getItem("pricelyTheme") || "light";

    themeOptions.forEach(option => {
        option.checked = option.value === savedTheme;
    });

    function updateThemeSelection() {
        document.querySelectorAll(".appearance-choice").forEach(choice => {
            const radio = choice.querySelector('input[name="theme"]');

            choice.classList.toggle(
                "selected",
                radio && radio.checked
            );
        });
    }

    function applyTheme(theme) {
        let activeTheme = theme;

        if (theme === "system") {
            activeTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
                ? "dark"
                : "light";
        }

        // Store selected preference.
        localStorage.setItem("pricelyTheme", theme);

        // Apply a theme attribute for future theme styling.
        document.documentElement.setAttribute("data-theme", activeTheme);
    }

    updateThemeSelection();

    themeOptions.forEach(option => {
        option.addEventListener("change", updateThemeSelection);
    });

    applyTheme(savedTheme);

    const saveAppearanceBtn = document.getElementById("saveAppearanceBtn");

    if (saveAppearanceBtn) {
        saveAppearanceBtn.addEventListener("click", () => {

            const selectedTheme = document.querySelector(
                'input[name="theme"]:checked'
            );

            if (!selectedTheme) return;

            applyTheme(selectedTheme.value);
            updateThemeSelection();

            showMessage("Appearance preference saved!");
        });
    }


    // ==============================
    // PRIVACY SETTINGS
    // ==============================

    const privacyFields = [
        "usageAnalytics",
        "personalizedExperience"
    ];

    const privacyDefaults = {
        usageAnalytics: true,
        personalizedExperience: true
    };

    const savedPrivacy = getData(
        "pricelyPrivacySettings",
        privacyDefaults
    );

    privacyFields.forEach(id => {
        const checkbox = document.getElementById(id);

        if (checkbox) {
            checkbox.checked = savedPrivacy[id] ?? privacyDefaults[id];
        }
    });

    const savePrivacyBtn = document.getElementById("savePrivacyBtn");

    if (savePrivacyBtn) {
        savePrivacyBtn.addEventListener("click", () => {

            const privacySettings = {};

            privacyFields.forEach(id => {
                const checkbox = document.getElementById(id);

                if (checkbox) {
                    privacySettings[id] = checkbox.checked;
                }
            });

            saveData("pricelyPrivacySettings", privacySettings);

            showMessage("Privacy preferences saved!");
        });
    }


    // ==============================
    // SETTINGS NAVIGATION
    // ==============================

    const navigationLinks = document.querySelectorAll(".settings-nav-link");

    navigationLinks.forEach(link => {
        link.addEventListener("click", () => {

            navigationLinks.forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");
        });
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


    // ==============================
    // SYSTEM THEME CHANGE
    // ==============================

    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

    systemTheme.addEventListener("change", () => {

        const currentPreference = localStorage.getItem("pricelyTheme");

        if (currentPreference === "system") {
            applyTheme("system");
        }

    });

});