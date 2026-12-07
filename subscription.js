// =====================================
// PRICELY SUBSCRIPTION MANAGEMENT
// =====================================

const subscriptionList = document.getElementById("subscriptionList");
const subscriptionModal = document.getElementById("subscriptionModal");
const subscriptionForm = document.getElementById("subscriptionForm");

const addSubscriptionBtn = document.getElementById("addSubscriptionBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const cancelModalBtn = document.getElementById("cancelModalBtn");

const searchInput = document.getElementById("subscriptionSearch");
const filterTabs = document.querySelectorAll(".filter-tab");

let currentFilter = "all";


// =====================================
// SAMPLE SUBSCRIPTION DATA
// =====================================

const defaultSubscriptions = [
    {
        id: 1,
        name: "Netflix",
        category: "Entertainment",
        price: 649,
        cycle: "Monthly",
        date: "2026-12-12",
        status: "active"
    },
    {
        id: 2,
        name: "Spotify",
        category: "Entertainment",
        price: 119,
        cycle: "Monthly",
        date: "2026-12-10",
        status: "active"
    },
    {
        id: 3,
        name: "Google One",
        category: "Cloud Storage",
        price: 130,
        cycle: "Monthly",
        date: "2026-12-15",
        status: "active"
    },
    {
        id: 4,
        name: "Canva Pro",
        category: "Productivity",
        price: 499,
        cycle: "Monthly",
        date: "2026-12-18",
        status: "paused"
    },
    {
        id: 5,
        name: "Coursera",
        category: "Education",
        price: 999,
        cycle: "Monthly",
        date: "2026-12-20",
        status: "active"
    },
    {
        id: 6,
        name: "Amazon Prime",
        category: "Entertainment",
        price: 1499,
        cycle: "Yearly",
        date: "2026-12-25",
        status: "cancelled"
    }
];


// =====================================
// LOAD SAVED DATA
// =====================================

let subscriptions;

try {

    const savedData = localStorage.getItem("pricelySubscriptions");

    subscriptions = savedData
        ? JSON.parse(savedData)
        : defaultSubscriptions;

    if (!Array.isArray(subscriptions)) {
        subscriptions = defaultSubscriptions;
    }

} catch (error) {

    subscriptions = defaultSubscriptions;

}


function saveSubscriptions() {

    localStorage.setItem(
        "pricelySubscriptions",
        JSON.stringify(subscriptions)
    );

}


// =====================================
// SERVICE ICONS
// =====================================

function getServiceIcon(name) {

    const service = name.toLowerCase();

    if (service.includes("netflix")) {
        return "fa-film";
    }

    if (service.includes("spotify")) {
        return "fa-music";
    }

    if (service.includes("google")) {
        return "fa-cloud";
    }

    if (service.includes("canva")) {
        return "fa-palette";
    }

    if (service.includes("coursera")) {
        return "fa-graduation-cap";
    }

    if (service.includes("amazon")) {
        return "fa-shopping-bag";
    }

    return "fa-layer-group";

}


// =====================================
// DISPLAY SUBSCRIPTIONS
// =====================================

function displaySubscriptions() {

    subscriptionList.innerHTML = "";

    const searchValue = searchInput.value.toLowerCase();

    const filteredSubscriptions = subscriptions.filter(item => {

        const matchesFilter =
            currentFilter === "all" ||
            item.status === currentFilter;

        const matchesSearch =
            item.name.toLowerCase().includes(searchValue) ||
            item.category.toLowerCase().includes(searchValue);

        return matchesFilter && matchesSearch;

    });


    if (filteredSubscriptions.length === 0) {

        document.getElementById("emptySubscriptions").hidden = false;

        updateSummary();

        return;

    }

    document.getElementById("emptySubscriptions").hidden = true;


    filteredSubscriptions.forEach(item => {

        const row = document.createElement("tr");

        const icon = getServiceIcon(item.name);

        const formattedDate = new Date(
            item.date + "T00:00:00"
        ).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });


        row.innerHTML = `
            <td>
                <div class="service-info">

                    <div class="service-logo">
                        <i class="fa-solid ${icon}"></i>
                    </div>

                    <div class="service-details">
                        <h4>${escapeHTML(item.name)}</h4>
                        <p>${escapeHTML(item.cycle)} plan</p>
                    </div>

                </div>
            </td>

            <td>${escapeHTML(item.category)}</td>

            <td class="service-price">
                ₹${Number(item.price).toLocaleString("en-IN")}
            </td>

            <td>${formattedDate}</td>

            <td>
                <span class="status-badge ${item.status}">
                    ${escapeHTML(item.status)}
                </span>
            </td>

            <td>
                <div class="action-buttons">

                    <button class="action-btn"
                        onclick="editSubscription(${item.id})"
                        title="Edit">
                        <i class="fa-solid fa-pen"></i>
                    </button>

                    <button class="action-btn delete"
                        onclick="deleteSubscription(${item.id})"
                        title="Delete">
                        <i class="fa-solid fa-trash"></i>
                    </button>

                </div>
            </td>
        `;

        subscriptionList.appendChild(row);

    });

    updateSummary();

}


// =====================================
// ESCAPE HTML
// =====================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });

}


// =====================================
// UPDATE SUMMARY
// =====================================

function updateSummary() {

    const active = subscriptions.filter(
        item => item.status === "active"
    );

    const monthlySpending = active.reduce((total, item) => {

        const price = Number(item.price);

        return total + (
            item.cycle === "Yearly"
                ? price / 12
                : price
        );

    }, 0);


    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);


    const upcoming = active.filter(item => {

        const billingDate = new Date(item.date + "T00:00:00");

        return billingDate >= today && billingDate <= nextWeek;

    });


    document.getElementById("totalSubscriptions").textContent =
        subscriptions.length;

    document.getElementById("activeSubscriptions").textContent =
        active.length;

    document.getElementById("monthlySpending").textContent =
        "₹" + Math.round(monthlySpending).toLocaleString("en-IN");

    document.getElementById("upcomingRenewals").textContent =
        upcoming.length;

}


// =====================================
// OPEN MODAL
// =====================================

function openModal() {

    subscriptionModal.classList.add("show");

}

function closeModal() {

    subscriptionModal.classList.remove("show");

    subscriptionForm.reset();

    document.getElementById("editSubscriptionId").value = "";

    document.getElementById("modalTitle").textContent =
        "Add New Subscription";

}


// =====================================
// ADD SUBSCRIPTION
// =====================================

addSubscriptionBtn.addEventListener("click", () => {

    closeModal();

    openModal();

});


closeModalBtn.addEventListener("click", closeModal);

cancelModalBtn.addEventListener("click", closeModal);


subscriptionModal.addEventListener("click", event => {

    if (event.target === subscriptionModal) {
        closeModal();
    }

});


// =====================================
// SAVE SUBSCRIPTION
// =====================================

subscriptionForm.addEventListener("submit", event => {

    event.preventDefault();

    const editId = document.getElementById("editSubscriptionId").value;

    const name = document.getElementById("serviceName").value.trim();

    const category = document.getElementById("serviceCategory").value;

    const price = Number(document.getElementById("servicePrice").value);

    const cycle = document.getElementById("billingCycle").value;

    const date = document.getElementById("nextBillingDate").value;

    const status = document.getElementById("subscriptionStatus").value;


    if (!name || !category || price <= 0 || !date) {

        alert("Please enter valid subscription details.");

        return;

    }


    const subscriptionData = {
        id: editId ? Number(editId) : Date.now(),
        name,
        category,
        price,
        cycle,
        date,
        status
    };


    if (editId) {

        subscriptions = subscriptions.map(item =>
            item.id === Number(editId)
                ? subscriptionData
                : item
        );

    } else {

        subscriptions.push(subscriptionData);

    }


    saveSubscriptions();

    displaySubscriptions();

    closeModal();

    alert(
        editId
            ? "Subscription updated successfully!"
            : "Subscription added successfully!"
    );

});


// =====================================
// EDIT SUBSCRIPTION
// =====================================

function editSubscription(id) {

    const item = subscriptions.find(
        subscription => subscription.id === id
    );

    if (!item) return;


    document.getElementById("editSubscriptionId").value = item.id;

    document.getElementById("serviceName").value = item.name;

    document.getElementById("serviceCategory").value = item.category;

    document.getElementById("servicePrice").value = item.price;

    document.getElementById("billingCycle").value = item.cycle;

    document.getElementById("nextBillingDate").value = item.date;

    document.getElementById("subscriptionStatus").value = item.status;


    document.getElementById("modalTitle").textContent =
        "Edit Subscription";

    openModal();

}


// =====================================
// DELETE SUBSCRIPTION
// =====================================

function deleteSubscription(id) {

    const confirmation = confirm(
        "Are you sure you want to delete this subscription?"
    );

    if (!confirmation) return;


    subscriptions = subscriptions.filter(
        item => item.id !== id
    );


    saveSubscriptions();

    displaySubscriptions();

}


// =====================================
// FILTER TABS
// =====================================

filterTabs.forEach(tab => {

    tab.addEventListener("click", () => {

        filterTabs.forEach(button =>
            button.classList.remove("active")
        );

        tab.classList.add("active");

        currentFilter = tab.dataset.filter;

        displaySubscriptions();

    });

});


// =====================================
// SEARCH
// =====================================

searchInput.addEventListener("input", displaySubscriptions);


// =====================================
// EXPORT CSV
// =====================================

document.getElementById("exportSubscriptionsBtn")
    .addEventListener("click", () => {

        if (subscriptions.length === 0) {

            alert("No subscriptions available to export.");

            return;

        }


        const headers = [
            "Service",
            "Category",
            "Price",
            "Billing Cycle",
            "Next Billing",
            "Status"
        ];


        const rows = subscriptions.map(item => [

            item.name,
            item.category,
            item.price,
            item.cycle,
            item.date,
            item.status

        ]);


        const csvContent = [headers, ...rows]
            .map(row =>
                row.map(value =>
                    `"${String(value).replace(/"/g, '""')}"`
                ).join(",")
            )
            .join("\n");


        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );


        const link = document.createElement("a");

        link.href = URL.createObjectURL(blob);

        link.download = "pricely-subscriptions.csv";

        link.click();

        URL.revokeObjectURL(link.href);

    });


// =====================================
// MOBILE SIDEBAR
// =====================================

const menuToggle = document.getElementById("menuToggle");

const sidebar = document.getElementById("sidebar");

if (menuToggle && sidebar) {

    menuToggle.addEventListener("click", () => {

        sidebar.classList.toggle("open");

    });

    document.addEventListener("click", event => {

        if (
            !sidebar.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            sidebar.classList.remove("open");

        }

    });

}


// =====================================
// NOTIFICATION DEMO
// =====================================

const notificationBtn = document.getElementById("notificationBtn");

if (notificationBtn) {

    notificationBtn.addEventListener("click", () => {

        alert("You are all caught up! No new notifications.");

    });

}


// =====================================
// INITIAL DISPLAY
// =====================================

displaySubscriptions();
