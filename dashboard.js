// SPENDING OVERVIEW CHART

const spendingCanvas = document.getElementById("spendingChart");

let spendingChart;

if (spendingCanvas) {

    spendingChart = new Chart(spendingCanvas, {
        type: "line",

        data: {
            labels: ["July", "August", "September", "October", "November", "December"],

            datasets: [{
                label: "Monthly Spending",
                data: [1800, 2200, 1950, 2600, 2300, 2450],

                borderColor: "#2878FF",
                backgroundColor: "rgba(40,120,255,0.10)",

                fill: true,
                tension: 0.4,

                pointRadius: 4,
                pointBackgroundColor: "#2878FF",
                pointBorderColor: "#FFFFFF",
                pointBorderWidth: 2
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: false
                }
            },

            scales: {
                y: {
                    beginAtZero: true,

                    grid: {
                        color: "#EEF1F5"
                    },

                    ticks: {
                        color: "#94A3B8",
                        font: {
                            size: 10
                        },

                        callback: function(value) {
                            return "₹" + value;
                        }
                    }
                },

                x: {
                    grid: {
                        display: false
                    },

                    ticks: {
                        color: "#94A3B8",
                        font: {
                            size: 10
                        }
                    }
                }
            }
        }
    });

}


// CATEGORY DOUGHNUT CHART

const categoryCanvas = document.getElementById("categoryChart");

if (categoryCanvas) {

    new Chart(categoryCanvas, {

        type: "doughnut",

        data: {
            labels: [
                "Entertainment",
                "Productivity",
                "Education",
                "Others"
            ],

            datasets: [{
                data: [40, 30, 20, 10],

                backgroundColor: [
                    "#2878FF",
                    "#7956D8",
                    "#20A56A",
                    "#F0AA49"
                ],

                borderWidth: 0,
                hoverOffset: 7
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            cutout: "72%",

            plugins: {
                legend: {
                    display: false
                }
            }
        }

    });

}


// SPENDING FILTER

const spendingFilter = document.getElementById("spendingFilter");

if (spendingFilter && spendingChart) {

    spendingFilter.addEventListener("change", function() {

        if (this.value === "weekly") {

            spendingChart.data.labels = [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday"
            ];

            spendingChart.data.datasets[0].data = [
                350, 420, 280, 500, 390, 450, 320
            ];

        } else {

            spendingChart.data.labels = [
                "July",
                "August",
                "September",
                "October",
                "November",
                "December"
            ];

            spendingChart.data.datasets[0].data = [
                1800, 2200, 1950, 2600, 2300, 2450
            ];

        }

        spendingChart.update();

    });

}


// MOBILE SIDEBAR

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");

if (menuToggle && sidebar) {

    menuToggle.addEventListener("click", function() {

        sidebar.classList.toggle("open");

    });

    document.addEventListener("click", function(event) {

        if (
            !sidebar.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            sidebar.classList.remove("open");

        }

    });

}


// NOTIFICATION BUTTON

const notificationBtn = document.getElementById("notificationBtn");

if (notificationBtn) {

    notificationBtn.addEventListener("click", function() {

        alert("You are all caught up! No new notifications.");

    });

}
