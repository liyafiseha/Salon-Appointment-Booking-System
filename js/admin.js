function displayAdminDashboard() {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    // Customer statistics
    const customers = users.filter(user => user.role === "customer");

    document.getElementById("totalCustomers").textContent =
        customers.length;

    document.getElementById("totalAppointments").textContent =
        bookings.length;

    document.getElementById("pendingAppointments").textContent =
        bookings.filter(b => b.status === "Pending").length;

    // Display appointments
    const bookingTable = document.getElementById("adminBookings");
    bookingTable.innerHTML = "";

    if (bookings.length === 0) {
        bookingTable.innerHTML =
            "<tr><td colspan='5'>No appointments found.</td></tr>";
    } else {
        bookings.forEach(booking => {
            const row = document.createElement("tr");

            [
                booking.customerName,
                booking.service,
                booking.date,
                booking.time,
                booking.status
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            bookingTable.appendChild(row);
        });
    }

    // Display registered customers
    const customerTable = document.getElementById("adminCustomers");
    customerTable.innerHTML = "";

    if (customers.length === 0) {
        customerTable.innerHTML =
            "<tr><td colspan='3'>No customers registered.</td></tr>";
    } else {
        customers.forEach(customer => {
            const row = document.createElement("tr");

            [customer.name, customer.email, customer.phone]
                .forEach(value => {
                    const cell = document.createElement("td");
                    cell.textContent = value;
                    row.appendChild(cell);
                });

            customerTable.appendChild(row);
        });
    }
}

function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
}

displayAdminDashboard();