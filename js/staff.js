function displayStaffBookings() {
    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    const table = document.getElementById("staffBookings");

    table.innerHTML = "";

    if (bookings.length === 0) {
        table.innerHTML = "<tr><td colspan='6'>No appointments found.</td></tr>";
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

        const actionCell = document.createElement("td");

        const confirmButton = document.createElement("button");
        confirmButton.textContent = "Confirm";
        confirmButton.onclick = () => updateStatus(booking.id, "Confirmed");

        const rejectButton = document.createElement("button");
        rejectButton.textContent = "Reject";
        rejectButton.onclick = () => updateStatus(booking.id, "Rejected");

        actionCell.append(confirmButton, rejectButton);
        row.appendChild(actionCell);

        table.appendChild(row);
    });
}

function updateStatus(id, newStatus) {
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    bookings = bookings.map(booking => {
        if (booking.id === id) {
            booking.status = newStatus;
        }
        return booking;
    });

    localStorage.setItem("bookings", JSON.stringify(bookings));
    displayStaffBookings();
}

function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
}

displayStaffBookings();