const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const currentUser = JSON.parse(
            localStorage.getItem("currentUser")
        );

        if (!currentUser) {
            alert("Please login before booking.");
            window.location.href = "login.html";
            return;
        }

        const service = document.getElementById("service").value;
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;
        const notes = document.getElementById("notes").value;

        const message = document.getElementById("bookingMessage");

        if (date < new Date().toISOString().split("T")[0]) {
            message.textContent = "Please choose a future date.";
            return;
        }

        let bookings = JSON.parse(
            localStorage.getItem("bookings")
        ) || [];

        const newBooking = {
            id: Date.now(),
            customerName: currentUser.name,
            customerEmail: currentUser.email,
            service: service,
            date: date,
            time: time,
            notes: notes,
            status: "Pending"
        };

        bookings.push(newBooking);

        localStorage.setItem("bookings", JSON.stringify(bookings));

        message.textContent =
            "Appointment booked successfully! Status: Pending.";

        bookingForm.reset();
    });
}