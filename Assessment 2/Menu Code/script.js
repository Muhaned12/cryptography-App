// Declare userSelections as a global variable
var userSelections;

// Initialize userSelections from localStorage if available
var userSelectionsData = localStorage.getItem("userSelections");
if (userSelectionsData) {
    userSelections = JSON.parse(userSelectionsData);
} else {
    userSelections = {};
}

// Add a reference to the canvas element
var ctx = document.getElementById("metricsChart").getContext("2d");

// Initialize the chart
var metricsChart;
// Function to show a submenu by its ID
function showSubMenu(subMenuId) {
    console.time("showSubMenu");
    // Hide all submenus
    var subMenus = document.getElementsByClassName("subMenu");
    for (var i = 0; i < subMenus.length; i++) {
        subMenus[i].style.display = "none";
    }

    // Show the selected submenu
    var subMenu = document.getElementById(subMenuId);
    if (subMenu) {
        subMenu.style.display = "block";
    }

    // Update user selections and timings
    if (!userSelections[subMenuId]) {
        userSelections[subMenuId] = { count: 1, timestamp: Date.now() };
    } else {
        userSelections[subMenuId].count++;
    }

    // Save user selections to localStorage
    localStorage.setItem("userSelections", JSON.stringify(userSelections));

    // Show additional choices for "Keyed Hash" submenu
    if (subMenuId === "keyedHash") {
        document.getElementById("keyedHashChoices").style.display = "block";
    } else {
        document.getElementById("keyedHashChoices").style.display = "none";
    }
    console.timeEnd("showSubMenu");
}
// Function to show the main menu and hide all submenus
function showMainMenu() {
    console.time("showMainMenu");
    // Hide all submenus
    var subMenus = document.getElementsByClassName("subMenu");
    for (var i = 0; i < subMenus.length; i++) {
        subMenus[i].style.display = "none";
    }
    // Hide additional choices for "Keyed Hash" submenu
    document.getElementById("keyedHashChoices").style.display = "none";
    console.timeEnd("showMainMenu");
}
// Function to navigate to the Images page
function showImages() {
    console.time("showImages");
    window.location.href = "Images.html";
    console.timeEnd("showImages");
}
// Function to navigate to the Documents page
function showDocuments() {
    console.time("showDocuments");
    window.location.href = "Documents.html";
    console.timeEnd("showDocuments");
}
// Function to display metrics in a chart
function displayMetrics() {
    console.time("displayMetrics");
    var menuItems = document.getElementsByClassName("menuItem");
    var labels = [];
    var counts = [];
    var timestamps = [];

    // Clear the chart data
    if (metricsChart) {
        metricsChart.data.labels = [];
        metricsChart.data.datasets[0].data = [];
        metricsChart.data.datasets[1].data = [];
    }

    // Iterate through all menu items
    for (var i = 0; i < menuItems.length; i++) {
        var menuItem = menuItems[i];
        var onclickAttr = menuItem.getAttribute("onclick");
        if (onclickAttr) {
            var menuItemId = onclickAttr.split("'")[1];
            var count = userSelections[menuItemId] ? userSelections[menuItemId].count : 0;
            var timestamp = userSelections[menuItemId] ? new Date(userSelections[menuItemId].timestamp).toLocaleString() : "N/A";

            // Push the formatted timestamp
            timestamps.push(timestamp);

            labels.push(menuItemId);
            counts.push(count);
        }
    }

    // Update or create the chart
    if (!metricsChart) {
        metricsChart = new Chart(ctx, {
            type: "bar",
            data: {
                labels: labels,
                datasets: [
                    {
                        label: "Counts",
                        data: counts,
                        backgroundColor: "rgba(75, 192, 192, 0.2)",
                        borderColor: "rgba(75, 192, 192, 1)",
                        borderWidth: 1
                    },
                    {
                        label: "Timestamps",
                        data: timestamps,
                        backgroundColor: "rgba(255, 99, 132, 0.2)",
                        borderColor: "rgba(255, 99, 132, 1)",
                        borderWidth: 1
                    }
                ]
            },
            options: {
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    } else {
        metricsChart.data.labels = labels;
        metricsChart.data.datasets[0].data = counts;
        metricsChart.data.datasets[1].data = timestamps;
        metricsChart.update();
    }

    // Show Metrics submenu
    showSubMenu("metricsStats");
    console.timeEnd("displayMetrics");
}
