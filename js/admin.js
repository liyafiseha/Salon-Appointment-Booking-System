function displayAdminDashboard() {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    // Count customers
    const customers = users.filter(user => user.role === "customer");

    document.getElementById("totalCustomers").textContent =
        customers.length;

    // Count appointments
    document.getElementById("totalAppointments").textContent =
        bookings.length;

    // Count pending appointments
    const pending = bookings.filter(
        booking => booking.status === "Pending"
    );

    document.getElementById("pendingAppointments").textContent =
        pending.length;

    // Display all appointments
    const table = document.getElementById("adminBookings");
    table.innerHTML = "";

    if (bookings.length === 0) {
        table.innerHTML =
            "<tr><td colspan='5'>No appointments found.</td></tr>";
        return;
    }

    bookings.forEach(booking => {
        const row = document.createElement("tr");

        const details = [
            booking.customerName,
            booking.service,
            booking.date,
            booking.time,
            booking.status
        ];

        details.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        table.appendChild(row);
    });
}

function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
}

displayAdminDashboard();